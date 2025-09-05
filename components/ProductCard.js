import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProductCard = ({ product, reasoning, rank }) => {
  const [expanded, setExpanded] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return '#ffd700'; // Gold
      case 2:
        return '#c0c0c0'; // Silver
      case 3:
        return '#cd7f32'; // Bronze
      default:
        return '#6366f1';
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return 'trophy';
      case 2:
        return 'medal';
      case 3:
        return 'ribbon';
      default:
        return 'star';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.rankContainer}>
          <View style={[styles.rankBadge, { backgroundColor: getRankColor(rank) }]}>
            <Ionicons name={getRankIcon(rank)} size={16} color="#ffffff" />
            <Text style={styles.rankText}>#{rank}</Text>
          </View>
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.productName}>{product.product_name}</Text>
          <Text style={styles.brand}>{product.brand}</Text>
        </View>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>

      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>{product.description}</Text>
      </View>

      <View style={styles.categoryContainer}>
        <View style={styles.categoryTag}>
          <Ionicons name="medical" size={16} color="rgba(255, 255, 255, 0.7)" />
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.reasoningButton}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.reasoningButtonContent}>
          <Ionicons name="bulb" size={16} color="#6366f1" />
          <Text style={styles.reasoningButtonText}>
            Why this recommendation?
          </Text>
          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#6366f1"
          />
        </View>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.reasoningContainer}>
          <Text style={styles.reasoningText}>{reasoning}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  rankContainer: {
    marginRight: 12,
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rankText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  titleContainer: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  brand: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10b981',
  },
  descriptionContainer: {
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  categoryContainer: {
    marginBottom: 12,
  },
  categoryTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
  reasoningButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  reasoningButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reasoningButtonText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginLeft: 8,
  },
  reasoningContainer: {
    marginTop: 12,
    padding: 16,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  reasoningText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default ProductCard;
