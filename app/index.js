import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image 
} from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const tools = [
    { 
      title: 'Predicción de Género', 
      screen: '/gender-predictor',
      description: 'Descubre el género por nombre',
      icon: '👨‍👩'
    },
    { 
      title: 'Predicción de Edad', 
      screen: '/age-predictor',
      description: 'Estima la edad por nombre',
      icon: '🎂'
    },
    { 
      title: 'Universidades', 
      screen: '/country-universities',
      description: 'Busca universidades por país',
      icon: '🎓'
    },
    { 
      title: 'Clima RD', 
      screen: '/weather-rd',
      description: 'Clima actual en República Dominicana',
      icon: '🌤️'
    },
    { 
      title: 'Búsqueda Pokémon', 
      screen: '/pokemon-search',
      description: 'Encuentra información de Pokémon',
      icon: '⚡'
    },
    { 
      title: 'Noticias WordPress', 
      screen: '/wordpress-news',
      description: 'Últimas noticias de sitios WordPress',
      icon: '📰'
    },
    { 
      title: 'Acerca de', 
      screen: '/about',
      description: 'Información del desarrollador',
      icon: '👨‍💻'
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>🧰</Text>
        <Text style={styles.title}>Caja de Herramientas</Text>
        <Text style={styles.subtitle}>Una app multipropósito</Text>
      </View>

      <View style={styles.toolsGrid}>
        {tools.map((tool, index) => (
          <Link href={tool.screen} key={index} asChild>
            <TouchableOpacity style={styles.toolCard}>
              <Text style={styles.toolIcon}>{tool.icon}</Text>
              <Text style={styles.toolTitle}>{tool.title}</Text>
              <Text style={styles.toolDescription}>{tool.description}</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  icon: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  toolsGrid: {
    padding: 15,
  },
  toolCard: {
    backgroundColor: 'white',
    padding: 20,
    margin: 5,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  toolIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  toolTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  toolDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});