import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
import Text from './AppText';

export default function SectionTitle({
  title,
  actionLabel,
  onActionPress,
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onActionPress}
          hitSlop={8}
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.sectionTitle,
    flex: 1,
  },
  actionButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    marginRight: -SPACING.sm,
  },
  action: {
    ...TYPOGRAPHY.label,
    color: COLORS.primaryLight,
  },
  pressed: {
    opacity: 0.65,
  },
});
