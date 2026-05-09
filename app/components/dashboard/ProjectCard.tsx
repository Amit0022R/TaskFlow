interface Project {
  id: string;
  title: string;
  description?: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
      <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
      <p className="text-gray-400">{project.description}</p>
    </div>
  );
}
