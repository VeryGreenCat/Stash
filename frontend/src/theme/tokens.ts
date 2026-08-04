import { Easing, Platform } from 'react-native';

export const colors = {
  bg: '#EFE7D8',
  cardBg: '#F7F1E4',
  rowBg: '#F1E9DA',
  rowBgMuted: '#EAE2D0',
  ink: '#3A322A',
  inkSoft: '#5C5245',
  border: '#C9BEA6',
  borderSoft: '#DCD1B8',
  muted: '#A99C87',
  mutedLight: '#B0A48F',
  accentSage: '#7C8465',
  avatarBg: '#E4DAC5',
  avatarText: '#6B5F4E',
};

export const fonts = {
  serifItalic: 'CormorantGaramond_500Medium_Italic',
  serif: 'CormorantGaramond_400Regular',
  sans: 'Sarabun_300Light',
  mono: 'CourierPrime_400Regular',
};

export const easing = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.4, 0, 1, 1),
};

// The native Animated driver doesn't exist on web — Animated silently falls
// back to JS-driven animation there and logs a warning every time. Gating
// useNativeDriver on platform avoids the warning; native platforms still get
// the (better-performing) native driver as before.
export const useNativeDriverOK = Platform.OS !== 'web';

// react-native-web renders a default browser focus ring on TextInput. This
// removes it; only applies on web, native TextInputs are unaffected.
export const noOutline = Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {};

export const cardShadow = Platform.select({
  web: { boxShadow: '0 3px 12px rgba(58,50,42,0.06)' } as any,
  default: {
    shadowColor: '#3A322A',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
});

export const panelShadow = Platform.select({
  web: { boxShadow: '0 4px 16px rgba(58,50,42,0.1)' } as any,
  default: {
    shadowColor: '#3A322A',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
});

export const fabShadow = Platform.select({
  web: { boxShadow: '0 3px 10px rgba(58,50,42,0.22)' } as any,
  default: {
    shadowColor: '#3A322A',
    shadowOpacity: 0.22,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
});