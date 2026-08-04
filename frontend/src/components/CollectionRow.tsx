import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { FadeIn } from './FadeIn';
import { colors, fonts, noOutline } from '../theme/tokens';
import type { Collection } from '../types';

const NAME_MAX = 24;

export function CollectionRow({
  collection,
  index,
  count,
  onOpen,
  onRename,
  onDelete,
}: {
  collection: Collection;
  index: number;
  count: number;
  onOpen: () => void;
  onRename: (name: string) => void;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(collection.name);

  const commit = () => {
    if (name.trim()) onRename(name.trim());
    else setName(collection.name);
    setEditing(false);
  };

  return (
    <FadeIn delay={80 + index * 90} from={{ y: 10 }}>
      <Pressable
        onPress={() => !editing && onOpen()}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16, borderBottomWidth: 1, borderStyle: 'dashed', borderColor: colors.border }}
      >
        <View style={{ flex: 1 }}>
          {editing ? (
            <TextInput
              autoFocus
              value={name}
              maxLength={NAME_MAX}
              onChangeText={setName}
              onBlur={commit}
              onSubmitEditing={commit}
              style={[{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 18, padding: 0 }, noOutline]}
            />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12 }}>
              <Text style={{ fontFamily: fonts.serifItalic, color: colors.ink, fontSize: 18 }}>{collection.name}</Text>
              <Text style={{ fontFamily: fonts.mono, color: colors.muted, fontSize: 10 }}>{count}</Text>
            </View>
          )}
          {!collection.builtin && !editing && (
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 6 }}>
              <Pressable onPress={() => setEditing(true)}>
                <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 9 }}>rename</Text>
              </Pressable>
              <Pressable onPress={onDelete}>
                <Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 9 }}>delete</Text>
              </Pressable>
            </View>
          )}
        </View>
        {!editing && <Text style={{ color: colors.border, fontSize: 18 }}>›</Text>}
      </Pressable>
    </FadeIn>
  );
}