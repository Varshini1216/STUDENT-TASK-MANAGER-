export default function StatCard({ label, value }) {
  return (
    <div className="panel stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
