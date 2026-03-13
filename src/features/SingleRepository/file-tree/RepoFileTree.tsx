// components/file-tree/RepoFileTree.tsx
import { useFileTree } from "@/services/fileTree";
import { FileTreeView } from "./FileTreeView";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  userName: string;
  repoName: string;
};

export function RepoFileTree({ userName, repoName }: Props) {
  const { tree, loading } = useFileTree(userName, repoName);

  if (loading) {
    return <Skeleton className="h-100 w-full" />;
  }

  if (!tree) {
    return <div className="text-sm text-muted-foreground">No files found</div>;
  }

  return <FileTreeView tree={tree} />;
}
