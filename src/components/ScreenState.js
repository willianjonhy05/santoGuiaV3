import { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

/** Bloco ósseo animado usado nos estados de carregamento. */
export function SkeletonBlock({ width = '100%', height = 16, radius = RADIUS.sm, style }) {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.9,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();

    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: COLORS.surfaceMuted,
          opacity,
        },
        style,
      ]}
    />
  );
}

export function LoadingState({ label = 'Carregando...', cards = 3 }) {
  return (
    <View
      style={styles.loadingContainer}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      {Array.from({ length: cards }).map((_, index) => (
        <View key={index} style={styles.skeletonCard}>
          <SkeletonBlock width="42%" height={12} />
          <SkeletonBlock width="78%" height={20} style={styles.skeletonGap} />
          <SkeletonBlock width="60%" height={14} style={styles.skeletonGapSmall} />
        </View>
      ))}
      <View style={styles.loadingLabelRow}>
        <ActivityIndicator color={COLORS.primary} size="small" />
        <Text style={styles.loadingLabel}>{label}</Text>
      </View>
    </View>
  );
}

export function InlineLoading({ label = 'Carregando...' }) {
  return (
    <View
      style={styles.inlineLoading}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
    >
      <ActivityIndicator color={COLORS.primary} size="small" />
      <Text style={styles.loadingLabel}>{label}</Text>
    </View>
  );
}

export function EmptyState({
  icon = 'book-outline',
  title = 'Nada por aqui',
  message = 'Não encontramos informações para exibir.',
  actionLabel,
  onActionPress,
  compact = false,
}) {
  return (
    <View style={[styles.stateCard, compact && styles.stateCardCompact]}>
      <View style={styles.stateIcon}>
        <Ionicons name={icon} size={26} color={COLORS.primaryLight} />
      </View>
      <Text style={styles.stateTitle}>{title}</Text>
      {message ? <Text style={styles.stateMessage}>{message}</Text> : null}
      {actionLabel && onActionPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onActionPress}
          style={({ pressed }) => [
            styles.stateButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.stateButtonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ErrorState({
  icon = 'cloud-offline-outline',
  title = 'Algo deu errado',
  message = 'Não foi possível carregar as informações. Verifique sua conexão e tente novamente.',
  retryLabel = 'Tentar novamente',
  onRetry,
  compact = false,
}) {
  return (
    <View
      style={[styles.stateCard, compact && styles.stateCardCompact]}
      accessibilityRole="alert"
    >
      <View style={[styles.stateIcon, styles.errorIcon]}>
        <Ionicons name={icon} size={26} color={COLORS.danger} />
      </View>
      <Text style={styles.stateTitle}>{title}</Text>
      {message ? <Text style={styles.stateMessage}>{message}</Text> : null}
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
          onPress={onRetry}
          style={({ pressed }) => [
            styles.stateButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="refresh-outline"
            size={16}
            color={COLORS.onPrimary}
          />
          <Text style={styles.stateButtonText}>{retryLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  skeletonCard: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.soft,
  },
  skeletonGap: {
    marginTop: SPACING.sm,
  },
  skeletonGapSmall: {
    marginTop: SPACING.xs,
  },
  loadingLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
  },
  inlineLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.lg,
  },
  loadingLabel: {
    ...TYPOGRAPHY.caption,
  },
  stateCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    marginVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    ...SHADOWS.soft,
  },
  stateCardCompact: {
    paddingVertical: SPACING.lg,
  },
  stateIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    marginBottom: SPACING.sm,
  },
  errorIcon: {
    backgroundColor: COLORS.dangerSoft,
  },
  stateTitle: {
    ...TYPOGRAPHY.sectionTitle,
    fontSize: 18,
    textAlign: 'center',
  },
  stateMessage: {
    ...TYPOGRAPHY.bodySmall,
    marginTop: SPACING.xs,
    maxWidth: 320,
    textAlign: 'center',
  },
  stateButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
  stateButtonText: {
    ...TYPOGRAPHY.button,
    fontSize: 14,
    color: COLORS.onPrimary,
  },
  pressed: {
    opacity: 0.8,
  },
});
