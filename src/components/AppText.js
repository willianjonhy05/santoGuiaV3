import { StyleSheet, Text as RNText } from 'react-native';
import { FONTS } from '../constants/theme';

function numericWeight(weight) {
  if (typeof weight === 'number') {
    return weight;
  }

  if (weight === 'bold') {
    return 700;
  }

  if (weight === '600') {
    return 600;
  }

  if (weight === '700') {
    return 700;
  }

  if (weight === '800' || weight === '900') {
    return 800;
  }

  const parsed = Number(weight);

  return Number.isFinite(parsed) ? parsed : 400;
}

function resolveFontFamily(weight, fontSize) {
  const numeric = numericWeight(weight);
  const size = Number(fontSize) || 14;
  const isHeading = size >= 21 || (size >= 16 && numeric >= 700);

  if (isHeading) {
    return numeric >= 700 ? FONTS.heading : FONTS.headingSemiBold;
  }

  if (numeric >= 700 || numeric === 800) {
    return FONTS.bold;
  }

  if (numeric >= 600) {
    return FONTS.semibold;
  }

  if (numeric >= 500) {
    return FONTS.medium;
  }

  return FONTS.body;
}

/**
 * Texto padronizado do app.
 *
 * Aplica automaticamente a família tipográfica do tema (Playfair Display
 * para títulos e Inter para corpo) respeitando pesos e tamanhos definidos
 * em cada tela.
 */
export default function AppText({ style, ...props }) {
  const flat = StyleSheet.flatten(style) || {};
  const { fontWeight, fontFamily, ...rest } = flat;
  const resolvedFamily =
    fontFamily || resolveFontFamily(fontWeight, rest.fontSize);

  return (
    <RNText
      {...props}
      style={[rest, { fontFamily: resolvedFamily }]}
    />
  );
}
