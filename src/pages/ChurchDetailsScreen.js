import {
  useCallback,
  useEffect,
  useState,
  } from 'react';

import {
  Alert,
  Image,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import Ionicons
  from '@expo/vector-icons/Ionicons';

import ChurchCelebrationItem
  from '../components/ChurchCelebrationItem';

import ClericCard
  from '../components/ClericCard';

import { mediaUrl }
  from '../config/api';

import {
  buildChurchMapUrl,
  ChurchApiError,
  getChurchBySlug,
  getChurchCelebrations,
} from '../services/ChurchApi';

import {
  COLORS,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import Text from '../components/AppText';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../components/ScreenState';


export default function ChurchDetailsScreen({
  route,
  navigation,
}) {
  const slug =
    route.params?.slug;

  const [
    church,
    setChurch,
  ] = useState(null);

  const [
    celebrations,
    setCelebrations,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState(null);

  const [
    celebrationsError,
    setCelebrationsError,
  ] = useState(null);

  const [
    imageAspectRatio,
    setImageAspectRatio,
  ] = useState(16 / 9);


  const loadData =
    useCallback(
      async ({
        signal,
        ignoreCache = false,
      } = {}) => {
        if (!slug) {
          setError(
            'A igreja selecionada é inválida.'
          );

          setLoading(false);
          setRefreshing(false);

          return;
        }

        setError(null);
        setCelebrationsError(null);

        const [
          churchResult,
          celebrationsResult,
        ] = await Promise.allSettled([
          getChurchBySlug(
            slug,
            {
              signal,
              ignoreCache,
            }
          ),

          getChurchCelebrations(
            slug,
            {
              signal,
              ignoreCache,
            }
          ),
        ]);

        if (
          churchResult.status ===
          'fulfilled'
        ) {
          setChurch(
            churchResult.value
          );
        } else if (
          churchResult.reason?.name !==
          'AbortError'
        ) {
          const requestError =
            churchResult.reason;

          setError(
            requestError instanceof
              ChurchApiError
              ? requestError.message
              : (
                'Não foi possível ' +
                'carregar a igreja.'
              )
          );
        }

        if (
          celebrationsResult.status ===
          'fulfilled'
        ) {
          const celebrationsData =
            celebrationsResult.value;

          setCelebrations(
            Array.isArray(
              celebrationsData
            )
              ? celebrationsData
              : []
          );
        } else if (
          celebrationsResult.reason
            ?.name !== 'AbortError'
        ) {
          setCelebrations([]);

          setCelebrationsError(
            celebrationsResult.reason
              ?.message ||
            (
              'Não foi possível carregar ' +
              'as celebrações.'
            )
          );
        }

        setLoading(false);
        setRefreshing(false);
      },
      [slug]
    );


  useEffect(() => {
    const controller =
      new AbortController();

    loadData({
      signal:
        controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [loadData]);


  useEffect(() => {
    if (church?.nome) {
      navigation.setOptions({
        title:
          church.nome,
      });
    }
  }, [
    church?.nome,
    navigation,
  ]);


  function handleRefresh() {
    setRefreshing(true);

    loadData({
      ignoreCache: true,
    });
  }


  async function openUrl(url) {
    if (!url) {
      return;
    }

    try {
      const supported =
        await Linking.canOpenURL(
          url
        );

      if (!supported) {
        throw new Error(
          'URL não suportada.'
        );
      }

      await Linking.openURL(
        url
      );
    } catch (linkError) {
      console.error(
        'Erro ao abrir link:',
        linkError
      );

      Alert.alert(
        'Não foi possível abrir',
        (
          'Verifique se existe um ' +
          'aplicativo compatível instalado.'
        )
      );
    }
  }


  function openPhone() {
    if (!church?.telefone) {
      return;
    }

    const phone =
      church.telefone
        .split('/')[0]
        .replace(/[^\d+]/g, '');

    if (!phone) {
      Alert.alert(
        'Telefone indisponível',
        (
          'Não foi possível identificar ' +
          'um telefone válido.'
        )
      );

      return;
    }

    openUrl(
      `tel:${phone}`
    );
  }


  function openMap() {
    const mapUrl =
      buildChurchMapUrl(
        church
      );

    if (!mapUrl) {
      Alert.alert(
        'Localização indisponível',
        (
          'Esta igreja não possui ' +
          'coordenadas cadastradas.'
        )
      );

      return;
    }

    openUrl(mapUrl);
  }


  if (
    loading &&
    !church
  ) {
    return (
      <View style={styles.stateContainer}>
        <LoadingState
          label="Carregando igreja..."
          cards={3}
        />
      </View>
    );
  }

  if (error && !church) {
    return (
      <View style={styles.stateContainer}>
        <ErrorState
          icon="alert-circle-outline"
          title="Igreja indisponível"
          message={error}
          onRetry={() => {
            setLoading(true);

            loadData({
              ignoreCache: true,
            });
          }}
        />
      </View>
    );
  }

  if (!church) {
    return (
      <View style={styles.stateContainer}>
        <EmptyState
          icon="business-outline"
          title="Igreja não encontrada"
          message="Não foi possível localizar as informações desta igreja."
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={
        styles.container
      }
      contentContainerStyle={
        styles.content
      }
      showsVerticalScrollIndicator={
        false
      }
      refreshControl={
        <RefreshControl
          refreshing={
            refreshing
          }
          onRefresh={
            handleRefresh
          }
          colors={[
            COLORS.primary,
          ]}
          tintColor={
            COLORS.primary
          }
        />
      }
    >
      {church.imagem_url ? (
        <Image
          source={{
            uri:
              mediaUrl(
                church.imagem_url
              ),
          }}
          resizeMode="contain"
          accessibilityLabel={
            church.nome
          }
          onLoad={({
            nativeEvent,
          }) => {
            const {
              width,
              height,
            } =
              nativeEvent
                ?.source || {};

            if (
              width > 0 &&
              height > 0
            ) {
              setImageAspectRatio(
                width / height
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
            name="business-outline"
            size={58}
            color={
              COLORS.primary
            }
          />
        </View>
      )}

      <View
        style={
          styles.header
        }
      >
        <Text
          style={
            styles.type
          }
        >
          {church.paroquia
            ? 'Paróquia'
            : church.capela
              ? 'Capela'
              : 'Igreja'}
        </Text>

        <Text
          style={
            styles.name
          }
        >
          {church.nome}
        </Text>

        {church.enderecoCompleto ? (
          <View
            style={
              styles.addressRow
            }
          >
            <Ionicons
              name="location-outline"
              size={19}
              color={
                COLORS.primary
              }
            />

            <Text
              style={
                styles.address
              }
            >
              {
                church
                  .enderecoCompleto
              }
            </Text>
          </View>
        ) : null}
      </View>

      <View
        style={
          styles.actions
        }
      >
        <Pressable
          onPress={
            openMap
          }
          accessibilityRole="button"
          accessibilityLabel={`Abrir rota até ${church.nome}`}
          style={({
            pressed,
          }) => [
            styles.actionButton,

            pressed &&
              styles.pressed,
          ]}
        >
          <Ionicons
            name="map-outline"
            size={21}
            color={
              COLORS.primary
            }
          />

          <Text
            style={
              styles.actionText
            }
          >
            Como chegar
          </Text>
        </Pressable>

        {church.telefone ? (
          <Pressable
            onPress={
              openPhone
            }
            accessibilityRole="button"
            accessibilityLabel={`Ligar para ${church.nome}`}
            style={({
              pressed,
            }) => [
              styles.actionButton,

              pressed &&
                styles.pressed,
            ]}
          >
            <Ionicons
              name="call-outline"
              size={21}
              color={
                COLORS.primary
              }
            />

            <Text
              style={
                styles.actionText
              }
            >
              Ligar
            </Text>
          </Pressable>
        ) : null}

        {church.whatsapp_url ? (
          <Pressable
            onPress={() =>
              openUrl(
                church
                  .whatsapp_url
              )
            }
            accessibilityRole="link"
            accessibilityLabel={`Abrir WhatsApp de ${church.nome}`}
            style={({
              pressed,
            }) => [
              styles.actionButton,

              pressed &&
                styles.pressed,
            ]}
          >
            <Ionicons
              name="logo-whatsapp"
              size={21}
              color={
                COLORS.primary
              }
            />

            <Text
              style={
                styles.actionText
              }
            >
              WhatsApp
            </Text>
          </Pressable>
        ) : null}

        {church.instagram_url ? (
          <Pressable
            onPress={() =>
              openUrl(
                church
                  .instagram_url
              )
            }
            accessibilityRole="link"
            accessibilityLabel={`Abrir Instagram de ${church.nome}`}
            style={({
              pressed,
            }) => [
              styles.actionButton,

              pressed &&
                styles.pressed,
            ]}
          >
            <Ionicons
              name="logo-instagram"
              size={21}
              color={
                COLORS.primary
              }
            />

            <Text
              style={
                styles.actionText
              }
            >
              Instagram
            </Text>
          </Pressable>
        ) : null}
      </View>

      {church.descricao ? (
        <View
          style={
            styles.section
          }
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Sobre
          </Text>

          <View
            style={
              styles.aboutCard
            }
          >
            <Text
              style={
                styles.aboutText
              }
            >
              {
                church
                  .descricao
              }
            </Text>
          </View>
        </View>
      ) : null}

      {church.clerigos?.length >
      0 ? (
        <View
          style={
            styles.section
          }
        >
          <Text
            style={
              styles.sectionTitle
            }
          >
            Clérigos
          </Text>

          <Text
            style={
              styles.sectionDescription
            }
          >
            Sacerdotes e clérigos
            vinculados a esta igreja.
          </Text>

          {church.clerigos.map(
            (cleric) => (
              <ClericCard
                key={String(
                  cleric.id ||
                  cleric.slug
                )}
                cleric={
                  cleric
                }
                onPress={() =>
                  navigation.navigate(
                    'ClericDetails',
                    {
                      slug:
                        cleric.slug,

                      initialCleric:
                        cleric,
                    }
                  )
                }
              />
            )
          )}
        </View>
      ) : null}

      <View
        style={
          styles.section
        }
      >
        <Text
          style={
            styles.sectionTitle
          }
        >
          Horários das celebrações
        </Text>

        {celebrationsError ? (
          <View
            style={
              styles.warning
            }
          >
            <Text
              style={
                styles.warningText
              }
            >
              {celebrationsError}
            </Text>
          </View>
        ) : null}

        {!celebrationsError &&
        celebrations.length === 0 ? (
          <EmptyState
            icon="time-outline"
            title="Sem celebrações"
            message="Nenhuma celebração cadastrada para esta igreja."
            compact
          />
        ) : null}

        {celebrations.map(
          (celebration) => (
            <ChurchCelebrationItem
              key={
                `${
                  celebration
                    .categoria ||
                  'celebracao'
                }:` +
                `${celebration.id}`
              }
              celebration={
                celebration
              }
              church={
                church
              }
            />
          )
        )}
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:
      COLORS.background,
  },

  content: {
    padding:
      SPACING.md,

    paddingBottom:
      SPACING.xl * 2,
  },

  coverImage: {
    width: '100%',
    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
  },

  coverFallback: {
    width: '100%',
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
  },

  header: {
    marginTop:
      SPACING.lg,
  },

  type: {
    color:
      COLORS.primary,

    fontSize: 12,
    fontWeight: '800',
    textTransform:
      'uppercase',
  },

  name: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.screenTitle,
  },

  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginTop:
      SPACING.md,
  },

  address: {
    flex: 1,
    color:
      COLORS.textMuted,

    fontSize: 14,
    lineHeight: 21,
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop:
      SPACING.lg,
  },

  actionButton: {
    minWidth: 105,
    minHeight: SIZES.touchTarget,
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor:
      COLORS.border,

    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
    ...SHADOWS.soft,
  },

  actionText: {
    color:
      COLORS.primary,

    fontSize: 12,
    fontWeight: '800',
  },

  section: {
    marginTop:
      SPACING.xl,
  },

  sectionTitle: {
    marginBottom:
      SPACING.md,
    ...TYPOGRAPHY.sectionTitle,
  },

  sectionDescription: {
    marginTop:
      -SPACING.sm,

    marginBottom:
      SPACING.md,

    color:
      COLORS.textMuted,

    fontSize: 13,
    lineHeight: 19,
  },

  aboutCard: {
    padding:
      SPACING.md,

    borderWidth: 1,
    borderColor:
      COLORS.border,

    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
    ...SHADOWS.soft,
  },

  aboutText: {
    color:
      COLORS.text,

    fontSize: 15,
    lineHeight: 24,
  },

  empty: {
    alignItems: 'center',
    padding:
      SPACING.xl,

    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
  },

  emptyText: {
    marginTop:
      SPACING.sm,

    color:
      COLORS.textMuted,

    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },

  warning: {
    padding:
      SPACING.md,

    borderWidth: 1,
    borderColor:
      COLORS.border,

    borderRadius: RADIUS.md,
    backgroundColor:
      COLORS.surface,
  },

  warningText: {
    color:
      COLORS.textMuted,

    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },

  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding:
      SPACING.xl,

    backgroundColor:
      COLORS.background,
  },

  stateText: {
    marginTop:
      SPACING.md,

    color:
      COLORS.textMuted,

    lineHeight: 20,
    textAlign: 'center',
  },

  errorTitle: {
    marginTop:
      SPACING.md,

    color:
      COLORS.text,

    fontSize: 19,
    fontWeight: '800',
  },

  retryButton: {
    marginTop:
      SPACING.lg,

    paddingHorizontal:
      SPACING.lg,

    paddingVertical:
      SPACING.md,

    borderRadius: RADIUS.sm,
    backgroundColor:
      COLORS.primary,
  },

  retryButtonText: {
    color:
      COLORS.onPrimary,

    fontWeight: '800',
  },

  pressed: {
    opacity: 0.72,
  },
});