"use client";

import { useState } from "react";

interface CreateProjectFormProps {
  onProjectCreated: () => void;
}

export default function CreateProjectForm({
  onProjectCreated,
}: CreateProjectFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title) return;

    setLoading(true);

    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    setTitle("");
    setDescription("");
    setLoading(false);
    onProjectCreated();
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <h2 className="text-2xl font-semibold mb-5">Create Project</h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none"
        />

        <textarea
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-white text-black px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Project"}
        </button>
      </div>
    </div>
  );
}
