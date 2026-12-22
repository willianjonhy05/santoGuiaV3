import {
  useMemo,
  useState,
} from 'react';

import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import ScreenContainer
  from '../components/ScreenContainer';

import SearchBar
  from '../components/SearchBar';

import PrayerRowItem
  from '../components/PrayerRowItem';

import Text from '../components/AppText';
import { EmptyState } from '../components/ScreenState';

import {
  PRAYERS,
} from '../data/prayers';

import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(
      /[\u0300-\u036f]/g,
      ''
    )
    .trim()
    .toLowerCase();
}

export default function PrayersScreen({
  navigation,
}) {
  const [
    query,
    setQuery,
  ] = useState('');

  const filteredPrayers =
    useMemo(() => {
      const normalizedQuery =
        normalizeText(query);

      if (!normalizedQuery) {
        return PRAYERS;
      }

      return PRAYERS.filter(
        (prayer) => {
          const searchableText =
            [
              prayer.title,
              prayer.description,
              prayer.category,
              prayer.content,
            ]
              .filter(Boolean)
              .join(' ');

          return normalizeText(
            searchableText
          ).includes(
            normalizedQuery
          );
        }
      );
    }, [query]);

  function openPrayer(prayer) {
    navigation.navigate(
      'PrayerDetail',
      {
        prayerId:
          prayer.id,

        prayer,
      }
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>
          Orações
        </Text>

        <Text style={styles.subtitle}>
          Escolha uma oração para ler
          o texto completo.
        </Text>

        <SearchBar
          value={query}
          onChangeText={
            setQuery
          }
          placeholder="Buscar oração..."
        />

        <Text style={styles.resultCount}>
          {filteredPrayers.length}{' '}

          {filteredPrayers.length === 1
            ? 'oração encontrada'
            : 'orações encontradas'}
        </Text>
      </View>

      <FlatList
        data={
          filteredPrayers
        }
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={({ item }) => (
          <PrayerRowItem
            prayer={item}
            onPress={() =>
              openPrayer(item)
            }
          />
        )}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={[
          styles.listContent,

          filteredPrayers.length ===
            0 &&
            styles.emptyListContent,
        ]}
        ListEmptyComponent={
          <View style={styles.empty}>
            <EmptyState
              icon="search-outline"
              title="Nenhuma oração encontrada"
              message={`Não encontramos resultados para "${query}". Tente pesquisar por outro nome ou categoria.`}
            />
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

  title: {
    ...TYPOGRAPHY.screenTitle,
  },

  subtitle: {
    marginTop: SPACING.xs,
    marginBottom: SPACING.xs,
    ...TYPOGRAPHY.bodySmall,
  },

  resultCount: {
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },

  listContent: {
    paddingBottom: SPACING.xl,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  empty: {
    flex: 1,
    minHeight: 320,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
});
