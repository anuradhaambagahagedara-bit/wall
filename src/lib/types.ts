export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  iconUrl: string;
};

export type Post = {
  id: string;
  title: string;
  type: 'text' | 'image' | 'link';
  content: string;
  author: User;
  community: Community;
  createdAt: Date;
  upvotes: number;
  downvotes: number;
  commentCount: number;
};

export type Comment = {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  upvotes: number;
  downvotes: number;
  postId: string;
  parentId?: string;
  replies: Comment[];
};
