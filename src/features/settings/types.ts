export interface SettingsData {
  userName: string;
  email: string;
  bio: string;
}

export interface Repository {
  _id: string;
  repoName: string;
  description?: string;
  visibility: "public" | "private";
  pinned: boolean;
  updatedAt?: string;
}

export interface PublicKey {
  _id: string;
  title: string;
  key: string;
  createdAt: string;
}
