import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import Text from './AppText';

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
}) {
  const isSecondary = variant === 'secondary';
  const isAccent = variant === 'accent' || variant === 'gold';

  const spinnerColor = isSecondary
    ? COLORS.primary
    : isAccent
      ? COLORS.onGold
      : COLORS.onPrimary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        isSecondary
          ? styles.secondaryButton
          : isAccent
            ? styles.accentButton
            : styles.primaryButton,
        pressed && styles.pressed,
        (disabled || loading) && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <Text
          style={[
            styles.text,
            isSecondary
              ? styles.secondaryText
              : isAccent
                ? styles.accentText
                : styles.primaryText,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: SIZES.buttonHeight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    ...SHADOWS.soft,
  },
  accentButton: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
    ...SHADOWS.soft,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderStrong,
  },
  text: {
    ...TYPOGRAPHY.button,
  },
  primaryText: {
    color: COLORS.onPrimary,
  },
  accentText: {
    color: COLORS.onGold,
  },
  secondaryText: {
    color: COLORS.primary,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
