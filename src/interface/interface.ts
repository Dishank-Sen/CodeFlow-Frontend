export interface RootTimelineReq {
    userName?: string;
    repoName?: string;
    index: number | 0;
}

export interface FileNode {
  name: string;
  path: string;
  isDir: boolean;
  size?: number;
  children?: FileNode[];
}