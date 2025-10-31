import axios from 'axios';

// Servicio para el clima (usaremos OpenWeatherMap como ejemplo)
export const getWeather = async (city = 'Santo Domingo') => {
  try {
    // Nota: Necesitarás una API key de OpenWeatherMap
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=TU_API_KEY&units=metric&lang=es`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Servicio para Pokémon
export const getPokemon = async (name) => {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Servicio para noticias WordPress (ejemplo con WordPress.com)
export const getWordPressNews = async () => {
  try {
    const response = await axios.get('https://public-api.wordpress.com/rest/v1.1/sites/example.wordpress.com/posts?number=3');
    return response.data;
  } catch (error) {
    throw error;
  }
};