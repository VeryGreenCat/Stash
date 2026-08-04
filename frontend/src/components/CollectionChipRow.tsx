import { Pressable, ScrollView, Text } from 'react-native';
import { Check } from 'lucide-react-native';
import { colors, fonts } from '../theme/tokens';
import type { Collection } from '../types';

export function CollectionChipRow({ collections, activeIds, onToggle }: { collections: Collection[]; activeIds: string[]; onToggle: (id: string) => void }) {
  const assignable = collections.filter((c) => c.id !== 'bin');

  if (assignable.length === 0) {
    return <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 10 }}>No collections yet — make one from Collections.</Text>;
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, alignItems: 'center' }}>
      {assignable.map((c) => {
        const active = activeIds.includes(c.id);
        return (
          <Pressable
            key={c.id}
            onPress={() => onToggle(c.id)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 999,
              borderWidth: 1,
              borderColor: active ? colors.accentSage : colors.border,
              backgroundColor: active ? colors.accentSage : 'transparent',
            }}
          >
            {active && <Check size={9} strokeWidth={3} color={colors.bg} />}
            <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: active ? colors.bg : colors.mutedLight }}>{c.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}