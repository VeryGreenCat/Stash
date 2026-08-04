import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStashStore } from '../../src/store/useStashStore';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { EnvelopeRow } from '../../src/components/EnvelopeRow';
import { colors, fonts } from '../../src/theme/tokens';

export default function ThreadScreen() {
  const { personId } = useLocalSearchParams<{ personId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const person = useStashStore((s) => s.people.find((p) => p.id === personId));
  const markRead = useStashStore((s) => s.markRead);
  const toggleBin = useStashStore((s) => s.toggleBin);
  const [tab, setTab] = useState<'inbox' | 'bin'>('inbox');

  if (!person) return null;

  const inbox = person.notes.filter((n) => !n.collectionIds.includes('bin'));
  const binned = person.notes.filter((n) => n.collectionIds.includes('bin'));
  const shown = tab === 'inbox' ? inbox : binned;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: 120 }}>
        <ScreenHeader title={person.name} />

        <View style={{ flexDirection: 'row', gap: 20, marginBottom: 20 }}>
          {[
            { key: 'inbox' as const, label: 'Letters' },
            { key: 'bin' as const, label: `Bin${binned.length ? ` (${binned.length})` : ''}` },
          ].map((tabItem) => (
            <Pressable key={tabItem.key} onPress={() => setTab(tabItem.key)}>
              <Text
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 10,
                  color: tab === tabItem.key ? colors.ink : colors.mutedLight,
                  paddingBottom: 4,
                  borderBottomWidth: 1,
                  borderColor: tab === tabItem.key ? colors.accentSage : 'transparent',
                }}
              >
                {tabItem.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {shown.length === 0 && tab === 'bin' && (
          <Text style={{ fontFamily: fonts.sans, color: colors.muted, fontSize: 13, fontStyle: 'italic' }}>Nothing tucked away here.</Text>
        )}

        {shown.map((n, i) => (
          <EnvelopeRow
            key={n.id}
            note={n}
            index={i}
            personName={person.name}
            muted={tab === 'bin'}
            onPress={() => {
              if (n.unread) markRead(person.id, n.id);
              router.push(`/letter/${person.id}/${n.id}`);
            }}
            onToggleBin={() => toggleBin(person.id, n.id)}
          />
        ))}
      </ScrollView>

      <View style={{ position: 'absolute', right: 20, bottom: Math.max(insets.bottom, 16) + 8 }}>
        <Pressable
          onPress={() => router.push(`/compose/${person.id}`)}
          style={{ width: 48, height: 48, borderRadius: 999, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: colors.bg, fontSize: 22, marginTop: -2 }}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}