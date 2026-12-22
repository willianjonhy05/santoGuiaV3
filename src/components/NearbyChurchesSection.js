import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import * as Location from 'expo-location';

import SectionTitle from './SectionTitle';
import ChurchCardMini from './ChurchCardMini';
import {
  EmptyState,
  ErrorState,
  InlineLoading,
} from './ScreenState';

import { useFavorites } from '../contexts/FavoritesContext';

import {
  ChurchApiError,
  getNearbyChurches,
} from '../services/ChurchApi';

import { SPACING } from '../constants/theme';

export default function NearbyChurchesSection({
  onOpenChurch,
  onSeeAll,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const [churches, setChurches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissionDenied, setPermissionDenied] =
    useState(false);

  const loadChurches = useCallback(
    async ({ signal, ignoreCache = false } = {}) => {
      setLoading(true);
      setError(null);
      setPermissionDenied(false);

      try {
        const permission =
          await Location.requestForegroundPermissionsAsync();

        if (permission.status !== 'granted') {
          setPermissionDenied(true);
          return;
        }

        let position =
          await Location.getLastKnownPositionAsync({
            maxAge: 60 * 1000,
            requiredAccuracy: 1000,
          });

        if (!position) {
          position = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
        }

        const response = await getNearbyChurches({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          ignoreCache,
          signal,
        });

        setChurches(response.igrejas);
      } catch (requestError) {
        if (requestError?.name === 'AbortError') {
          return;
        }

        console.error(
          'Erro ao carregar igrejas próximas:',
          requestError
        );

        setError(
          requestError instanceof ChurchApiError
            ? requestError.message
            : 'Não foi possível carregar as igrejas próximas.'
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    loadChurches({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, [loadChurches]);

  return (
    <View style={styles.section}>
      <SectionTitle
        title="Igrejas próximas"
        actionLabel="Ver todas"
        onActionPress={onSeeAll}
      />

      {loading ? (
        <InlineLoading label="Buscando igrejas próximas..." />
      ) : null}

      {!loading && permissionDenied ? (
        <ErrorState
          compact
          icon="location-outline"
          title="Localização necessária"
          message="Permita o acesso à sua localização para encontrar as igrejas mais próximas."
          retryLabel="Permitir localização"
          onRetry={() => loadChurches({ ignoreCache: true })}
        />
      ) : null}

      {!loading && error && !permissionDenied ? (
        <ErrorState
          compact
          title="Não foi possível carregar"
          message={error}
          onRetry={() => loadChurches({ ignoreCache: true })}
        />
      ) : null}

      {!loading &&
      !error &&
      !permissionDenied &&
      churches.length > 0 ? (
        <FlatList
          horizontal
          data={churches}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ChurchCardMini
              church={item}
              isFavorite={isFavorite(item.id)}
              onFavoritePress={() => toggleFavorite(item)}
              onPress={() => onOpenChurch?.(item)}
            />
          )}
          showsHorizontalScrollIndicator={false}
        />
      ) : null}

      {!loading &&
      !error &&
      !permissionDenied &&
      churches.length === 0 ? (
        <EmptyState
          compact
          icon="business-outline"
          title="Nenhuma igreja próxima"
          message="Não encontramos igrejas próximas de você neste momento."
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: SPACING.lg,
  },
});
