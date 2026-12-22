import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import {
  getPrayerById,
  PRAYERS,
} from '../data/prayers';

import Text from '../components/AppText';
import { EmptyState } from '../components/ScreenState';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

export default function
PrayerDetailScreen({
  route,
}) {
  const routePrayer =
    route.params?.prayer;

  const prayerId =
    route.params?.prayerId;

  const prayer =
    routePrayer ||
    getPrayerById(prayerId) ||
    PRAYERS[0] ||
    null;

  if (!prayer) {
    return (
      <View style={styles.empty}>
        <EmptyState
          icon="book-outline"
          title="Oração não encontrada"
          message="Não foi possível localizar o texto desta oração."
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={
        styles.scrollContent
      }
      showsVerticalScrollIndicator={
        false
      }
    >
      <View style={styles.card}>
        <Text style={styles.title}>
          {prayer.title}
        </Text>

        {prayer.description ? (
          <Text
            style={
              styles.description
            }
          >
            {prayer.description}
          </Text>
        ) : null}

        <View style={styles.divider} />

        <Text
          selectable
          style={
            styles.prayerText
          }
        >
          {prayer.content}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },

  card: {
    padding: SPACING.lg,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },

  title: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 35,
    textAlign: 'center',
  },

  description: {
    marginTop: SPACING.sm,
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  divider: {
    width: 48,
    height: 3,
    alignSelf: 'center',
    marginVertical: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
  },

  prayerText: {
    color: COLORS.text,
    fontSize: 18,
    lineHeight: 30,
    textAlign: 'center',
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.background,
  },
});
