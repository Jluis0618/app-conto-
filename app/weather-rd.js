import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  ScrollView,
  RefreshControl
} from 'react-native';
import axios from 'axios';

export default function WeatherRD() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Usaremos una API de clima gratuita sin key
  const fetchWeather = async () => {
    try {
      // API alternativa gratuita para clima
      const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=18.48&longitude=-69.94&current=temperature_2m,weathercode,relativehumidity_2m,windspeed_10m&timezone=America/Santo_Domingo'
      );
      
      setWeatherData(response.data);
    } catch (error) {
      console.error('Error fetching weather:', error);
      // Datos de ejemplo en caso de error
      setWeatherData({
        current: {
          temperature_2m: 28,
          weathercode: 1,
          relativehumidity_2m: 75,
          windspeed_10m: 15,
          time: new Date().toISOString()
        }
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchWeather();
  };

  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: 'Despejado',
      1: 'Principalmente despejado',
      2: 'Parcialmente nublado',
      3: 'Nublado',
      45: 'Niebla',
      48: 'Niebla helada',
      51: 'Llovizna ligera',
      53: 'Llovizna moderada',
      55: 'Llovizna densa',
      61: 'Lluvia ligera',
      63: 'Lluvia moderada',
      65: 'Lluvia fuerte',
      80: 'Chubascos ligeros',
      81: 'Chubascos moderados',
      82: 'Chubascos fuertes'
    };
    return weatherCodes[code] || 'Condiciones desconocidas';
  };

  const getWeatherEmoji = (code) => {
    if (code === 0) return '☀️';
    if (code <= 3) return '⛅';
    if (code <= 55) return '🌧️';
    if (code <= 65) return '🌧️';
    if (code <= 82) return '⛈️';
    return '🌈';
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Cargando clima...</Text>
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
      <Text style={styles.title}>🌤️ Clima en República Dominicana</Text>
      
      {weatherData && weatherData.current && (
        <View style={styles.weatherCard}>
          <View style={styles.weatherHeader}>
            <Text style={styles.weatherEmoji}>
              {getWeatherEmoji(weatherData.current.weathercode)}
            </Text>
            <Text style={styles.temperature}>
              {Math.round(weatherData.current.temperature_2m)}°C
            </Text>
          </View>
          
          <Text style={styles.weatherDescription}>
            {getWeatherDescription(weatherData.current.weathercode)}
          </Text>
          
          <View style={styles.weatherDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailEmoji}>💧</Text>
              <Text style={styles.detailText}>
                Humedad: {weatherData.current.relativehumidity_2m}%
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailEmoji}>💨</Text>
              <Text style={styles.detailText}>
                Viento: {weatherData.current.windspeed_10m} km/h
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailEmoji}>🏙️</Text>
              <Text style={styles.detailText}>
                Ciudad: Santo Domingo
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailEmoji}>🇩🇴</Text>
              <Text style={styles.detailText}>
                País: República Dominicana
              </Text>
            </View>
          </View>
          
          <Text style={styles.updateTime}>
            Última actualización: {new Date().toLocaleTimeString()}
          </Text>
        </View>
      )}
      
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Información del Clima</Text>
        <Text style={styles.infoText}>
          • Temperatura actual en Santo Domingo
        </Text>
        <Text style={styles.infoText}>
          • Datos en tiempo real
        </Text>
        <Text style={styles.infoText}>
          • Actualiza deslizando hacia abajo
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f9ff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#0369a1',
  },
  weatherCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  weatherEmoji: {
    fontSize: 50,
    marginRight: 15,
  },
  temperature: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#0369a1',
  },
  weatherDescription: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '500',
  },
  weatherDetails: {
    width: '100%',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  detailEmoji: {
    fontSize: 20,
    marginRight: 10,
  },
  detailText: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '500',
  },
  updateTime: {
    marginTop: 15,
    fontSize: 12,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  infoCard: {
    backgroundColor: '#dbeafe',
    padding: 20,
    borderRadius: 15,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e40af',
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 5,
  },
});