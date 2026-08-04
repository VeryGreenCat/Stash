import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { easing, useNativeDriverOK, colors, fabShadow, panelShadow } from '../theme/tokens';

export function ExpandingPanel({
  open,
  onOpenChange,
  icon,
  btnBackground,
  panelContent,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  icon: React.ReactNode;
  btnBackground: string;
  panelContent: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const [panelMounted, setPanelMounted] = useState(open);
  const panelProgress = useRef(new Animated.Value(0)).current;
  const btnProgress = useRef(new Animated.Value(open ? 0 : 1)).current;

  useEffect(() => {
    if (open) {
      setPanelMounted(true);
      Animated.timing(panelProgress, { toValue: 1, duration: 520, easing: easing.out, useNativeDriver: useNativeDriverOK }).start();
    } else {
      Animated.timing(panelProgress, { toValue: 0, duration: 260, easing: easing.in, useNativeDriver: useNativeDriverOK }).start(() => setPanelMounted(false));
    }
  }, [open]);

  useEffect(() => {
    if (!panelMounted) {
      btnProgress.setValue(0);
      Animated.timing(btnProgress, { toValue: 1, duration: 400, easing: easing.out, useNativeDriver: useNativeDriverOK }).start();
    }
  }, [panelMounted]);

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: 20,
        paddingBottom: Math.max(insets.bottom, 16) + 8,
        pointerEvents: 'box-none',
      }}
    >
      <View style={{ alignItems: 'flex-end' }}>
        {!panelMounted ? (
          <Animated.View style={{ opacity: btnProgress, transform: [{ scale: btnProgress.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }] }}>
            <Pressable
              onPress={() => onOpenChange(true)}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                backgroundColor: btnBackground,
                alignItems: 'center',
                justifyContent: 'center',
                ...fabShadow,
              }}
            >
              {icon}
            </Pressable>
          </Animated.View>
        ) : (
          <Animated.View
            style={{
              width: '100%',
              borderRadius: 10,
              backgroundColor: colors.cardBg,
              padding: 14,
              opacity: panelProgress,
              ...panelShadow,
              transform: [
                { translateY: panelProgress.interpolate({ inputRange: [0, 1], outputRange: [26, 0] }) },
                { scale: panelProgress.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) },
              ],
            }}
          >
            {panelContent}
          </Animated.View>
        )}
      </View>
    </View>
  );
}