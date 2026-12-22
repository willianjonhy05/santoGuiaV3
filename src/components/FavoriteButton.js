import { Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
} from '../constants/theme';

export default function FavoriteButton({ isFavorite, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isFavorite
          ? 'Remover dos favoritos'
          : 'Adicionar aos favoritos'
      }
      accessibilityState={{ selected: Boolean(isFavorite) }}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={isFavorite ? 'heart' : 'heart-outline'}
        size={22}
        color={isFavorite ? COLORS.danger : COLORS.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: SIZES.touchTarget,
    height: SIZES.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.soft,
  },
  pressed: {
    opacity: 0.75,
  },
});
