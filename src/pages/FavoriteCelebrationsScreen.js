import {
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons
  from '@expo/vector-icons/Ionicons';

import ScreenContainer
  from '../components/ScreenContainer';

import SearchBar
  from '../components/SearchBar';

import NextMassItem
  from '../components/NextMassItem';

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

function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(
      /[\u0300-\u036f]/g,
      ''
    )
    .trim()
    .toLowerCase();
}

function getCelebrationKey(
  celebration
) {
  if (
    celebration?.favoriteKey
  ) {
    return String(
      celebration.favoriteKey
    );
  }

  return (
    `${celebration?.categoria ?? 'celebracao'}:` +
    `${celebration?.id ?? ''}`
  );
}

function getChurchSlug(
  celebration
) {
  return (
    celebration?.igrejaSlug ||
    celebration?.igreja_slug ||
    celebration?.igreja?.slug ||
    celebration?.churchSlug ||
    null
  );
}

function getChurchName(
  celebration
) {
  return (
    celebration?.igrejaNome ||
    celebration?.igreja_nome ||
    celebration?.igreja?.nome ||
    celebration?.churchName ||
    ''
  );
}

function getCategoryText(
  celebration
) {
  return (
    celebration?.categoriaDisplay ||
    celebration?.categoria_display ||
    celebration?.categoria ||
    ''
  );
}

function getDayText(
  celebration
) {
  return (
    celebration?.diaDisplay ||
    celebration?.dia_display ||
    celebration?.dia ||
    ''
  );
}

function getTimeText(
  celebration
) {
  return (
    celebration?.horarioInicio ||
    celebration?.horario_inicio ||
    celebration?.time ||
    ''
  );
}

export default function
FavoriteCelebrationsScreen({
  navigation,
}) {
  const [
    query,
    setQuery,
  ] = useState('');

  const [
    clearing,
    setClearing,
  ] = useState(false);

  const favoritesContext =
    useFavorites();

  /*
   * Compatibilidade com diferentes nomes
   * que podem existir no FavoritesContext.
   */
  const celebrationsSource =
    favoritesContext
      .favoriteCelebrations ??
    favoritesContext
      .celebrationFavorites ??
    favoritesContext
      .favoritesCelebrations ??
    [];

  const favoriteCelebrations =
    Array.isArray(
      celebrationsSource
    )
      ? celebrationsSource
      : [];

  const isReady =
    favoritesContext.isReady ??
    true;

  const toggleCelebrationFavorite =
    favoritesContext
      .toggleCelebrationFavorite;

  const clearCelebrationFavorites =
    favoritesContext
      .clearCelebrationFavorites ??
    favoritesContext
      .clearFavoriteCelebrations ??
    favoritesContext
      .clearFavoritesCelebrations;

  const filteredCelebrations =
    useMemo(() => {
      const normalizedQuery =
        normalizeSearchText(
          query
        );

      if (!normalizedQuery) {
        return favoriteCelebrations;
      }

      return (
        favoriteCelebrations.filter(
          (celebration) => {
            const searchableText =
              [
                celebration?.nome,

                getChurchName(
                  celebration
                ),

                getCategoryText(
                  celebration
                ),

                getDayText(
                  celebration
                ),

                getTimeText(
                  celebration
                ),

                celebration
                  ?.descricao,

                celebration
                  ?.descricaoRecorrencia,

                celebration
                  ?.descricao_recorrencia,

                celebration
                  ?.igrejaBairro,

                celebration
                  ?.igreja_bairro,

                celebration
                  ?.igrejaCidade,

                celebration
                  ?.igreja_cidade,
              ]
                .filter(Boolean)
                .join(' ');

            return normalizeSearchText(
              searchableText
            ).includes(
              normalizedQuery
            );
          }
        )
      );
    }, [
      favoriteCelebrations,
      query,
    ]);

  function openChurch(
    celebration
  ) {
    const slug =
      getChurchSlug(
        celebration
      );

    if (!slug) {
      Alert.alert(
        'Igreja não encontrada',
        (
          'Não foi possível abrir os ' +
          'detalhes desta igreja.'
        )
      );

      return;
    }

    navigation.navigate(
      'ChurchDetails',
      {
        slug,
      }
    );
  }

  async function
  handleClearCelebrations() {
    if (
      favoriteCelebrations.length ===
      0
    ) {
      return;
    }

    setClearing(true);

    try {
      if (
        typeof clearCelebrationFavorites ===
        'function'
      ) {
        await clearCelebrationFavorites();

        return;
      }

      /*
       * Alternativa para contextos que ainda
       * não possuem uma função de limpeza.
       */
      if (
        typeof toggleCelebrationFavorite ===
        'function'
      ) {
        for (
          const celebration
          of favoriteCelebrations
        ) {
          await toggleCelebrationFavorite(
            celebration
          );
        }

        return;
      }

      throw new Error(
        (
          'A função para limpar as ' +
          'celebrações favoritas não foi encontrada.'
        )
      );
    } catch (error) {
      console.error(
        (
          'Erro ao limpar celebrações ' +
          'favoritas:'
        ),
        error
      );

      Alert.alert(
        'Não foi possível limpar',
        (
          error?.message ||
          (
            'Ocorreu um erro ao remover ' +
            'as celebrações favoritas.'
          )
        )
      );
    } finally {
      setClearing(false);
    }
  }

  function confirmClearFavorites() {
    if (
      favoriteCelebrations.length ===
      0 ||
      clearing
    ) {
      return;
    }

    Alert.alert(
      'Limpar celebrações favoritas',
      (
        'Deseja remover todas as ' +
        'celebrações dos favoritos e ' +
        'cancelar seus lembretes?'
      ),
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Remover todas',
          style: 'destructive',

          onPress:
            handleClearCelebrations,
        },
      ]
    );
  }

  function renderCelebration({
    item,
  }) {
    return (
      <NextMassItem
        celebration={item}
        onPress={() =>
          openChurch(item)
        }
      />
    );
  }

  function renderEmpty() {
    if (query.trim()) {
      return (
        <View style={styles.empty}>
          <EmptyState
            icon="search-outline"
            title="Nenhuma celebração encontrada"
            message="Tente pesquisar pelo nome da celebração, igreja, categoria, dia ou horário."
            compact
          />
        </View>
      );
    }

    return (
      <View style={styles.empty}>
        <EmptyState
          icon="calendar-outline"
          title="Nenhuma celebração favorita"
          message="Toque no coração de uma missa, confissão, adoração, novena ou outra celebração para salvá-la e ativar seu lembrete."
          actionLabel="Encontrar celebrações"
          onActionPress={() =>
            navigation.navigate(
              'Missas'
            )
          }
        />
      </View>
    );
  }

  if (!isReady) {
    return (
      <ScreenContainer>
        <View style={styles.loading}>
          <LoadingState
            label="Carregando celebrações favoritas..."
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
          <View
            style={
              styles.titleContent
            }
          >
            <Text style={styles.title}>
              Celebrações favoritas
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              {
                favoriteCelebrations
                  .length
              }{' '}

              {
                favoriteCelebrations
                  .length === 1
                  ? 'celebração salva'
                  : 'celebrações salvas'
              }
            </Text>
          </View>

          {favoriteCelebrations
            .length > 0 ? (
            <Pressable
              onPress={
                confirmClearFavorites
              }
              disabled={clearing}
              accessibilityRole="button"
              accessibilityLabel={
                (
                  'Remover todas as ' +
                  'celebrações favoritas'
                )
              }
              accessibilityState={{
                disabled: clearing,
                busy: clearing,
              }}
              hitSlop={10}
              style={({ pressed }) => [
                styles.clearButton,

                pressed &&
                  styles.pressed,

                clearing &&
                  styles.disabled,
              ]}
            >
              {clearing ? (
                <ActivityIndicator
                  size="small"
                  color={
                    COLORS.primary
                  }
                />
              ) : (
                <Ionicons
                  name="trash-outline"
                  size={21}
                  color={
                    COLORS.primary
                  }
                />
              )}
            </Pressable>
          ) : null}
        </View>

        {favoriteCelebrations
          .length > 0 ? (
          <SearchBar
            value={query}
            onChangeText={
              setQuery
            }
            placeholder={
              'Buscar nas celebrações'
            }
          />
        ) : null}
      </View>

      <FlatList
        data={
          filteredCelebrations
        }
        keyExtractor={
          getCelebrationKey
        }
        renderItem={
          renderCelebration
        }
        contentContainerStyle={[
          styles.listContent,

          filteredCelebrations
            .length === 0 &&
            styles
              .emptyListContent,
        ]}
        showsVerticalScrollIndicator={
          false
        }
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          renderEmpty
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

  disabled: {
    opacity: 0.5,
  },
});
