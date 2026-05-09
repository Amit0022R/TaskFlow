interface StatsCardsProps {
  projectsCount: number;
  tasksCount: number;
  completedCount: number;
}

export default function StatsCards({
  projectsCount,
  tasksCount,
  completedCount,
}: StatsCardsProps) {
  const stats = [
    { label: "Total Projects", value: projectsCount },
    { label: "Total Tasks", value: tasksCount },
    { label: "Completed Tasks", value: completedCount },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6"
        >
          <h2 className="text-gray-400 text-sm mb-2">{stat.label}</h2>
          <p className="text-3xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
