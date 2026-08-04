import { ScrollView, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStashStore } from '../../src/store/useStashStore';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { EnvelopeRow } from '../../src/components/EnvelopeRow';
import { colors, fonts } from '../../src/theme/tokens';

export default function CollectionViewScreen() {
  const { collectionId } = useLocalSearchParams<{ collectionId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const collection = useStashStore((s) => s.collections.find((c) => c.id === collectionId));
  const people = useStashStore((s) => s.people);
  const markRead = useStashStore((s) => s.markRead);
  const toggleBin = useStashStore((s) => s.toggleBin);

  if (!collection) return null;

  const rows: { note: any; personId: string; personName: string }[] = [];
  people.forEach((p) => p.notes.forEach((n) => n.collectionIds.includes(collection.id) && rows.push({ note: n, personId: p.id, personName: p.name })));
  rows.sort((a, b) => new Date(b.note.time).getTime() - new Date(a.note.time).getTime());

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 }}>
      <ScreenHeader title={collection.name} />

      {rows.length === 0 && <Text style={{ fontFamily: fonts.sans, color: colors.muted, fontSize: 13, fontStyle: 'italic' }}>Nothing here yet.</Text>}

      {rows.map(({ note, personId, personName }, i) => (
        <EnvelopeRow
          key={note.id}
          note={note}
          index={i}
          personName={personName}
          labelOverride={personName}
          onPress={() => {
            if (note.unread) markRead(personId, note.id);
            router.push(`/letter/${personId}/${note.id}`);
          }}
          onToggleBin={() => toggleBin(personId, note.id)}
        />
      ))}
    </ScrollView>
  );
}