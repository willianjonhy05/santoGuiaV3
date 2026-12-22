import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar...',
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        focused && styles.containerFocused,
      ]}
    >
      <Ionicons
        name="search-outline"
        size={20}
        color={focused ? COLORS.primary : COLORS.textMuted}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText?.('')}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
          hitSlop={8}
          style={styles.clearButton}
        >
          <Ionicons
            name="close-circle"
            size={20}
            color={COLORS.textMuted}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: SIZES.inputHeight,
    marginVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.soft,
  },
  containerFocused: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  input: {
    flex: 1,
    minHeight: SIZES.touchTarget,
    marginLeft: SPACING.sm,
    color: COLORS.text,
    fontFamily: TYPOGRAPHY.body.fontFamily,
    fontSize: 15,
    paddingVertical: 0,
  },
  clearButton: {
    width: SIZES.touchTarget,
    height: SIZES.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -SPACING.sm,
  },
});
