import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import axios from 'axios';

const API_URL = 'https://omnivation-api-81002a93597c.herokuapp.com';

interface Listing {
  id: number;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  agency: string;
}

export default function HomeScreen() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/listings`);
      setListings(response.data || []);
    } catch (error) {
      console.error('Erreur:', error);
      // Données de démonstration
      setListings([
        {
          id: 1,
          title: 'Appartement 3 pièces à Paris',
          price: 450000,
          location: 'Paris 15e',
          bedrooms: 3,
          bathrooms: 1,
          area: 65,
          image: 'https://via.placeholder.com/300x200?text=Apt+1',
          agency: 'Agence Paris',
        },
        {
          id: 2,
          title: 'Maison 4 pièces à Versailles',
          price: 650000,
          location: 'Versailles',
          bedrooms: 4,
          bathrooms: 2,
          area: 120,
          image: 'https://via.placeholder.com/300x200?text=Maison+1',
          agency: 'Agence Versailles',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderListing = ({ item }: { item: Listing }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price.toLocaleString('fr-FR')} €</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        <View style={styles.features}>
          <Text style={styles.feature}>🛏️ {item.bedrooms}</Text>
          <Text style={styles.feature}>🚿 {item.bathrooms}</Text>
          <Text style={styles.feature}>📐 {item.area}m²</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏠 Real Estate</Text>
        <Text style={styles.headerSubtitle}>Trouvez votre bien idéal</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      ) : (
        <FlatList
          data={listings}
          renderItem={renderListing}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#667eea',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#eee',
    marginTop: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#667eea',
    fontSize: 16,
  },
  listContent: {
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#eee',
  },
  cardContent: {
    padding: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  feature: {
    fontSize: 12,
    color: '#555',
  },
});
