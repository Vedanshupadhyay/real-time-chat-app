export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Message = {
  id: string;
  author: User;
  content: string;
  timestamp: string;
};

export type Channel = {
  id: string;
  name: string;
  type: 'public' | 'private';
  messages: Message[];
  users: User[];
};

export const users: User[] = [
  { id: '1', name: 'Alice', avatar: 'https://picsum.photos/id/237/40/40', online: true, "data-ai-hint": "woman portrait" },
  { id: '2', name: 'Bob', avatar: 'https://picsum.photos/id/238/40/40', online: true, "data-ai-hint": "man portrait" },
  { id: '3', name: 'Charlie', avatar: 'https://picsum.photos/id/239/40/40', online: false, "data-ai-hint": "person portrait" },
  { id: '4', name: 'David', avatar: 'https://picsum.photos/id/240/40/40', online: true, "data-ai-hint": "man smiling" },
  { id: '5', name: 'Eve', avatar: 'https://picsum.photos/id/241/40/40', online: false, "data-ai-hint": "woman smiling" },
  { id: '6', name: 'Frank', avatar: 'https://picsum.photos/id/242/40/40', online: true, "data-ai-hint": "person glasses" },
];

export const currentUser = users[0];

export const channels: Channel[] = [
  {
    id: 'general',
    name: 'general',
    type: 'public',
    users: users.slice(0, 4),
    messages: [
      { id: 'msg1', author: users[1], content: 'Hey everyone! How is it going?', timestamp: '10:00 AM' },
      { id: 'msg2', author: users[2], content: 'Hi Bob! All good here. Just working on the new feature.', timestamp: '10:01 AM' },
      { id: 'msg3', author: users[1], content: 'That sounds exciting!', timestamp: '10:02 AM' },
      { id: 'msg-user', author: currentUser, content: 'I\'ll be pushing an update soon!', timestamp: '10:05 AM' },
    ],
  },
  {
    id: 'random',
    name: 'random',
    type: 'public',
    users: users.slice(2, 6),
    messages: [
      { id: 'msg4', author: users[3], content: 'Anyone seen a good movie lately?', timestamp: '11:30 AM' },
    ],
  },
  {
    id: 'design-team',
    name: 'design-team',
    type: 'public',
    users: [users[0], users[4], users[5]],
    messages: [
        { id: 'msg5', author: users[4], content: 'What do you think of the new mockups?', timestamp: '2:15 PM' },
        { id: 'msg6', author: users[5], content: 'I love them! The color palette is great.', timestamp: '2:17 PM' },
        { id: 'msg-user-2', author: currentUser, content: 'Just saw them, they look amazing!', timestamp: '2:18 PM' },
    ],
  },
  {
    id: 'dm-bob',
    name: 'Bob',
    type: 'private',
    users: [currentUser, users[1]],
    messages: [
        { id: 'msg7', author: currentUser, content: 'Hey Bob, can we sync up on the project later?', timestamp: '3:00 PM' },
    ]
  },
];
