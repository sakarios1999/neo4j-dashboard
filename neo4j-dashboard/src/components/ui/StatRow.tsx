interface StatRowProps {
  label: string;
  value: string | number;
}

export default function StatRow({ label, value }: StatRowProps) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-300">{label}</span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}
