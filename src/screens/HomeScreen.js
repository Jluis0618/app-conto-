import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image 
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  const tools = [
    { 
      title: 'Predicción de Género', 
      screen: 'GenderPredictor',
      description: 'Descubre el género por nombre'
    },
    { 
      title: 'Predicción de Edad', 
      screen: 'AgePredictor',
      description: 'Estima la edad por nombre'
    },
    { 
      title: 'Universidades', 
      screen: 'CountryUniversities',
      description: 'Busca universidades por país'
    },
    { 
      title: 'Clima RD', 
      screen: 'WeatherRD',
      description: 'Clima actual en República Dominicana'
    },
    { 
      title: 'Búsqueda Pokémon', 
      screen: 'PokemonSearch',
      description: 'Encuentra información de Pokémon'
    },
    { 
      title: 'Noticias WordPress', 
      screen: 'WordpressNews',
      description: 'Últimas noticias de sitios WordPress'
    },
    { 
      title: 'Acerca de', 
      screen: 'About',
      description: 'Información del desarrollador'
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('../../assets/toolbox.jpg')} 
          style={styles.toolboxImage}
          resizeMode="contain"
        />
        <Text style={styles.title}>Caja de Herramientas</Text>
        <Text style={styles.subtitle}>Una app multipropósito</Text>
      </View>

      <View style={styles.toolsGrid}>
        {tools.map((tool, index) => (
          <TouchableOpacity
            key={index}
            style={styles.toolCard}
            onPress={() => navigation.navigate(tool.screen)}
          >
            <Text style={styles.toolTitle}>{tool.title}</Text>
            <Text style={styles.toolDescription}>{tool.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  toolboxImage: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  toolsGrid: {
    padding: 10,
  },
  toolCard: {
    backgroundColor: 'white',
    padding: 20,
    margin: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toolTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  toolDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default HomeScreen;