import { Pressable, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tag } from 'lucide-react-native';
import { useStashStore } from '../src/store/useStashStore';
import { ContactRow } from '../src/components/ContactRow';
import { FadeIn } from '../src/components/FadeIn';
import { colors, fonts } from '../src/theme/tokens';

export default function ContactListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const people = useStashStore((s) => s.people);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 24, paddingBottom: insets.bottom + 40 }}>
      <FadeIn from={{ y: -6 }} duration={700}>
        <View style={{ marginBottom: 40 }}>
          <Text style={{ textAlign: 'center', fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 24, letterSpacing: 1 }}>stash</Text>
          <Pressable onPress={() => router.push('/collections')} style={{ position: 'absolute', right: 0, top: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Tag size={12} strokeWidth={1.75} color={colors.mutedLight} />
            <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 10 }}>Collections</Text>
          </Pressable>
        </View>
      </FadeIn>

      {people.map((p, i) => (
        <ContactRow key={p.id} person={p} index={i} onPress={() => router.push(`/thread/${p.id}`)} />
      ))}
    </ScrollView>
  );
}