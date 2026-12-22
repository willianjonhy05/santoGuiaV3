import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import Constants from 'expo-constants';

import socialNetworks
  from '../constants/socialNetworks';

import openSocialLink
  from '../utils/openSocialLink';

import {
  Ionicons,
} from '@expo/vector-icons';

import ScreenContainer
  from '../components/ScreenContainer';

import ShortcutCard
  from '../components/ShortcutCard';

import Text from '../components/AppText';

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

export default function ProfileScreen({
  navigation,
}) {
  const {
    favorites,
    favoriteCelebrations,
    isReady,
  } = useFavorites();

  const appVersion =
    Constants.expoConfig?.version || '0.0.0';

  const churchesCount =
    Array.isArray(favorites)
      ? favorites.length
      : 0;

  const celebrationsCount =
    Array.isArray(
      favoriteCelebrations
    )
      ? favoriteCelebrations.length
      : 0;

  const favoritesTitle =
    isReady
      ? (
        `Minhas igrejas favoritas ` +
        `(${churchesCount})`
      )
      : (
        'Minhas igrejas favoritas'
      );

  const celebrationsTitle =
    isReady
      ? (
        `Celebrações favoritas ` +
        `(${celebrationsCount})`
      )
      : (
        'Celebrações favoritas'
      );

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={
          styles.content
        }
        showsVerticalScrollIndicator={
          false
        }
      >
        <Text style={styles.title}>
          Mais opções
        </Text>

        <Text style={styles.subtitle}>
          Configurações, informações e
          outros recursos do aplicativo
          Missa em Teresina.
        </Text>

        <Text style={styles.version}>
          Versão {appVersion}
        </Text>

        <View style={styles.links}>

          <ShortcutCard
            title={favoritesTitle}
            icon="heart-outline"
            onPress={() =>
              navigation.navigate(
                'Favorites'
              )
            }
          />

          <ShortcutCard
            title={celebrationsTitle}
            icon="calendar-outline"
            onPress={() =>
              navigation.navigate(
                'FavoriteCelebrations'
              )
            }
          />

          <ShortcutCard
            title="Mapa de igrejas"
            icon="map-outline"
            onPress={() =>
              navigation.navigate(
                'ChurchMap'
              )
            }
          />

          <ShortcutCard
            title="Adorações"
            icon="moon-outline"
            onPress={() =>
              navigation.navigate(
                'Adorations'
              )
            }
          />

          <ShortcutCard
            title="Celebrações da Palavra"
            icon="book-outline"
            onPress={() =>
              navigation.navigate(
                'WordCelebrations'
              )
            }
          />

          <ShortcutCard
            title="Novenas"
            icon="flame-outline"
            onPress={() =>
              navigation.navigate(
                'Novenas'
              )
            }
          />

          <ShortcutCard
            title="Confissões"
            icon="hand-left-outline"
            onPress={() =>
              navigation.navigate(
                'Confessions'
              )
            }
          />

          <ShortcutCard
            title="Contato"
            icon="chatbubble-ellipses-outline"
            onPress={() =>
              navigation.navigate(
                'Contact'
              )
            }
          />

        </View>
        <View style={styles.socialSection}>
          <Text style={styles.sectionTitle}>
            Acompanhe o Missa em Teresina
          </Text>

          <Text
            style={
              styles.sectionSubtitle
            }
          >
            Siga nossas redes sociais e
            fique por dentro das novidades.
          </Text>

          <View style={styles.socialGrid}>
            {socialNetworks.map(
              (social) => (
                <Pressable
                  key={social.name}
                  onPress={() =>
                    openSocialLink(
                      social.url
                    )
                  }
                  accessibilityRole="link"
                  accessibilityLabel={
                    `Abrir ${social.name}`
                  }
                  style={({ pressed }) => [
                    styles.socialButton,

                    pressed &&
                    styles
                      .socialButtonPressed,
                  ]}
                >
                  <View
                    style={
                      styles.socialIcon
                    }
                  >
                    <Ionicons
                      name={social.icon}
                      size={24}
                      color={
                        COLORS.primary
                      }
                    />
                  </View>

                  <Text
                    style={
                      styles.socialName
                    }
                  >
                    {social.name}
                  </Text>

                  <Ionicons
                    name="open-outline"
                    size={17}
                    color={
                      COLORS.textMuted
                    }
                  />
                </Pressable>
              )
            )}
          </View>
        </View>

        <Pressable
          onPress={() =>
            openSocialLink(
              'https://primeiraclasse.dev.br'
            )
          }
          accessibilityRole="link"
          accessibilityLabel={
            'Desenvolvido pela Primeira Classe. ' +
            'Abrir o site primeiraclasse.dev.br'
          }
          style={({ pressed }) => [
            styles.credit,

            pressed &&
            styles.creditPressed,
          ]}
        >
          <Text style={styles.creditText}>
            Desenvolvido pela{' '}
            <Text style={styles.creditName}>
              Primeira Classe
            </Text>
          </Text>

          <Text style={styles.creditSubtext}>
            Desenvolvimento de Sistemas ·
            primeiraclasse.dev.br
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },

  title: {
    ...TYPOGRAPHY.screenTitle,
  },

  subtitle: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.bodySmall,
  },

  links: {
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },

  socialSection: {
    marginTop: SPACING.xl,
  },

  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
  },

  sectionSubtitle: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.bodySmall,
  },

  socialGrid: {
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },

  socialButton: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    ...SHADOWS.soft,
  },

  socialButtonPressed: {
    opacity: 0.7,
    transform: [
      {
        scale: 0.98,
      },
    ],
  },

  socialIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background,
  },

  socialName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },

  version: {
    marginTop: SPACING.sm,
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },

  credit: {
    minHeight: 56,
    marginTop: SPACING.xl,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  creditPressed: {
    opacity: 0.7,
  },

  creditText: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },

  creditName: {
    color: COLORS.goldDark,
    fontSize: 14,
    fontWeight: '700',
  },

  creditSubtext: {
    marginTop: SPACING.xs,
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
});
