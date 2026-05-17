import { CityWeatherData, ProcessedData, DailyWeatherData } from "@/types/weather";

// Generate realistic sample weather data based on cities
function generateSampleWeatherData(): DailyWeatherData {
  const cities: CityWeatherData[] = [
    // US
    { country: "United States", country_code: "US", city: "New York", latitude: 40.7128, longitude: -74.006, timestamp: new Date().toISOString(), current: { temperature_2m: 18.5, relative_humidity_2m: 65, apparent_temperature: 17.2, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 180 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Los Angeles", latitude: 34.0522, longitude: -118.2437, timestamp: new Date().toISOString(), current: { temperature_2m: 24.3, relative_humidity_2m: 45, apparent_temperature: 24.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 270 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Chicago", latitude: 41.8781, longitude: -87.6298, timestamp: new Date().toISOString(), current: { temperature_2m: 12.1, relative_humidity_2m: 72, apparent_temperature: 9.8, weather_code: 3, wind_speed_10m: 22, wind_direction_10m: 320 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Houston", latitude: 29.7604, longitude: -95.3698, timestamp: new Date().toISOString(), current: { temperature_2m: 28.7, relative_humidity_2m: 78, apparent_temperature: 33.2, weather_code: 61, wind_speed_10m: 10, wind_direction_10m: 150 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Phoenix", latitude: 33.4484, longitude: -112.074, timestamp: new Date().toISOString(), current: { temperature_2m: 36.2, relative_humidity_2m: 15, apparent_temperature: 34.5, weather_code: 0, wind_speed_10m: 15, wind_direction_10m: 220 }, history_24h: null },
    { country: "United States", country_code: "US", city: "San Francisco", latitude: 37.7749, longitude: -122.4194, timestamp: new Date().toISOString(), current: { temperature_2m: 16.8, relative_humidity_2m: 82, apparent_temperature: 16.2, weather_code: 3, wind_speed_10m: 18, wind_direction_10m: 290 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Seattle", latitude: 47.6062, longitude: -122.3321, timestamp: new Date().toISOString(), current: { temperature_2m: 14.2, relative_humidity_2m: 85, apparent_temperature: 13.1, weather_code: 45, wind_speed_10m: 8, wind_direction_10m: 180 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Miami", latitude: 25.7617, longitude: -80.1918, timestamp: new Date().toISOString(), current: { temperature_2m: 30.5, relative_humidity_2m: 82, apparent_temperature: 37.8, weather_code: 63, wind_speed_10m: 20, wind_direction_10m: 140 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Boston", latitude: 42.3601, longitude: -71.0589, timestamp: new Date().toISOString(), current: { temperature_2m: 15.3, relative_humidity_2m: 68, apparent_temperature: 14.1, weather_code: 1, wind_speed_10m: 14, wind_direction_10m: 250 }, history_24h: null },
    { country: "United States", country_code: "US", city: "Denver", latitude: 39.7392, longitude: -104.9903, timestamp: new Date().toISOString(), current: { temperature_2m: 22.7, relative_humidity_2m: 35, apparent_temperature: 21.5, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 280 }, history_24h: null },
    // UK
    { country: "United Kingdom", country_code: "GB", city: "London", latitude: 51.5074, longitude: -0.1278, timestamp: new Date().toISOString(), current: { temperature_2m: 11.2, relative_humidity_2m: 88, apparent_temperature: 8.9, weather_code: 3, wind_speed_10m: 18, wind_direction_10m: 240 }, history_24h: null },
    { country: "United Kingdom", country_code: "GB", city: "Birmingham", latitude: 52.4862, longitude: -1.8904, timestamp: new Date().toISOString(), current: { temperature_2m: 10.5, relative_humidity_2m: 85, apparent_temperature: 8.2, weather_code: 51, wind_speed_10m: 15, wind_direction_10m: 230 }, history_24h: null },
    { country: "United Kingdom", country_code: "GB", city: "Manchester", latitude: 53.4808, longitude: -2.2426, timestamp: new Date().toISOString(), current: { temperature_2m: 9.8, relative_humidity_2m: 90, apparent_temperature: 7.1, weather_code: 61, wind_speed_10m: 20, wind_direction_10m: 260 }, history_24h: null },
    { country: "United Kingdom", country_code: "GB", city: "Edinburgh", latitude: 55.9533, longitude: -3.1883, timestamp: new Date().toISOString(), current: { temperature_2m: 8.2, relative_humidity_2m: 82, apparent_temperature: 5.4, weather_code: 3, wind_speed_10m: 25, wind_direction_10m: 290 }, history_24h: null },
    { country: "United Kingdom", country_code: "GB", city: "Glasgow", latitude: 55.8642, longitude: -4.2518, timestamp: new Date().toISOString(), current: { temperature_2m: 7.9, relative_humidity_2m: 88, apparent_temperature: 4.8, weather_code: 45, wind_speed_10m: 18, wind_direction_10m: 270 }, history_24h: null },
    // India
    { country: "India", country_code: "IN", city: "Mumbai", latitude: 19.076, longitude: 72.8777, timestamp: new Date().toISOString(), current: { temperature_2m: 32.5, relative_humidity_2m: 78, apparent_temperature: 40.2, weather_code: 63, wind_speed_10m: 12, wind_direction_10m: 220 }, history_24h: null },
    { country: "India", country_code: "IN", city: "Delhi", latitude: 28.7041, longitude: 77.1025, timestamp: new Date().toISOString(), current: { temperature_2m: 38.2, relative_humidity_2m: 45, apparent_temperature: 42.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 290 }, history_24h: null },
    { country: "India", country_code: "IN", city: "Bangalore", latitude: 12.9716, longitude: 77.5946, timestamp: new Date().toISOString(), current: { temperature_2m: 26.8, relative_humidity_2m: 72, apparent_temperature: 29.1, weather_code: 2, wind_speed_10m: 14, wind_direction_10m: 240 }, history_24h: null },
    { country: "India", country_code: "IN", city: "Chennai", latitude: 13.0827, longitude: 80.2707, timestamp: new Date().toISOString(), current: { temperature_2m: 34.1, relative_humidity_2m: 68, apparent_temperature: 38.5, weather_code: 1, wind_speed_10m: 16, wind_direction_10m: 180 }, history_24h: null },
    { country: "India", country_code: "IN", city: "Kolkata", latitude: 22.5726, longitude: 88.3639, timestamp: new Date().toISOString(), current: { temperature_2m: 35.2, relative_humidity_2m: 75, apparent_temperature: 42.1, weather_code: 2, wind_speed_10m: 10, wind_direction_10m: 200 }, history_24h: null },
    // China
    { country: "China", country_code: "CN", city: "Beijing", latitude: 39.9042, longitude: 116.4074, timestamp: new Date().toISOString(), current: { temperature_2m: 24.5, relative_humidity_2m: 35, apparent_temperature: 23.8, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 90 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Shanghai", latitude: 31.2304, longitude: 121.4737, timestamp: new Date().toISOString(), current: { temperature_2m: 22.8, relative_humidity_2m: 72, apparent_temperature: 25.1, weather_code: 2, wind_speed_10m: 14, wind_direction_10m: 120 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Guangzhou", latitude: 23.1291, longitude: 113.2644, timestamp: new Date().toISOString(), current: { temperature_2m: 28.4, relative_humidity_2m: 82, apparent_temperature: 33.2, weather_code: 63, wind_speed_10m: 10, wind_direction_10m: 180 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Shenzhen", latitude: 22.5431, longitude: 114.0579, timestamp: new Date().toISOString(), current: { temperature_2m: 29.1, relative_humidity_2m: 78, apparent_temperature: 34.5, weather_code: 61, wind_speed_10m: 12, wind_direction_10m: 160 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Chengdu", latitude: 30.5728, longitude: 104.0668, timestamp: new Date().toISOString(), current: { temperature_2m: 21.5, relative_humidity_2m: 75, apparent_temperature: 22.8, weather_code: 3, wind_speed_10m: 8, wind_direction_10m: 90 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Hangzhou", latitude: 30.2741, longitude: 120.1551, timestamp: new Date().toISOString(), current: { temperature_2m: 23.2, relative_humidity_2m: 80, apparent_temperature: 26.1, weather_code: 2, wind_speed_10m: 10, wind_direction_10m: 140 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Wuhan", latitude: 30.5928, longitude: 114.3055, timestamp: new Date().toISOString(), current: { temperature_2m: 25.8, relative_humidity_2m: 72, apparent_temperature: 28.4, weather_code: 1, wind_speed_10m: 12, wind_direction_10m: 180 }, history_24h: null },
    { country: "China", country_code: "CN", city: "Xi'an", latitude: 34.3416, longitude: 108.9398, timestamp: new Date().toISOString(), current: { temperature_2m: 26.2, relative_humidity_2m: 45, apparent_temperature: 26.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 60 }, history_24h: null },
    // Japan
    { country: "Japan", country_code: "JP", city: "Tokyo", latitude: 35.6762, longitude: 139.6503, timestamp: new Date().toISOString(), current: { temperature_2m: 22.5, relative_humidity_2m: 75, apparent_temperature: 24.8, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 160 }, history_24h: null },
    { country: "Japan", country_code: "JP", city: "Osaka", latitude: 34.6937, longitude: 135.5023, timestamp: new Date().toISOString(), current: { temperature_2m: 23.1, relative_humidity_2m: 72, apparent_temperature: 25.2, weather_code: 1, wind_speed_10m: 10, wind_direction_10m: 200 }, history_24h: null },
    { country: "Japan", country_code: "JP", city: "Kyoto", latitude: 35.0116, longitude: 135.7681, timestamp: new Date().toISOString(), current: { temperature_2m: 22.8, relative_humidity_2m: 70, apparent_temperature: 24.5, weather_code: 1, wind_speed_10m: 8, wind_direction_10m: 180 }, history_24h: null },
    { country: "Japan", country_code: "JP", city: "Yokohama", latitude: 35.4437, longitude: 139.638, timestamp: new Date().toISOString(), current: { temperature_2m: 21.8, relative_humidity_2m: 78, apparent_temperature: 23.9, weather_code: 2, wind_speed_10m: 14, wind_direction_10m: 140 }, history_24h: null },
    { country: "Japan", country_code: "JP", city: "Sapporo", latitude: 43.0618, longitude: 141.3545, timestamp: new Date().toISOString(), current: { temperature_2m: 15.2, relative_humidity_2m: 68, apparent_temperature: 14.1, weather_code: 3, wind_speed_10m: 10, wind_direction_10m: 220 }, history_24h: null },
    { country: "Japan", country_code: "JP", city: "Nagoya", latitude: 35.1815, longitude: 136.9066, timestamp: new Date().toISOString(), current: { temperature_2m: 23.5, relative_humidity_2m: 70, apparent_temperature: 25.8, weather_code: 1, wind_speed_10m: 10, wind_direction_10m: 180 }, history_24h: null },
    // Germany
    { country: "Germany", country_code: "DE", city: "Berlin", latitude: 52.52, longitude: 13.405, timestamp: new Date().toISOString(), current: { temperature_2m: 14.2, relative_humidity_2m: 65, apparent_temperature: 13.1, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 270 }, history_24h: null },
    { country: "Germany", country_code: "DE", city: "Munich", latitude: 48.1351, longitude: 11.582, timestamp: new Date().toISOString(), current: { temperature_2m: 16.5, relative_humidity_2m: 58, apparent_temperature: 15.8, weather_code: 1, wind_speed_10m: 8, wind_direction_10m: 240 }, history_24h: null },
    { country: "Germany", country_code: "DE", city: "Hamburg", latitude: 53.5511, longitude: 9.9937, timestamp: new Date().toISOString(), current: { temperature_2m: 12.8, relative_humidity_2m: 72, apparent_temperature: 11.2, weather_code: 3, wind_speed_10m: 18, wind_direction_10m: 280 }, history_24h: null },
    { country: "Germany", country_code: "DE", city: "Frankfurt", latitude: 50.1109, longitude: 8.6821, timestamp: new Date().toISOString(), current: { temperature_2m: 17.2, relative_humidity_2m: 55, apparent_temperature: 16.5, weather_code: 0, wind_speed_10m: 10, wind_direction_10m: 260 }, history_24h: null },
    { country: "Germany", country_code: "DE", city: "Cologne", latitude: 50.9375, longitude: 6.9603, timestamp: new Date().toISOString(), current: { temperature_2m: 15.8, relative_humidity_2m: 62, apparent_temperature: 14.9, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 250 }, history_24h: null },
    // France
    { country: "France", country_code: "FR", city: "Paris", latitude: 48.8566, longitude: 2.3522, timestamp: new Date().toISOString(), current: { temperature_2m: 16.8, relative_humidity_2m: 60, apparent_temperature: 16.1, weather_code: 1, wind_speed_10m: 10, wind_direction_10m: 240 }, history_24h: null },
    { country: "France", country_code: "FR", city: "Lyon", latitude: 45.764, longitude: 4.8357, timestamp: new Date().toISOString(), current: { temperature_2m: 19.2, relative_humidity_2m: 52, apparent_temperature: 18.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 200 }, history_24h: null },
    { country: "France", country_code: "FR", city: "Marseille", latitude: 43.2965, longitude: 5.3698, timestamp: new Date().toISOString(), current: { temperature_2m: 22.5, relative_humidity_2m: 48, apparent_temperature: 22.1, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 280 }, history_24h: null },
    { country: "France", country_code: "FR", city: "Nice", latitude: 43.7102, longitude: 7.262, timestamp: new Date().toISOString(), current: { temperature_2m: 21.8, relative_humidity_2m: 55, apparent_temperature: 21.5, weather_code: 0, wind_speed_10m: 10, wind_direction_10m: 260 }, history_24h: null },
    { country: "France", country_code: "FR", city: "Toulouse", latitude: 43.6047, longitude: 1.4442, timestamp: new Date().toISOString(), current: { temperature_2m: 20.2, relative_humidity_2m: 50, apparent_temperature: 19.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 220 }, history_24h: null },
    // Australia
    { country: "Australia", country_code: "AU", city: "Sydney", latitude: -33.8688, longitude: 151.2093, timestamp: new Date().toISOString(), current: { temperature_2m: 18.5, relative_humidity_2m: 72, apparent_temperature: 18.2, weather_code: 2, wind_speed_10m: 22, wind_direction_10m: 280 }, history_24h: null },
    { country: "Australia", country_code: "AU", city: "Melbourne", latitude: -37.8136, longitude: 144.9631, timestamp: new Date().toISOString(), current: { temperature_2m: 15.2, relative_humidity_2m: 65, apparent_temperature: 14.1, weather_code: 3, wind_speed_10m: 28, wind_direction_10m: 300 }, history_24h: null },
    { country: "Australia", country_code: "AU", city: "Brisbane", latitude: -27.4698, longitude: 153.0251, timestamp: new Date().toISOString(), current: { temperature_2m: 22.8, relative_humidity_2m: 68, apparent_temperature: 23.5, weather_code: 1, wind_speed_10m: 16, wind_direction_10m: 260 }, history_24h: null },
    { country: "Australia", country_code: "AU", city: "Perth", latitude: -31.9505, longitude: 115.8605, timestamp: new Date().toISOString(), current: { temperature_2m: 19.5, relative_humidity_2m: 45, apparent_temperature: 18.8, weather_code: 0, wind_speed_10m: 18, wind_direction_10m: 200 }, history_24h: null },
    { country: "Australia", country_code: "AU", city: "Adelaide", latitude: -34.9285, longitude: 138.6007, timestamp: new Date().toISOString(), current: { temperature_2m: 17.2, relative_humidity_2m: 55, apparent_temperature: 16.5, weather_code: 1, wind_speed_10m: 20, wind_direction_10m: 260 }, history_24h: null },
    // Brazil
    { country: "Brazil", country_code: "BR", city: "Sao Paulo", latitude: -23.5505, longitude: -46.6333, timestamp: new Date().toISOString(), current: { temperature_2m: 24.5, relative_humidity_2m: 72, apparent_temperature: 26.1, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 90 }, history_24h: null },
    { country: "Brazil", country_code: "BR", city: "Rio de Janeiro", latitude: -22.9068, longitude: -43.1729, timestamp: new Date().toISOString(), current: { temperature_2m: 26.2, relative_humidity_2m: 78, apparent_temperature: 29.5, weather_code: 1, wind_speed_10m: 10, wind_direction_10m: 60 }, history_24h: null },
    { country: "Brazil", country_code: "BR", city: "Brasilia", latitude: -15.7975, longitude: -47.8919, timestamp: new Date().toISOString(), current: { temperature_2m: 23.8, relative_humidity_2m: 55, apparent_temperature: 24.2, weather_code: 0, wind_speed_10m: 14, wind_direction_10m: 100 }, history_24h: null },
    { country: "Brazil", country_code: "BR", city: "Salvador", latitude: -12.9714, longitude: -38.5014, timestamp: new Date().toISOString(), current: { temperature_2m: 28.5, relative_humidity_2m: 80, apparent_temperature: 33.2, weather_code: 61, wind_speed_10m: 12, wind_direction_10m: 80 }, history_24h: null },
    { country: "Brazil", country_code: "BR", city: "Fortaleza", latitude: -3.7172, longitude: -38.5433, timestamp: new Date().toISOString(), current: { temperature_2m: 30.2, relative_humidity_2m: 72, apparent_temperature: 34.8, weather_code: 0, wind_speed_10m: 18, wind_direction_10m: 60 }, history_24h: null },
    // Russia
    { country: "Russia", country_code: "RU", city: "Moscow", latitude: 55.7558, longitude: 37.6173, timestamp: new Date().toISOString(), current: { temperature_2m: 8.2, relative_humidity_2m: 75, apparent_temperature: 5.8, weather_code: 3, wind_speed_10m: 14, wind_direction_10m: 220 }, history_24h: null },
    { country: "Russia", country_code: "RU", city: "Saint Petersburg", latitude: 59.9311, longitude: 30.3609, timestamp: new Date().toISOString(), current: { temperature_2m: 6.5, relative_humidity_2m: 78, apparent_temperature: 3.2, weather_code: 45, wind_speed_10m: 12, wind_direction_10m: 200 }, history_24h: null },
    { country: "Russia", country_code: "RU", city: "Novosibirsk", latitude: 55.0084, longitude: 82.9357, timestamp: new Date().toISOString(), current: { temperature_2m: 12.5, relative_humidity_2m: 55, apparent_temperature: 11.2, weather_code: 1, wind_speed_10m: 10, wind_direction_10m: 180 }, history_24h: null },
    { country: "Russia", country_code: "RU", city: "Vladivostok", latitude: 43.1332, longitude: 131.9113, timestamp: new Date().toISOString(), current: { temperature_2m: 14.2, relative_humidity_2m: 68, apparent_temperature: 13.5, weather_code: 2, wind_speed_10m: 16, wind_direction_10m: 280 }, history_24h: null },
    { country: "Russia", country_code: "RU", city: "Yekaterinburg", latitude: 56.8389, longitude: 60.6057, timestamp: new Date().toISOString(), current: { temperature_2m: 10.8, relative_humidity_2m: 60, apparent_temperature: 9.2, weather_code: 2, wind_speed_10m: 10, wind_direction_10m: 200 }, history_24h: null },
    // South Korea
    { country: "South Korea", country_code: "KR", city: "Seoul", latitude: 37.5665, longitude: 126.978, timestamp: new Date().toISOString(), current: { temperature_2m: 21.5, relative_humidity_2m: 65, apparent_temperature: 22.1, weather_code: 1, wind_speed_10m: 8, wind_direction_10m: 180 }, history_24h: null },
    { country: "South Korea", country_code: "KR", city: "Busan", latitude: 35.1796, longitude: 129.0756, timestamp: new Date().toISOString(), current: { temperature_2m: 20.8, relative_humidity_2m: 72, apparent_temperature: 21.5, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 200 }, history_24h: null },
    { country: "South Korea", country_code: "KR", city: "Incheon", latitude: 37.4563, longitude: 126.7052, timestamp: new Date().toISOString(), current: { temperature_2m: 19.2, relative_humidity_2m: 70, apparent_temperature: 19.5, weather_code: 2, wind_speed_10m: 14, wind_direction_10m: 240 }, history_24h: null },
    { country: "South Korea", country_code: "KR", city: "Daegu", latitude: 35.8714, longitude: 128.6014, timestamp: new Date().toISOString(), current: { temperature_2m: 22.1, relative_humidity_2m: 60, apparent_temperature: 22.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 160 }, history_24h: null },
    { country: "South Korea", country_code: "KR", city: "Daejeon", latitude: 36.3504, longitude: 127.3845, timestamp: new Date().toISOString(), current: { temperature_2m: 21.2, relative_humidity_2m: 62, apparent_temperature: 21.8, weather_code: 1, wind_speed_10m: 8, wind_direction_10m: 180 }, history_24h: null },
    // Italy
    { country: "Italy", country_code: "IT", city: "Rome", latitude: 41.9028, longitude: 12.4964, timestamp: new Date().toISOString(), current: { temperature_2m: 24.5, relative_humidity_2m: 52, apparent_temperature: 24.8, weather_code: 0, wind_speed_10m: 10, wind_direction_10m: 240 }, history_24h: null },
    { country: "Italy", country_code: "IT", city: "Milan", latitude: 45.4642, longitude: 9.19, timestamp: new Date().toISOString(), current: { temperature_2m: 22.8, relative_humidity_2m: 55, apparent_temperature: 23.1, weather_code: 1, wind_speed_10m: 8, wind_direction_10m: 200 }, history_24h: null },
    { country: "Italy", country_code: "IT", city: "Naples", latitude: 40.8518, longitude: 14.2681, timestamp: new Date().toISOString(), current: { temperature_2m: 23.2, relative_humidity_2m: 58, apparent_temperature: 23.8, weather_code: 0, wind_speed_10m: 10, wind_direction_10m: 260 }, history_24h: null },
    { country: "Italy", country_code: "IT", city: "Florence", latitude: 43.7696, longitude: 11.2558, timestamp: new Date().toISOString(), current: { temperature_2m: 23.5, relative_humidity_2m: 50, apparent_temperature: 23.8, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 220 }, history_24h: null },
    { country: "Italy", country_code: "IT", city: "Venice", latitude: 45.4408, longitude: 12.3155, timestamp: new Date().toISOString(), current: { temperature_2m: 21.2, relative_humidity_2m: 65, apparent_temperature: 21.5, weather_code: 1, wind_speed_10m: 12, wind_direction_10m: 80 }, history_24h: null },
    // Spain
    { country: "Spain", country_code: "ES", city: "Madrid", latitude: 40.4168, longitude: -3.7038, timestamp: new Date().toISOString(), current: { temperature_2m: 26.5, relative_humidity_2m: 35, apparent_temperature: 26.2, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 280 }, history_24h: null },
    { country: "Spain", country_code: "ES", city: "Barcelona", latitude: 41.3851, longitude: 2.1734, timestamp: new Date().toISOString(), current: { temperature_2m: 23.8, relative_humidity_2m: 55, apparent_temperature: 24.1, weather_code: 1, wind_speed_10m: 14, wind_direction_10m: 200 }, history_24h: null },
    { country: "Spain", country_code: "ES", city: "Valencia", latitude: 39.4699, longitude: -0.3763, timestamp: new Date().toISOString(), current: { temperature_2m: 25.2, relative_humidity_2m: 48, apparent_temperature: 25.5, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 240 }, history_24h: null },
    { country: "Spain", country_code: "ES", city: "Seville", latitude: 37.3891, longitude: -5.9845, timestamp: new Date().toISOString(), current: { temperature_2m: 30.5, relative_humidity_2m: 30, apparent_temperature: 30.2, weather_code: 0, wind_speed_10m: 8, wind_direction_10m: 260 }, history_24h: null },
    { country: "Spain", country_code: "ES", city: "Bilbao", latitude: 43.263, longitude: -2.935, timestamp: new Date().toISOString(), current: { temperature_2m: 19.2, relative_humidity_2m: 65, apparent_temperature: 19.5, weather_code: 2, wind_speed_10m: 14, wind_direction_10m: 280 }, history_24h: null },
    // UAE
    { country: "UAE", country_code: "AE", city: "Dubai", latitude: 25.2048, longitude: 55.2708, timestamp: new Date().toISOString(), current: { temperature_2m: 38.5, relative_humidity_2m: 45, apparent_temperature: 45.2, weather_code: 0, wind_speed_10m: 14, wind_direction_10m: 320 }, history_24h: null },
    { country: "UAE", country_code: "AE", city: "Abu Dhabi", latitude: 24.4539, longitude: 54.3773, timestamp: new Date().toISOString(), current: { temperature_2m: 37.2, relative_humidity_2m: 50, apparent_temperature: 43.5, weather_code: 0, wind_speed_10m: 12, wind_direction_10m: 300 }, history_24h: null },
    { country: "UAE", country_code: "AE", city: "Sharjah", latitude: 25.3463, longitude: 55.4209, timestamp: new Date().toISOString(), current: { temperature_2m: 38.8, relative_humidity_2m: 42, apparent_temperature: 45.8, weather_code: 0, wind_speed_10m: 14, wind_direction_10m: 310 }, history_24h: null },
    // Singapore
    { country: "Singapore", country_code: "SG", city: "Singapore", latitude: 1.3521, longitude: 103.8198, timestamp: new Date().toISOString(), current: { temperature_2m: 30.5, relative_humidity_2m: 82, apparent_temperature: 37.2, weather_code: 63, wind_speed_10m: 8, wind_direction_10m: 180 }, history_24h: null },
    // Canada
    { country: "Canada", country_code: "CA", city: "Toronto", latitude: 43.6532, longitude: -79.3832, timestamp: new Date().toISOString(), current: { temperature_2m: 14.5, relative_humidity_2m: 65, apparent_temperature: 13.2, weather_code: 2, wind_speed_10m: 16, wind_direction_10m: 260 }, history_24h: null },
    { country: "Canada", country_code: "CA", city: "Vancouver", latitude: 49.2827, longitude: -123.1207, timestamp: new Date().toISOString(), current: { temperature_2m: 15.2, relative_humidity_2m: 75, apparent_temperature: 14.5, weather_code: 3, wind_speed_10m: 10, wind_direction_10m: 200 }, history_24h: null },
    { country: "Canada", country_code: "CA", city: "Montreal", latitude: 45.5017, longitude: -73.5673, timestamp: new Date().toISOString(), current: { temperature_2m: 12.8, relative_humidity_2m: 68, apparent_temperature: 11.2, weather_code: 3, wind_speed_10m: 14, wind_direction_10m: 240 }, history_24h: null },
    { country: "Canada", country_code: "CA", city: "Calgary", latitude: 51.0447, longitude: -114.0719, timestamp: new Date().toISOString(), current: { temperature_2m: 16.2, relative_humidity_2m: 45, apparent_temperature: 15.5, weather_code: 0, wind_speed_10m: 18, wind_direction_10m: 280 }, history_24h: null },
    { country: "Canada", country_code: "CA", city: "Ottawa", latitude: 45.4215, longitude: -75.6972, timestamp: new Date().toISOString(), current: { temperature_2m: 13.5, relative_humidity_2m: 62, apparent_temperature: 12.1, weather_code: 2, wind_speed_10m: 12, wind_direction_10m: 220 }, history_24h: null },
  ];

  const temperatures = cities
    .filter(c => c.current)
    .map(c => c.current!.temperature_2m);
  const humidities = cities
    .filter(c => c.current)
    .map(c => c.current!.relative_humidity_2m);

  const summary = {
    total_cities: cities.length,
    avg_temperature: Math.round((temperatures.reduce((a, b) => a + b, 0) / temperatures.length) * 10) / 10,
    avg_humidity: Math.round((humidities.reduce((a, b) => a + b, 0) / humidities.length) * 10) / 10,
    hottest_city: cities.reduce((max, c) => c.current && c.current.temperature_2m > (max.current?.temperature_2m || 0) ? c : max).city,
    coldest_city: cities.reduce((min, c) => c.current && c.current.temperature_2m < (min.current?.temperature_2m || 100) ? c : min).city,
  };

  return {
    date: new Date().toISOString().split('T')[0],
    timestamp: new Date().toISOString(),
    summary,
    cities,
  };
}

export function getWeatherData(): DailyWeatherData {
  return generateSampleWeatherData();
}

export function processWeatherData(data: DailyWeatherData): ProcessedData {
  const citiesWithData = data.cities.filter(c => c.current);

  const hottestCities = [...citiesWithData]
    .sort((a, b) => b.current!.temperature_2m - a.current!.temperature_2m)
    .slice(0, 10);

  const coldestCities = [...citiesWithData]
    .sort((a, b) => a.current!.temperature_2m - b.current!.temperature_2m)
    .slice(0, 10);

  const windiestCities = [...citiesWithData]
    .sort((a, b) => b.current!.wind_speed_10m - a.current!.wind_speed_10m)
    .slice(0, 10);

  const mostHumidCities = [...citiesWithData]
    .sort((a, b) => b.current!.relative_humidity_2m - a.current!.relative_humidity_2m)
    .slice(0, 10);

  const countryMap = new Map<string, { count: number; temps: number[] }>();
  citiesWithData.forEach(city => {
    const existing = countryMap.get(city.country) || { count: 0, temps: [] };
    existing.count++;
    if (city.current) existing.temps.push(city.current.temperature_2m);
    countryMap.set(city.country, existing);
  });

  const countries = Array.from(countryMap.entries())
    .map(([name, data]) => ({
      name,
      count: data.count,
      avgTemp: Math.round((data.temps.reduce((a, b) => a + b, 0) / data.temps.length) * 10) / 10,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    dailyData: [data],
    hottestCities,
    coldestCities,
    windiestCities,
    mostHumidCities,
    countries,
  };
}

export function generateHeadline(city: CityWeatherData): string {
  const temp = city.current?.temperature_2m || 0;
  const humidity = city.current?.relative_humidity_2m || 0;
  const windSpeed = city.current?.wind_speed_10m || 0;
  const weatherCode = city.current?.weather_code || 0;

  if (temp > 38) return `${city.city} Scorches at ${temp}°C — Heatwave Alert`;
  if (temp > 32) return `${city.city} sizzles at ${temp}°C`;
  if (temp < 0) return `${city.city} Freezes at ${temp}°C`;
  if (temp < 10) return `${city.city} Shivers at ${temp}°C`;
  if (humidity > 80) return `${city.city} Experiences Tropical Humidity Surge`;
  if (windSpeed > 25) return `${city.city} Battles Gale-Force Winds`;
  if (weatherCode >= 61 && weatherCode <= 65) return `${city.city} Under Heavy Rainfall`;
  if (weatherCode >= 71 && weatherCode <= 75) return `${city.city} Blanketed in Snow`;
  if (weatherCode >= 95) return `${city.city} Hit by Thunderstorms`;

  return `${city.city}: ${temp}°C with ${humidity}% Humidity`;
}

export function generateEditorial(data: DailyWeatherData): string {
  const hottest = data.cities.reduce((max, c) =>
    c.current && c.current.temperature_2m > (max.current?.temperature_2m || 0) ? c : max);
  const coldest = data.cities.reduce((min, c) =>
    c.current && c.current.temperature_2m < (min.current?.temperature_2m || 100) ? c : min);

  return `${hottest.city} dominated today's climate coverage as temperatures surged to ${hottest.current?.temperature_2m}°C, ${hottest.current?.temperature_2m! > 30 ? 'signaling an intense heat wave across the region' : 'well above seasonal averages'}. Meanwhile, ${coldest.city} reported the lowest temperatures at ${coldest.current?.temperature_2m}°C, ${coldest.current?.temperature_2m! < 10 ? 'as winter-like conditions persisted' : 'as cool weather prevailed'}. Across the globe, the average temperature stood at ${data.summary.avg_temperature}°C with ${data.summary.avg_humidity}% humidity.`;
}