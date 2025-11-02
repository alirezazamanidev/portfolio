# Portfolio Website - Backend Developer

A professional, modern, and fully responsive portfolio website built with React, Vite, Tailwind CSS, and i18next for bilingual support (English/Persian).

## Features

### 🎨 Modern Design

- **Dark Theme**: Professional dark mode with purple gradient accents
- **Beautiful Animations**: Smooth animations powered by Framer Motion
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Glassmorphism Effects**: Modern blur and transparency effects

### 🌍 Bilingual Support

- **English & Persian**: Full bilingual support with i18next
- **RTL Support**: Automatic right-to-left layout for Persian
- **Vazir Font**: Beautiful Persian font from Google Fonts
- **Language Toggle**: Easy language switching with globe icon button
- **Default Language**: English (changeable via localStorage)

### 📱 Sections

- **Hero Section**: Stunning profile image with animated glow effect
- **About**: Professional introduction with key strengths
- **Skills**: 6 categorized skill sets with icons
- **Projects**: Featured projects with status indicators
- **Contact**: Multiple contact methods with hover effects
- **Smooth Scrolling**: Navigation with smooth scroll-to-section

### 🚀 Technologies

- **React 19**: Latest React features
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Advanced animations
- **i18next**: Internationalization
- **Lucide Icons**: Beautiful icon library

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

### Update Contact Information

Edit `src/App.jsx` lines 180-183:

```jsx
{ icon: Mail, label: 'email', link: 'mailto:your.email@example.com', color: '#6366f1' },
{ icon: Phone, label: 'phone', link: 'tel:+1234567890', color: '#10b981' },
```

### Update Translations

Edit files in `src/locales/`:

- `src/locales/en/translation.json` for English
- `src/locales/fa/translation.json` for Persian

### Change Profile Image

Replace `/public/101404857.jpeg` with your own image.

### Add Project Images

For the stunning flip animation in project cards, add your project screenshots to `/public/` directory:

- `project1-1.jpg`, `project1-2.jpg`, `project1-3.jpg` (for first project)
- `project2-1.jpg`, `project2-2.jpg`, `project2-3.jpg` (for second project)
- `project3-1.jpg`, `project3-2.jpg`, `project3-3.jpg` (for third project)

Each project cycles through images every 7 seconds with a beautiful book-flip animation!

### Customize Colors

Edit `tailwind.config.js` to customize the color scheme.

## Development

The development server runs on `http://localhost:5173`

## License

MIT License
