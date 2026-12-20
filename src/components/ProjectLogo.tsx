/* eslint-disable @next/next/no-img-element */
const palettes = [
  "from-violet-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-sky-500 to-blue-500",
  "from-rose-500 to-pink-500",
  "from-lime-500 to-green-500",
];

export function ProjectLogo({ src, title, size = 48 }: { src: string; title: string; size?: number }) {
  if (src) {
    return (
      <img
        src={src}
        alt={`${title} logo`}
        width={size}
        height={size}
        className="shrink-0 rounded-2xl border border-line bg-card object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  const hash = [...title].reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <div
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br font-semibold text-white ${palettes[hash % palettes.length]}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}
