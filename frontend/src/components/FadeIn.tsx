import { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';
import { easing, useNativeDriverOK } from '../theme/tokens';

type Props = {
  delay?: number;
  duration?: number;
  from?: { x?: number; y?: number };
  style?: ViewStyle | ViewStyle[];
  children: React.ReactNode;
};

export function FadeIn({ delay = 0, duration = 640, from = { y: 10 }, style, children }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.timing(progress, { toValue: 1, duration, delay, easing: easing.out, useNativeDriver: useNativeDriverOK });
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [from.x ?? 0, 0] }) },
            { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [from.y ?? 0, 0] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}