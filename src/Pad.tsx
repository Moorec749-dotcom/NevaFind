export default function Pad() {
  return (
    <svg aria-hidden="true" viewBox="0 0 440 340" className="pad">
      <defs>
        <linearGradient id="shell" x2=".25" y2="1">
          <stop stopColor="white" />
          <stop offset=".6" stopColor="#cad4fe" />
          <stop offset="1" stopColor="#7583bd" />
        </linearGradient>
        <radialGradient id="stick">
          <stop stopColor="#444665" />
          <stop offset=".82" stopColor="#20223a" />
          <stop offset=".9" stopColor="#545875" />
          <stop offset="1" stopColor="#101024" />
        </radialGradient>
      </defs>
      <g transform="rotate(-14 220 155)">
        <path
          fill="#1c1936"
          d="M90 65V39Q115 22 160 38V59H280V38Q325 22 350 39V65Z"
        />
        <path
          fill="url(#shell)"
          stroke="#ffffff"
          strokeWidth="3"
          d="M110 45 Q220 57 330 45 Q385 45 399 160 C430 305 375 310 325 237 Q300 205 267 208 H173 Q140 205 115 237 C65 310 10 305 41 160 Q55 45 110 45Z"
        />
        <path
          fill="#23223f"
          d="M137 61H303L291 126 Q342 188 275 212H165Q98 188 149 126Z"
        />
        <rect x="158" y="70" width="124" height="61" rx="12" fill="#383756" />
        <path d="M175 132H265" stroke="#aeff54" strokeWidth="5" />
        {[166, 274].map((x) => (
          <circle key={x} cx={x} cy="174" r="30" fill="url(#stick)" />
        ))}
        <path d="M83 112H133M108 87V137" stroke="#19182e" strokeWidth="17" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={"rotate(" + i * 90 + " 333 112)"}>
            <circle cx="333" cy="89" r="13" fill="#16172e" />
            <circle
              cx="333"
              cy="89"
              r="5"
              fill={["#b1ff53", "#ff8777", "#66dbff", "#bd98ff"][i]}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
