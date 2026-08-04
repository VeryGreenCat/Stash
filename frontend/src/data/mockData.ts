import type { Person, Collection } from '../types';

export const initialPeople: Person[] = [
  {
    id: 'p1',
    name: 'Basil',
    notes: [
      { id: 'n1', author: 'me', time: '2026-07-19T12:34:00', text: 'You never do the dishes and it drives me crazy sometimes.', unread: false, collectionIds: [], replies: [] },
      {
        id: 'n2',
        author: 'me',
        time: '2026-07-19T13:12:00',
        text: 'Okay not mad anymore, the pad thai was actually really good.',
        unread: false,
        collectionIds: ['c1'],
        replies: [{ id: 'r1', author: 'them', time: '2026-07-19T13:20:00', text: "Glad you liked it. I'll take you again soon." }],
      },
      { id: 'n4', author: 'them', time: '2026-07-19T14:02:00', text: 'Picking up something for you on the way home, hang tight.', unread: true, collectionIds: [], replies: [] },
    ],
  },
  {
    id: 'p2',
    name: 'Mom',
    notes: [{ id: 'n3', author: 'me', time: '2026-07-16T21:05:00', text: 'Long day today but it ended up fine.', unread: false, collectionIds: [], replies: [] }],
  },
];

export const initialCollections: Collection[] = [
  { id: 'bin', name: 'Bin', builtin: true },
  { id: 'c1', name: 'Sweet Nothings', builtin: false },
];