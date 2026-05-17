import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA LAYER ────────────────────────────────────────────────────────────────
const PROPERTIES = [
  {
    id: 1, title: "The Glass Pavilion", location: "Malibu, California",
    price: 12800000, beds: 5, baths: 6, sqft: 7200, type: "Villa",
    status: "For Sale", tag: "Featured",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&q=90",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=90",
    ],
    desc: "A breathtaking oceanfront pavilion where floor-to-ceiling glass dissolves the boundary between interior and the Pacific horizon. Every room frames a living painting.",
    amenities: ["Infinity Pool", "Private Beach", "Home Theater", "Wine Cellar", "Smart Home"],
    agent: "Isabelle Montclair", year: 2021,
  },
  {
    id: 2, title: "Obsidian Ridge", location: "Aspen, Colorado",
    price: 18500000, beds: 7, baths: 8, sqft: 9800, type: "Estate",
    status: "For Sale", tag: "New",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=90",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=90",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=90",
    ],
    desc: "Perched above Aspen's peaks, this estate in black stone and aged oak offers a sanctuary of extreme luxury. Panoramic ski-in/ski-out access from your private terrace.",
    amenities: ["Ski-in/Ski-out", "Spa & Sauna", "Heated Floors", "Caretaker Suite", "Helipad"],
    agent: "Donovan Wells", year: 2023,
  },
  {
    id: 3, title: "Casa Serena", location: "Tuscany, Italy",
    price: 9200000, beds: 6, baths: 5, sqft: 6400, type: "Villa",
    status: "For Sale", tag: "Exclusive",
    img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=900&q=90",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=90",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=90",
    ],
    desc: "A 16th-century Tuscan villa meticulously restored to combine Renaissance grandeur with contemporary precision. Olive groves, a vineyard, and eternal golden light.",
    amenities: ["Private Vineyard", "Olive Grove", "Restored Frescoes", "Courtyard Pool", "Guesthouse"],
    agent: "Valentina Rossi", year: 1542,
  },
  {
    id: 4, title: "Horizon Penthouse", location: "New York, New York",
    price: 22000000, beds: 4, baths: 5, sqft: 5100, type: "Penthouse",
    status: "For Sale", tag: "Featured",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=90",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=900&q=90",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=90",
    ],
    desc: "Crowning a Midtown tower, this full-floor penthouse commands a 360° Manhattan skyline. A private elevator, rooftop terrace, and gallery-worthy interiors define urban apex living.",
    amenities: ["Private Elevator", "Rooftop Terrace", "Concierge", "Gym & Pool", "Art Installation"],
    agent: "Marcus Chen", year: 2020,
  },
  {
    id: 5, title: "Pearl Cove Estate", location: "Amalfi Coast, Italy",
    price: 14600000, beds: 5, baths: 6, sqft: 5800, type: "Villa",
    status: "For Rent", tag: "Exclusive",
    img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=900&q=90",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=90",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=90",
    ],
    desc: "Carved into Amalfi's cliffs above a private cove, this estate floats between cerulean sky and Mediterranean sea. Cascading terraces, lemon groves, and a sea-access grotto.",
    amenities: ["Private Cove", "Sea Grotto", "Lemon Grove", "Chef's Kitchen", "Boat Dock"],
    agent: "Giulia Ferrara", year: 2018,
  },
  {
    id: 6, title: "The Copper House", location: "Palm Springs, California",
    price: 6700000, beds: 4, baths: 4, sqft: 4200, type: "Modern",
    status: "For Sale", tag: "New",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=90",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=900&q=90",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=90",
    ],
    desc: "A desert modernist masterwork clad in patinated copper and rammed earth. The home breathes with the desert — passive cooling, a boulder pool, and mountain silhouettes at dusk.",
    amenities: ["Boulder Pool", "Rammed Earth Walls", "Passive Cooling", "Desert Garden", "Studio"],
    agent: "Isabelle Montclair", year: 2022,
  },
];

const STATS = [
  { value: "340+", label: "Properties Sold" },
  { value: "$4.2B", label: "Total Portfolio Value" },
  { value: "18", label: "Years of Excellence" },
  { value: "98%", label: "Client Satisfaction" },
];

const TEAM = [
  { name: "Isabelle Montclair", role: "Senior Estate Advisor", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=90", sales: "142 Properties Sold" },
  { name: "Marcus Chen", role: "Luxury Portfolio Director", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=90", sales: "98 Properties Sold" },
  { name: "Valentina Rossi", role: "International Markets", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=90", sales: "87 Properties Sold" },
];

// ─── UTILITY HOOKS ─────────────────────────────────────────────────────────────
function useIntersection(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useFavorites() {
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem("luxe_favs") || "[]"));
  const toggle = useCallback((id) => {
    setFavs(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem("luxe_favs", JSON.stringify(next));
      return next;
    });
  }, []);
  return [favs, toggle];
}

// ─── STYLE INJECTION ───────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

  /* VITE OVERRIDES: Forces full width and overrides default theme */
  #root { max-width: 100% !important; padding: 0 !important; margin: 0 !important; width: 100% !important; text-align: left !important; }
  body { display: block !important; place-items: stretch !important; min-height: 100vh !important; }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0a0a0a;
    --ink2: #1a1814;
    --paper: #f7f4ef;
    --paper2: #ede9e1;
    --gold: #c9a96e;
    --gold2: #e8c98a;
    --mist: #8a8680;
    --white: #ffffff;
    --danger: #c94040;
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'Jost', system-ui, sans-serif;
    --ease: cubic-bezier(0.4, 0, 0.2, 1);
    --ease-out: cubic-bezier(0, 0, 0.2, 1);
  }

  html { scroll-behavior: smooth; }
  body { font-family: var(--sans) !important; background: var(--ink) !important; color: var(--paper) !important; overflow-x: hidden; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--ink2); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

  /* TYPOGRAPHY */
  .serif { font-family: var(--serif); }
  .gold { color: var(--gold); }

  /* FADE-IN REVEAL */
  .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out); }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-left { opacity: 0; transform: translateX(-40px); transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease-out); }
  .reveal-left.visible { opacity: 1; transform: translateX(0); }
  .reveal-right { opacity: 0; transform: translateX(40px); transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease-out); }
  .reveal-right.visible { opacity: 1; transform: translateX(0); }

  /* NAVBAR */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 60px; height: 76px;
    transition: background 0.5s var(--ease), backdrop-filter 0.5s var(--ease), border-bottom 0.5s;
  }
  .navbar.scrolled {
    background: rgba(10,10,10,0.92); backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(201,169,110,0.15);
  }
  .nav-logo { font-family: var(--serif); font-size: 1.6rem; font-weight: 400; letter-spacing: 0.04em; cursor: pointer; }
  .nav-logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 36px; align-items: center; }
  .nav-link {
    font-size: 0.78rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
    color: rgba(247,244,239,0.75); cursor: pointer; position: relative;
    transition: color 0.3s; background: none; border: none; font-family: var(--sans);
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: -3px; left: 0; width: 0; height: 1px;
    background: var(--gold); transition: width 0.3s var(--ease);
  }
  .nav-link:hover { color: var(--paper); }
  .nav-link:hover::after { width: 100%; }
  .nav-link.active { color: var(--gold); }
  .nav-link.active::after { width: 100%; }
  .nav-cta {
    padding: 10px 26px; border: 1px solid var(--gold); color: var(--gold);
    font-size: 0.73rem; letter-spacing: 0.14em; text-transform: uppercase;
    cursor: pointer; background: transparent; font-family: var(--sans); font-weight: 500;
    transition: background 0.3s, color 0.3s;
  }
  .nav-cta:hover { background: var(--gold); color: var(--ink); }
  .nav-favs {
    position: relative; background: none; border: none; cursor: pointer;
    color: var(--mist); transition: color 0.3s; font-size: 1.2rem;
  }
  .nav-favs:hover { color: var(--gold); }
  .fav-badge {
    position: absolute; top: -6px; right: -8px; background: var(--gold);
    color: var(--ink); font-size: 0.62rem; font-weight: 600;
    width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  }

  /* HERO */
  .hero {
    height: 100vh; position: relative; display: flex; align-items: center;
    overflow: hidden; width: 100%;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=90') center/cover no-repeat;
    transform: scale(1.08);
    animation: heroZoom 20s ease-in-out infinite alternate;
  }
  @keyframes heroZoom { from { transform: scale(1.08); } to { transform: scale(1.0); } }
  .hero-overlay { position: absolute; inset: 0; background: linear-gradient(120deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.3) 100%); }
  .hero-content { position: relative; z-index: 2; padding: 0 60px; max-width: 820px; }
  .hero-eyebrow {
    font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--gold); font-weight: 500; margin-bottom: 24px;
    animation: fadeUp 1s 0.3s both;
  }
  .hero-title {
    font-family: var(--serif); font-size: clamp(3.2rem, 6vw, 5.8rem); font-weight: 300;
    line-height: 1.08; color: var(--paper); margin-bottom: 28px;
    animation: fadeUp 1s 0.5s both;
  }
  .hero-title em { font-style: italic; color: var(--gold2); }
  .hero-sub {
    font-size: 1.0rem; font-weight: 300; color: rgba(247,244,239,0.72); line-height: 1.7;
    max-width: 520px; margin-bottom: 48px;
    animation: fadeUp 1s 0.7s both;
  }
  .hero-actions { display: flex; gap: 16px; animation: fadeUp 1s 0.9s both; }
  .btn-primary {
    padding: 16px 42px; background: var(--gold); color: var(--ink);
    font-size: 0.78rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    cursor: pointer; border: none; font-family: var(--sans);
    transition: background 0.3s, transform 0.2s;
  }
  .btn-primary:hover { background: var(--gold2); transform: translateY(-1px); }
  .btn-outline {
    padding: 16px 42px; background: transparent; color: var(--paper);
    font-size: 0.78rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
    cursor: pointer; border: 1px solid rgba(247,244,239,0.35); font-family: var(--sans);
    transition: border-color 0.3s, color 0.3s, transform 0.2s;
  }
  .btn-outline:hover { border-color: var(--paper); transform: translateY(-1px); }
  .hero-scroll {
    position: absolute; bottom: 40px; left: 60px; z-index: 2;
    display: flex; align-items: center; gap: 12px;
    font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--mist);
    animation: fadeUp 1s 1.2s both;
  }
  .scroll-line { width: 48px; height: 1px; background: var(--gold); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

  /* SEARCH BAR */
  .search-bar-wrap {
    position: relative; z-index: 10; margin-top: -36px;
    padding: 0 60px;
  }
  .search-bar {
    background: var(--paper); display: flex; align-items: stretch;
    box-shadow: 0 20px 60px rgba(0,0,0,0.35);
  }
  .search-field {
    flex: 1; padding: 0 28px; border: none; outline: none;
    font-family: var(--sans); font-size: 0.88rem; color: var(--ink);
    background: transparent; border-right: 1px solid var(--paper2);
    min-height: 68px;
  }
  .search-field::placeholder { color: var(--mist); }
  .search-select {
    padding: 0 28px; border: none; outline: none; border-right: 1px solid var(--paper2);
    font-family: var(--sans); font-size: 0.85rem; color: var(--ink); background: transparent;
    cursor: pointer; appearance: none; padding-right: 40px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238a8680' fill='none' stroke-width='1.5'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 16px center;
  }
  .search-btn {
    padding: 0 40px; background: var(--ink); color: var(--paper);
    border: none; cursor: pointer; font-family: var(--sans);
    font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500;
    transition: background 0.3s;
  }
  .search-btn:hover { background: var(--gold); color: var(--ink); }

  /* SECTION */
  .section { padding: 100px 60px; width: 100%; }
  .section-alt { background: var(--ink2); }
  .section-paper { background: var(--paper); color: var(--ink); }
  .section-label {
    font-size: 0.68rem; letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--gold); font-weight: 500; margin-bottom: 16px;
  }
  .section-title {
    font-family: var(--serif); font-size: clamp(2rem, 4vw, 3.4rem);
    font-weight: 300; line-height: 1.15; margin-bottom: 20px; color: inherit;
  }
  .section-sub { font-size: 0.95rem; font-weight: 300; color: var(--mist); line-height: 1.75; max-width: 540px; }
  .section-paper .section-sub { color: #6b6660; }
  .divider { width: 48px; height: 1px; background: var(--gold); margin: 28px 0; }

  /* STATS */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(201,169,110,0.15); margin-top: 80px; }
  .stat-item { background: var(--ink); padding: 50px 40px; text-align: center; }
  .stat-value { font-family: var(--serif); font-size: 3.2rem; font-weight: 300; color: var(--gold); line-height: 1; margin-bottom: 10px; }
  .stat-label { font-size: 0.72rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--mist); }

  /* PROPERTY GRID */
  .filter-row { display: flex; gap: 12px; margin-bottom: 48px; flex-wrap: wrap; align-items: center; }
  .filter-chip {
    padding: 9px 22px; border: 1px solid rgba(201,169,110,0.25);
    font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; background: transparent; color: var(--mist); font-family: var(--sans);
    transition: all 0.25s; border-radius: 0;
  }
  .filter-chip.active, .filter-chip:hover { border-color: var(--gold); color: var(--gold); background: rgba(201,169,110,0.06); }
  .filter-right { margin-left: auto; display: flex; gap: 12px; align-items: center; }
  .sort-select {
    padding: 9px 36px 9px 16px; border: 1px solid rgba(201,169,110,0.25);
    background: transparent; color: var(--mist); font-family: var(--sans); font-size: 0.75rem;
    cursor: pointer; appearance: none; letter-spacing: 0.08em;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23c9a96e' fill='none' stroke-width='1.5'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 12px center;
  }
  .sort-select option { background: var(--ink2); }
  .results-count { font-size: 0.78rem; color: var(--mist); }

  .property-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
  .property-card {
    position: relative; cursor: pointer; overflow: hidden; background: var(--ink2);
    transition: transform 0.4s var(--ease);
  }
  .property-card:hover { transform: translateY(-4px); }
  .property-card:hover .card-img { transform: scale(1.06); }
  .card-img-wrap { overflow: hidden; height: 280px; position: relative; }
  .card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease); display: block; }
  .card-tag {
    position: absolute; top: 20px; left: 20px; z-index: 2;
    padding: 5px 14px; background: var(--gold); color: var(--ink);
    font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600;
  }
  .card-fav {
    position: absolute; top: 16px; right: 16px; z-index: 2;
    background: rgba(10,10,10,0.6); border: none; width: 38px; height: 38px;
    border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 1rem; transition: background 0.25s, transform 0.2s;
    backdrop-filter: blur(8px);
  }
  .card-fav:hover { background: rgba(10,10,10,0.85); transform: scale(1.1); }
  .card-fav.active { background: rgba(201,169,110,0.85); }
  .card-body { padding: 28px 28px 24px; }
  .card-status { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; }
  .card-title { font-family: var(--serif); font-size: 1.45rem; font-weight: 400; margin-bottom: 4px; color: var(--paper); }
  .card-location { font-size: 0.8rem; color: var(--mist); margin-bottom: 18px; }
  .card-specs { display: flex; gap: 20px; margin-bottom: 20px; }
  .card-spec { font-size: 0.76rem; color: var(--mist); display: flex; align-items: center; gap: 5px; }
  .card-spec svg { opacity: 0.6; }
  .card-bottom { display: flex; align-items: center; justify-content: space-between; padding-top: 18px; border-top: 1px solid rgba(247,244,239,0.07); }
  .card-price { font-family: var(--serif); font-size: 1.5rem; font-weight: 400; color: var(--gold); }
  .card-view {
    font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--mist);
    background: none; border: none; cursor: pointer; font-family: var(--sans);
    transition: color 0.25s;
  }
  .card-view:hover { color: var(--gold); }

  /* NO RESULTS */
  .no-results { text-align: center; padding: 80px 0; color: var(--mist); }
  .no-results p { font-family: var(--serif); font-size: 1.8rem; margin-bottom: 12px; }

  /* PROPERTY DETAIL MODAL */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,0.88);
    display: flex; align-items: flex-start; justify-content: center;
    padding: 40px 20px; overflow-y: auto;
    animation: fadeOverlay 0.3s ease;
  }
  @keyframes fadeOverlay { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--ink2); width: 100%; max-width: 960px; position: relative;
    animation: slideModal 0.4s var(--ease-out); text-align: left;
  }
  @keyframes slideModal { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
  .modal-close {
    position: absolute; top: 20px; right: 20px; z-index: 10;
    background: rgba(10,10,10,0.7); border: none; color: var(--paper);
    width: 42px; height: 42px; cursor: pointer; font-size: 1.3rem;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s; backdrop-filter: blur(8px);
  }
  .modal-close:hover { background: var(--gold); color: var(--ink); }
  .modal-gallery { position: relative; height: 420px; overflow: hidden; }
  .modal-img { width: 100%; height: 100%; object-fit: cover; transition: opacity 0.5s; }
  .gallery-nav {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(10,10,10,0.6); border: none; color: var(--paper);
    width: 48px; height: 48px; cursor: pointer; font-size: 1.2rem;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s; backdrop-filter: blur(8px);
  }
  .gallery-nav:hover { background: var(--gold); color: var(--ink); }
  .gallery-nav.prev { left: 20px; }
  .gallery-nav.next { right: 20px; }
  .gallery-dots { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; }
  .gallery-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.4); cursor: pointer; transition: background 0.2s; }
  .gallery-dot.active { background: var(--gold); }
  .modal-body { padding: 48px; display: grid; grid-template-columns: 1fr 340px; gap: 48px; }
  .modal-tag { font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 10px; }
  .modal-title { font-family: var(--serif); font-size: 2.4rem; font-weight: 300; line-height: 1.15; margin-bottom: 8px; }
  .modal-location { font-size: 0.88rem; color: var(--mist); margin-bottom: 28px; }
  .modal-desc { font-size: 0.92rem; line-height: 1.8; color: rgba(247,244,239,0.78); margin-bottom: 32px; }
  .modal-specs { display: flex; gap: 28px; margin-bottom: 32px; flex-wrap: wrap; }
  .modal-spec { display: flex; flex-direction: column; gap: 4px; }
  .modal-spec-label { font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--mist); }
  .modal-spec-val { font-family: var(--serif); font-size: 1.3rem; color: var(--paper); }
  .amenities-list { display: flex; flex-wrap: wrap; gap: 10px; }
  .amenity { padding: 7px 16px; border: 1px solid rgba(201,169,110,0.25); font-size: 0.74rem; color: var(--mist); letter-spacing: 0.06em; }
  .modal-sidebar { border-left: 1px solid rgba(247,244,239,0.07); padding-left: 48px; }
  .modal-price { font-family: var(--serif); font-size: 2.2rem; color: var(--gold); margin-bottom: 6px; }
  .modal-price-note { font-size: 0.74rem; color: var(--mist); margin-bottom: 32px; }
  .agent-card { background: var(--ink); padding: 24px; margin-bottom: 24px; }
  .agent-img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; margin-bottom: 12px; }
  .agent-name { font-family: var(--serif); font-size: 1.1rem; margin-bottom: 3px; }
  .agent-role { font-size: 0.72rem; color: var(--mist); letter-spacing: 0.08em; }
  .modal-btn {
    width: 100%; padding: 16px; background: var(--gold); color: var(--ink);
    border: none; cursor: pointer; font-family: var(--sans);
    font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600;
    margin-bottom: 10px; transition: background 0.3s;
  }
  .modal-btn:hover { background: var(--gold2); }
  .modal-btn.outline { background: transparent; border: 1px solid var(--gold); color: var(--gold); }
  .modal-btn.outline:hover { background: var(--gold); color: var(--ink); }

  /* ABOUT / TEAM */
  .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 60px; }
  .team-card { background: var(--paper2); overflow: hidden; text-align: center; }
  .team-img-wrap { overflow: hidden; height: 320px; }
  .team-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease); display: block; }
  .team-card:hover .team-img { transform: scale(1.04); }
  .team-info { padding: 28px 24px; background: var(--paper); }
  .team-name { font-family: var(--serif); font-size: 1.3rem; color: var(--ink); margin-bottom: 4px; }
  .team-role { font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: #8a8680; margin-bottom: 10px; }
  .team-sales { font-size: 0.78rem; color: var(--gold); font-weight: 500; }

  /* CONTACT FORM */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--mist); margin-bottom: 8px; }
  .form-input, .form-textarea, .form-select {
    width: 100%; padding: 14px 18px; background: rgba(247,244,239,0.05);
    border: 1px solid rgba(201,169,110,0.2); color: var(--paper);
    font-family: var(--sans); font-size: 0.9rem; outline: none;
    transition: border-color 0.3s;
  }
  .form-input:focus, .form-textarea:focus, .form-select:focus { border-color: var(--gold); }
  .form-input.error, .form-textarea.error { border-color: var(--danger); }
  .form-error { font-size: 0.72rem; color: var(--danger); margin-top: 5px; }
  .form-select option { background: var(--ink2); }
  .form-textarea { resize: vertical; min-height: 130px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-submit {
    width: 100%; padding: 18px; background: var(--gold); color: var(--ink);
    border: none; cursor: pointer; font-family: var(--sans);
    font-size: 0.78rem; letter-spacing: 0.16em; text-transform: uppercase; font-weight: 600;
    margin-top: 8px; transition: background 0.3s, transform 0.2s;
  }
  .form-submit:hover { background: var(--gold2); transform: translateY(-1px); }
  .form-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  .form-success {
    padding: 28px; background: rgba(201,169,110,0.08); border: 1px solid rgba(201,169,110,0.3);
    text-align: center;
  }
  .form-success h3 { font-family: var(--serif); font-size: 1.6rem; color: var(--gold); margin-bottom: 8px; }
  .form-success p { font-size: 0.88rem; color: var(--mist); }
  .contact-info { padding-top: 8px; }
  .contact-info-item { margin-bottom: 36px; }
  .contact-info-label { font-size: 0.68rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; }
  .contact-info-val { font-family: var(--serif); font-size: 1.2rem; color: var(--paper); }
  .contact-info-sub { font-size: 0.82rem; color: var(--mist); margin-top: 3px; }

  /* DASHBOARD / FAVORITES */
  .dash-empty { text-align: center; padding: 80px; color: var(--mist); }
  .dash-empty p { font-family: var(--serif); font-size: 2rem; margin-bottom: 12px; color: rgba(247,244,239,0.35); }
  .dash-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px; }
  .dash-card { background: var(--ink2); display: flex; gap: 0; overflow: hidden; }
  .dash-img { width: 180px; flex-shrink: 0; object-fit: cover; }
  .dash-info { padding: 24px 24px; flex: 1; }
  .dash-title { font-family: var(--serif); font-size: 1.2rem; margin-bottom: 4px; }
  .dash-location { font-size: 0.78rem; color: var(--mist); margin-bottom: 12px; }
  .dash-price { font-family: var(--serif); font-size: 1.3rem; color: var(--gold); margin-bottom: 16px; }
  .dash-actions { display: flex; gap: 10px; }
  .dash-btn {
    padding: 8px 18px; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; font-family: var(--sans); transition: all 0.25s;
  }
  .dash-btn.view { background: transparent; border: 1px solid rgba(201,169,110,0.3); color: var(--gold); }
  .dash-btn.view:hover { background: var(--gold); color: var(--ink); border-color: var(--gold); }
  .dash-btn.remove { background: transparent; border: 1px solid rgba(201,169,110,0.15); color: var(--mist); }
  .dash-btn.remove:hover { border-color: var(--danger); color: var(--danger); }

  /* FOOTER */
  .footer { background: #050505; padding: 80px 60px 40px; }
  .footer-top { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 60px; margin-bottom: 60px; }
  .footer-brand { font-family: var(--serif); font-size: 2rem; margin-bottom: 16px; }
  .footer-brand span { color: var(--gold); }
  .footer-desc { font-size: 0.83rem; color: var(--mist); line-height: 1.75; }
  .footer-heading { font-size: 0.66rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 20px; }
  .footer-links { list-style: none; }
  .footer-links li { margin-bottom: 10px; }
  .footer-links a {
    font-size: 0.84rem; color: var(--mist); cursor: pointer; background: none; border: none;
    font-family: var(--sans); transition: color 0.25s; text-decoration: none;
  }
  .footer-links a:hover { color: var(--gold); }
  .footer-bottom { border-top: 1px solid rgba(247,244,239,0.06); padding-top: 32px; display: flex; justify-content: space-between; align-items: center; }
  .footer-legal { font-size: 0.74rem; color: rgba(138,134,128,0.7); }

  /* TOAST */
  .toast {
    position: fixed; bottom: 32px; right: 32px; z-index: 9999;
    background: var(--ink2); border: 1px solid rgba(201,169,110,0.3);
    padding: 16px 24px; display: flex; align-items: center; gap: 12px;
    animation: toastIn 0.4s var(--ease-out);
    box-shadow: 0 12px 40px rgba(0,0,0,0.4);
  }
  @keyframes toastIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  .toast-icon { font-size: 1.1rem; }
  .toast-msg { font-size: 0.82rem; color: var(--paper); }

  /* LIFESTYLE MOSAIC */
  .mosaic { display: grid; grid-template-columns: 1.6fr 1fr 1fr; grid-template-rows: 280px 280px; gap: 3px; margin-top: 60px; }
  .mosaic-item { overflow: hidden; position: relative; cursor: pointer; }
  .mosaic-item:first-child { grid-row: span 2; }
  .mosaic-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s var(--ease); display: block; }
  .mosaic-item:hover .mosaic-img { transform: scale(1.07); }
  .mosaic-label {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 22px 18px;
    background: linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 100%);
    font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(247,244,239,0.9);
  }

  /* PARALLAX BANNER */
  .parallax-banner {
    position: relative; height: 520px; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .parallax-bg {
    position: absolute; inset: -60px 0; z-index: 0;
    background-attachment: fixed;
    background-size: cover; background-position: center;
  }
  .parallax-overlay { position: absolute; inset: 0; background: rgba(10,10,10,0.62); z-index: 1; }
  .parallax-content { position: relative; z-index: 2; text-align: center; padding: 0 40px; }
  .parallax-content h2 { font-family: var(--serif); font-size: clamp(2.4rem, 5vw, 4rem); font-weight: 300; color: var(--paper); line-height: 1.15; margin-bottom: 20px; }
  .parallax-content p { font-size: 0.95rem; color: rgba(247,244,239,0.72); max-width: 500px; margin: 0 auto 36px; line-height: 1.75; }

  /* DESTINATIONS STRIP */
  .destinations { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; margin-top: 60px; }
  .dest-item { position: relative; height: 320px; overflow: hidden; cursor: pointer; }
  .dest-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease); display: block; }
  .dest-item:hover .dest-img { transform: scale(1.08); }
  .dest-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.1) 60%, transparent 100%); transition: background 0.4s; }
  .dest-item:hover .dest-overlay { background: linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.2) 60%, transparent 100%); }
  .dest-label { position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 18px; }
  .dest-city { font-family: var(--serif); font-size: 1.2rem; color: var(--paper); margin-bottom: 3px; }
  .dest-count { font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }

  /* WORLD CLASS SPLIT */
  .split-section { display: grid; grid-template-columns: 1fr 1fr; min-height: 560px; }
  .split-img-col { position: relative; overflow: hidden; }
  .split-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.9s var(--ease); }
  .split-section:hover .split-img { transform: scale(1.04); }
  .split-text-col { display: flex; flex-direction: column; justify-content: center; padding: 80px 70px; background: var(--ink2); }

  @media (max-width: 900px) {
    .mosaic { grid-template-columns: 1fr 1fr; grid-template-rows: auto; }
    .mosaic-item:first-child { grid-row: span 1; }
    .destinations { grid-template-columns: repeat(2, 1fr); }
    .split-section { grid-template-columns: 1fr; }
    .split-img-col { height: 300px; }
  }
  .flex-between { display: flex; align-items: center; justify-content: space-between; }
  .mt-60 { margin-top: 60px; }
  .grid-intro { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: end; margin-bottom: 60px; }

  /* PAGE TRANSITION */
  .page { animation: pageFadeIn 0.5s var(--ease-out); width: 100%; }
  @keyframes pageFadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  /* RESPONSIVE (basic) */
  @media (max-width: 900px) {
    .navbar { padding: 0 24px; }
    .hero-content, .section { padding-left: 24px; padding-right: 24px; }
    .search-bar-wrap { padding: 0 24px; }
    .property-grid { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .contact-grid, .team-grid, .footer-top, .modal-body { grid-template-columns: 1fr; }
    .nav-links { display: none; }
    .hero-title { font-size: 2.6rem; }
    .dash-grid { grid-template-columns: 1fr; }
    .modal-sidebar { border-left: none; padding-left: 0; border-top: 1px solid rgba(247,244,239,0.07); padding-top: 32px; }
  }
`;

// ─── ICONS ──────────────────────────────────────────────────────────────────────
const IconBed = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 20V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12"/><path d="M2 14h20"/><path d="M7 14v6"/><path d="M17 14v6"/></svg>;
const IconBath = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/></svg>;
const IconArea = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h18v18H3z"/><path d="m9 3-6 6"/><path d="m21 9-6-6"/><path d="m9 21 6 6"/><path d="m3 15 6 6"/></svg>;
const IconHeart = ({ filled }) => <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#c9a96e" : "none"} stroke={filled ? "#c9a96e" : "currentColor"} strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;

// ─── FORMAT ─────────────────────────────────────────────────────────────────────
const fmt = (n) => "$" + (n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + "M" : n.toLocaleString());

// ─── COMPONENTS ─────────────────────────────────────────────────────────────────
function Reveal({ children, className = "", dir = "" }) {
  const [ref, visible] = useIntersection();
  const cls = dir === "left" ? "reveal-left" : dir === "right" ? "reveal-right" : "reveal";
  return <div ref={ref} className={`${cls}${visible ? " visible" : ""} ${className}`}>{children}</div>;
}

function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className="toast">
      <span className="toast-icon">✦</span>
      <span className="toast-msg">{msg}</span>
    </div>
  );
}

function PropertyCard({ p, favs, onToggleFav, onOpen }) {
  // FIXED: Added onClick to the entire card container so it is fully clickable!
  return (
    <div className="property-card" onClick={() => onOpen(p)}>
      <div className="card-img-wrap">
        <img className="card-img" src={p.img} alt={p.title} loading="lazy" />
        {p.tag && <span className="card-tag">{p.tag}</span>}
        <button className={`card-fav${favs.includes(p.id) ? " active" : ""}`} onClick={(e) => { e.stopPropagation(); onToggleFav(p.id); }}>
          <IconHeart filled={favs.includes(p.id)} />
        </button>
      </div>
      <div className="card-body">
        <div className="card-status">{p.status} · {p.type}</div>
        <div className="card-title">{p.title}</div>
        <div className="card-location">📍 {p.location}</div>
        <div className="card-specs">
          <span className="card-spec"><IconBed /> {p.beds} Beds</span>
          <span className="card-spec"><IconBath /> {p.baths} Baths</span>
          <span className="card-spec"><IconArea /> {p.sqft.toLocaleString()} ft²</span>
        </div>
        <div className="card-bottom">
          <span className="card-price">{fmt(p.price)}</span>
          <button className="card-view">View Details →</button>
        </div>
      </div>
    </div>
  );
}

function PropertyModal({ p, favs, onToggleFav, onClose, onContact }) {
  const [imgIdx, setImgIdx] = useState(0);
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-gallery">
          <img className="modal-img" src={p.gallery[imgIdx]} alt={p.title} />
          <button className="gallery-nav prev" onClick={() => setImgIdx(i => (i - 1 + p.gallery.length) % p.gallery.length)}>‹</button>
          <button className="gallery-nav next" onClick={() => setImgIdx(i => (i + 1) % p.gallery.length)}>›</button>
          <div className="gallery-dots">
            {p.gallery.map((_, i) => <span key={i} className={`gallery-dot${i === imgIdx ? " active" : ""}`} onClick={() => setImgIdx(i)} />)}
          </div>
        </div>
        <div className="modal-body">
          <div>
            <div className="modal-tag">{p.status} · {p.type}</div>
            <h2 className="modal-title">{p.title}</h2>
            <div className="modal-location">📍 {p.location}</div>
            <p className="modal-desc">{p.desc}</p>
            <div className="modal-specs">
              {[["Bedrooms", p.beds], ["Bathrooms", p.baths], ["Area", p.sqft.toLocaleString() + " ft²"], ["Built", p.year]].map(([l, v]) => (
                <div className="modal-spec" key={l}>
                  <span className="modal-spec-label">{l}</span>
                  <span className="modal-spec-val">{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 12, fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--gold)" }}>Amenities</div>
            <div className="amenities-list">
              {p.amenities.map(a => <span className="amenity" key={a}>{a}</span>)}
            </div>
          </div>
          <div className="modal-sidebar">
            <div className="modal-price">{fmt(p.price)}</div>
            <div className="modal-price-note">{p.status === "For Rent" ? "Per month" : "Asking price"}</div>
            <div className="agent-card">
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mist)", marginBottom: 14 }}>Your Advisor</div>
              <div className="agent-name">{p.agent}</div>
              <div className="agent-role">Luxury Estate Specialist</div>
            </div>
            <button className="modal-btn" onClick={() => { onClose(); onContact(p); }}>Schedule Viewing</button>
            <button className={`modal-btn outline`} onClick={() => onToggleFav(p.id)}>
              {favs.includes(p.id) ? "✦ Saved to Favorites" : "♡  Save Property"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGES ──────────────────────────────────────────────────────────────────────
function HomePage({ setPage, onOpenProperty, favs, onToggleFav, searchQ, setSearchQ }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">✦ Curated for the discerning few</div>
          <h1 className="hero-title">Where <em>Extraordinary</em><br />Becomes Home</h1>
          <p className="hero-sub">We broker the world's most coveted estates — from Malibu's cliffside pavilions to Tuscany's ancient villas. Discretion, excellence, and artistry in every transaction.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setPage("properties")}>Explore Collection</button>
            <button className="btn-outline" onClick={() => setPage("contact")}>Speak to an Advisor</button>
          </div>
        </div>
        <div className="hero-scroll"><span className="scroll-line" /> Scroll to Discover</div>
      </section>

      {/* SEARCH BAR */}
      <div className="search-bar-wrap">
        <div className="search-bar">
          <input className="search-field" placeholder="Search by location, name, or keyword…"
            value={searchQ} onChange={e => setSearchQ(e.target.value)} />
          <select className="search-select" defaultValue="">
            <option value="" disabled>Property Type</option>
            <option>Villa</option><option>Penthouse</option><option>Estate</option><option>Modern</option>
          </select>
          <select className="search-select" defaultValue="">
            <option value="" disabled>Price Range</option>
            <option>Under $10M</option><option>$10M – $20M</option><option>$20M+</option>
          </select>
          <button className="search-btn" onClick={() => setPage("properties")}>Search</button>
        </div>
      </div>

      {/* STATS */}
      <section className="section">
        <Reveal>
          <div className="section-label">Our Legacy</div>
          <div className="grid-intro">
            <h2 className="section-title">Two decades at the pinnacle of luxury real estate</h2>
            <p className="section-sub">Founded on the belief that exceptional homes deserve exceptional representation. We've built relationships — not just transactions — across six continents.</p>
          </div>
        </Reveal>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat-item" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="section section-alt">
        <Reveal>
          <div className="flex-between" style={{ marginBottom: 48 }}>
            <div>
              <div className="section-label">Portfolio</div>
              <h2 className="section-title">Featured Properties</h2>
            </div>
            <button className="btn-outline" onClick={() => setPage("properties")}>View All →</button>
          </div>
        </Reveal>
        <div className="property-grid">
          {PROPERTIES.filter(p => p.tag === "Featured" || p.tag === "Exclusive").slice(0, 3).map((p, i) => (
            <Reveal key={p.id} style={{ transitionDelay: `${i * 0.15}s` }}>
              <PropertyCard p={p} favs={favs} onToggleFav={onToggleFav} onOpen={onOpenProperty} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* LIFESTYLE MOSAIC */}
      <section className="section">
        <Reveal>
          <div className="section-label">The Lumière Life</div>
          <div className="grid-intro">
            <h2 className="section-title">Spaces that elevate every moment of your day</h2>
            <p className="section-sub">From dawn light on a Malibu terrace to candlelit suppers in a Tuscan courtyard — our estates are crafted for living at its most exquisite.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="mosaic">
            {[
              { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=900&q=90", label: "Living Spaces" },
              { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=90", label: "Gourmet Kitchens" },
              { src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=700&q=90", label: "Master Suites" },
              { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=90", label: "Private Pools" },
              { src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=700&q=90", label: "Wellness & Spa" },
            ].map((m, i) => (
              <div className="mosaic-item" key={i} onClick={() => setPage("properties")}>
                <img className="mosaic-img" src={m.src} alt={m.label} loading="lazy" />
                <div className="mosaic-label">{m.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PARALLAX BANNER */}
      <div className="parallax-banner">
        <div className="parallax-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1439337153520-7082a56a81f4?w=1920&q=90')" }} />
        <div className="parallax-overlay" />
        <Reveal>
          <div className="parallax-content">
            <h2>Every property tells<br /><em style={{ fontStyle: "italic", color: "var(--gold2)" }}>a singular story</em></h2>
            <p>We don't list homes. We curate legacies — places where memory is made and the architecture of life reaches its zenith.</p>
            <button className="btn-primary" onClick={() => setPage("contact")}>Begin Your Search</button>
          </div>
        </Reveal>
      </div>

      {/* WORLD-CLASS SPLIT */}
      <div className="split-section">
        <div className="split-img-col">
          <img className="split-img" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=90" alt="Luxury Interior" />
        </div>
        <Reveal dir="right">
          <div className="split-text-col">
            <div className="section-label">Our Standard</div>
            <h2 className="section-title" style={{ fontSize: "2.4rem" }}>Curated with obsessive attention to detail</h2>
            <div className="divider" />
            <p style={{ fontSize: "0.92rem", lineHeight: 1.85, color: "var(--mist)", marginBottom: 28 }}>
              Every property in our portfolio is personally verified by our senior advisors. We assess not just the structure, but the soul of a home — its light at different hours, the quality of its silence, the character of its neighborhood.
            </p>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.85, color: "var(--mist)", marginBottom: 36 }}>
              Less than 3% of properties we evaluate earn a place in the Lumière collection. That selectivity is our promise to you.
            </p>
            <button className="btn-primary" onClick={() => setPage("about")} style={{ display: "inline-block", width: "fit-content" }}>Our Philosophy →</button>
          </div>
        </Reveal>
      </div>

      {/* DESTINATIONS */}
      <section className="section section-alt">
        <Reveal>
          <div className="section-label">Global Portfolio</div>
          <div className="grid-intro">
            <h2 className="section-title">Properties across the world's most coveted addresses</h2>
            <p className="section-sub">From the cliffs of Positano to the arrondissements of Paris — wherever prestige lives, so do we.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="destinations">
            {[
              { city: "Malibu", count: "12 Properties", src: "https://images.unsplash.com/photo-1533619239233-6280475a633a?w=500&q=85" },
              { city: "Tuscany", count: "8 Properties", src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=500&q=85" },
              { city: "New York", count: "15 Properties", src: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=500&q=85" },
              { city: "Côte d'Azur", count: "9 Properties", src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500&q=85" },
              { city: "Aspen", count: "6 Properties", src: "https://images.unsplash.com/photo-1520862594943-baba7b9fedb0?w=500&q=85" },
            ].map((d, i) => (
              <div className="dest-item" key={i} onClick={() => setPage("properties")}>
                <img className="dest-img" src={d.src} alt={d.city} loading="lazy" />
                <div className="dest-overlay" />
                <div className="dest-label">
                  <div className="dest-city">{d.city}</div>
                  <div className="dest-count">{d.count}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* TEAM TEASER */}
      <section className="section">
        <Reveal>
          <div className="section-label">The Team</div>
          <div className="grid-intro">
            <h2 className="section-title">Advisors who understand what home truly means</h2>
            <div>
              <p className="section-sub">Each of our specialists brings decades of market intelligence, cultural fluency, and an unwavering commitment to your vision.</p>
              <div className="divider" />
              <button className="btn-primary" onClick={() => setPage("about")} style={{ display: "inline-block" }}>Meet the Team</button>
            </div>
          </div>
        </Reveal>
        <div className="team-grid">
          {TEAM.map((t, i) => (
            <Reveal key={t.name} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="team-card">
                <div className="team-img-wrap"><img className="team-img" src={t.img} alt={t.name} /></div>
                <div className="team-info">
                  <div className="team-name">{t.name}</div>
                  <div className="team-role">{t.role}</div>
                  <div className="team-sales">{t.sales}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function PropertiesPage({ onOpenProperty, favs, onToggleFav, searchQ, setSearchQ }) {
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sort, setSort] = useState("default");

  const types = ["All", "Villa", "Penthouse", "Estate", "Modern"];
  const statuses = ["All", "For Sale", "For Rent"];

  const filtered = PROPERTIES
    .filter(p => (typeFilter === "All" || p.type === typeFilter))
    .filter(p => (statusFilter === "All" || p.status === statusFilter))
    .filter(p => !searchQ || p.title.toLowerCase().includes(searchQ.toLowerCase()) || p.location.toLowerCase().includes(searchQ.toLowerCase()))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0);

  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 120 }}>
        <Reveal>
          <div className="section-label">Our Collection</div>
          <h1 className="section-title">Luxury Properties</h1>
          <div className="divider" />
        </Reveal>

        <div className="filter-row">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {types.map(t => <button key={t} className={`filter-chip${typeFilter === t ? " active" : ""}`} onClick={() => setTypeFilter(t)}>{t}</button>)}
          </div>
          <div style={{ width: 1, height: 32, background: "rgba(201,169,110,0.2)" }} />
          {statuses.map(s => <button key={s} className={`filter-chip${statusFilter === s ? " active" : ""}`} onClick={() => setStatusFilter(s)}>{s}</button>)}
          <div className="filter-right">
            <span className="results-count">{filtered.length} properties</span>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <input className="search-field" placeholder="Search…" value={searchQ} onChange={e => setSearchQ(e.target.value)}
              style={{ width: 200, minHeight: 42, border: "1px solid rgba(201,169,110,0.2)", background: "transparent", color: "var(--paper)", fontFamily: "var(--sans)", padding: "0 14px", outline: "none" }} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results"><p>No properties found.</p><span style={{ fontSize: "0.84rem" }}>Try adjusting your filters.</span></div>
        ) : (
          <div className="property-grid">
            {filtered.map((p, i) => (
              <Reveal key={p.id} style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                <PropertyCard p={p} favs={favs} onToggleFav={onToggleFav} onOpen={onOpenProperty} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page">
      <section className="section section-paper" style={{ paddingTop: 120 }}>
        <div style={{ maxWidth: 700 }}>
          <Reveal>
            <div className="section-label" style={{ color: "var(--gold)" }}>Our Story</div>
            <h1 className="section-title" style={{ color: "var(--ink)" }}>Built on relationships.<br />Defined by excellence.</h1>
            <div className="divider" />
            <p style={{ fontSize: "1.0rem", lineHeight: 1.85, color: "#4a4640", marginBottom: 20 }}>
              Founded in 2007 in the hills above Monte Carlo, Lumière Estate Group was born from a simple conviction: the world's finest homes deserve the world's finest representation. Not aggressive salesmanship — but patient stewardship.
            </p>
            <p style={{ fontSize: "1.0rem", lineHeight: 1.85, color: "#4a4640" }}>
              Today, our network spans 24 cities across 14 countries. Our advisors don't merely know the market — they live within it, forging the deep personal connections that bring extraordinary opportunities to our clients before they ever reach public listing.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section section-alt">
        <Reveal>
          <div className="section-label">The Advisors</div>
          <h2 className="section-title">Meet Our Team</h2>
          <div className="divider" />
        </Reveal>
        <div className="team-grid">
          {TEAM.map((t, i) => (
            <Reveal key={t.name} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="team-card">
                <div className="team-img-wrap"><img className="team-img" src={t.img} alt={t.name} /></div>
                <div className="team-info">
                  <div className="team-name">{t.name}</div>
                  <div className="team-role">{t.role}</div>
                  <div className="team-sales">{t.sales}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat-item" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function ContactPage({ prefillProperty }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", interest: prefillProperty ? `Viewing: ${prefillProperty.title}` : "", budget: "", message: ""
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSuccess(true); }, 1800);
  };

  const set = (k) => (ev) => { setForm(p => ({ ...p, [k]: ev.target.value })); setErrors(p => ({ ...p, [k]: "" })); };

  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 120 }}>
        <Reveal><div className="section-label">Get in Touch</div><h1 className="section-title">Begin Your Journey</h1><div className="divider" /></Reveal>
        <div className="contact-grid">
          <div>
            {success ? (
              <Reveal>
                <div className="form-success">
                  <h3>Request Received</h3>
                  <p>An advisor will contact you within 24 hours. We look forward to guiding your search.</p>
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className={`form-input${errors.name ? " error" : ""}`} value={form.name} onChange={set("name")} placeholder="Alexandra Stone" />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input className={`form-input${errors.email ? " error" : ""}`} value={form.email} onChange={set("email")} placeholder="you@example.com" type="email" />
                    {errors.email && <div className="form-error">{errors.email}</div>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" value={form.phone} onChange={set("phone")} placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Interest</label>
                    <input className="form-input" value={form.interest} onChange={set("interest")} placeholder="Property type, location…" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Budget Range</label>
                  <select className="form-select" value={form.budget} onChange={set("budget")}>
                    <option value="">Select budget</option>
                    <option>Under $5M</option><option>$5M – $10M</option><option>$10M – $20M</option><option>$20M+</option><option>Confidential</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Message *</label>
                  <textarea className={`form-textarea${errors.message ? " error" : ""}`} value={form.message} onChange={set("message")} placeholder="Tell us about your ideal property, timeline, and any specific requirements…" />
                  {errors.message && <div className="form-error">{errors.message}</div>}
                </div>
                <button className="form-submit" disabled={submitting} onClick={handleSubmit}>
                  {submitting ? "Sending…" : "Submit Inquiry"}
                </button>
              </Reveal>
            )}
          </div>
          <Reveal dir="right">
            <div className="contact-info">
              {[
                { l: "Headquarters", v: "Lumière Estate Group", s: "Monte Carlo, Monaco" },
                { l: "Global Inquiries", v: "+1 (310) 555-0190", s: "Available Monday–Saturday" },
                { l: "Email", v: "advisors@lumiere-estates.com", s: "We respond within 4 hours" },
                { l: "New York Office", v: "432 Park Avenue, 72F", s: "New York, NY 10022" },
              ].map(i => (
                <div className="contact-info-item" key={i.l}>
                  <div className="contact-info-label">{i.l}</div>
                  <div className="contact-info-val">{i.v}</div>
                  <div className="contact-info-sub">{i.s}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function DashboardPage({ favs, onToggleFav, onOpenProperty, setPage }) {
  const favProps = PROPERTIES.filter(p => favs.includes(p.id));
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 120 }}>
        <Reveal>
          <div className="section-label">Your Account</div>
          <h1 className="section-title">Saved Properties</h1>
          <div className="divider" />
        </Reveal>
        {favProps.length === 0 ? (
          <Reveal>
            <div className="dash-empty">
              <p>Your collection is empty</p>
              <span style={{ fontSize: "0.85rem" }}>Browse our portfolio and save the properties that speak to you.</span>
              <br /><br />
              <button className="btn-primary" onClick={() => setPage("properties")}>Explore Properties</button>
            </div>
          </Reveal>
        ) : (
          <div className="dash-grid">
            {favProps.map((p, i) => (
              <Reveal key={p.id} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="dash-card">
                  <img className="dash-img" src={p.img} alt={p.title} />
                  <div className="dash-info">
                    <div className="dash-title">{p.title}</div>
                    <div className="dash-location">📍 {p.location}</div>
                    <div className="dash-price">{fmt(p.price)}</div>
                    <div className="dash-actions">
                      <button className="dash-btn view" onClick={() => onOpenProperty(p)}>View Details</button>
                      <button className="dash-btn remove" onClick={() => onToggleFav(p.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ─── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [activeModal, setActiveModal] = useState(null);
  const [favs, toggleFav] = useFavorites();
  const [toast, setToast] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [contactProp, setContactProp] = useState(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const handleToggleFav = useCallback((id) => {
    toggleFav(id);
    const p = PROPERTIES.find(x => x.id === id);
    const adding = !favs.includes(id);
    setToast(adding ? `"${p.title}" saved to favorites` : `Removed from favorites`);
  }, [toggleFav, favs]);

  const handleOpenProperty = useCallback((p) => setActiveModal(p), []);

  const navTo = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const NAV = [
    { key: "home", label: "Home" },
    { key: "properties", label: "Properties" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" },
  ];

  const handleScheduleContact = (p) => { setContactProp(p); navTo("contact"); };

  return (
    <>
      <style>{CSS}</style>

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => navTo("home")}>Lumière<span>.</span></div>
        <div className="nav-links">
          {NAV.map(n => (
            <button key={n.key} className={`nav-link${page === n.key ? " active" : ""}`} onClick={() => navTo(n.key)}>{n.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <button className="nav-favs" onClick={() => navTo("dashboard")} title="Saved Properties">
            ♡
            {favs.length > 0 && <span className="fav-badge">{favs.length}</span>}
          </button>
          <button className="nav-cta" onClick={() => navTo("contact")}>Inquire</button>
        </div>
      </nav>

      {/* PAGES */}
      {page === "home" && <HomePage setPage={navTo} onOpenProperty={handleOpenProperty} favs={favs} onToggleFav={handleToggleFav} searchQ={searchQ} setSearchQ={setSearchQ} />}
      {page === "properties" && <PropertiesPage onOpenProperty={handleOpenProperty} favs={favs} onToggleFav={handleToggleFav} searchQ={searchQ} setSearchQ={setSearchQ} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage prefillProperty={contactProp} />}
      {page === "dashboard" && <DashboardPage favs={favs} onToggleFav={handleToggleFav} onOpenProperty={handleOpenProperty} setPage={navTo} />}

      {/* PROPERTY MODAL */}
      {activeModal && (
        <PropertyModal p={activeModal} favs={favs} onToggleFav={handleToggleFav} onClose={() => setActiveModal(null)} onContact={handleScheduleContact} />
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-brand">Lumière<span>.</span></div>
            <p className="footer-desc">The world's most extraordinary properties, represented with unmatched artistry. Our legacy is built one exceptional home at a time.</p>
          </div>
          {[
            { h: "Navigate", links: NAV.map(n => ({ l: n.label, k: n.key })) },
            { h: "Locations", links: [{ l: "Monte Carlo" }, { l: "New York" }, { l: "London" }, { l: "Tokyo" }] },
            { h: "Legal", links: [{ l: "Privacy Policy" }, { l: "Terms of Service" }, { l: "Cookie Policy" }] },
          ].map(col => (
            <div key={col.h}>
              <div className="footer-heading">{col.h}</div>
              <ul className="footer-links">
                {col.links.map(l => <li key={l.l}><a onClick={() => l.k && navTo(l.k)}>{l.l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span className="footer-legal">© 2025 Lumière Estate Group. All rights reserved.</span>
          <span className="footer-legal">Crafted with precision for discerning clients worldwide</span>
        </div>
      </footer>

      {/* TOAST */}
      {toast && <Toast key={toast + Date.now()} msg={toast} onClose={() => setToast(null)} />}
    </>
  );
}