# HeroVerse - Superhero Cinematic Marketplace

A modern React superhero cinematic website with premium dark UI inspired by Marvel and DC movie universes.

![HeroVerse](https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&h=400&fit=crop)

## 🚀 Features

### Core Features
- **10 Complete Pages**: Home, Heroes, Hero Details, Shop, Product Details, Login, Register, Dashboard, Cart, Wishlist, Contact
- **Authentication System**: Login/Register with form validation and mock authentication
- **Protected Routes**: Secure dashboard and checkout pages
- **Shopping Cart**: Full cart functionality with quantity management
- **Wishlist**: Save favorite items and heroes
- **Responsive Design**: Works on all devices

### UI/UX Features
- **Dark Cinematic Theme**: Premium dark mode with neon accents
- **Glassmorphism Effects**: Modern glass-like UI components
- **Framer Motion Animations**: Smooth page transitions and hover effects
- **Neon Glow Effects**: Cyberpunk-inspired glowing elements
- **Animated Backgrounds**: Floating particles and gradient animations
- **Custom Scrollbar**: Themed scrollbar with gradient colors

### Technical Features
- **React 18**: Latest React with hooks
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **React Router DOM v6**: Client-side routing
- **React Hot Toast**: Beautiful toast notifications

## 🛠️ Tech Stack

- **React.js** - UI Library
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router DOM** - Routing
- **Zustand** - State Management
- **React Icons** - Icon Library
- **React Hot Toast** - Notifications

## 📁 Project Structure

```
heroverse/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation with search
│   │   ├── Footer.jsx          # Animated footer
│   │   ├── HeroCard.jsx        # Hero profile cards
│   │   ├── ProductCard.jsx     # Product display cards
│   │   ├── LoadingSpinner.jsx  # Loading animation
│   │   ├── Skeleton.jsx        # Loading skeletons
│   │   └── index.js
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Heroes.jsx          # Heroes listing
│   │   ├── HeroDetails.jsx     # Single hero profile
│   │   ├── Shop.jsx            # Product catalog
│   │   ├── ProductDetails.jsx  # Product page
│   │   ├── Login.jsx           # Login form
│   │   ├── Register.jsx        # Registration form
│   │   ├── Dashboard.jsx       # User dashboard
│   │   ├── Cart.jsx            # Shopping cart
│   │   ├── Wishlist.jsx        # Saved items
│   │   └── Contact.jsx         # Contact form & FAQ
│   ├── store/
│   │   └── index.js            # Zustand stores (auth, cart, wishlist, UI)
│   ├── data/
│   │   ├── heroes.js           # Hero mock data
│   │   └── products.js         # Product mock data
│   ├── hooks/
│   │   └── useIntersectionObserver.js
│   ├── utils/
│   │   └── helpers.js          # Utility functions
│   ├── App.jsx                 # Main app with routes
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd heroverse
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Colors
- **Primary**: Neon Blue (#00d4ff)
- **Secondary**: Neon Purple (#8b5cf6)
- **Accent**: Neon Pink (#ec4899)
- **Background**: Dark (#0a0a0f, #12121a, #1a1a2e)
- **Success**: Neon Green (#10b981)
- **Warning**: Neon Orange (#f59e0b)
- **Error**: Neon Red (#ef4444)

### Typography
- **Display**: Orbitron (headings)
- **Body**: Inter (UI text)
- **Content**: Roboto (paragraphs)

### Spacing
- Based on Tailwind's default spacing scale
- Custom padding for glassmorphism effects

## 🦸 Heroes

The platform features 8 unique heroes:
1. **Solaris** - Superman-inspired hero with super strength and flight
2. **NightShadow** - Batman-inspired detective with advanced tech
3. **Iron Phoenix** - Iron Man-inspired inventor with powered armor
4. **Velocity** - Flash-inspired speedster with time travel abilities
5. **Thunderstrike** - Thor-inspired god with lightning powers
6. **Web Weaver** - Spider-Man-inspired agile hero
7. **Mystique** - Magic-wielding sorceress
8. **Aqua Lord** - Aquaman-inspired ruler of the seas

## 🛒 Products

12 premium products across categories:
- **Suits**: Quantum Flux Suit, Stealth Suit MK-IV
- **Weapons**: Shadow Blade, Mjolnir Replica, Trident of Atlantis, Photon Blaster
- **Gadgets**: Web Shooter Pro, Bat-Tech Gauntlet
- **Tech**: Speed Force Watch, Repulsor Gauntlets
- **Accessories**: Solaris Cape, Mystic Eye Amulet

## 🔐 Authentication

The app uses a mock authentication system with Zustand persistence:
- Register with name, email, and password
- Login with email and password
- Protected routes redirect to login
- User data persists across sessions

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet**: Adapted layouts for medium screens
- **Desktop**: Full experience with all features

## 🎭 Animations

- Page transitions with Framer Motion
- Hover effects on cards and buttons
- Floating particles in hero sections
- Loading skeletons for async content
- Scroll-triggered animations

## 📝 Form Validation

- Real-time validation feedback
- Email format checking
- Password strength indicator
- Required field validation

## 🔧 State Management

Zustand stores for:
- **Auth Store**: User authentication state
- **Cart Store**: Shopping cart with persistence
- **Wishlist Store**: Saved items with persistence
- **UI Store**: Sidebar, mobile menu, loading states

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📧 Contact

- **Email**: contact@heroverse.com
- **Website**: https://heroverse.com

---

Built with ⚡ by HeroVerse Team