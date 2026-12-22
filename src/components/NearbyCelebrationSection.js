import { StyleSheet, View } from 'react-native';

import SectionTitle from './SectionTitle';
import NextMassItem from './NextMassItem';
import {
  EmptyState,
  ErrorState,
  InlineLoading,
} from './ScreenState';

import { SPACING } from '../constants/theme';

export default function NearbyCelebrationSection({
  title,
  actionLabel,
  onActionPress,
  celebrations,
  loading,
  error,
  onRetry,
  onCelebrationPress,
  limit = 3,
}) {
  const visibleCelebrations =
    Array.isArray(celebrations)
      ? celebrations.slice(0, limit)
      : [];

  return (
    <View style={styles.section}>
      <SectionTitle
        title={title}
        actionLabel={actionLabel}
        onActionPress={onActionPress}
      />

      {loading ? (
        <InlineLoading label="Buscando celebrações próximas..." />
      ) : null}

      {!loading && error ? (
        <ErrorState
          compact
          title="Não foi possível carregar"
          message={error}
          onRetry={onRetry}
        />
      ) : null}

      {!loading && !error && visibleCelebrations.length === 0 ? (
        <EmptyState
          compact
          icon="calendar-outline"
          title="Nenhuma celebração próxima"
          message="Não encontramos celebrações próximas de você neste momento."
        />
      ) : null}

      {!loading &&
        !error &&
        visibleCelebrations.map((celebration) => (
          <NextMassItem
            key={String(celebration.id)}
            celebration={celebration}
            onPress={() =>
              onCelebrationPress(celebration)
            }
          />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: SPACING.lg,
  },
});
