export interface City {
  name: string;
  lat: number;
  lon: number;
}

export interface Country {
  name: string;
  code: string;
  cities: City[];
}

export interface CitiesData {
  countries: Country[];
}

export interface CurrentWeather {
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  weather_code: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
}

export interface CityWeatherData {
  country: string;
  country_code: string;
  city: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  current: CurrentWeather | null;
  history_24h: unknown | null;
}

export interface WeatherSummary {
  total_cities: number;
  avg_temperature: number;
  avg_humidity: number;
  hottest_city: string;
  coldest_city: string;
}

export interface DailyWeatherData {
  date: string;
  timestamp: string;
  summary: WeatherSummary;
  cities: CityWeatherData[];
}

export interface ProcessedData {
  dailyData: DailyWeatherData[];
  hottestCities: CityWeatherData[];
  coldestCities: CityWeatherData[];
  windiestCities: CityWeatherData[];
  mostHumidCities: CityWeatherData[];
  countries: { name: string; count: number; avgTemp: number }[];
}

export type WeatherCode = {
  code: number;
  description: string;
  icon: string;
};

export const WEATHER_CODES: Record<number, { description: string; icon: string }> = {
  0: { description: "Clear sky", icon: "☀️" },
  1: { description: "Mainly clear", icon: "🌤️" },
  2: { description: "Partly cloudy", icon: "⛅" },
  3: { description: "Overcast", icon: "☁️" },
  45: { description: "Fog", icon: "🌫️" },
  48: { description: "Depositing rime fog", icon: "🌫️" },
  51: { description: "Light drizzle", icon: "🌧️" },
  53: { description: "Moderate drizzle", icon: "🌧️" },
  55: { description: "Dense drizzle", icon: "🌧️" },
  61: { description: "Slight rain", icon: "🌧️" },
  63: { description: "Moderate rain", icon: "🌧️" },
  65: { description: "Heavy rain", icon: "🌧️" },
  71: { description: "Slight snow", icon: "🌨️" },
  73: { description: "Moderate snow", icon: "🌨️" },
  75: { description: "Heavy snow", icon: "🌨️" },
  80: { description: "Slight rain showers", icon: "🌦️" },
  81: { description: "Moderate rain showers", icon: "🌦️" },
  82: { description: "Violent rain showers", icon: "⛈️" },
  95: { description: "Thunderstorm", icon: "⛈️" },
  96: { description: "Thunderstorm with hail", icon: "⛈️" },
  99: { description: "Thunderstorm with heavy hail", icon: "⛈️" },
};