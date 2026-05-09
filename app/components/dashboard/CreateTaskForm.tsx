"use client";

import { useState } from "react";

interface Project {
  id: string;
  title: string;
}

interface CreateTaskFormProps {
  projects: Project[];
  onTaskCreated: () => void;
}

export default function CreateTaskForm({
  projects,
  onTaskCreated,
}: CreateTaskFormProps) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!taskTitle || !selectedProject) return;

    setLoading(true);

    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: taskTitle,
        description: taskDescription,
        projectId: selectedProject,
      }),
    });

    setTaskTitle("");
    setTaskDescription("");
    setSelectedProject("");
    setLoading(false);
    onTaskCreated();
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <h2 className="text-2xl font-semibold mb-5">Create Task</h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Task title"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none"
        />

        <textarea
          placeholder="Task description"
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none"
        />

        <select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none"
        >
          <option value="">Select Project</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-white text-black px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Task"}
        </button>
      </div>
    </div>
  );
}
