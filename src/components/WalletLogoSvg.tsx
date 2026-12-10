import React from "react";
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Rect,
  SvgProps,
} from "react-native-svg";

export interface WalletLogoSvgProps extends SvgProps {
  size?: number;
}

export function WalletLogoSvg({ size = 100, ...props }: WalletLogoSvgProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 1000 1000"
      fill="none"
      {...props}
    >
      <G>
        {/* 1. Back Ledger Card */}
        <Rect
          x="280"
          y="310"
          width="440"
          height="220"
          rx="28"
          fill="#143027"
          stroke="#FFFFFF"
          strokeWidth="16"
        />

        {/* Micro-chip on Card */}
        <Rect
          x="324"
          y="344"
          width="66"
          height="48"
          rx="12"
          fill="#6EE7B7"
        />

        {/* Card Ledger Lines */}
        <Line
          x1="425"
          y1="356"
          x2="660"
          y2="356"
          stroke="rgba(255, 255, 255, 0.52)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <Line
          x1="425"
          y1="384"
          x2="590"
          y2="384"
          stroke="rgba(255, 255, 255, 0.28)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* 2. Front Wallet Body */}
        <Rect
          x="240"
          y="412"
          width="520"
          height="276"
          rx="38"
          fill="#143027"
          stroke="#FFFFFF"
          strokeWidth="18"
        />

        {/* Pocket / Card Seam Curve */}
        <Path
          d="M 245 480 C 380 495, 480 495, 640 495"
          stroke="rgba(255, 255, 255, 0.35)"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />

        {/* 3. Wallet Clasp Tab */}
        <Rect
          x="682"
          y="512"
          width="104"
          height="80"
          rx="26"
          fill="#6EE7B7"
          stroke="#FFFFFF"
          strokeWidth="6"
        />
        <Circle cx="744" cy="552" r="12" fill="#0F1E1A" />

        {/* 4. Upward Financial Spark Line */}
        <Path
          d="M 305 610 L 380 576 L 442 594 L 540 465 L 622 406"
          stroke="#6EE7B7"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 4-Point Spark Diamond at Peak */}
        <Path
          d="M 638 364 Q 644 386 666 392 Q 644 398 638 420 Q 632 398 610 392 Q 632 386 638 364 Z"
          fill="#6EE7B7"
        />
        <Circle cx="638" cy="392" r="5" fill="#FFFFFF" />
      </G>
    </Svg>
  );
}

export default WalletLogoSvg;
