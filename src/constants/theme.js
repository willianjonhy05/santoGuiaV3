/**
 * Design tokens do Santo Guia / Missa em Teresina.
 *
 * Identidade baseada no site missaemteresina.com.br:
 * azul-noite (#0C2036), azul (#1E3A5F), dourado (#D4A72C),
 * creme (#F4F1E8) e branco. Tons derivados servem a estados,
 * bordas e superfícies.
 */

export const COLORS = {
  // Paleta principal
  primary: '#0C2036',
  primaryDark: '#071523',
  primaryLight: '#1E3A5F',
  secondary: '#1E3A5F',

  accent: '#D4A72C',
  gold: '#D4A72C',
  goldDark: '#A97F1B',
  goldSoft: '#F3E7C8',

  background: '#F4F1E8',
  surface: '#FFFFFF',
  surfaceMuted: '#EAE5D8',

  // Texto
  text: '#0C2036',
  textMuted: '#4F5D6E',
  textOnDark: '#F4F1E8',
  onPrimary: '#FFFFFF',
  onGold: '#0C2036',

  // Bordas e estados
  border: '#DDD6C6',
  borderStrong: '#C7BEAA',
  danger: '#A33A32',
  dangerSoft: '#F7E4E1',
  success: '#2E6B4F',
  successSoft: '#E3EFE8',

  // Utilidades
  overlay: 'rgba(12, 32, 54, 0.55)',
  surfaceTranslucent: 'rgba(255, 255, 255, 0.92)',
  onPrimaryMuted: 'rgba(255, 255, 255, 0.85)',
  onPrimarySoft: 'rgba(255, 255, 255, 0.18)',
  shadow: '#0C2036',
  transparent: 'transparent',
};

/** Escala de espaçamento em múltiplos de 4/8. */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 28,
  full: 999,
};

export const FONTS = {
  heading: 'PlayfairDisplay_700Bold',
  headingSemiBold: 'PlayfairDisplay_600SemiBold',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

/** Escala tipográfica consistente. */
export const TYPOGRAPHY = {
  screenTitle: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    lineHeight: 34,
    color: COLORS.text,
  },
  sectionTitle: {
    fontFamily: FONTS.headingSemiBold,
    fontSize: 20,
    lineHeight: 26,
    color: COLORS.text,
  },
  cardTitle: {
    fontFamily: FONTS.semibold,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  body: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
  bodySmall: {
    fontFamily: FONTS.body,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textMuted,
  },
  caption: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.textMuted,
  },
  label: {
    fontFamily: FONTS.semibold,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.text,
  },
  button: {
    fontFamily: FONTS.semibold,
    fontSize: 15,
    lineHeight: 20,
  },
  overline: {
    fontFamily: FONTS.semibold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
};

export const SHADOWS = {
  none: {
    shadowColor: COLORS.transparent,
    elevation: 0,
  },
  soft: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  floating: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
  },
};

/** Cores litúrgicas (conteúdo semântico da Liturgia Diária). */
export const LITURGY_COLORS = {
  Verde: '#2E6B4F',
  Vermelho: '#A33A32',
  Roxo: '#4A3B6B',
  Rosa: '#9C5A68',
  Branco: '#F4F1E8',
  Preto: '#0C2036',
};

/** Cores funcionais do mapa (marcadores e controles). */
export const MAP_COLORS = {
  tileBackground: '#EAE5D8',
  white: '#FFFFFF',
  marker: '#1E3A5F',
  markerActive: '#D4A72C',
  markerText: '#0C2036',
  markerTextMuted: '#4F5D6E',
  markerBorder: '#0C2036',
  markerShadow: 'rgba(12, 32, 54, 0.35)',
  markerShadowStrong: 'rgba(12, 32, 54, 0.5)',
  userHalo: 'rgba(30, 58, 95, 0.24)',
  overlay: 'rgba(12, 32, 54, 0.2)',
  controlBackground: 'rgba(255, 255, 255, 0.94)',
};

export const SIZES = {
  touchTarget: 44,
  buttonHeight: 48,
  inputHeight: 52,
  tabBarHeight: 68,
  iconSm: 18,
  iconMd: 22,
  iconLg: 28,
};
