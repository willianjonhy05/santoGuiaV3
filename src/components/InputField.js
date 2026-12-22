import { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import {
  COLORS,
  RADIUS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import Text from './AppText';

const InputField = forwardRef(function InputField(
  { label, error, style, onFocus, onBlur, ...inputProps },
  ref
) {
  const [focused, setFocused] = useState(false);

  function handleFocus(event) {
    setFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event) {
    setFocused(false);
    onBlur?.(event);
  }

  return (
    <View style={styles.group}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        ref={ref}
        placeholderTextColor={COLORS.textMuted}
        style={[
          styles.input,
          focused && styles.inputFocused,
          error ? styles.inputError : null,
          style,
        ]}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...inputProps}
      />
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
});

export default InputField;

const styles = StyleSheet.create({
  group: {
    marginBottom: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.label,
    marginBottom: SPACING.sm,
  },
  input: {
    minHeight: SIZES.inputHeight,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    fontFamily: TYPOGRAPHY.body.fontFamily,
    fontSize: 15,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  error: {
    marginTop: SPACING.xs,
    color: COLORS.danger,
    fontSize: 12,
    lineHeight: 16,
  },
});
