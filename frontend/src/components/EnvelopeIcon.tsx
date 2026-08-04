import Svg, { Rect, Path } from 'react-native-svg';

export function EnvelopeIcon({ sealed }: { sealed: boolean }) {
  if (sealed) {
    return (
      <Svg width={18} height={14} viewBox="0 0 18 14">
        <Rect x={0.5} y={0.5} width={17} height={13} rx={1.5} fill="#3A322A" fillOpacity={0.07} stroke="#3A322A" strokeWidth={1} />
        <Path d="M1 1.2L9 8L17 1.2" stroke="#3A322A" strokeWidth={1} fill="none" strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={18} height={14} viewBox="0 0 18 14">
      <Rect x={0.5} y={3.5} width={17} height={10} rx={1.5} stroke="#B0A48F" strokeWidth={1} fill="none" />
      <Path d="M1 4.2L9 10L17 4.2" stroke="#B0A48F" strokeWidth={1} fill="none" strokeLinecap="round" />
      <Rect x={4} y={0.5} width={10} height={7} rx={1} fill="#EFE7D8" stroke="#B0A48F" strokeWidth={1} />
    </Svg>
  );
}