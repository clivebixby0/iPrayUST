import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { PRAYER_CATEGORIES } from '../constants/prayers';
import { PrayerCategory } from '../types';
import { colors, commonStyles } from '../constants/styles';

export default function PrayersPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  const renderPrayerItem = (prayer: any) => (
    <TouchableOpacity
      key={prayer.id}
      onPress={() => router.push(`/prayer-detail?prayerId=${prayer.id}`)}
      style={styles.prayerItem}
    >
      <Text style={styles.prayerItemTitle}>
        {prayer.title}
      </Text>
      {prayer.description && (
        <Text style={styles.prayerItemDescription}>
          {prayer.description}
        </Text>
      )}
    </TouchableOpacity>
  );

  const renderCategory = ({ item }: { item: PrayerCategory }) => {
    const isExpanded = expandedCategory === item.id;
    
    return (
      <View style={styles.categoryContainer}>
        <TouchableOpacity
          onPress={() => toggleCategory(item.id)}
          style={styles.categoryCard}
        >
          <View style={styles.categoryHeader}>
            <View style={styles.categoryContent}>
              <View style={styles.categoryIcon}>
                <Ionicons name={item.icon as any} size={20} color={colors.primary[600]} />
              </View>
              <View style={styles.categoryText}>
                <Text style={styles.categoryTitle}>
                  {item.title}
                </Text>
                <Text style={styles.categoryDescription}>
                  {item.description}
                </Text>
              </View>
            </View>
            <Ionicons
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.secondary[500]}
            />
          </View>
        </TouchableOpacity>
        
        {isExpanded && (
          <View style={styles.expandedContent}>
            {item.prayers.map(renderPrayerItem)}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[commonStyles.container, styles.container]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.primary[600]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            Prayer Library
          </Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Explore prayers organized by categories
        </Text>
      </View>

      {/* Categories */}
      <ScrollView style={styles.scrollView}>
        <FlatList
          data={PRAYER_CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary[50],
  },
  header: {
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: 24,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary[100],
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary[800],
  },
  headerSubtitle: {
    color: colors.secondary[600],
    marginTop: 8,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    backgroundColor: colors.primary[100],
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryText: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary[800],
  },
  categoryDescription: {
    color: colors.secondary[600],
    fontSize: 14,
  },
  expandedContent: {
    marginTop: 12,
    marginLeft: 16,
  },
  prayerItem: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  prayerItemTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary[800],
    marginBottom: 4,
  },
  prayerItemDescription: {
    color: colors.secondary[600],
    fontSize: 14,
  },
});
