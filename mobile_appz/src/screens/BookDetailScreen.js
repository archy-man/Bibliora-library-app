import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../styles/theme';

export default function BookDetailScreen({ route, navigation }) {
  const { book } = route.params;
  const [imgFailed, setImgFailed] = useState(false);
  const available = book.availableCopies > 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Book details</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.coverShadow}>
            {book.imageUrl && !imgFailed ? (
              <Image
                source={{ uri: book.imageUrl }}
                style={styles.cover}
                onError={() => setImgFailed(true)}
              />
            ) : (
              <View style={[styles.cover, styles.coverEmpty]}>
                <Text style={styles.coverEmptyText}>No Image</Text>
              </View>
            )}
          </View>
        </View>

        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>

        <View style={styles.chipsRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{book.category}</Text>
          </View>
          <View style={[styles.chip, available ? styles.chipOk : styles.chipNo]}>
            <Text style={[styles.chipText, { color: available ? '#1f7a52' : '#b3333a' }]}>
              {available
                ? `${book.availableCopies} of ${book.totalCopies} available`
                : 'Not available'}
            </Text>
          </View>
        </View>

        <Text style={styles.label}>About this book</Text>
        <Text style={styles.text}>{book.description || 'No description.'}</Text>

        <View style={styles.infoCard}>
          <InfoRow label="Publisher" value={book.publisher} />
          <InfoRow label="Year" value={String(book.publishedYear)} />
          <InfoRow label="ISBN" value={book.isbn} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { fontSize: 22, color: theme.colors.primary, fontWeight: 'bold' },
  topTitle: { fontSize: 16, color: theme.colors.text.secondary, fontWeight: '600' },
  content: { padding: 20, paddingBottom: 40 },
  hero: { alignItems: 'center', marginBottom: 24 },
  coverShadow: {
    borderRadius: 18,
    elevation: 10,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    backgroundColor: theme.colors.surface,
  },
  cover: { width: 220, height: 320, borderRadius: 18, resizeMode: 'cover' },
  coverEmpty: {
    backgroundColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverEmptyText: { color: theme.colors.text.hint, fontWeight: '600' },
  title: {
    fontSize: 28,
    color: theme.colors.text.primary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  author: {
    fontSize: 16,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  chip: {
    backgroundColor: theme.colors.secondary,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    margin: 4,
  },
  chipOk: { backgroundColor: theme.colors.pastelGreen },
  chipNo: { backgroundColor: '#FADADD' },
  chipText: { fontSize: 13, color: theme.colors.primaryDark, fontWeight: 'bold' },
  label: {
    fontSize: 20,
    color: theme.colors.text.primary,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.text.secondary,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: { color: theme.colors.text.secondary, fontWeight: '600' },
  infoValue: { color: theme.colors.text.primary, fontWeight: 'bold' },
});