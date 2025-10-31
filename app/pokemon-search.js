import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import axios from 'axios';
import { Audio } from 'expo-av';

export default function PokemonSearch() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sound, setSound] = useState(null);

  const searchPokemon = async () => {
    if (!pokemonName.trim()) {
      Alert.alert('Error', 'Por favor ingresa el nombre de un Pokémon');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`
      );
      setPokemonData(response.data);
    } catch (error) {
      Alert.alert('Error', 'Pokémon no encontrado. Verifica el nombre.');
      console.error(error);
      setPokemonData(null);
    } finally {
      setLoading(false);
    }
  };

  const playCry = async () => {
    if (!pokemonData) return;

    try {
      // La API de Pokémon tiene URLs para los sonidos
      const cryUrl = `https://play.pokemonshowdown.com/audio/cries/${pokemonData.name}.mp3`;
      
      const { sound: soundObject } = await Audio.Sound.createAsync(
        { uri: cryUrl },
        { shouldPlay: true }
      );
      setSound(soundObject);
      
      await soundObject.playAsync();
    } catch (error) {
      // Si falla, usamos un sonido por defecto
      try {
        const { sound: soundObject } = await Audio.Sound.createAsync(
          require('../../assets/pokemon-cry.mp3') // Necesitarías este archivo
        );
        setSound(soundObject);
        await soundObject.playAsync();
      } catch (fallbackError) {
        Alert.alert('Info', 'Sonido no disponible para este Pokémon');
      }
    }
  };

  const getTypeColor = (type) => {
    const typeColors = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#68A090';
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>🔍 Búsqueda Pokémon</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Ingresa el nombre de un Pokémon (ej: pikachu)"
          value={pokemonName}
          onChangeText={setPokemonName}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity 
          style={styles.button} 
          onPress={searchPokemon}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>⚡ Buscar Pokémon</Text>
          )}
        </TouchableOpacity>

        {pokemonData && (
          <ScrollView style={styles.pokemonCard} showsVerticalScrollIndicator={false}>
            <View style={styles.pokemonHeader}>
              <Text style={styles.pokemonName}>
                #{pokemonData.id} {pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1)}
              </Text>
            </View>
            
            <Image
              source={{ uri: pokemonData.sprites.front_default }}
              style={styles.pokemonImage}
              resizeMode="contain"
            />
            
            <TouchableOpacity style={styles.soundButton} onPress={playCry}>
              <Text style={styles.soundButtonText}>🔊 Reproducir Sonido</Text>
            </TouchableOpacity>
            
            <View style={styles.statsSection}>
              <Text style={styles.sectionTitle}>📊 Estadísticas</Text>
              <Text style={styles.statText}>
                Experiencia Base: {pokemonData.base_experience || 'N/A'}
              </Text>
              <Text style={styles.statText}>
                Altura: {(pokemonData.height / 10).toFixed(1)} m
              </Text>
              <Text style={styles.statText}>
                Peso: {(pokemonData.weight / 10).toFixed(1)} kg
              </Text>
            </View>
            
            <View style={styles.typesSection}>
              <Text style={styles.sectionTitle}>🎨 Tipos</Text>
              <View style={styles.typesContainer}>
                {pokemonData.types.map((typeInfo, index) => (
                  <View 
                    key={index}
                    style={[
                      styles.typeBadge,
                      { backgroundColor: getTypeColor(typeInfo.type.name) }
                    ]}
                  >
                    <Text style={styles.typeText}>
                      {typeInfo.type.name.toUpperCase()}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
            
            <View style={styles.abilitiesSection}>
              <Text style={styles.sectionTitle}>🌟 Habilidades</Text>
              {pokemonData.abilities.map((abilityInfo, index) => (
                <View key={index} style={styles.abilityItem}>
                  <Text style={styles.abilityText}>
                    • {abilityInfo.ability.name.replace('-', ' ')}
                    {abilityInfo.is_hidden && ' (Oculta)'}
                  </Text>
                </View>
              ))}
            </View>
            
            <View style={styles.statsGrid}>
              <Text style={styles.sectionTitle}>💪 Stats Base</Text>
              {pokemonData.stats.map((statInfo, index) => (
                <View key={index} style={styles.statItem}>
                  <Text style={styles.statName}>
                    {statInfo.stat.name.replace('-', ' ')}:
                  </Text>
                  <Text style={styles.statValue}>{statInfo.base_stat}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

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
    marginBottom: 30,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#ef4444',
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
  pokemonCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  pokemonHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  pokemonImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 15,
  },
  soundButton: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  soundButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  statText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  typesSection: {
    marginBottom: 20,
  },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  typeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  abilitiesSection: {
    marginBottom: 20,
  },
  abilityItem: {
    marginBottom: 5,
  },
  abilityText: {
    fontSize: 16,
    color: '#666',
  },
  statsGrid: {
    marginBottom: 10,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statName: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
});