import { useEffect, useState } from "react";
import { fetchUserProjects, type Project } from "../../../services/profile";
import { useErrorHandler } from "../../../hooks/useErrorHandler";
import { Skeleton } from "../../../components/ui/skeleton";
import { useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";

export default function ProjectsSection() {
  const { userName } = useParams<{ userName: string }>();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { showErrorToast } = useErrorHandler();

  useEffect(() => {
    let aborted = false;
    const ac = new AbortController();

    const fetchProjects = async () => {
      if (!userName) return;

      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserProjects(userName, ac.signal);
        if (!aborted) setProjects(data);
      } catch (err) {
        if ((err as any)?.name !== "AbortError") {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to load projects";
          setError(errorMessage);
          showErrorToast(err, errorMessage);
        }
      } finally {
        if (!aborted) setLoading(false);
      }
    };

    fetchProjects();
    return () => {
      aborted = true;
      ac.abort();
    };
  }, [userName, showErrorToast]);

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Projects</h2>
        <div className="grid grid-cols-1 gap-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Projects</h2>
        <div className="text-red-400 bg-red-950 bg-opacity-20 p-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!projects.length) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Projects</h2>
        <div className="text-gray-400">No projects yet.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl font-semibold">Projects</h2>
      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-[#161b22] border border-[#30363d] rounded p-4 hover:bg-[#1a1f26] transition-colors"
          >
            {project.image && (
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-40 object-cover rounded mb-3"
              />
            )}
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold truncate">
                  {project.name}
                </h3>
                {project.description && (
                  <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                    {project.description}
                  </p>
                )}
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-[#0d1117] text-gray-400 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
