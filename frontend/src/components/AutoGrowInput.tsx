import { useState } from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { noOutline } from '../theme/tokens';

type Props = TextInputProps & { maxHeight?: number; minHeight?: number; onGrow?: (h: number) => void };

export function AutoGrowInput({ maxHeight, minHeight = 20, onGrow, style, ...props }: Props) {
  const [height, setHeight] = useState(minHeight);

  return (
    <TextInput
      multiline
      scrollEnabled={maxHeight ? height >= maxHeight : false}
      onContentSizeChange={(e) => {
        const next = Math.max(minHeight, e.nativeEvent.contentSize.height);
        setHeight(maxHeight ? Math.min(next, maxHeight) : next);
        onGrow?.(next);
      }}
      style={[style, { height, textAlignVertical: 'top', padding: 0 }, noOutline]}
      {...props}
    />
  );
}