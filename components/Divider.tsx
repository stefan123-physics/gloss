export function Divider({ symbol = "❦" }: { symbol?: string }) {
  return (
    <div className="divider-flourish my-8 select-none text-2xl" role="presentation">
      <span>{symbol}</span>
    </div>
  );
}
