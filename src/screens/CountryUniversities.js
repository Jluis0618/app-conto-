

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  FlatList,
  Linking 
} from 'react-native';
import axios from 'axios';

const CountryUniversities = () => {
  const [country, setCountry] = useState('');
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchUniversities = async () => {
    if (!country.trim()) {
      Alert.alert('Error', 'Por favor ingresa un país');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(
        `https://adamix.net/proxy.php?country=${encodeURIComponent(country)}`
      );
      
      if (response.data && Array.isArray(response.data)) {
        setUniversities(response.data);
      } else {
        Alert.alert('Info', 'No se encontraron universidades para este país');
        setUniversities([]);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo obtener la información');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openWebsite = (url) => {
    Linking.openURL(url).catch(err => 
      Alert.alert('Error', 'No se pudo abrir el enlace')
    );
  };

  const renderUniversity = ({ item }) => (
    <View style={styles.universityCard}>
      <Text style={styles.universityName}>{item.nombre || 'Nombre no disponible'}</Text>
      <Text style={styles.universityDomain}>
        Dominio: {item.dominio || 'No disponible'}
      </Text>
      {item.pagina_web && (
        <TouchableOpacity 
          style={styles.websiteButton}
          onPress={() => openWebsite(item.pagina_web)}
        >
          <Text style={styles.websiteText}>Visitar Sitio Web</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universidades por País</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Ingresa un país (en inglés)"
        value={country}
        onChangeText={setCountry}
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={searchUniversities}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Buscar Universidades</Text>
        )}
      </TouchableOpacity>

      <FlatList
        data={universities}
        renderItem={renderUniversity}
        keyExtractor={(item, index) => index.toString()}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !loading && (
            <Text style={styles.emptyText}>
              {country ? 'No se encontraron universidades' : 'Ingresa un país para buscar'}
            </Text>
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  universityCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  universityName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  universityDomain: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  websiteButton: {
    backgroundColor: '#10b981',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  websiteText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 20,
  },
});

export default CountryUniversities;