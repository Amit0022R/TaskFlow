import { useState } from "react";

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  project: {
    title: string;
  };
}

interface TaskCardProps {
  task: Task;
  isAdmin: boolean;
  onStatusUpdate: (taskId: string, status: string) => Promise<void>;
}

const STATUS_BUTTONS = [
  { label: "Todo", value: "TODO", className: "bg-yellow-500 text-black" },
  { label: "In Progress", value: "IN_PROGRESS", className: "bg-blue-600" },
  { label: "Done", value: "DONE", className: "bg-green-600" },
];

export default function TaskCard({ task, isAdmin, onStatusUpdate }: TaskCardProps) {
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleStatusChange = async (status: string) => {
    setIsUpdating(status);
    try {
      await onStatusUpdate(task.id, status);
    } finally {
      setIsUpdating(null);
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold">{task.title}</h3>
        <span className="bg-neutral-800 px-3 py-1 rounded-lg text-sm transition-colors duration-300">
          {task.status}
        </span>
      </div>

      <p className="text-gray-400 mb-5">{task.description}</p>

      <div className="mb-5">
        <span className="bg-neutral-800 px-3 py-1 rounded-lg text-sm">
          {task.project.title}
        </span>
      </div>

      {isAdmin && (
        <div className="flex flex-wrap gap-3">
          {STATUS_BUTTONS.map((btn) => (
            <button
              key={btn.value}
              disabled={isUpdating !== null}
              onClick={() => handleStatusChange(btn.value)}
              className={`${btn.className} px-3 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isUpdating === btn.value ? "..." : btn.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
