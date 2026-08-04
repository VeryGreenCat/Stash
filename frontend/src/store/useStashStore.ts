import { create } from 'zustand';
import { initialPeople, initialCollections } from '../data/mockData';
import type { Person, Collection } from '../types';

type State = {
  people: Person[];
  collections: Collection[];
  addNote: (personId: string, text: string, time?: string) => void;
  addReply: (personId: string, noteId: string, text: string) => void;
  markRead: (personId: string, noteId: string) => void;
  toggleNoteCollection: (personId: string, noteId: string, collectionId: string) => void;
  toggleBin: (personId: string, noteId: string) => void;
  addCollection: (name: string) => void;
  renameCollection: (id: string, name: string) => void;
  deleteCollection: (id: string) => void;
};

export const useStashStore = create<State>((set, get) => ({
  people: initialPeople,
  collections: initialCollections,

  addNote: (personId, text, time) =>
    set((s) => ({
      people: s.people.map((p) =>
        p.id === personId
          ? { ...p, notes: [...p.notes, { id: 'n' + Date.now(), author: 'me', time: time ?? new Date().toISOString(), text, unread: false, collectionIds: [], replies: [] }] }
          : p
      ),
    })),

  addReply: (personId, noteId, text) =>
    set((s) => ({
      people: s.people.map((p) =>
        p.id === personId
          ? { ...p, notes: p.notes.map((n) => (n.id === noteId ? { ...n, replies: [...n.replies, { id: 'r' + Date.now(), author: 'me', time: new Date().toISOString(), text }] } : n)) }
          : p
      ),
    })),

  markRead: (personId, noteId) =>
    set((s) => ({
      people: s.people.map((p) => (p.id === personId ? { ...p, notes: p.notes.map((n) => (n.id === noteId ? { ...n, unread: false } : n)) } : p)),
    })),

  toggleNoteCollection: (personId, noteId, collectionId) =>
    set((s) => ({
      people: s.people.map((p) =>
        p.id === personId
          ? {
            ...p,
            notes: p.notes.map((n) =>
              n.id === noteId
                ? { ...n, collectionIds: n.collectionIds.includes(collectionId) ? n.collectionIds.filter((id) => id !== collectionId) : [...n.collectionIds, collectionId] }
                : n
            ),
          }
          : p
      ),
    })),

  toggleBin: (personId, noteId) => get().toggleNoteCollection(personId, noteId, 'bin'),

  addCollection: (name) => set((s) => ({ collections: [...s.collections, { id: 'col' + Date.now(), name, builtin: false }] })),

  renameCollection: (id, name) => set((s) => ({ collections: s.collections.map((c) => (c.id === id ? { ...c, name } : c)) })),

  deleteCollection: (id) =>
    set((s) => ({
      collections: s.collections.filter((c) => c.id !== id),
      people: s.people.map((p) => ({ ...p, notes: p.notes.map((n) => ({ ...n, collectionIds: n.collectionIds.filter((cid) => cid !== id) })) })),
    })),
}));