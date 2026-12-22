import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  FlatList,
  Linking,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import NewsListItem from '../components/NewsListItem';
import Text from '../components/AppText';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../components/ScreenState';

import { NEWS_SITE_URL } from '../config/api';

import {
  getNewsList,
  LatestNewsApiError,
} from '../services/LatestNews';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

export default function NewsScreen({
  navigation,
}) {
  async function handleOpenMoreNews() {
    const url = NEWS_SITE_URL;

    try {
      const canOpen =
        await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
      }
    } catch (linkError) {
      console.error(
        'Erro ao abrir mais notícias:',
        linkError
      );
    }
  }

  const [news, setNews] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState(null);

  const loadNews = useCallback(
    async ({
      ignoreCache = false,
      signal,
    } = {}) => {
      setError(null);

      try {
        const response =
          await getNewsList({
            ignoreCache,
            signal,
          });

        setNews(response);
      } catch (requestError) {
        if (
          requestError?.name ===
          'AbortError'
        ) {
          return;
        }

        console.error(
          'Erro ao carregar notícias:',
          requestError
        );

        const message =
          requestError instanceof
            LatestNewsApiError
            ? requestError.message
            : 'Não foi possível carregar as notícias.';

        setError(message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    const controller =
      new AbortController();

    loadNews({
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [loadNews]);

  function handleRefresh() {
    setRefreshing(true);

    loadNews({
      ignoreCache: true,
    });
  }

  function handleRetry() {
    setLoading(true);

    loadNews({
      ignoreCache: true,
    });
  }

  function openNews(item) {
    navigation.navigate(
      'NewsDetails',
      {
        newsId: item.id,
        initialNews: item,
      }
    );
  }

  if (loading && news.length === 0) {
    return (
      <View style={styles.stateScreen}>
        <LoadingState
          label="Carregando notícias..."
          cards={4}
        />
      </View>
    );
  }

  if (
    error &&
    news.length === 0
  ) {
    return (
      <View style={styles.stateScreen}>
        <ErrorState
          title="Não foi possível carregar"
          message={error}
          onRetry={handleRetry}
        />
      </View>
    );
  }

  return (
    <FlatList
      data={news}
      keyExtractor={(item) =>
        String(item.id)
      }
      renderItem={({ item }) => (
        <NewsListItem
          news={item}
          onPress={() =>
            openNews(item)
          }
        />
      )}
      contentContainerStyle={
        styles.content
      }
      showsVerticalScrollIndicator={
        false
      }
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
          tintColor={COLORS.primary}
        />
      }
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>
            Notícias
          </Text>

          <Text style={styles.subtitle}>
            Acompanhe as últimas notícias,
            eventos e atividades da
            Arquidiocese de Teresina.
          </Text>
        </View>
      }
      ListFooterComponent={
        news.length > 0 ? (
          <View style={styles.footer}>
            <Pressable
              onPress={handleOpenMoreNews}
              accessibilityRole="link"
              accessibilityLabel="Ler mais notícias no site da Arquidiocese de Teresina"
              style={({ pressed }) => [
                styles.moreNewsButton,
                pressed &&
                  styles.buttonPressed,
              ]}
            >
              <Ionicons
                name="newspaper-outline"
                size={20}
                color={COLORS.onPrimary}
              />

              <Text
                style={
                  styles.moreNewsButtonText
                }
              >
                Ler mais notícias
              </Text>

              <Ionicons
                name="open-outline"
                size={18}
                color={COLORS.onPrimary}
              />
            </Pressable>

            <Text style={styles.footerText}>
              Você será direcionado para o site
              da Arquidiocese de Teresina.
            </Text>
          </View>
        ) : null
      }
      ListEmptyComponent={
        <EmptyState
          icon="newspaper-outline"
          title="Nenhuma notícia encontrada"
          message="As notícias da Arquidiocese aparecerão aqui assim que forem publicadas."
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    backgroundColor: COLORS.background,
  },

  stateScreen: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.background,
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

  buttonPressed: {
    opacity: 0.72,
  },

  footer: {
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },

  moreNewsButton: {
    width: '100%',
    minHeight: SPACING.xxl + 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOWS.soft,
  },

  moreNewsButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.onPrimary,
  },

  footerText: {
    marginTop: SPACING.sm,
    ...TYPOGRAPHY.caption,
    textAlign: 'center',
  },
});
