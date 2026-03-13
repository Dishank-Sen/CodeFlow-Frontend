import { useEffect, useState } from "react";
import { fetchUserPackages, type Package } from "../../../services/profile";
import { useErrorHandler } from "../../../hooks/useErrorHandler";
import { Skeleton } from "../../../components/ui/skeleton";
import { useParams } from "react-router-dom";

export default function PackagesSection() {
  const { userName } = useParams<{ userName: string }>();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { showErrorToast } = useErrorHandler();

  useEffect(() => {
    let aborted = false;
    const ac = new AbortController();

    const fetchPackages = async () => {
      if (!userName) return;

      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserPackages(userName, ac.signal);
        if (!aborted) setPackages(data);
      } catch (err) {
        if ((err as any)?.name !== "AbortError") {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to load packages";
          setError(errorMessage);
          showErrorToast(err, errorMessage);
        }
      } finally {
        if (!aborted) setLoading(false);
      }
    };

    fetchPackages();
    return () => {
      aborted = true;
      ac.abort();
    };
  }, [userName, showErrorToast]);

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Packages</h2>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-20 rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Packages</h2>
        <div className="text-red-400 bg-red-950 bg-opacity-20 p-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!packages.length) {
    return (
      <div className="space-y-4">
        <h2 className="text-white text-xl font-semibold">Packages</h2>
        <div className="text-gray-400">No packages published.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl font-semibold">Packages</h2>
      <div className="space-y-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-[#161b22] border border-[#30363d] rounded p-4 hover:bg-[#1a1f26] transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold truncate">{pkg.name}</h3>
                <p className="text-sm text-gray-400">v{pkg.version}</p>
                {pkg.description && (
                  <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                    {pkg.description}
                  </p>
                )}
              </div>
              {pkg.downloads !== undefined && (
                <div className="flex-shrink-0 text-right">
                  <p className="text-sm text-gray-400">{pkg.downloads} downloads</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
