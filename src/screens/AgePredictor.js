import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image 
} from 'react-native';
import axios from 'axios';

const AgePredictor = () => {
  const [name, setName] = useState('');
  const [ageData, setAgeData] = useState(null);
  const [loading, setLoading] = useState(false);

  const predictAge = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`https://api.agify.io/?name=${name}`);
      setAgeData(response.data);
    } catch (error) {
      Alert.alert('Error', 'No se pudo obtener la predicción');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getAgeCategory = (age) => {
    if (age < 30) return { category: 'Joven', image: require('../../assets/young.png'), color: '#dcfce7' };
    if (age < 60) return { category: 'Adulto', image: require('../../assets/adult.png'), color: '#fef3c7' };
    return { category: 'Anciano', image: require('../../assets/elderly.png'), color: '#fce7f3' };
  };

  const ageInfo = ageData ? getAgeCategory(ageData.age) : null;

  return (
    <View style={[styles.container, { backgroundColor: ageInfo?.color || '#f5f5f5' }]}>
      <Text style={styles.title}>Predicción de Edad</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={predictAge}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Predecir Edad</Text>
        )}
      </TouchableOpacity>

      {ageData && ageInfo && (
        <View style={styles.resultContainer}>
          <Image 
            source={ageInfo.image} 
            style={styles.ageImage}
            resizeMode="contain"
          />
          <Text style={styles.resultText}>
            Nombre: {ageData.name}
          </Text>
          <Text style={styles.resultText}>
            Edad estimada: {ageData.age} años
          </Text>
          <Text style={styles.categoryText}>
            Categoría: {ageInfo.category}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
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
    width: '100%',
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
    width: '100%',
  },
  ageImage: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '500',
    color: '#333',
  },
  categoryText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginTop: 10,
  },
});

export default AgePredictor;