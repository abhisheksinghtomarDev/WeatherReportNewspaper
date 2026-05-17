# 🌍 The Global Climate Chronicle

A premium newspaper-themed weather analytics website that transforms weather data into an immersive digital newspaper experience.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Framer Motion](https://img.shields.io/badge/Framer-11-white)

## ✨ Features

- **Newspaper Aesthetic**: Vintage paper textures, serif typography, editorial layouts
- **Real-time Weather**: Data from 100+ cities worldwide
- **Climate Rankings**: Hottest, coldest, windiest, and most humid cities
- **Interactive Search**: Filter cities by name or country
- **Dark Mode**: Night edition for evening reading
- **Print Ready**: Print today's edition with one click
- **Responsive Design**: Works on mobile, tablet, and desktop

## 🛠️ Tech Stack

- **Next.js 15** - App Router, Server Components
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **date-fns** - Date formatting
- **Recharts** - Data visualization (optional)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/abhisheksinghtomarDev/global-weather-newspaper.git

# Navigate to project
cd global-weather-newspaper

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the newspaper.

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run linting |

## 📂 Project Structure

```
global-weather-newspaper/
├── app/
│   ├── globals.css      # Global styles with paper texture
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main page with all sections
├── components/         # Reusable components (future)
├── lib/
│   └── data.ts         # Weather data utilities
├── types/
│   └── weather.ts      # TypeScript interfaces
├── public/             # Static assets (future)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

## 🎨 Design System

### Colors
- **Paper Light**: #F8F3E8
- **Paper Dark**: #EDE4D3
- **Ink Primary**: #1D1D1D
- **Accent Red**: #8B0000
- **Accent Blue**: #1E3A5F
- **Accent Gold**: #B8860B

### Typography
- **Display**: Playfair Display (headlines)
- **Body**: Merriweather (content)
- **Mono**: JetBrains Mono (data)

## 📊 Data Source

Weather data is sourced from:
- **Open-Meteo API** - Free weather API
- **Global Weather Tracker** - Automated daily collection

The website uses sample data that mimics the structure from the original repository.

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy with zero configuration

```bash
# Or deploy from CLI
npm i -g vercel
vercel
```

### Manual Build

```bash
npm run build
npm run start
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1280px
- Ultra-wide: > 1280px

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local development:

```env
NEXT_PUBLIC_API_URL=https://api.open-meteo.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for free weather data
- [Global Weather Tracker](https://github.com/abhisheksinghtomarDev/global-weather-tracker) for data pipeline
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) for headlines
- [Merriweather](https://fonts.google.com/specimen/Merriweather) for body text

---

Built with ❤️ using Next.js and Claude Code