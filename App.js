import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Importar pantallas
import HomeScreen from './src/screens/HomeScreen';
import GenderPredictor from './src/screens/GenderPredictor';
import AgePredictor from './src/screens/AgePredictor';
import CountryUniversities from './src/screens/CountryUniversities';
import WeatherRD from './src/screens/WeatherRD';
import PokemonSearch from './src/screens/PokemonSearch';
import WordpressNews from './src/screens/WordpressNews';
import About from './src/screens/About';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Caja de Herramientas' }}
        />
        <Stack.Screen 
          name="GenderPredictor" 
          component={GenderPredictor}
          options={{ title: 'Predicción de Género' }}
        />
        <Stack.Screen 
          name="AgePredictor" 
          component={AgePredictor}
          options={{ title: 'Predicción de Edad' }}
        />
        <Stack.Screen 
          name="CountryUniversities" 
          component={CountryUniversities}
          options={{ title: 'Universidades por País' }}
        />
        <Stack.Screen 
          name="WeatherRD" 
          component={WeatherRD}
          options={{ title: 'Clima en RD' }}
        />
        <Stack.Screen 
          name="PokemonSearch" 
          component={PokemonSearch}
          options={{ title: 'Búsqueda de Pokémon' }}
        />
        <Stack.Screen 
          name="WordpressNews" 
          component={WordpressNews}
          options={{ title: 'Noticias WordPress' }}
        />
        <Stack.Screen 
          name="About" 
          component={About}
          options={{ title: 'Acerca de' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}