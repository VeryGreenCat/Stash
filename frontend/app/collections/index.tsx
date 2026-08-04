import { ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStashStore } from '../../src/store/useStashStore';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { CollectionRow } from '../../src/components/CollectionRow';
import { AddCollectionRow } from '../../src/components/AddCollectionRow';
import { colors } from '../../src/theme/tokens';

export default function CollectionsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const collections = useStashStore((s) => s.collections);
  const people = useStashStore((s) => s.people);
  const addCollection = useStashStore((s) => s.addCollection);
  const renameCollection = useStashStore((s) => s.renameCollection);
  const deleteCollection = useStashStore((s) => s.deleteCollection);

  const countFor = (id: string) => people.reduce((sum, p) => sum + p.notes.filter((n) => n.collectionIds.includes(id)).length, 0);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 }}>
      <ScreenHeader title="Collections" />

      {collections.map((c, i) => (
        <CollectionRow
          key={c.id}
          collection={c}
          index={i}
          count={countFor(c.id)}
          onOpen={() => router.push(`/collections/${c.id}`)}
          onRename={(name) => renameCollection(c.id, name)}
          onDelete={() => deleteCollection(c.id)}
        />
      ))}

      <AddCollectionRow onCreate={addCollection} />
    </ScrollView>
  );
}