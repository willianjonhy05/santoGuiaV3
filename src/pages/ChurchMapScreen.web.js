import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  FlatList,
  Linking,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import ChurchMapCard from '../components/ChurchMapCard';
import Text from '../components/AppText';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../components/ScreenState';

import {
  buildChurchMapsUrl,
  ChurchMapApiError,
  getChurchesForMap,
} from '../services/ChurchMap';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

export default function ChurchMapScreen() {
  const [churches, setChurches] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  const loadChurches = useCallback(
    async ({
      signal,
    } = {}) => {
      setLoading(true);
      setError(null);

      try {
        const response =
          await getChurchesForMap({
            signal,
          });

        setChurches(
          response.churches
        );
      } catch (requestError) {
        if (
          requestError?.name ===
          'AbortError'
        ) {
          return;
        }

        setError(
          requestError instanceof
          ChurchMapApiError
            ? requestError.message
            : 'Não foi possível carregar as igrejas.'
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const controller =
      new AbortController();

    loadChurches({
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [loadChurches]);

  async function openDirections(
    church
  ) {
    const url =
      buildChurchMapsUrl(church);

    if (url) {
      await Linking.openURL(url);
    }
  }

  if (
    loading &&
    churches.length === 0
  ) {
    return (
      <View style={styles.stateContainer}>
        <LoadingState
          label="Carregando igrejas..."
          cards={3}
        />
      </View>
    );
  }

  if (
    error &&
    churches.length === 0
  ) {
    return (
      <View style={styles.stateContainer}>
        <ErrorState
          icon="map-outline"
          title="Não foi possível carregar"
          message={error}
          onRetry={() => loadChurches()}
        />
      </View>
    );
  }

  return (
    <FlatList
      data={churches}
      keyExtractor={(item) =>
        String(item.id)
      }
      renderItem={({ item }) => (
        <ChurchMapCard
          church={item}
          onOpenDirections={() =>
            openDirections(item)
          }
          style={styles.churchCard}
        />
      )}
      contentContainerStyle={[
        styles.content,
        churches.length === 0 &&
          styles.emptyContent,
      ]}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>
            Mapa de Igrejas
          </Text>

          <Text style={styles.subtitle}>
            Encontre igrejas e abra a
            localização diretamente no
            Google Maps.
          </Text>

          <View style={styles.webNotice}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color={COLORS.primary}
            />

            <Text
              style={
                styles.webNoticeText
              }
            >
              O mapa interativo está
              disponível no aplicativo
              Android e iOS.
            </Text>
          </View>
        </View>
      }
      ListEmptyComponent={
        <EmptyState
          icon="map-outline"
          title="Nenhuma igreja encontrada"
          message="Ainda não há igrejas cadastradas para exibir no mapa."
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    backgroundColor: COLORS.background,
  },

  emptyContent: {
    flexGrow: 1,
  },

  header: {
    marginBottom: SPACING.lg,
  },

  title: {
    ...TYPOGRAPHY.screenTitle,
  },

  subtitle: {
    marginTop: SPACING.sm,
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },

  webNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    ...SHADOWS.soft,
  },

  webNoticeText: {
    flex: 1,
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },

  churchCard: {
    width: '100%',
    marginBottom: SPACING.sm,
  },

  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
});
