import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Reply } from 'lucide-react-native';
import { AutoGrowInput } from './AutoGrowInput';
import { ExpandingPanel } from './ExpandingPanel';
import { colors, fonts } from '../theme/tokens';

const REPLY_MAX_LINES = 7;
const REPLY_LINE_HEIGHT = 13.5 * 1.7;

export function ReplyBar({
  open,
  onOpenChange,
  onSend,
  onGrow,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSend: (text: string) => void;
  onGrow?: () => void;
}) {
  const [draft, setDraft] = useState('');

  const send = () => {
    if (draft.trim()) {
      onSend(draft.trim());
      setDraft('');
      onOpenChange(false);
    }
  };
  const cancel = () => {
    setDraft('');
    onOpenChange(false);
  };

  return (
    <ExpandingPanel
      open={open}
      onOpenChange={onOpenChange}
      icon={<Reply size={18} strokeWidth={1.75} color={colors.bg} />}
      btnBackground={colors.accentSage}
      panelContent={
        <View>
          <AutoGrowInput
            autoFocus
            value={draft}
            onChangeText={setDraft}
            onGrow={onGrow}
            maxHeight={REPLY_MAX_LINES * REPLY_LINE_HEIGHT}
            placeholder="Write a reply..."
            placeholderTextColor={colors.mutedLight}
            style={{ fontFamily: fonts.sans, color: colors.ink, fontSize: 13.5, lineHeight: REPLY_LINE_HEIGHT }}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 16, marginTop: 4, paddingTop: 8, borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.borderSoft }}>
            <Pressable onPress={cancel}>
              <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 10 }}>Cancel</Text>
            </Pressable>
            <Pressable onPress={send}>
              <Text style={{ fontFamily: fonts.mono, color: colors.accentSage, fontSize: 10 }}>Send</Text>
            </Pressable>
          </View>
        </View>
      }
    />
  );
}