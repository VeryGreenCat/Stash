import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { colors, fonts, noOutline } from '../theme/tokens';

const NAME_MAX = 24;

export function AddCollectionRow({ onCreate }: { onCreate: (name: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');

  const save = () => {
    if (name.trim()) {
      onCreate(name.trim());
      setName('');
      setEditing(false);
    }
  };
  const cancel = () => {
    setName('');
    setEditing(false);
  };

  if (!editing) {
    return (
      <Pressable onPress={() => setEditing(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16 }}>
        <View style={{ width: 16, height: 16, borderRadius: 999, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.mutedLight, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.mutedLight, fontSize: 11 }}>+</Text>
        </View>
        <Text style={{ fontFamily: fonts.serifItalic, color: colors.avatarText, fontSize: 16 }}>New collection</Text>
      </Pressable>
    );
  }

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16 }}>
      <TextInput
        autoFocus
        value={name}
        maxLength={NAME_MAX}
        onChangeText={setName}
        onBlur={() => (name.trim() ? save() : cancel())}
        onSubmitEditing={save}
        placeholder="Name this collection..."
        placeholderTextColor={colors.mutedLight}
        style={[{ flex: 1, fontFamily: fonts.serifItalic, fontStyle: 'italic', color: colors.ink, fontSize: 16, padding: 0 }, noOutline]}
      />
      <Pressable onPress={cancel}><Text style={{ fontFamily: fonts.mono, color: colors.mutedLight, fontSize: 9 }}>cancel</Text></Pressable>
      <Pressable onPress={save}><Text style={{ fontFamily: fonts.mono, color: colors.accentSage, fontSize: 9 }}>save</Text></Pressable>
    </View>
  );
}