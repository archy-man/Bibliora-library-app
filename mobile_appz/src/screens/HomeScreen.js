import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { useAuth } from '../contexts/AuthContext';
import ApiService from '../services/api';
import BookCard from '../components/BookCard';

const HomeScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      fetchBooks();
    }, 500);
    return () => clearTimeout(delayedSearch);
  }, [searchQuery, selectedCategory]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (selectedCategory) params.category = selectedCategory;
      const response = await ApiService.getBooks(params);
      setBooks(response.books || []);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch books');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await ApiService.getCategories();
      setCategories(response || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBooks();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: logout, style: 'destructive' },
    ]);
  };

  const handleBookPress = (book) => {
    navigation.navigate('BookDetail', { book });
  };

  const handleBorrowBook = async (bookId) => {
    try {
      await ApiService.borrowBook(bookId);
      Alert.alert('Success', 'Book borrowed successfully!');
      fetchBooks();
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to borrow book');
    }
  };

  const handleReserveBook = async (bookId) => {
    try {
      await ApiService.reserveBook(bookId);
      Alert.alert('Success', 'Book reserved successfully!');
      fetchBooks();
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to reserve book');
    }
  };

  const isStaff = user?.role === 'STAFF' || user?.role === 'ADMIN';

  const navItems = [
    { label: 'Books', icon: 'library', screen: 'Home', active: true },
    { label: 'My Books', icon: 'bookmark', screen: 'MyBooks' },
    { label: 'Profile', icon: 'person', screen: 'Profile' },
    ...(isStaff ? [{ label: 'Admin', icon: 'stats-chart', screen: 'Dashboard' }] : []),
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View style={styles.headerTop}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={theme.colors.primary} />
            </View>
            <View>
              <Text style={styles.greeting}>Hi, {user?.firstName}!</Text>
              <Text style={styles.subGreeting}>
                {user?.role === 'STUDENT' ? `ID: ${user.studentId}` : user?.role}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.iconButton}>
            <Ionicons name="log-out-outline" size={22} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={theme.colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for books"
            placeholderTextColor={theme.colors.text.hint}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          <TouchableOpacity
            style={[styles.chip, !selectedCategory && styles.chipActive]}
            onPress={() => setSelectedCategory('')}
          >
            <Text style={[styles.chipText, !selectedCategory && styles.chipTextActive]}>All</Text>
          </TouchableOpacity>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.chip, selectedCategory === category && styles.chipActive]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[styles.chipText, selectedCategory === category && styles.chipTextActive]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Section title */}
        <Text style={styles.sectionTitle}>
          {selectedCategory || 'All books'}
          <Text style={styles.sectionCount}>  {books.length}</Text>
        </Text>

        {/* Books */}
        <View style={styles.booksGrid}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onPress={() => handleBookPress(book)}
              onBorrow={() => handleBorrowBook(book.id)}
              onReserve={() => handleReserveBook(book.id)}
            />
          ))}
        </View>

        {books.length === 0 && !isLoading && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No books found</Text>
            <Text style={styles.emptySubtext}>Try a different search or category</Text>
          </View>
        )}
      </ScrollView>

      {/* Floating bottom bar */}
      <View style={styles.bottomNav}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.navItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={[styles.navIconWrap, item.active && styles.navIconWrapActive]}>
              <Ionicons
                name={item.active ? item.icon : `${item.icon}-outline`}
                size={22}
                color={item.active ? '#fff' : theme.colors.text.secondary}
              />
            </View>
            <Text style={[styles.navText, item.active && styles.navTextActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 130,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  greeting: {
    fontSize: 22,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.heading,
  },
  subGreeting: {
    fontSize: 13,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.medium,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 16,
    elevation: 3,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.body,
  },
  categoryScroll: {
    marginBottom: 20,
  },
  chip: {
    backgroundColor: theme.colors.secondary,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: theme.colors.primaryDark,
    fontFamily: theme.fonts.bold,
  },
  chipTextActive: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 22,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.heading,
    marginBottom: 14,
  },
  sectionCount: {
    fontSize: 14,
    color: theme.colors.text.hint,
    fontFamily: theme.fonts.medium,
  },
  booksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 48,
  },
  emptyText: {
    fontSize: 18,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.heading,
    marginBottom: 6,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.text.hint,
    fontFamily: theme.fonts.body,
  },
  bottomNav: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 20,
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 32,
    paddingVertical: 10,
    paddingHorizontal: 8,
    elevation: 12,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navIconWrap: {
    width: 44,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  navIconWrapActive: {
    backgroundColor: theme.colors.primary,
  },
  navText: {
    fontSize: 11,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.medium,
  },
  navTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.fonts.bold,
  },
});

export default HomeScreen;