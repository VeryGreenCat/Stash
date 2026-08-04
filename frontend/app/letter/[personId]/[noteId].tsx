import { useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tag } from 'lucide-react-native';
import { useStashStore } from '../../../src/store/useStashStore';
import { ScreenHeader } from '../../../src/components/ScreenHeader';
import { CollectionChipRow } from '../../../src/components/CollectionChipRow';
import { ReplyBar } from '../../../src/components/ReplyBar';
import { colors, fonts } from '../../../src/theme/tokens';

function formatFull(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}
function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export default function LetterScreen() {
  const { personId, noteId } = useLocalSearchParams<{ personId: string; noteId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const person = useStashStore((s) => s.people.find((p) => p.id === personId));
  const collections = useStashStore((s) => s.collections);
  const addReply = useStashStore((s) => s.addReply);
  const toggleBin = useStashStore((s) => s.toggleBin);
  const toggleNoteCollection = useStashStore((s) => s.toggleNoteCollection);
  const [replyOpen, setReplyOpen] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const note = person?.notes.find((n) => n.id === noteId);
  if (!person || !note) return null;

  const isMe = note.author === 'me';
  const isBinned = note.collectionIds.includes('bin');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView ref={scrollRef} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: replyOpen ? 300 : 100 }}>
        <ScreenHeader
          title={person.name}
          right={
            <Text
              onPress={() => {
                toggleBin(person.id, note.id);
                router.back();
              }}
              style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 10 }}
            >
              {isBinned ? 'restore' : 'bin'}
            </Text>
          }
        />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Tag size={12} strokeWidth={1.75} color={colors.mutedLight} />
          <CollectionChipRow collections={collections} activeIds={note.collectionIds} onToggle={(cid) => toggleNoteCollection(person.id, note.id, cid)} />
        </View>

        <View style={{ backgroundColor: colors.cardBg, borderRadius: 6, padding: 18, paddingBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 17 }}>{isMe ? 'You' : person.name}</Text>
            <Text style={{ fontFamily: fonts.mono, color: colors.muted, fontSize: 10 }}>{formatFull(note.time)}</Text>
          </View>
          <Text style={{ fontFamily: fonts.sans, color: colors.ink, fontSize: 15, lineHeight: 27 }}>{note.text}</Text>
        </View>

        {note.replies.length > 0 && (
          <View style={{ marginTop: 24, paddingHorizontal: 14, gap: 16 }}>
            <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 9, letterSpacing: 2 }}>REPLIES</Text>
            {note.replies.map((r) => (
              <View key={r.id}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: fonts.serifItalic, color: colors.inkSoft, fontSize: 14 }}>{r.author === 'me' ? 'You' : person.name}</Text>
                  <Text style={{ fontFamily: fonts.mono, color: colors.muted, fontSize: 9 }}>{formatTime(r.time)}</Text>
                </View>
                <Text style={{ fontFamily: fonts.sans, color: colors.inkSoft, fontSize: 13.5, lineHeight: 23 }}>{r.text}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <ReplyBar
        open={replyOpen}
        onOpenChange={setReplyOpen}
        onSend={(text) => addReply(person.id, note.id, text)}
        onGrow={() => scrollRef.current?.scrollToEnd({ animated: true })}
      />
    </View>
  );
}