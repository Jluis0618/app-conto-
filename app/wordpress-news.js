import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Linking,
  Image,
  RefreshControl
} from 'react-native';
import axios from 'axios';

export default function WordpressNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Usaremos una API de WordPress.com como ejemplo
  const fetchNews = async () => {
    try {
      // API de WordPress.com para noticias de tecnología
      const response = await axios.get(
        'https://public-api.wordpress.com/rest/v1.1/sites/techcrunch.com/posts?number=3'
      );
      
      if (response.data && response.data.posts) {
        setNews(response.data.posts);
      } else {
        // Datos de ejemplo en caso de que falle la API
        setNews(getSampleNews());
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      // Datos de ejemplo en caso de error
      setNews(getSampleNews());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const getSampleNews = () => [
    {
      ID: 1,
      title: 'Últimas tendencias en desarrollo móvil',
      excerpt: 'Descubre las nuevas tecnologías que están revolucionando el desarrollo de aplicaciones móviles en 2024.',
      URL: 'https://wordpress.org/news/',
      featured_image: 'https://via.placeholder.com/300x150/3B82F6/FFFFFF?text=Mobile+Dev'
    },
    {
      ID: 2,
      title: 'React Native vs Flutter: Comparativa 2024',
      excerpt: 'Análisis detallado de los dos frameworks más populares para desarrollo cross-platform.',
      URL: 'https://wordpress.org/news/',
      featured_image: 'https://via.placeholder.com/300x150/10B981/FFFFFF?text=React+Native'
    },
    {
      ID: 3,
      title: 'WordPress celebra su 20vo aniversario',
      excerpt: 'La plataforma más popular para creación de sitios web cumple 20 años de innovación continua.',
      URL: 'https://wordpress.org/news/',
      featured_image: 'https://via.placeholder.com/300x150/8B5CF6/FFFFFF?text=WordPress'
    }
  ];

  useEffect(() => {
    fetchNews();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchNews();
  };

  const openNews = (url) => {
    Linking.openURL(url).catch(err => 
      Alert.alert('Error', 'No se pudo abrir la noticia')
    );
  };

  const formatExcerpt = (excerpt) => {
    // Limpiar HTML tags del excerpt
    return excerpt.replace(/<[^>]*>/g, '').substring(0, 120) + '...';
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Cargando noticias...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.logo}>WP</Text>
        <Text style={styles.title}>📰 Últimas Noticias</Text>
        <Text style={styles.subtitle}>Powered by WordPress</Text>
      </View>

      <View style={styles.newsContainer}>
        {news.map((item, index) => (
          <View key={item.ID || index} style={styles.newsCard}>
            <View style={styles.newsHeader}>
              <View style={styles.wordpressLogo}>
                <Text style={styles.wordpressLogoText}>WP</Text>
              </View>
              <Text style={styles.newsSource}>WordPress News</Text>
            </View>
            
            {item.featured_image && (
              <Image
                source={{ uri: item.featured_image }}
                style={styles.newsImage}
                resizeMode="cover"
              />
            )}
            
            <Text style={styles.newsTitle}>
              {item.title}
            </Text>
            
            <Text style={styles.newsExcerpt}>
              {formatExcerpt(item.excerpt || 'Descripción no disponible.')}
            </Text>
            
            <TouchableOpacity 
              style={styles.readButton}
              onPress={() => openNews(item.URL)}
            >
              <Text style={styles.readButtonText}>📖 Leer Noticia Completa</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Acerca de WordPress</Text>
        <Text style={styles.infoText}>
          WordPress es la plataforma de código abierto más popular para crear sitios web y blogs.
        </Text>
        <Text style={styles.infoText}>
          Más del 40% de todos los sitios web en Internet usan WordPress.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    alignItems: 'center',
    padding: 25,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  logo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#21759b',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  newsContainer: {
    padding: 15,
  },
  newsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  newsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  wordpressLogo: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#21759b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  wordpressLogoText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  newsSource: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  newsImage: {
    width: '100%',
    height: 150,
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    padding: 15,
    paddingBottom: 10,
  },
  newsExcerpt: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    padding: 15,
    paddingTop: 0,
  },
  readButton: {
    backgroundColor: '#21759b',
    margin: 15,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  readButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#e7f3ff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#21759b',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#21759b',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
    lineHeight: 20,
  },
});