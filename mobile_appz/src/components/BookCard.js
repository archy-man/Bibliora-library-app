import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

const BookCard = ({ book, onPress, onBorrow, onReserve }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [liked, setLiked] = useState(false);
  const isAvailable = book.availableCopies > 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        {book.imageUrl && !imgFailed ? (
          <Image
            source={{ uri: book.imageUrl }}
            style={styles.bookImage}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="book-outline" size={36} color={theme.colors.primaryLight} />
          </View>
        )}

        <TouchableOpacity
          style={styles.heart}
          onPress={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
        >
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={18}
            color={liked ? '#E5484D' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{book.author}</Text>

        <View style={styles.metaRow}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText} numberOfLines={1}>{book.category}</Text>
          </View>
        </View>

        <Text style={[styles.availabilityText, isAvailable ? styles.available : styles.unavailable]}>
          {isAvailable ? `${book.availableCopies} available` : 'Not available'}
        </Text>

        {isAvailable ? (
          <TouchableOpacity
            style={styles.borrowButton}
            onPress={(e) => {
              e.stopPropagation();
              onBorrow();
            }}
          >
            <Text style={styles.buttonText}>Borrow</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.reserveButton}
            onPress={(e) => {
              e.stopPropagation();
              onReserve();
            }}
          >
            <Text style={styles.buttonText}>Reserve</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    marginBottom: 16,
    elevation: 4,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  imageContainer: {
    height: 200,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  bookImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 15,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.bold,
    marginBottom: 2,
  },
  author: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    fontFamily: theme.fonts.body,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: theme.colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    maxWidth: '100%',
  },
  categoryText: {
    fontSize: 11,
    color: theme.colors.primaryDark,
    fontFamily: theme.fonts.bold,
  },
  availabilityText: {
    fontSize: 12,
    fontFamily: theme.fonts.bold,
    marginBottom: 10,
  },
  available: {
    color: theme.colors.success,
  },
  unavailable: {
    color: theme.colors.error,
  },
  borrowButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  reserveButton: {
    backgroundColor: theme.colors.warning,
    borderRadius: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 13,
    color: '#fff',
    fontFamily: theme.fonts.bold,
  },
});

export default BookCard;