export default function ProductMockup({
  name,
  from,
  to,
  className = "",
}: {
  name: string;
  from: string;
  to: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg p-6 text-center font-black uppercase tracking-tight text-white/90 ${className}`}
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
    >
      <span className="drop-shadow-md">{name}</span>
    </div>
  );
}
