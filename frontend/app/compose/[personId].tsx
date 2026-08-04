import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStashStore } from '../../src/store/useStashStore';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { AutoGrowInput } from '../../src/components/AutoGrowInput';
import { colors, fonts } from '../../src/theme/tokens';

export default function ComposeScreen() {
  const { personId } = useLocalSearchParams<{ personId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const person = useStashStore((s) => s.people.find((p) => p.id === personId));
  const addNote = useStashStore((s) => s.addNote);
  const [draft, setDraft] = useState('');
  const [draftTime] = useState(() => new Date().toISOString());

  if (!person) return null;

  const save = () => {
    if (draft.trim()) {
      addNote(person.id, draft.trim(), draftTime);
      router.back();
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 }}>
      <ScreenHeader title={person.name} />

      <View style={{ backgroundColor: colors.cardBg, borderRadius: 6, padding: 18, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text style={{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 17 }}>You</Text>
          <Text style={{ fontFamily: fonts.mono, color: colors.muted, fontSize: 10 }}>{new Date(draftTime).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</Text>
        </View>

        <AutoGrowInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Spill it..."
          placeholderTextColor={colors.mutedLight}
          minHeight={140}
          autoFocus
          style={{ fontFamily: fonts.sans, color: colors.ink, fontSize: 15, lineHeight: 27 }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 16, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.borderSoft }}>
          <Pressable onPress={() => router.back()}><Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 11 }}>Cancel</Text></Pressable>
          <Pressable onPress={save}><Text style={{ fontFamily: fonts.mono, color: colors.accentSage, fontSize: 11 }}>Save</Text></Pressable>
        </View>
      </View>
    </ScrollView>
  );
}