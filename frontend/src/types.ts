export type ReplyMsg = { id: string; author: 'me' | 'them'; time: string; text: string };

export type Note = {
  id: string;
  author: 'me' | 'them';
  time: string;
  text: string;
  unread: boolean;
  collectionIds: string[];
  replies: ReplyMsg[];
};

export type Person = { id: string; name: string; notes: Note[] };
export type Collection = { id: string; name: string; builtin: boolean };