import { Pressable, Text, View } from 'react-native';
import { FadeIn } from './FadeIn';
import { EnvelopeIcon } from './EnvelopeIcon';
import { colors, fonts } from '../theme/tokens';
import type { Note } from '../types';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function EnvelopeRow({
  note,
  index,
  personName,
  labelOverride,
  muted,
  onPress,
  onToggleBin,
}: {
  note: Note;
  index: number;
  personName: string;
  labelOverride?: string;
  muted?: boolean;
  onPress: () => void;
  onToggleBin: () => void;
}) {
  const isMe = note.author === 'me';
  const isBinned = note.collectionIds.includes('bin');
  const label = labelOverride ?? (isMe ? 'You' : personName);

  return (
    <FadeIn delay={80 + index * 80} from={{ y: 14 }} duration={560}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          marginBottom: 12,
          borderRadius: 6,
          backgroundColor: muted ? colors.rowBgMuted : colors.rowBg,
          opacity: muted ? 0.8 : 1,
        }}
      >
        <Pressable onPress={onPress} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <EnvelopeIcon sealed={note.unread} />
          <Text style={{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 16 }}>{label}</Text>
          <Text style={{ fontFamily: fonts.mono, color: colors.muted, fontSize: 10, marginLeft: 'auto' }}>{formatTime(note.time)}</Text>
        </Pressable>
        <Pressable onPress={onToggleBin} hitSlop={8}>
          <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 9 }}>{isBinned ? 'restore' : 'bin'}</Text>
        </Pressable>
      </View>
    </FadeIn>
  );
}