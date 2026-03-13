type RootTimelineAction = "create" | "remove" | "rename" | "move";

export type RootTimelineResponse = {
  ok: boolean;
  data?: {
    ownerName: string;
    repoName: string;
    index: number;
    total: number;
    entry: {
      id: string;
      action: RootTimelineAction;
      path: string;
      name?: string | null;
      isDir?: boolean | null;
      size?: number | null;
      newPath?: string | null;
      newName?: string | null;
      timestamp: string; // ISO
      payload?: unknown;
    };
  };
  error?: {
    code:
      | "INVALID_INPUT"
      | "NOT_FOUND"
      | "INDEX_OUT_OF_RANGE"
      | "DB_ERROR";
    message: string;
    details?: any;
  };
};