
import { Link } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function SignupScreen() {
    const { signUp } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!email.trim() || !password || !confirmPassword) {
            Alert.alert("Missing details", "Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Invalid password", "Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Password mismatch", "Passwords do not match.");
            return;
        }

        try {
            setLoading(true);
            await signUp(email.trim(), password);
            Alert.alert(
                "Success",
                "Account created! If email confirmation is enabled, verify your email before logging in."
            );
        } catch (error: any) {
            Alert.alert("Signup failed", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.card}>
                <Text style={styles.logo}>SpendWise</Text>
                <Text style={styles.heading}>Create account</Text>
                <Text style={styles.subtitle}>Start managing your money wisely.</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Email address"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password (minimum 6 characters)"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TextInput
                    style={styles.input}
                    placeholder="Confirm password"
                    placeholderTextColor="#999"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleSignup}
                    disabled={loading}
                >
                    <Text style={styles.buttonText}>
                        {loading ? "Creating account..." : "Sign Up"}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.footer}>
                    Already have an account?{" "}
                    <Link href="/(auth)/login" style={styles.link}>
                        Login
                    </Link>
                </Text>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F7F4",
        justifyContent: "center",
        padding: 24,
    },
    card: {
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 18,
    },
    logo: {
        color: "#1B5E20",
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 25,
        textAlign: "center",
    },
    heading: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#222",
    },
    subtitle: {
        color: "#777",
        marginTop: 8,
        marginBottom: 25,
    },
    input: {
        backgroundColor: "#F5F5F5",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        color: "#222",
    },
    button: {
        backgroundColor: "#1B5E20",
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 5,
    },
    buttonText: {
        color: "#FFF",
        fontWeight: "bold",
        fontSize: 16,
    },
    footer: {
        textAlign: "center",
        marginTop: 22,
        color: "#666",
    },
    link: {
        color: "#1B5E20",
        fontWeight: "bold",
    },
});
