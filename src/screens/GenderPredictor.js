import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity,
  Alert,
  ActivityIndicator 
} from 'react-native';
import axios from 'axios';

const GenderPredictor = () => {
  const [name, setName] = useState('');
  const [genderData, setGenderData] = useState(null);
  const [loading, setLoading] = useState(false);

  const predictGender = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`https://api.genderize.io/?name=${name}`);
      setGenderData(response.data);
    } catch (error) {
      Alert.alert('Error', 'No se pudo obtener la predicción');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundColor = () => {
    if (!genderData) return '#f5f5f5';
    return genderData.gender === 'male' ? '#dbeafe' : '#fce7f3';
  };

  const getTextColor = () => {
    if (!genderData) return '#333';
    return genderData.gender === 'male' ? '#1e40af' : '#be185d';
  };

  return (
    <View style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
      <Text style={styles.title}>Predicción de Género</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={predictGender}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Predecir Género</Text>
        )}
      </TouchableOpacity>

      {genderData && (
        <View style={styles.resultContainer}>
          <Text style={[styles.resultText, { color: getTextColor() }]}>
            Nombre: {genderData.name}
          </Text>
          <Text style={[styles.resultText, { color: getTextColor() }]}>
            Género: {genderData.gender === 'male' ? 'Masculino 👨' : 'Femenino 👩'}
          </Text>
          <Text style={[styles.resultText, { color: getTextColor() }]}>
            Probabilidad: {(genderData.probability * 100).toFixed(1)}%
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
  resultContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '500',
  },
});

export default GenderPredictor;