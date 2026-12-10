import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { WalletLogoSvg } from "./WalletLogoSvg";

interface AnimatedSplashScreenProps {
  /**
   * Indicates whether authentication / initial state has finished loading.
   */
  isReady: boolean;
  /**
   * Callback invoked once the fade-out animation completes so the overlay can be unmounted.
   */
  onAnimationComplete?: () => void;
}

export function AnimatedSplashScreen({
  isReady,
  onAnimationComplete,
}: AnimatedSplashScreenProps) {
  const [minDurationPassed, setMinDurationPassed] = useState(false);

  // Shared animation values
  const logoScale = useSharedValue(0.88);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(14);
  const glowScale = useSharedValue(0.96);
  const glowOpacity = useSharedValue(0.85);
  const containerOpacity = useSharedValue(1);

  useEffect(() => {
    // Seamlessly hide native splash screen as this component mounts
    SplashScreen.hideAsync().catch(() => {
      // Ignore errors if already hidden
    });

    // 1. Logo spring animation: smoothly scale from 0.88 to 1.0
    logoScale.value = withSpring(1.0, {
      damping: 14,
      stiffness: 100,
      mass: 1,
    });

    // 2. Text fade and slide up after 200ms delay: translateY 14 -> 0
    textOpacity.value = withDelay(
      200,
      withTiming(1, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    );
    textTranslateY.value = withDelay(
      200,
      withTiming(0, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    );

    // 3. Subtle slowly breathing radial emerald glow
    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.12, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.96, { duration: 1600, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(1.0, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.72, { duration: 1600, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // 4. Guarantee minimum display duration of ~1.4 seconds
    const timer = setTimeout(() => {
      setMinDurationPassed(true);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  // When both min 1.4s duration has elapsed AND auth/app is ready, smoothly fade out
  useEffect(() => {
    if (minDurationPassed && isReady) {
      containerOpacity.value = withTiming(
        0,
        {
          duration: 380,
          easing: Easing.out(Easing.cubic),
        },
        (finished) => {
          if (finished && onAnimationComplete) {
            runOnJS(onAnimationComplete)();
          }
        }
      );
    }
  }, [minDurationPassed, isReady]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  const animatedLogoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const animatedGlowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.container, animatedContainerStyle]}
    >
      <StatusBar style="light" />

      {/* Center Mark & Breathing Glow */}
      <View style={styles.centerWrapper}>
        {/* Breathing Radial Emerald Glow (#10B981 at 12% opacity) */}
        <Animated.View style={[styles.glowWrapper, animatedGlowStyle]}>
          <Svg width={360} height={360} viewBox="0 0 360 360">
            <Defs>
              <RadialGradient
                id="emeraldGlow"
                cx="50%"
                cy="50%"
                rx="50%"
                ry="50%"
              >
                <Stop offset="0%" stopColor="#10B981" stopOpacity="0.12" />
                <Stop offset="50%" stopColor="#10B981" stopOpacity="0.05" />
                <Stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Circle cx="180" cy="180" r="180" fill="url(#emeraldGlow)" />
          </Svg>
        </Animated.View>

        {/* Scaled Logo Mark */}
        <Animated.View style={[styles.logoWrapper, animatedLogoStyle]}>
          <WalletLogoSvg size={100} />
        </Animated.View>
      </View>

      {/* Brand Title and Subtle Tagline */}
      <Animated.View style={[styles.textWrapper, animatedTextStyle]}>
        <Text style={styles.brandTitle}>SpendWise</Text>
        <Text style={styles.tagline}>Smart Expense & Wealth Tracker</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#0F1E1A",
    zIndex: 99999,
    justifyContent: "center",
    alignItems: "center",
  },
  centerWrapper: {
    justifyContent: "center",
    alignItems: "center",
    width: 200,
    height: 140,
  },
  glowWrapper: {
    position: "absolute",
    width: 360,
    height: 360,
    justifyContent: "center",
    alignItems: "center",
  },
  logoWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  textWrapper: {
    alignItems: "center",
    marginTop: 22,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.6,
  },
  tagline: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6EE7B7",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginTop: 6,
  },
});

export default AnimatedSplashScreen;
