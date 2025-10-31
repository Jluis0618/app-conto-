import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            title: "Caja de Herramientas",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="gender-predictor" 
          options={{ 
            title: "Predicción de Género",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="age-predictor" 
          options={{ 
            title: "Predicción de Edad",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="country-universities" 
          options={{ 
            title: "Universidades por País",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="weather-rd" 
          options={{ 
            title: "Clima en RD",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="pokemon-search" 
          options={{ 
            title: "Búsqueda Pokémon",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="wordpress-news" 
          options={{ 
            title: "Noticias WordPress",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
        <Stack.Screen 
          name="about" 
          options={{ 
            title: "Acerca de",
            headerStyle: { backgroundColor: '#3b82f6' },
            headerTintColor: '#fff',
          }} 
        />
      </Stack>
    </>
  );
}