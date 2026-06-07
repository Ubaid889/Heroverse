export const categories = [
  { id: 'all', name: 'All Items', icon: 'grid' },
  { id: 'suits', name: 'Hero Suits', icon: 'shield' },
  { id: 'weapons', name: 'Weapons', icon: 'sword' },
  { id: 'gadgets', name: 'Gadgets', icon: 'cpu' },
  { id: 'tech', name: 'Tech', icon: 'microchip' },
  { id: 'accessories', name: 'Accessories', icon: 'star' }
];

export const products = [
  {
    id: 1,
    name: "Quantum Flux Suit",
    description: "Advanced nanotechnology suit with adaptive camouflage and enhanced strength augmentation. Used by elite heroes for maximum protection.",
    price: 2500000,
    category: "suits",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=500&fit=crop",
    rating: 4.9,
    reviews: 128,
    inStock: true,
    features: ["Nanotech Armor", "Camouflage", "Strength Boost", "Flight Capable"],
    hero: "Iron Phoenix"
  },
  {
    id: 2,
    name: "Shadow Blade",
    description: "A legendary sword forged from dark matter, capable of cutting through any material. Wielded by the darkest knights.",
    price: 1800000,
    category: "weapons",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 95,
    inStock: true,
    features: ["Dark Matter", "Unbreakable", "Energy Channel", "Retractable"],
    hero: "NightShadow"
  },
  {
    id: 3,
    name: "Web Shooter Pro",
    description: "Compact wrist-mounted device that fires synthetic webbing with incredible tensile strength. Perfect for urban traversal.",
    price: 450000,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 256,
    inStock: true,
    features: ["Synthetic Web", "Multiple Modes", "Quick Reload", "Compact"],
    hero: "Web Weaver"
  },
  {
    id: 4,
    name: "Mjolnir Replica",
    description: "An authorized replica of the legendary hammer. While it won't grant godly powers, it's made from the strongest alloys.",
    price: 3200000,
    category: "weapons",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&h=500&fit=crop",
    rating: 5.0,
    reviews: 312,
    inStock: false,
    features: ["Uru Metal", "Lightning Conduit", "Worthiness Enchantment", "Flight"],
    hero: "Thunderstrike"
  },
  {
    id: 5,
    name: "Speed Force Watch",
    description: "Chronometric device that taps into the Speed Force, allowing brief bursts of superhuman speed.",
    price: 1200000,
    category: "tech",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    features: ["Speed Boost", "Time Dilation", "GPS Tracking", "Emergency Beacon"],
    hero: "Velocity"
  },
  {
    id: 6,
    name: "Solaris Cape",
    description: "A cape woven from solar fibers that absorb and store sunlight, providing warmth and limited flight capability.",
    price: 890000,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    features: ["Solar Absorption", "Limited Flight", "Invulnerable", "Self-Cleaning"],
    hero: "Solaris"
  },
  {
    id: 7,
    name: "Trident of Atlantis",
    description: "Ancient Atlantean weapon that controls water and communicates with sea life. A symbol of oceanic power.",
    price: 2100000,
    category: "weapons",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=500&fit=crop",
    rating: 4.9,
    reviews: 87,
    inStock: true,
    features: ["Water Control", "Sea Life Command", "Energy Projection", "Unbreakable"],
    hero: "Aqua Lord"
  },
  {
    id: 8,
    name: "Mystic Eye Amulet",
    description: "Enchanted amulet that grants the wearer enhanced magical perception and protection from dark forces.",
    price: 1500000,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 143,
    inStock: true,
    features: ["Magic Sight", "Dark Protection", "Spell Storage", "Teleportation"],
    hero: "Mystique"
  },
  {
    id: 9,
    name: "Bat-Tech Gauntlet",
    description: "Multi-purpose gauntlet with grappling hook, EMP emitter, and tactical computer interface.",
    price: 750000,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    features: ["Grappling Hook", "EMP", "Tactical AI", "Stealth Mode"],
    hero: "NightShadow"
  },
  {
    id: 10,
    name: "Repulsor Gauntlets",
    description: "Energy projection gauntlets that fire concentrated plasma beams. Inspired by Iron Phoenix technology.",
    price: 980000,
    category: "tech",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    features: ["Plasma Beams", "Flight Assist", "HUD Display", "Auto-Target"],
    hero: "Iron Phoenix"
  },
  {
    id: 11,
    name: "Stealth Suit MK-IV",
    description: "Military-grade stealth suit with active camouflage and sound dampening technology.",
    price: 1800000,
    category: "suits",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    features: ["Active Camo", "Sound Dampening", "Thermal Masking", "Kevlar Weave"],
    hero: "NightShadow"
  },
  {
    id: 12,
    name: "Photon Blaster",
    description: "Handheld energy weapon that fires concentrated light particles. Effective against dark entities.",
    price: 650000,
    category: "weapons",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 201,
    inStock: true,
    features: ["Photon Beam", "Adjustable Power", "Solar Charging", "Compact"],
    hero: "Solaris"
  }
];

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const searchProducts = (query) => {
  const lowerQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery) ||
    product.hero.toLowerCase().includes(lowerQuery)
  );
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};