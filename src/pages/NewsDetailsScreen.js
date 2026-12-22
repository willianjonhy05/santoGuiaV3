import {
  useEffect,
  useState,
} from 'react';

import {
  Image,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import RenderHtml from 'react-native-render-html';

import Text from '../components/AppText';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../components/ScreenState';

import { mediaUrl } from '../config/api';

import {
  getNewsById,
  LatestNewsApiError,
} from '../services/LatestNews';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

function formatNewsDate(dateString) {
  if (!dateString) {
    return '';
  }

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat(
    'pt-BR',
    {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }
  ).format(date);
}

export default function NewsDetailsScreen({
  route,
}) {
  const { width } =
    useWindowDimensions();

  const {
    newsId,
    initialNews,
  } = route.params || {};

  const [news, setNews] =
    useState(initialNews || null);

  const [loading, setLoading] =
    useState(!initialNews);

  const [imageAspectRatio, setImageAspectRatio] =
    useState(16 / 9);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState(null);

  async function loadNews({
    ignoreCache = false,
    signal,
  } = {}) {
    if (!newsId) {
      setError(
        'A notícia selecionada é inválida.'
      );

      setLoading(false);
      setRefreshing(false);
      return;
    }

    try {
      setError(null);

      const response =
        await getNewsById(
          newsId,
          {
            ignoreCache,
            signal,
          }
        );

      setNews(response);
    } catch (requestError) {
      if (
        requestError?.name ===
        'AbortError'
      ) {
        return;
      }

      console.error(
        'Erro ao carregar notícia:',
        requestError
      );

      const message =
        requestError instanceof
          LatestNewsApiError
          ? requestError.message
          : 'Não foi possível carregar esta notícia.';

      if (!news) {
        setError(message);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    const controller =
      new AbortController();

    loadNews({
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [newsId]);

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

  async function openOriginalNews() {
    if (!news?.link) {
      return;
    }

    try {
      const canOpen =
        await Linking.canOpenURL(
          news.link
        );

      if (canOpen) {
        await Linking.openURL(
          news.link
        );
      }
    } catch (linkError) {
      console.error(
        'Erro ao abrir notícia:',
        linkError
      );
    }
  }

  function handleContentLink(
    _event,
    href
  ) {
    if (!href) {
      return;
    }

    Linking.openURL(href).catch(
      (linkError) => {
        console.error(
          'Erro ao abrir link:',
          linkError
        );
      }
    );
  }

  if (loading && !news) {
    return (
      <View style={styles.stateScreen}>
        <LoadingState
          label="Carregando notícia..."
          cards={2}
        />
      </View>
    );
  }

  if (error && !news) {
    return (
      <View style={styles.stateScreen}>
        <ErrorState
          icon="alert-circle-outline"
          title="Notícia indisponível"
          message={error}
          onRetry={handleRetry}
        />
      </View>
    );
  }

  if (!news) {
    return (
      <View style={styles.stateScreen}>
        <EmptyState
          icon="newspaper-outline"
          title="Notícia não encontrada"
          message="Não foi possível localizar o conteúdo desta notícia."
        />
      </View>
    );
  }

  const imageUri = news.imageUrl
    ? mediaUrl(news.imageUrl)
    : null;

  return (
    <ScrollView
      style={styles.container}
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
    >
      {imageUri ? (
        <Image
          source={{
            uri: imageUri,
          }}
          resizeMode="contain"
          accessibilityLabel={
            news.imageAlt
          }
          onLoad={({ nativeEvent }) => {
            const imageWidth =
              nativeEvent?.source?.width;

            const imageHeight =
              nativeEvent?.source?.height;

            if (
              imageWidth > 0 &&
              imageHeight > 0
            ) {
              setImageAspectRatio(
                imageWidth / imageHeight
              );
            }
          }}
          style={[
            styles.coverImage,
            {
              aspectRatio:
                imageAspectRatio,
            },
          ]}
        />
      ) : (
        <View
          style={
            styles.coverFallback
          }
        >
          <Ionicons
            name="newspaper-outline"
            size={54}
            color={COLORS.primary}
          />
        </View>
      )}

      <View style={styles.articleHeader}>
        {news.categories?.[0] ? (
          <Text style={styles.category}>
            {news.categories[0].name}
          </Text>
        ) : null}

        <Text style={styles.title}>
          {news.title}
        </Text>

        <View style={styles.metadata}>
          <View style={styles.metadataItem}>
            <Ionicons
              name="calendar-outline"
              size={15}
              color={COLORS.textMuted}
            />

            <Text
              style={styles.metadataText}
            >
              {formatNewsDate(news.date)}
            </Text>
          </View>

          <View style={styles.metadataItem}>
            <Ionicons
              name="person-outline"
              size={15}
              color={COLORS.textMuted}
            />

            <Text
              style={styles.metadataText}
            >
              {news.author}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.article}>
        <RenderHtml
          contentWidth={Math.max(
            width - SPACING.md * 4,
            0
          )}
          source={{
            html:
              news.contentHtml ||
              '<p>Conteúdo não disponível.</p>',
          }}
          baseStyle={styles.htmlBase}
          tagsStyles={htmlTagStyles}
          defaultTextProps={{
            selectable: true,
          }}
          renderersProps={{
            a: {
              onPress:
                handleContentLink,
            },
          }}
        />
      </View>

      {news.link ? (
        <Pressable
          onPress={openOriginalNews}
          accessibilityRole="link"
          accessibilityLabel="Ver notícia original no site da Arquidiocese"
          style={({ pressed }) => [
            styles.originalButton,
            pressed &&
              styles.buttonPressed,
          ]}
        >
          <Ionicons
            name="open-outline"
            size={19}
            color={COLORS.primary}
          />

          <Text
            style={
              styles.originalButtonText
            }
          >
            Ver notícia original
          </Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const htmlTagStyles = {
  body: {
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 26,
  },

  p: {
    marginTop: 0,
    marginBottom: 16,
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 26,
  },

  h1: {
    marginTop: 20,
    marginBottom: 12,
    color: COLORS.text,
    fontSize: 25,
    lineHeight: 32,
  },

  h2: {
    marginTop: 20,
    marginBottom: 10,
    color: COLORS.primary,
    fontSize: 22,
    lineHeight: 29,
  },

  h3: {
    marginTop: 18,
    marginBottom: 8,
    color: COLORS.text,
    fontSize: 19,
    lineHeight: 26,
  },

  a: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },

  blockquote: {
    marginVertical: 16,
    paddingLeft: 14,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    color: COLORS.textMuted,
  },

  li: {
    marginBottom: 8,
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 25,
  },

  figure: {
    marginVertical: 16,
  },

  figcaption: {
    marginTop: 6,
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },

  strong: {
    fontWeight: '800',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },

  stateScreen: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },

  coverImage: {
    width: '100%',
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.border,
  },

  coverFallback: {
    width: '100%',
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
  },

  articleHeader: {
    marginTop: SPACING.lg,
  },

  category: {
    alignSelf: 'flex-start',
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.goldSoft,
    color: COLORS.primary,
    ...TYPOGRAPHY.overline,
  },

  title: {
    ...TYPOGRAPHY.screenTitle,
    lineHeight: 35,
  },

  metadata: {
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },

  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },

  metadataText: {
    flex: 1,
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },

  article: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    ...SHADOWS.card,
  },

  htmlBase: {
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 26,
  },

  originalButton: {
    minHeight: SIZES.buttonHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
  },

  originalButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.primary,
  },

  buttonPressed: {
    opacity: 0.72,
  },
});
