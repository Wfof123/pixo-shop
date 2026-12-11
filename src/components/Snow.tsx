const flakes = [
  { left: 6, size: 6, delay: -1.2, duration: 9 },
  { left: 14, size: 4, delay: -6.5, duration: 11 },
  { left: 22, size: 8, delay: -3.1, duration: 13 },
  { left: 31, size: 5, delay: -9.4, duration: 10 },
  { left: 39, size: 7, delay: -0.6, duration: 12 },
  { left: 47, size: 4, delay: -7.8, duration: 9 },
  { left: 55, size: 6, delay: -11.2, duration: 14 },
  { left: 63, size: 5, delay: -4.4, duration: 10 },
  { left: 71, size: 9, delay: -8.9, duration: 15 },
  { left: 79, size: 4, delay: -2.3, duration: 11 },
  { left: 86, size: 6, delay: -5.7, duration: 12 },
  { left: 93, size: 5, delay: -10.1, duration: 10 },
];

export function Snow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-[snowfall_linear_infinite]"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: 0,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
