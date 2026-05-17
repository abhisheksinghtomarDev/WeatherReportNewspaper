"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getWeatherData, processWeatherData, generateHeadline, generateEditorial } from "@/lib/data";
import { WEATHER_CODES } from "@/types/weather";
import { format } from "date-fns";
import {
  Thermometer,
  Wind,
  Droplets,
  CloudSnow,
  Search,
  Menu,
  X,
  Printer,
} from "lucide-react";

export default function Home() {
  const [data, setData] = useState<ReturnType<typeof getWeatherData> | null>(null);
  const [processed, setProcessed] = useState<ReturnType<typeof processWeatherData> | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const weatherData = getWeatherData();
    setData(weatherData);
    setProcessed(processWeatherData(weatherData));
  }, []);

  if (!data || !processed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-ink-300 border-t-accent-red mx-auto mb-4"></div>
          <p className="font-body text-ink-secondary">Loading climate data...</p>
        </div>
      </div>
    );
  }

  const filteredCities = data.cities.filter((city) =>
    city.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const breakingNewsItems = processed.hottestCities
    .concat(processed.coldestCities)
    .slice(0, 8)
    .map(city => generateHeadline(city));

  return (
    <div className="min-h-screen bg-paper-100 relative">
      {/* Paper texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-paper-texture z-0" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-paper-100/95 backdrop-blur border-b border-ink-200/20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden">
              <Menu size={24} />
            </button>
            <div className="hidden lg:flex items-center gap-6 font-body text-sm">
              <a href="#masthead" className="hover:text-accent-red transition-colors">Today's Paper</a>
              <a href="#global" className="hover:text-accent-red transition-colors">Global Report</a>
              <a href="#rankings" className="hover:text-accent-red transition-colors">Rankings</a>
            </div>
          </div>
          <div className="font-display font-bold text-xl">Climate Chronicle</div>
        </div>
      </nav>

      {/* Masthead */}
      <header id="masthead" className="relative py-8 border-b-4 border-ink-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="text-xs font-mono tracking-widest text-ink-500 mb-2">
              THE GLOBAL CLIMATE CHRONICLE
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-black tracking-tight mb-2">
              <span className="text-ink-900">Weather</span>
              <span className="text-accent-red">Report</span>
            </h1>
            <div className="flex items-center justify-center gap-4 font-body text-sm text-ink-500">
              <span>{format(new Date(data.date), "EEEE, MMMM d, yyyy")}</span>
              <span className="w-1 h-1 bg-ink-300 rounded-full" />
              <span>Edition {data.date.replace(/-/g, "")}</span>
              <span className="w-1 h-1 bg-ink-300 rounded-full" />
              <span>{data.cities.length} Cities Worldwide</span>
            </div>
            <div className="mt-4 font-body text-lg italic text-ink-500">
              "Where Data Becomes Climate Journalism"
            </div>
          </div>
        </div>
      </header>

      {/* Breaking News Banner - Fixed */}
      <div className="bg-ink-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold text-accent-red bg-white px-2 py-0.5">BREAKING</span>
            <div className="flex-1 overflow-hidden">
              <div className="whitespace-nowrap animate-marquee font-body text-sm">
                {breakingNewsItems.join("  •  ")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8">

        {/* Hero Story */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div className="bg-white p-8 shadow-lg border border-ink-200/30">
              <div className="text-xs font-mono text-accent-red mb-2">FRONT PAGE STORY</div>
              <h2 className="font-display text-4xl font-bold mb-4 leading-tight">
                {generateHeadline(processed.hottestCities[0])}
              </h2>
              <p className="font-body text-lg text-ink-600 leading-relaxed drop-cap">
                {generateEditorial(data)}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm font-mono text-ink-500">
                <span>By Climate Desk</span>
                <span>|</span>
                <span>{format(new Date(), "h:mm a")}</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent-blue to-ink-900 p-8 text-white">
              <div className="text-center">
                <div className="text-sm font-mono opacity-70 mb-4">GLOBAL AVERAGE</div>
                <div className="text-7xl font-display font-bold mb-2">
                  {data.summary.avg_temperature}°
                </div>
                <div className="text-lg opacity-70">Celsius</div>
                <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold">{data.summary.avg_humidity}%</div>
                    <div className="text-xs opacity-70">Humidity</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">{data.cities.length}</div>
                    <div className="text-xs opacity-70">Cities</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Weather Grid */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-accent-red" />
            <h2 className="font-display text-3xl font-bold">Global Conditions</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredCities.slice(0, 24).map((city, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="weather-card bg-white p-5 border border-ink-200/30 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold">{city.city}</h3>
                    <p className="text-xs font-mono text-ink-500">{city.country}</p>
                  </div>
                  <span className="text-2xl">
                    {city.current ? WEATHER_CODES[city.current.weather_code]?.icon || "🌡️" : "🌡️"}
                  </span>
                </div>
                {city.current && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-ink-500">Temp</span>
                      <span className="font-mono font-bold">{city.current.temperature_2m}°C</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-ink-500">Humidity</span>
                      <span className="font-mono">{city.current.relative_humidity_2m}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-body text-ink-500">Wind</span>
                      <span className="font-mono">{city.current.wind_speed_10m} km/h</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Rankings Section */}
        <section id="rankings" className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-accent-gold" />
            <h2 className="font-display text-3xl font-bold">Climate Rankings</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Hottest */}
            <div className="bg-white p-6 border border-ink-200/30">
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <Thermometer className="text-accent-red" />
                <span>Hottest Cities</span>
              </h3>
              <div className="space-y-3">
                {processed.hottestCities.map((city, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-ink-100">
                    <span className="font-body text-sm">
                      <span className="font-bold mr-2">{i + 1}.</span>
                      {city.city}, {city.country}
                    </span>
                    <span className="font-mono font-bold text-accent-red">
                      {city.current?.temperature_2m}°C
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coldest */}
            <div className="bg-white p-6 border border-ink-200/30">
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <CloudSnow className="text-accent-blue" />
                <span>Coldest Cities</span>
              </h3>
              <div className="space-y-3">
                {processed.coldestCities.map((city, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-ink-100">
                    <span className="font-body text-sm">
                      <span className="font-bold mr-2">{i + 1}.</span>
                      {city.city}, {city.country}
                    </span>
                    <span className="font-mono font-bold text-accent-blue">
                      {city.current?.temperature_2m}°C
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Windiest */}
            <div className="bg-white p-6 border border-ink-200/30">
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <Wind className="text-ink-500" />
                <span>Windiest Cities</span>
              </h3>
              <div className="space-y-3">
                {processed.windiestCities.map((city, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-ink-100">
                    <span className="font-body text-sm">
                      <span className="font-bold mr-2">{i + 1}.</span>
                      {city.city}, {city.country}
                    </span>
                    <span className="font-mono font-bold">
                      {city.current?.wind_speed_10m} km/h
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Humid */}
            <div className="bg-white p-6 border border-ink-200/30">
              <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                <Droplets className="text-accent-blue" />
                <span>Most Humid</span>
              </h3>
              <div className="space-y-3">
                {processed.mostHumidCities.map((city, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-ink-100">
                    <span className="font-body text-sm">
                      <span className="font-bold mr-2">{i + 1}.</span>
                      {city.city}, {city.country}
                    </span>
                    <span className="font-mono font-bold">
                      {city.current?.relative_humidity_2m}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="mb-12">
          <div className="bg-white p-6 border border-ink-200/30">
            <h3 className="font-display text-2xl font-bold mb-4">Search Cities</h3>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" size={20} />
              <input
                type="text"
                placeholder="Search by city or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-paper-50 border border-ink-200 font-body focus:outline-none focus:border-accent-red"
              />
            </div>
            {searchQuery && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                {filteredCities.slice(0, 8).map((city, i) => (
                  <div key={i} className="text-sm font-body p-2 bg-paper-100">
                    {city.city}, {city.country}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Country Breakdown */}
        <section id="global" className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-accent-blue" />
            <h2 className="font-display text-3xl font-bold">Country Overview</h2>
          </div>
          <div className="bg-white p-6 border border-ink-200/30 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-ink-900">
                  <th className="text-left py-3 font-display font-bold">Country</th>
                  <th className="text-right py-3 font-display font-bold">Cities</th>
                  <th className="text-right py-3 font-display font-bold">Avg Temp</th>
                </tr>
              </thead>
              <tbody>
                {processed.countries.slice(0, 20).map((country, i) => (
                  <tr key={i} className="border-b border-ink-100">
                    <td className="py-3 font-body">{country.name}</td>
                    <td className="py-3 text-right font-mono">{country.count}</td>
                    <td className="py-3 text-right font-mono">{country.avgTemp}°C</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Print Button */}
        <section className="mb-12 text-center">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-ink-900 text-white font-body hover:bg-ink-700 transition-colors"
          >
            <Printer size={20} />
            Print Today's Edition
          </button>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-ink-900 text-paper-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-2xl font-bold mb-4">The Global Climate Chronicle</h3>
              <p className="font-body text-paper-300">Where Data Becomes Climate Journalism</p>
            </div>
            <div>
              <h4 className="font-display font-bold mb-4">Data Source</h4>
              <p className="font-body text-sm text-paper-300">
                Weather data fetched daily from Open-Meteo API for 100+ cities worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold mb-4">Connect</h4>
              <a
                href="https://github.com/abhisheksinghtomarDev/global-weather-tracker"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-paper-300 hover:text-white transition-colors"
              >
                View GitHub Repository →
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-paper-700 text-center font-mono text-sm text-paper-400">
            © {new Date().getFullYear()} The Global Climate Chronicle. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}