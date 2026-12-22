import {
  useMemo,
  useState,
} from 'react';

import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import ScreenContainer
  from '../components/ScreenContainer';

import SearchBar
  from '../components/SearchBar';

import ChurchListItem
  from '../components/ChurchListItem';

import Text from '../components/AppText';
import {
  EmptyState,
  LoadingState,
} from '../components/ScreenState';

import {
  useFavorites,
} from '../contexts/FavoritesContext';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

export default function FavoritesScreen({
  navigation,
}) {
  const [query, setQuery] =
    useState('');

  const {
    favorites,
    isReady,
    isFavorite,
    toggleFavorite,
    clearFavorites,
  } = useFavorites();

  const filteredFavorites =
    useMemo(() => {
      const normalizedQuery =
        query.trim().toLowerCase();

      if (!normalizedQuery) {
        return favorites;
      }

      return favorites.filter(
        (church) => {
          const searchableText = [
            church.nome,
            church.endereco,
            church.bairro,
            church.cidade,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();

          return searchableText.includes(
            normalizedQuery
          );
        }
      );
    }, [favorites, query]);

  function openChurch(church) {
    navigation.navigate(
      'ChurchDetails',
      {
        slug: church.slug,
      }
    );
  }

  function confirmClearFavorites() {
    if (favorites.length === 0) {
      return;
    }

    Alert.alert(
      'Limpar favoritos',
      'Deseja remover todas as igrejas dos favoritos?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Remover todas',
          style: 'destructive',
          onPress: clearFavorites,
        },
      ]
    );
  }

  if (!isReady) {
    return (
      <ScreenContainer>
        <View style={styles.loading}>
          <LoadingState
            label="Carregando favoritos..."
            cards={3}
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.titleContent}>
            <Text style={styles.title}>
              Igrejas favoritas
            </Text>

            <Text style={styles.subtitle}>
              {favorites.length}{' '}
              {favorites.length === 1
                ? 'igreja salva'
                : 'igrejas salvas'}
            </Text>
          </View>

          {favorites.length > 0 ? (
            <Pressable
              onPress={
                confirmClearFavorites
              }
              accessibilityRole="button"
              accessibilityLabel="Remover todas as igrejas favoritas"
              hitSlop={10}
              style={({ pressed }) => [
                styles.clearButton,
                pressed &&
                  styles.pressed,
              ]}
            >
              <Ionicons
                name="trash-outline"
                size={21}
                color={COLORS.primary}
              />
            </Pressable>
          ) : null}
        </View>

        {favorites.length > 0 ? (
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar nos favoritos"
          />
        ) : null}
      </View>

      <FlatList
        data={filteredFavorites}
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={({ item }) => (
          <ChurchListItem
            church={item}
            isFavorite={isFavorite(
              item.id
            )}
            onFavoritePress={() =>
              toggleFavorite(item)
            }
            onPress={() =>
              openChurch(item)
            }
          />
        )}
        contentContainerStyle={[
          styles.listContent,

          filteredFavorites.length ===
            0 &&
            styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={
          false
        }
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            {query.trim() ? (
              <EmptyState
                icon="search-outline"
                title="Nenhuma favorita encontrada"
                message="Tente pesquisar por outro nome ou bairro."
                compact
              />
            ) : (
              <EmptyState
                icon="heart-outline"
                title="Nenhuma igreja favorita"
                message="Toque no coração de uma igreja para adicioná-la à sua lista de favoritas."
                actionLabel="Encontrar igrejas"
                onActionPress={() =>
                  navigation.navigate(
                    'Igrejas'
                  )
                }
              />
            )}
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: SPACING.md,
    paddingHorizontal: SPACING.md,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  titleContent: {
    flex: 1,
    paddingRight: SPACING.sm,
  },

  title: {
    ...TYPOGRAPHY.screenTitle,
  },

  subtitle: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.bodySmall,
  },

  clearButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    ...SHADOWS.soft,
  },

  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
  },

  empty: {
    flex: 1,
    minHeight: 360,
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
  },

  pressed: {
    opacity: 0.7,
  },
});
