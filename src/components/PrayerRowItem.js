import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons
  from '@expo/vector-icons/Ionicons';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
} from '../constants/theme';
import Text from './AppText';


export default function PrayerRowItem({
  prayer,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        `Abrir oração ${prayer.title}`
      }
      style={({ pressed }) => [
        styles.row,

        pressed &&
          styles.pressed,
      ]}
    >
      <View style={styles.iconBox}>
        <Ionicons
          name="book-outline"
          size={22}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.content}>
        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {prayer.title}
        </Text>

        {prayer.description ? (
          <Text
            style={
              styles.description
            }
            numberOfLines={1}
          >
            {prayer.description}
          </Text>
        ) : null}
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={COLORS.textMuted}
      />
    </Pressable>
  );
}


const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal:
      SPACING.md,

    marginBottom:
      SPACING.sm,

    padding:
      SPACING.md,

    borderRadius:
      RADIUS.md,

    backgroundColor:
      COLORS.surface,

    borderWidth: 1,
    borderColor:
      COLORS.border,
    ...SHADOWS.soft,
  },

  iconBox: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.full,
    backgroundColor:
      COLORS.goldSoft,
  },

  content: {
    flex: 1,
    marginHorizontal:
      SPACING.md,
  },

  title: {
    color:
      COLORS.text,

    fontSize: 16,
    fontWeight: '800',
  },

  description: {
    marginTop:
      SPACING.xs,

    color:
      COLORS.textMuted,

    fontSize: 13,
  },

  pressed: {
    opacity: 0.7,
  },
});