import { Pressable, Text, View } from 'react-native';
import { FadeIn } from './FadeIn';
import { colors, fonts } from '../theme/tokens';
import type { Person } from '../types';

export function ContactRow({ person, index, onPress }: { person: Person; index: number; onPress: () => void }) {
  return (
    <FadeIn delay={80 + index * 90} from={{ y: 10 }}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderStyle: 'dashed',
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <View style={{ width: 44, height: 44, borderRadius: 999, backgroundColor: colors.avatarBg, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.mono, color: colors.avatarText }}>{person.name[0]}</Text>
        </View>
        <Text style={{ flex: 1, fontFamily: fonts.serif, color: colors.ink, fontSize: 18 }}>{person.name}</Text>
        <Text style={{ color: colors.border, fontSize: 18 }}>›</Text>
      </Pressable>
    </FadeIn>
  );
}