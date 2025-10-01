import StatsSection from '../StatsSection';

export default function StatsSectionExample() {
  const stats = [
    { number: "90+", label: "Women Employed" },
    { number: "5000+", label: "Products Daily" },
    { number: "50+", label: "Communities Served" },
    { number: "100%", label: "Female-Led" },
  ];

  return <StatsSection stats={stats} />;
}
