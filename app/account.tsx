import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Switch, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, commonStyles } from '../constants/styles';

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showBookmarks, setShowBookmarks] = useState(true);

  const handleLogin = () => {
    // TODO: Implement Firebase authentication
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setDisplayName('');
    setEmail('');
    setPassword('');
  };

  const sampleBookmarks = [
    { id: '1', title: 'The Angelus', category: 'Devotional Prayers' },
    { id: '2', title: 'Prayer Before Study', category: 'Devotional Prayers' },
    { id: '3', title: 'Prayer to Guardian Angel', category: 'Protection & Intercessory Prayers' },
  ];

  if (!isLoggedIn) {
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
              Sign In
            </Text>
          </View>
          <Text style={styles.headerSubtitle}>
            Access your personalized prayer experience
          </Text>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.loginCard}>
            <Text style={styles.loginTitle}>
              Welcome to iPrayUST
            </Text>
            
            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Display Name
                </Text>
                <TextInput
                  value={displayName}
                  onChangeText={setDisplayName}
                  placeholder="Enter your display name"
                  style={styles.textInput}
                  placeholderTextColor={colors.secondary[400]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Email
                </Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  style={styles.textInput}
                  placeholderTextColor={colors.secondary[400]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Password
                </Text>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  secureTextEntry
                  style={styles.textInput}
                  placeholderTextColor={colors.secondary[400]}
                />
              </View>

              <TouchableOpacity
                onPress={handleLogin}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.loginFooter}>
              <Text style={styles.loginFooterText}>
                By signing in, you can save your favorite prayers and access them across all your devices.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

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
            My Account
          </Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Manage your prayer preferences and bookmarks
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* User Profile */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.profileAvatar}>
              <Ionicons name="person" size={32} color={colors.primary[600]} />
            </View>
            <Text style={styles.profileName}>
              {displayName || 'User'}
            </Text>
            <Text style={styles.profileEmail}>
              {email}
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleLogout}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutButtonText}>
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bookmarks */}
        <View style={styles.bookmarksCard}>
          <View style={styles.bookmarksHeader}>
            <Text style={styles.bookmarksTitle}>
              My Bookmarks
            </Text>
            <Switch
              value={showBookmarks}
              onValueChange={setShowBookmarks}
              trackColor={{ false: '#e5e7eb', true: colors.primary[200] }}
              thumbColor={showBookmarks ? colors.primary[600] : '#9ca3af'}
            />
          </View>

          {showBookmarks && (
            <View style={styles.bookmarksContainer}>
              {sampleBookmarks.map(bookmark => (
                <TouchableOpacity
                  key={bookmark.id}
                  onPress={() => router.push(`/prayer-detail?prayerId=${bookmark.id}`)}
                  style={styles.bookmarkItem}
                >
                  <View style={styles.bookmarkContent}>
                    <Text style={styles.bookmarkTitle}>
                      {bookmark.title}
                    </Text>
                    <Text style={styles.bookmarkCategory}>
                      {bookmark.category}
                    </Text>
                  </View>
                  <Ionicons name="bookmark" size={20} color={colors.primary[600]} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Preferences */}
        <View style={styles.preferencesCard}>
          <Text style={styles.preferencesTitle}>
            Preferences
          </Text>
          
          <View style={styles.preferencesContainer}>
            <View style={styles.preferenceItem}>
              <View>
                <Text style={styles.preferenceTitle}>
                  Dark Mode
                </Text>
                <Text style={styles.preferenceSubtitle}>
                  Use dark theme
                </Text>
              </View>
              <Switch
                value={false}
                trackColor={{ false: '#e5e7eb', true: colors.primary[200] }}
                thumbColor="#9ca3af"
              />
            </View>

            <View style={styles.preferenceItem}>
              <View>
                <Text style={styles.preferenceTitle}>
                  Large Text
                </Text>
                <Text style={styles.preferenceSubtitle}>
                  Increase font size
                </Text>
              </View>
              <Switch
                value={false}
                trackColor={{ false: '#e5e7eb', true: colors.primary[200] }}
                thumbColor="#9ca3af"
              />
            </View>

            <View style={styles.preferenceItem}>
              <View>
                <Text style={styles.preferenceTitle}>
                  Offline Mode
                </Text>
                <Text style={styles.preferenceSubtitle}>
                  Download prayers for offline use
                </Text>
              </View>
              <Switch
                value={true}
                trackColor={{ false: '#e5e7eb', true: colors.primary[200] }}
                thumbColor={colors.primary[600]}
              />
            </View>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfoCard}>
          <Text style={styles.appInfoTitle}>
            About iPrayUST
          </Text>
          <Text style={styles.appInfoText}>
            Version 1.0.0
          </Text>
          <Text style={styles.appInfoText}>
            University of Santo Tomas
          </Text>
          <Text style={styles.appInfoText}>
            Your digital prayer companion
          </Text>
        </View>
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
  loginCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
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
  loginTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary[800],
    marginBottom: 24,
    textAlign: 'center',
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    color: colors.secondary[700],
    fontWeight: '600',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.secondary[300],
    borderRadius: 8,
    padding: 12,
    color: colors.secondary[800],
  },
  loginButton: {
    backgroundColor: colors.primary[500],
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  loginButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 18,
  },
  loginFooter: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: colors.secondary[200],
  },
  loginFooterText: {
    color: colors.secondary[600],
    textAlign: 'center',
    fontSize: 14,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    backgroundColor: colors.primary[100],
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary[800],
  },
  profileEmail: {
    color: colors.secondary[600],
  },
  logoutButton: {
    backgroundColor: colors.secondary[100],
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: colors.secondary[800],
    fontWeight: '600',
  },
  bookmarksCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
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
  bookmarksHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  bookmarksTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary[800],
  },
  bookmarksContainer: {
    gap: 12,
  },
  bookmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.primary[50],
    borderRadius: 8,
  },
  bookmarkContent: {
    flex: 1,
  },
  bookmarkTitle: {
    color: colors.primary[800],
    fontWeight: '600',
  },
  bookmarkCategory: {
    color: colors.secondary[600],
    fontSize: 14,
  },
  preferencesCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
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
  preferencesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary[800],
    marginBottom: 16,
  },
  preferencesContainer: {
    gap: 16,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.secondary[50],
    borderRadius: 8,
  },
  preferenceTitle: {
    color: colors.secondary[800],
    fontWeight: '600',
  },
  preferenceSubtitle: {
    color: colors.secondary[600],
    fontSize: 14,
  },
  appInfoCard: {
    backgroundColor: colors.secondary[50],
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  appInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.secondary[800],
    marginBottom: 12,
  },
  appInfoText: {
    color: colors.secondary[700],
    marginBottom: 8,
  },
});
