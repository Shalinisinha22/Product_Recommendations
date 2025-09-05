import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const QueryInput = ({ query, setQuery, onSearch, onClear, loading }) => {
  const handleSubmit = () => {
    if (query.trim() && !loading) {
      onSearch(query);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="e.g., I need a lightweight laptop for travel with long battery life"
          placeholderTextColor="rgba(255, 255, 255, 0.7)"
          value={query}
          onChangeText={setQuery}
          multiline
          maxLength={500}
          editable={!loading}
        />
        {query.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={onClear}
            disabled={loading}
          >
            <Ionicons name="close-circle" size={24} color="rgba(255, 255, 255, 0.7)" />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={[styles.searchButton, loading && styles.searchButtonDisabled]}
        onPress={handleSubmit}
        disabled={loading || !query.trim()}
      >
        {loading ? (
          <ActivityIndicator color="#6366f1" size="small" />
        ) : (
          <>
            <Ionicons name="search" size={20} color="#6366f1" />
            <Text style={styles.searchButtonText}>Find Products</Text>
          </>
        )}
      </TouchableOpacity>

      <View style={styles.characterCount}>
        <Text style={styles.characterCountText}>
          {query.length}/500 characters
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  inputContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingRight: 50,
    fontSize: 16,
    color: '#ffffff',
    textAlignVertical: 'top',
    minHeight: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  clearButton: {
    position: 'absolute',
    right: 15,
    top: 15,
    padding: 5,
  },
  searchButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  searchButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  searchButtonText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  characterCount: {
    alignItems: 'flex-end',
  },
  characterCountText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
  },
});

export default QueryInput;
