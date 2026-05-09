"use client";

import { useEffect, useState } from "react";
import { SignOutButton } from "@clerk/nextjs";
import StatsCards from "@/app/components/dashboard/StatsCards";
import CreateProjectForm from "@/app/components/dashboard/CreateProjectForm";
import CreateTaskForm from "@/app/components/dashboard/CreateTaskForm";
import ProjectCard from "@/app/components/dashboard/ProjectCard";
import TaskCard from "@/app/components/dashboard/TaskCard";

interface Project {
  id: string;
  title: string;
  description?: string;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  project: {
    title: string;
  };
}

export default function DashboardPage() {
  const [role, setRole] = useState<"ADMIN" | "MEMBER" | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const isAdmin = role === "ADMIN";

  const syncUser = async () => {
    const res = await fetch("/api/sync-user", { method: "POST" });
    const data = await res.json();
    setRole(data.role);
  };

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data);
  };

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    syncUser();
    fetchProjects();
    fetchTasks();
  }, []);

  const updateTaskStatus = async (taskId: string, status: string) => {
    // Optimistic Update
    const previousTasks = [...tasks];
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status } : t))
    );

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status");
      }
      
      // Refresh to sync with server
      fetchTasks();
    } catch (error) {
      console.error("Error updating task status:", error);
      // Rollback on error
      setTasks(previousTasks);
      alert("Failed to update task status. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold">TaskFlow</h1>
            <p className="text-gray-400 mt-2">Minimal Project Management Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            {role && (
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                isAdmin
                  ? "bg-violet-600 text-white"
                  : "bg-neutral-700 text-gray-300"
              }`}>
                {role}
              </span>
            )}
            <SignOutButton redirectUrl="/">
              <button className="border border-neutral-700 text-sm text-white px-4 py-1.5 rounded-xl hover:bg-neutral-800 transition">
                Sign Out
              </button>
            </SignOutButton>
          </div>
        </div>

        <StatsCards
          projectsCount={projects.length}
          tasksCount={tasks.length}
          completedCount={tasks.filter((t) => t.status === "DONE").length}
        />

        {isAdmin && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            <CreateProjectForm onProjectCreated={fetchProjects} />
            <CreateTaskForm projects={projects} onTaskCreated={fetchTasks} />
          </div>
        )}

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Tasks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isAdmin={isAdmin}
                onStatusUpdate={updateTaskStatus}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
