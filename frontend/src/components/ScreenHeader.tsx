import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { FadeIn } from './FadeIn';
import { colors, fonts } from '../theme/tokens';

export function ScreenHeader({ title, right }: { title: string; right?: React.ReactNode }) {
  const router = useRouter();
  return (
    <FadeIn delay={120} from={{ y: -6 }} duration={500}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Text style={{ color: colors.muted, fontSize: 22 }}>‹</Text>
        </Pressable>
        <Text style={{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 24 }}>{title}</Text>
        {right ? <View style={{ marginLeft: 'auto' }}>{right}</View> : null}
      </View>
    </FadeIn>
  );
}