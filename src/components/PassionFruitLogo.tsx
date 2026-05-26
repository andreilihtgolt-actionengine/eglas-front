interface PassionFruitLogoProps {
  size?: number;
  showLabel?: boolean;
}

export function PassionFruitLogo({
  size = 72,
  showLabel = true,
}: PassionFruitLogoProps) {
  return (
    <div className="auth-logo">
      <svg
        className="auth-logo-svg"
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="68" rx="42" ry="44" fill="#5B2D8E" />
        <ellipse cx="60" cy="68" rx="42" ry="44" fill="url(#fruitGradient)" />
        <path
          d="M28 52 C38 38, 52 32, 60 34 C68 32, 82 38, 92 52"
          stroke="#3D1F5C"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M24 68 C34 58, 46 54, 60 56 C74 54, 86 58, 96 68"
          stroke="#3D1F5C"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M26 82 C36 74, 48 72, 60 74 C72 72, 84 74, 94 82"
          stroke="#3D1F5C"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M32 44 C40 36, 50 32, 60 33 C70 32, 80 36, 88 44"
          stroke="#7B4BA8"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />
        <ellipse cx="60" cy="68" rx="38" ry="40" stroke="#3D1F5C" strokeWidth="1.5" opacity="0.3" />
        <path
          d="M60 26 C58 22, 56 18, 58 14 C60 10, 64 12, 66 16 C68 20, 64 24, 60 26Z"
          fill="#4A7C3F"
        />
        <path
          d="M60 26 L60 34"
          stroke="#3D6234"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <radialGradient
            id="fruitGradient"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(48 52) rotate(45) scale(60)"
          >
            <stop stopColor="#7B4BA8" />
            <stop offset="0.6" stopColor="#5B2D8E" />
            <stop offset="1" stopColor="#3D1F5C" />
          </radialGradient>
        </defs>
      </svg>
      {showLabel ? <span className="auth-logo-label">Маракуя</span> : null}
    </div>
  );
}
