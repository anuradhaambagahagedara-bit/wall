import type { User, Community, Post, Comment } from './types';

const users: User[] = [
  { id: 'u1', name: 'saman_perera', avatarUrl: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'nimali_fernando', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'rajith_silva', avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
];

const communities: Community[] = [
  { id: 'c1', name: 'sri_lanka_pics', description: 'Showcasing the beauty of Sri Lanka.', memberCount: 12500, iconUrl: 'https://picsum.photos/seed/c1/40/40' },
  { id: 'c2', name: 'colombo_foodies', description: 'A hub for food lovers in Colombo.', memberCount: 8900, iconUrl: 'https://picsum.photos/seed/c2/40/40' },
  { id: 'c3', name: 'lankan_tech', description: 'Discussing tech and startups in Sri Lanka.', memberCount: 5600, iconUrl: 'https://picsum.photos/seed/c3/40/40' },
  { id: 'c4', name: 'ceylon_cricket', description: 'All things Sri Lankan cricket.', memberCount: 22000, iconUrl: 'https://picsum.photos/seed/c4/40/40' },
  { id: 'c5', name: 'travel_srilanka', description: 'Your guide to exploring the island.', memberCount: 18000, iconUrl: 'https://picsum.photos/seed/c5/40/40' },
];

const posts: Post[] = [
  {
    id: 'p1',
    title: 'Sunrise over Sigiriya',
    type: 'image',
    content: 'https://picsum.photos/seed/p1/800/600',
    author: users[0],
    community: communities[0],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    upvotes: 152,
    downvotes: 5,
    commentCount: 12,
  },
  {
    id: 'p2',
    title: 'Best Kottu spot in Colombo?',
    type: 'text',
    content: "Hey everyone, I'm on the hunt for the absolute best kottu in Colombo. I've tried a few places but looking for hidden gems. Any recommendations?",
    author: users[1],
    community: communities[1],
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    upvotes: 88,
    downvotes: 2,
    commentCount: 34,
  },
  {
    id: 'p3',
    title: 'Sri Lanka launches new tech incubator',
    type: 'link',
    content: 'https://example.com/sl-tech-incubator',
    author: users[2],
    community: communities[2],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    upvotes: 210,
    downvotes: 10,
    commentCount: 25,
  },
  {
    id: 'p4',
    title: 'My trip to Ella was amazing!',
    type: 'image',
    content: 'https://picsum.photos/seed/p4/800/600',
    author: users[0],
    community: communities[4],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    upvotes: 450,
    downvotes: 15,
    commentCount: 55,
  },
];

const comments: Comment[] = [
  {
    id: 'cm1',
    postId: 'p2',
    author: users[2],
    content: "You have to try Hotel de Pilawoos! It's a classic for a reason.",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    upvotes: 25,
    downvotes: 1,
    replies: [
      {
        id: 'cm1_1',
        postId: 'p2',
        parentId: 'cm1',
        author: users[1],
        content: "Oh yeah, I've heard of it. Is it open late?",
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
        upvotes: 10,
        downvotes: 0,
        replies: [],
      },
    ],
  },
  {
    id: 'cm2',
    postId: 'p2',
    author: users[0],
    content: 'There is a small place in Wellawatte, I think it is called "Raja Bojun". Best cheese kottu ever.',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    upvotes: 18,
    downvotes: 0,
    replies: [],
  },
  {
    id: 'cm3',
    postId: 'p1',
    author: users[1],
    content: 'What a stunning shot! What time did you have to wake up for this?',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    upvotes: 5,
    downvotes: 0,
    replies: [],
  },
];

// Helper functions to get data
export const getPosts = () => posts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
export const getPostById = (id: string) => posts.find(p => p.id === id);
export const getCommunities = () => communities;
export const getCommunityByName = (name: string) => communities.find(c => c.name === name);
export const getCommentsByPostId = (postId: string) => comments.filter(c => c.postId === postId && !c.parentId);
export const getUserByName = (name: string) => users.find(u => u.name === name);
export const getUsers = () => users;
export const getCurrentUser = () => users[0]; // Mock current user
