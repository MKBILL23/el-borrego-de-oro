import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const MENU_DATA = [
  {
    category: "Especialidades de la Casa",
    icon: "🐑",
    items: [
      { id: 1, name: "Birria de Borrego", desc: "Slow-braised lamb in dried chile consommé, served with handmade tortillas, onion, cilantro & lime", price: 18.99, popular: true, img: "🍖" },
      { id: 2, name: "Barbacoa de Borrego", desc: "Traditional pit-style lamb barbacoa, maguey-wrapped, served with consommé on the side", price: 19.99, popular: true, img: "🥩" },
      { id: 3, name: "Mixiotes de Borrego", desc: "Lamb steamed in maguey leaves with guajillo, ancho & pasilla chiles", price: 17.99, img: "🫕" },
      { id: 4, name: "Costillas de Borrego", desc: "Grilled lamb ribs marinated in adobo, served with nopales & charro beans", price: 21.99, img: "🍗" },
    ],
  },
  {
    category: "Tacos",
    icon: "🌮",
    items: [
      { id: 5, name: "Tacos de Birria (3)", desc: "Crispy quesabirria tacos dipped in consommé, topped with onion & cilantro", price: 12.99, popular: true, img: "🌮" },
      { id: 6, name: "Tacos al Pastor (3)", desc: "Spit-roasted pork with pineapple, onion, cilantro on corn tortillas", price: 10.99, img: "🌮" },
      { id: 7, name: "Tacos de Suadero (3)", desc: "Crispy beef brisket tacos with salsa verde & onion", price: 11.49, img: "🌮" },
      { id: 8, name: "Tacos de Lengua (3)", desc: "Braised beef tongue, diced onion, cilantro, salsa roja", price: 12.49, img: "🌮" },
      { id: 9, name: "Tacos de Carnitas (3)", desc: "Michoacán-style slow-cooked pork with pickled jalapeño", price: 10.99, img: "🌮" },
    ],
  },
  {
    category: "Antojitos",
    icon: "🫔",
    items: [
      { id: 10, name: "Sopes (2)", desc: "Thick corn masa topped with refried beans, choice of meat, lettuce, crema & queso fresco", price: 9.99, img: "🫓" },
      { id: 11, name: "Gorditas (2)", desc: "Stuffed masa pockets with choice of meat, salsa & crema", price: 9.49, img: "🫓" },
      { id: 12, name: "Quesadilla Grande", desc: "12-inch flour tortilla with Oaxaca cheese & choice of meat", price: 11.99, img: "🧀" },
      { id: 13, name: "Huarache", desc: "Oblong masa base with beans, meat, lettuce, crema, salsa & queso", price: 10.99, img: "🫓" },
      { id: 14, name: "Tamales (3)", desc: "Handmade tamales — pork in red sauce, chicken in green, or rajas con queso", price: 9.99, img: "🫔" },
    ],
  },
  {
    category: "Platos Fuertes",
    icon: "🍽️",
    items: [
      { id: 15, name: "Enchiladas Suizas", desc: "Three corn tortillas filled with chicken, bathed in creamy tomatillo sauce, topped with melted cheese", price: 14.99, img: "🫔" },
      { id: 16, name: "Chile Relleno", desc: "Roasted poblano stuffed with Oaxaca cheese, battered & fried, in tomato caldillo", price: 13.99, img: "🌶️" },
      { id: 17, name: "Mole Poblano", desc: "Chicken leg & thigh in rich 28-ingredient mole, served with rice & tortillas", price: 16.99, popular: true, img: "🍗" },
      { id: 18, name: "Camarones a la Diabla", desc: "Spicy deviled shrimp in smoky arbol & morita chile sauce with rice", price: 17.99, img: "🦐" },
    ],
  },
  {
    category: "Bebidas",
    icon: "🥤",
    items: [
      { id: 19, name: "Agua Fresca (32oz)", desc: "Horchata, Jamaica, Tamarindo, or Piña — made fresh daily", price: 4.99, img: "🥤" },
      { id: 20, name: "Jarritos", desc: "Mexican soda — Mandarina, Tamarindo, Guava, Lime, or Piña", price: 2.99, img: "🍊" },
      { id: 21, name: "Mexican Coca-Cola", desc: "Glass bottle, real cane sugar", price: 3.49, img: "🥂" },
      { id: 22, name: "Atole", desc: "Warm masa-based drink — vanilla, chocolate, or strawberry", price: 4.49, img: "☕" },
    ],
  },
  {
    category: "Postres",
    icon: "🍮",
    items: [
      { id: 23, name: "Flan Napolitano", desc: "Creamy caramel custard with a touch of cream cheese", price: 6.99, img: "🍮" },
      { id: 24, name: "Churros (6)", desc: "Crispy fried dough rolled in cinnamon sugar, with chocolate & cajeta dipping sauces", price: 7.99, img: "🥖" },
      { id: 25, name: "Tres Leches", desc: "Sponge cake soaked in three milks, topped with whipped cream & strawberry", price: 7.49, img: "🍰" },
    ],
  },
];

const REVIEWS_DATA = [
  { id: 1, name: "María G.", rating: 5, date: "Mar 2, 2026", text: "The birria de borrego is absolutely incredible — reminds me of my abuela's cooking in Jalisco. Best lamb in Chicagoland, hands down. The consommé is perfection.", avatar: "MG" },
  { id: 2, name: "Carlos R.", rating: 5, date: "Feb 28, 2026", text: "We ordered the quesabirria tacos for a party of 12 and everybody was blown away. The online ordering made it so easy. Will definitely be back!", avatar: "CR" },
  { id: 3, name: "Jennifer T.", rating: 4, date: "Feb 20, 2026", text: "Great authentic Mexican food at reasonable prices. The mole poblano was rich and complex. Only wish they had a bigger dining area — it gets packed on weekends!", avatar: "JT" },
  { id: 4, name: "David M.", rating: 5, date: "Feb 15, 2026", text: "Finally, a real taqueria in Berwyn that does lamb right. The barbacoa de borrego is unmatched. My new go-to spot for weekend breakfast.", avatar: "DM" },
  { id: 5, name: "Sofía L.", rating: 5, date: "Feb 10, 2026", text: "The tamales here are handmade with love — you can taste the difference. And the horchata? Creamy, cinnamony, perfect. 10/10.", avatar: "SL" },
  { id: 6, name: "Mike W.", rating: 4, date: "Jan 30, 2026", text: "Solid spot for authentic Mexican. Tacos al pastor are legit — great char and the pineapple is perfectly caramelized. Friendly staff too.", avatar: "MW" },
];

const HOURS = [
  { day: "Monday", hours: "10:00 AM – 9:00 PM" },
  { day: "Tuesday", hours: "10:00 AM – 9:00 PM" },
  { day: "Wednesday", hours: "10:00 AM – 9:00 PM" },
  { day: "Thursday", hours: "10:00 AM – 9:00 PM" },
  { day: "Friday", hours: "10:00 AM – 10:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 10:00 PM" },
  { day: "Sunday", hours: "9:00 AM – 9:00 PM" },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Bebas+Neue&display=swap');

:root {
  --gold: #D4A843;
  --gold-light: #E8C96A;
  --gold-dark: #B8902F;
  --black: #0A0A0A;
  --charcoal: #1A1A1A;
  --dark: #121212;
  --dark-card: #1E1E1E;
  --dark-border: #2A2A2A;
  --dark-hover: #252525;
  --cream: #F5E6C8;
  --cream-light: #FDF6E9;
  --red: #C4342D;
  --red-dark: #8B1A1A;
  --green: #2D8B4E;
  --green-light: #34A853;
  --text-primary: #F0F0F0;
  --text-secondary: #A0A0A0;
  --text-muted: #666;
  --orange: #E87040;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--black);
  color: var(--text-primary);
  overflow-x: hidden;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--black); }
::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 3px; }

/* ─── NAV ─── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 40px; height: 70px;
  background: rgba(10,10,10,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(212,168,67,0.15);
  transition: all 0.4s;
}
.nav.scrolled { background: rgba(10,10,10,0.97); height: 60px; }
.nav-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 28px; letter-spacing: 2px; color: var(--gold);
  display: flex; align-items: center; gap: 10px; cursor: pointer;
}
.nav-logo .icon { font-size: 32px; }
.nav-links { display: flex; gap: 32px; align-items: center; }
.nav-links a {
  color: var(--text-secondary); text-decoration: none; font-size: 14px;
  font-weight: 500; letter-spacing: 0.5px; text-transform: uppercase;
  transition: color 0.3s; cursor: pointer;
}
.nav-links a:hover { color: var(--gold); }
.nav-order-btn {
  background: var(--gold); color: var(--black); border: none;
  padding: 10px 24px; border-radius: 6px; font-weight: 700;
  font-size: 13px; text-transform: uppercase; letter-spacing: 1px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
}
.nav-order-btn:hover { background: var(--gold-light); transform: translateY(-1px); }

/* Mobile nav */
.mobile-toggle {
  display: none; background: none; border: none; color: var(--gold);
  font-size: 28px; cursor: pointer;
}
@media (max-width: 768px) {
  .nav { padding: 0 20px; }
  .nav-links { display: none; }
  .mobile-toggle { display: block; }
  .nav-links.open {
    display: flex; flex-direction: column;
    position: absolute; top: 70px; left: 0; right: 0;
    background: rgba(10,10,10,0.97); padding: 20px;
    border-bottom: 1px solid var(--dark-border);
  }
}

/* ─── HERO ─── */
.hero {
  position: relative; height: 100vh; min-height: 700px;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(212,168,67,0.12) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(200,60,50,0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(212,168,67,0.06) 0%, transparent 50%),
    var(--black);
}
.hero-pattern {
  position: absolute; inset: 0; opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A843' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.hero-content {
  position: relative; z-index: 2; text-align: center;
  max-width: 900px; padding: 0 20px;
  animation: fadeUp 1s ease-out;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(212,168,67,0.12); border: 1px solid rgba(212,168,67,0.25);
  padding: 8px 20px; border-radius: 30px; margin-bottom: 28px;
  font-size: 13px; color: var(--gold); text-transform: uppercase;
  letter-spacing: 2px; font-weight: 600;
}
.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(52px, 8vw, 96px); font-weight: 900;
  line-height: 1.0; margin-bottom: 8px;
  background: linear-gradient(135deg, var(--cream-light) 0%, var(--gold) 50%, var(--cream) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-subtitle {
  font-family: 'Playfair Display', serif;
  font-size: clamp(18px, 3vw, 26px); color: var(--gold-dark);
  font-style: italic; margin-bottom: 24px; font-weight: 400;
}
.hero-desc {
  font-size: 17px; color: var(--text-secondary); max-width: 580px;
  margin: 0 auto 36px; line-height: 1.7;
}
.hero-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.btn-primary {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black); border: none; padding: 16px 40px;
  border-radius: 8px; font-weight: 700; font-size: 15px;
  text-transform: uppercase; letter-spacing: 1.5px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
  box-shadow: 0 4px 20px rgba(212,168,67,0.3);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(212,168,67,0.4); }
.btn-secondary {
  background: transparent; color: var(--gold); border: 2px solid var(--gold-dark);
  padding: 14px 36px; border-radius: 8px; font-weight: 600; font-size: 15px;
  text-transform: uppercase; letter-spacing: 1.5px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
}
.btn-secondary:hover { background: rgba(212,168,67,0.1); border-color: var(--gold); }

/* ─── SECTION GENERAL ─── */
.section { padding: 100px 40px; max-width: 1280px; margin: 0 auto; }
.section-label {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 14px; letter-spacing: 4px; color: var(--gold);
  text-transform: uppercase; margin-bottom: 12px;
}
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(36px, 5vw, 52px); font-weight: 900;
  margin-bottom: 16px; color: var(--cream-light);
}
.section-desc {
  font-size: 16px; color: var(--text-secondary);
  max-width: 600px; line-height: 1.7; margin-bottom: 48px;
}

/* ─── STATS BAR ─── */
.stats-bar {
  display: flex; justify-content: center; gap: 60px;
  padding: 40px; flex-wrap: wrap;
  border-top: 1px solid var(--dark-border);
  border-bottom: 1px solid var(--dark-border);
  background: var(--charcoal);
}
.stat { text-align: center; }
.stat-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 48px; color: var(--gold); line-height: 1;
}
.stat-label { font-size: 13px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }

/* ─── MENU ─── */
.menu-bg {
  background: var(--dark);
  border-top: 1px solid var(--dark-border);
  border-bottom: 1px solid var(--dark-border);
}
.menu-cats {
  display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 40px;
}
.menu-cat-btn {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  color: var(--text-secondary); padding: 10px 22px; border-radius: 30px;
  font-size: 14px; font-weight: 500; cursor: pointer;
  transition: all 0.3s; font-family: 'DM Sans', sans-serif;
}
.menu-cat-btn:hover { border-color: var(--gold-dark); color: var(--gold); }
.menu-cat-btn.active {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black); border-color: var(--gold); font-weight: 700;
}
.menu-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 20px;
}
.menu-card {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; padding: 24px; transition: all 0.3s;
  display: flex; flex-direction: column; position: relative; overflow: hidden;
}
.menu-card:hover { border-color: rgba(212,168,67,0.3); transform: translateY(-2px); }
.menu-card-popular {
  position: absolute; top: 12px; right: 12px;
  background: var(--red); color: white; font-size: 11px;
  padding: 4px 10px; border-radius: 20px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.5px;
}
.menu-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
.menu-card-icon { font-size: 36px; margin-bottom: 8px; }
.menu-card-name { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--cream-light); }
.menu-card-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.6; flex: 1; margin: 8px 0 16px; }
.menu-card-bottom { display: flex; justify-content: space-between; align-items: center; }
.menu-card-price { font-family: 'Bebas Neue', sans-serif; font-size: 28px; color: var(--gold); }
.add-btn {
  background: rgba(212,168,67,0.15); border: 1px solid var(--gold-dark);
  color: var(--gold); width: 42px; height: 42px; border-radius: 50%;
  font-size: 22px; cursor: pointer; transition: all 0.3s;
  display: flex; align-items: center; justify-content: center;
  font-family: 'DM Sans', sans-serif;
}
.add-btn:hover { background: var(--gold); color: var(--black); }

/* ─── REVIEWS ─── */
.reviews-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}
.review-card {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; padding: 28px; transition: all 0.3s;
}
.review-card:hover { border-color: rgba(212,168,67,0.2); }
.review-top { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.review-avatar {
  width: 44px; height: 44px; border-radius: 50%;
  background: linear-gradient(135deg, var(--gold-dark), var(--gold));
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 14px; color: var(--black);
}
.review-meta { flex: 1; }
.review-name { font-weight: 600; font-size: 15px; color: var(--cream-light); }
.review-date { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
.review-stars { color: var(--gold); font-size: 14px; letter-spacing: 2px; }
.review-text { font-size: 14px; color: var(--text-secondary); line-height: 1.7; }

/* ─── REVIEW FORM ─── */
.review-form-card {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; padding: 32px; margin-top: 32px; max-width: 600px;
}
.review-form-card h3 {
  font-family: 'Playfair Display', serif; font-size: 24px;
  color: var(--cream-light); margin-bottom: 20px;
}
.form-row { margin-bottom: 16px; }
.form-row label { display: block; font-size: 13px; color: var(--text-secondary); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
.form-input {
  width: 100%; padding: 12px 16px; background: var(--charcoal);
  border: 1px solid var(--dark-border); border-radius: 8px;
  color: var(--text-primary); font-size: 15px; font-family: 'DM Sans', sans-serif;
  transition: border-color 0.3s;
}
.form-input:focus { outline: none; border-color: var(--gold-dark); }
textarea.form-input { resize: vertical; min-height: 100px; }
.star-picker { display: flex; gap: 6px; }
.star-pick {
  background: none; border: none; font-size: 28px; cursor: pointer;
  color: var(--dark-border); transition: color 0.2s;
}
.star-pick.active { color: var(--gold); }
.submit-review-btn {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black); border: none; padding: 14px 32px;
  border-radius: 8px; font-weight: 700; font-size: 14px;
  text-transform: uppercase; letter-spacing: 1px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
  margin-top: 8px;
}
.submit-review-btn:hover { transform: translateY(-1px); }

/* ─── ABOUT ─── */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
.about-img-wrapper {
  position: relative; border-radius: 16px; overflow: hidden;
  background: var(--charcoal); aspect-ratio: 4/3;
  display: flex; align-items: center; justify-content: center;
  border: 1px solid var(--dark-border);
}
.about-img-inner {
  font-size: 120px; opacity: 0.8;
}
.about-img-overlay {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: linear-gradient(transparent, rgba(10,10,10,0.9));
  padding: 30px;
}
.about-img-tag {
  font-family: 'Bebas Neue', sans-serif; font-size: 18px;
  color: var(--gold); letter-spacing: 2px;
}
.about-text p { color: var(--text-secondary); line-height: 1.8; margin-bottom: 16px; font-size: 15px; }
.hours-table { margin-top: 24px; }
.hours-row {
  display: flex; justify-content: space-between; padding: 10px 0;
  border-bottom: 1px solid var(--dark-border); font-size: 14px;
}
.hours-row .day { color: var(--text-secondary); }
.hours-row .time { color: var(--cream-light); font-weight: 500; }
.hours-row.today { color: var(--gold); }
.hours-row.today .day,
.hours-row.today .time { color: var(--gold); font-weight: 700; }

@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; gap: 32px; }
  .section { padding: 60px 20px; }
  .menu-grid { grid-template-columns: 1fr; }
  .reviews-grid { grid-template-columns: 1fr; }
  .stats-bar { gap: 30px; }
}

/* ─── CONTACT ─── */
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.contact-info-card {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; padding: 32px;
}
.contact-item { display: flex; gap: 16px; margin-bottom: 24px; }
.contact-icon {
  width: 48px; height: 48px; border-radius: 12px;
  background: rgba(212,168,67,0.1); border: 1px solid rgba(212,168,67,0.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0;
}
.contact-detail h4 { font-size: 15px; color: var(--cream-light); margin-bottom: 4px; }
.contact-detail p { font-size: 14px; color: var(--text-secondary); }
.map-placeholder {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; overflow: hidden; height: 100%; min-height: 350px;
  display: flex; align-items: center; justify-content: center;
  flex-direction: column; gap: 12px;
}
.map-placeholder span { font-size: 48px; }
.map-placeholder p { color: var(--text-secondary); font-size: 14px; }
@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } }

/* ─── CART DRAWER ─── */
.cart-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.7);
  z-index: 200; opacity: 0; pointer-events: none; transition: opacity 0.3s;
}
.cart-overlay.open { opacity: 1; pointer-events: all; }
.cart-drawer {
  position: fixed; top: 0; right: -480px; width: 460px; max-width: 100vw;
  height: 100vh; background: var(--charcoal); z-index: 201;
  transition: right 0.4s cubic-bezier(0.16,1,0.3,1);
  display: flex; flex-direction: column;
  border-left: 1px solid var(--dark-border);
}
.cart-drawer.open { right: 0; }
.cart-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 24px; border-bottom: 1px solid var(--dark-border);
}
.cart-header h2 { font-family: 'Playfair Display', serif; font-size: 24px; color: var(--cream-light); }
.cart-close {
  background: none; border: none; color: var(--text-secondary);
  font-size: 28px; cursor: pointer; transition: color 0.3s;
}
.cart-close:hover { color: var(--gold); }
.cart-items { flex: 1; overflow-y: auto; padding: 16px 24px; }
.cart-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
.cart-empty span { font-size: 48px; display: block; margin-bottom: 16px; }
.cart-item {
  display: flex; gap: 16px; padding: 16px 0;
  border-bottom: 1px solid var(--dark-border); align-items: center;
}
.cart-item-info { flex: 1; }
.cart-item-name { font-weight: 600; font-size: 15px; color: var(--cream-light); }
.cart-item-price { font-size: 14px; color: var(--gold); margin-top: 4px; }
.cart-item-qty {
  display: flex; align-items: center; gap: 12px;
}
.qty-btn {
  width: 32px; height: 32px; border-radius: 8px;
  background: var(--dark-card); border: 1px solid var(--dark-border);
  color: var(--text-primary); font-size: 16px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.2s; font-family: 'DM Sans', sans-serif;
}
.qty-btn:hover { border-color: var(--gold); color: var(--gold); }
.qty-num { font-weight: 700; font-size: 16px; min-width: 20px; text-align: center; }
.cart-footer {
  padding: 24px; border-top: 1px solid var(--dark-border);
}
.cart-subtotal {
  display: flex; justify-content: space-between; font-size: 14px;
  color: var(--text-secondary); margin-bottom: 8px;
}
.cart-total {
  display: flex; justify-content: space-between; font-size: 20px;
  font-weight: 700; color: var(--cream-light); margin-bottom: 20px;
}
.cart-total .amount { color: var(--gold); font-family: 'Bebas Neue', sans-serif; font-size: 28px; }
.checkout-btn {
  width: 100%; background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black); border: none; padding: 16px;
  border-radius: 8px; font-weight: 700; font-size: 15px;
  text-transform: uppercase; letter-spacing: 1.5px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
}
.checkout-btn:hover { transform: translateY(-1px); }

/* ─── ORDER TYPE ─── */
.order-type-btns { display: flex; gap: 12px; margin-bottom: 16px; }
.order-type-btn {
  flex: 1; padding: 12px; border-radius: 8px;
  background: var(--dark-card); border: 1px solid var(--dark-border);
  color: var(--text-secondary); font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.3s; text-align: center;
  font-family: 'DM Sans', sans-serif;
}
.order-type-btn.active {
  border-color: var(--gold); color: var(--gold);
  background: rgba(212,168,67,0.1);
}

/* ─── CHECKOUT MODAL ─── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.8);
  z-index: 300; display: flex; align-items: center; justify-content: center;
  padding: 20px; opacity: 0; pointer-events: none; transition: opacity 0.3s;
}
.modal-overlay.open { opacity: 1; pointer-events: all; }
.modal {
  background: var(--charcoal); border: 1px solid var(--dark-border);
  border-radius: 16px; padding: 40px; max-width: 520px; width: 100%;
  max-height: 90vh; overflow-y: auto;
  transform: scale(0.9); transition: transform 0.3s;
}
.modal-overlay.open .modal { transform: scale(1); }
.modal h2 {
  font-family: 'Playfair Display', serif; font-size: 28px;
  color: var(--cream-light); margin-bottom: 24px;
}
.checkout-form .form-row { margin-bottom: 14px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.place-order-btn {
  width: 100%; background: linear-gradient(135deg, var(--green), var(--green-light));
  color: white; border: none; padding: 16px;
  border-radius: 8px; font-weight: 700; font-size: 15px;
  text-transform: uppercase; letter-spacing: 1.5px;
  cursor: pointer; transition: all 0.3s; font-family: 'DM Sans', sans-serif;
  margin-top: 8px;
}
.place-order-btn:hover { transform: translateY(-1px); }

/* ─── ORDER SUCCESS ─── */
.success-modal {
  text-align: center; padding: 48px 32px;
}
.success-icon { font-size: 72px; margin-bottom: 20px; }
.success-modal h2 { margin-bottom: 12px; }
.success-modal p { color: var(--text-secondary); line-height: 1.6; }
.success-order-num {
  font-family: 'Bebas Neue', sans-serif; font-size: 36px;
  color: var(--gold); margin: 16px 0;
}
.success-time { 
  display: inline-block; background: rgba(212,168,67,0.1);
  border: 1px solid rgba(212,168,67,0.2);
  padding: 8px 20px; border-radius: 8px;
  color: var(--gold); font-weight: 600; margin-top: 12px;
}

/* ─── ADMIN PANEL ─── */
.admin-toggle {
  position: fixed; bottom: 20px; right: 20px; z-index: 50;
  background: var(--red); color: white; border: none;
  width: 56px; height: 56px; border-radius: 50%;
  font-size: 24px; cursor: pointer; transition: all 0.3s;
  box-shadow: 0 4px 20px rgba(196,52,45,0.4);
  display: flex; align-items: center; justify-content: center;
}
.admin-toggle:hover { transform: scale(1.1); }

.admin-panel {
  position: fixed; inset: 0; z-index: 250;
  background: var(--black); overflow-y: auto;
  transform: translateY(100%); transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
}
.admin-panel.open { transform: translateY(0); }
.admin-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 24px 40px; border-bottom: 1px solid var(--dark-border);
  background: var(--charcoal); position: sticky; top: 0; z-index: 10;
}
.admin-header h1 {
  font-family: 'Bebas Neue', sans-serif; font-size: 28px;
  color: var(--gold); letter-spacing: 2px;
}
.admin-close {
  background: none; border: 1px solid var(--dark-border);
  color: var(--text-secondary); padding: 8px 20px; border-radius: 8px;
  font-size: 14px; cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: all 0.3s;
}
.admin-close:hover { border-color: var(--gold); color: var(--gold); }
.admin-body { padding: 32px 40px; max-width: 1280px; margin: 0 auto; }
.admin-stats {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px; margin-bottom: 40px;
}
.admin-stat-card {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  border-radius: 12px; padding: 24px;
}
.admin-stat-label { font-size: 13px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }
.admin-stat-value {
  font-family: 'Bebas Neue', sans-serif; font-size: 40px;
  color: var(--gold); margin-top: 4px;
}
.admin-stat-change { font-size: 13px; margin-top: 4px; }
.admin-stat-change.up { color: var(--green-light); }
.admin-stat-change.down { color: var(--red); }

.admin-tabs { display: flex; gap: 8px; margin-bottom: 24px; }
.admin-tab {
  background: var(--dark-card); border: 1px solid var(--dark-border);
  color: var(--text-secondary); padding: 10px 22px; border-radius: 8px;
  font-size: 14px; font-weight: 500; cursor: pointer;
  transition: all 0.3s; font-family: 'DM Sans', sans-serif;
}
.admin-tab.active {
  background: rgba(212,168,67,0.15); border-color: var(--gold-dark);
  color: var(--gold);
}
.admin-table {
  width: 100%; border-collapse: collapse; background: var(--dark-card);
  border: 1px solid var(--dark-border); border-radius: 12px; overflow: hidden;
}
.admin-table th {
  text-align: left; padding: 14px 20px; font-size: 12px;
  text-transform: uppercase; letter-spacing: 1px;
  color: var(--text-muted); border-bottom: 1px solid var(--dark-border);
  background: var(--charcoal);
}
.admin-table td {
  padding: 14px 20px; font-size: 14px; color: var(--text-secondary);
  border-bottom: 1px solid var(--dark-border);
}
.admin-table tr:hover td { background: var(--dark-hover); }
.status-badge {
  display: inline-block; padding: 4px 12px; border-radius: 20px;
  font-size: 12px; font-weight: 600; text-transform: uppercase;
}
.status-badge.new { background: rgba(212,168,67,0.15); color: var(--gold); }
.status-badge.preparing { background: rgba(232,112,64,0.15); color: var(--orange); }
.status-badge.ready { background: rgba(45,139,78,0.15); color: var(--green-light); }
.status-badge.completed { background: rgba(100,100,100,0.15); color: var(--text-muted); }

.status-select {
  background: var(--charcoal); border: 1px solid var(--dark-border);
  color: var(--text-primary); padding: 6px 10px; border-radius: 6px;
  font-size: 13px; font-family: 'DM Sans', sans-serif; cursor: pointer;
}
.status-select:focus { outline: none; border-color: var(--gold); }

/* ─── FOOTER ─── */
.footer {
  border-top: 1px solid var(--dark-border);
  padding: 60px 40px 32px; background: var(--charcoal);
}
.footer-inner { max-width: 1280px; margin: 0 auto; }
.footer-top { display: flex; justify-content: space-between; gap: 40px; flex-wrap: wrap; margin-bottom: 40px; }
.footer-brand { max-width: 360px; }
.footer-brand-name {
  font-family: 'Bebas Neue', sans-serif; font-size: 32px;
  color: var(--gold); letter-spacing: 2px; margin-bottom: 12px;
}
.footer-brand p { font-size: 14px; color: var(--text-muted); line-height: 1.7; }
.footer-col h4 {
  font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px;
  color: var(--text-secondary); margin-bottom: 16px;
}
.footer-col a {
  display: block; color: var(--text-muted); text-decoration: none;
  font-size: 14px; margin-bottom: 10px; transition: color 0.3s;
}
.footer-col a:hover { color: var(--gold); }
.footer-bottom {
  border-top: 1px solid var(--dark-border); padding-top: 24px;
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;
  font-size: 13px; color: var(--text-muted);
}

/* ─── CART BADGE ─── */
.cart-badge {
  position: relative;
}
.cart-count {
  position: absolute; top: -8px; right: -10px;
  background: var(--red); color: white; font-size: 11px;
  width: 20px; height: 20px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700;
}

/* ─── TOAST ─── */
.toast {
  position: fixed; bottom: 90px; right: 24px; z-index: 150;
  background: var(--dark-card); border: 1px solid var(--gold-dark);
  color: var(--cream-light); padding: 14px 24px; border-radius: 10px;
  font-size: 14px; font-weight: 500;
  transform: translateY(20px); opacity: 0;
  transition: all 0.3s; pointer-events: none;
  box-shadow: 0 8px 30px rgba(0,0,0,0.4);
}
.toast.show { transform: translateY(0); opacity: 1; }
`;

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuCat, setMenuCat] = useState(0);
  const [orderType, setOrderType] = useState("pickup");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState("orders");
  const [scrolled, setScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [reviewForm, setReviewForm] = useState({ name: "", text: "", rating: 0 });
  const [orders, setOrders] = useState([
    { id: "BDO-1041", customer: "María G.", items: "2× Birria de Borrego, 1× Horchata", total: 42.97, status: "preparing", time: "11:23 AM", type: "pickup" },
    { id: "BDO-1040", customer: "Carlos R.", items: "4× Tacos al Pastor, 2× Jarritos", total: 49.94, status: "ready", time: "11:10 AM", type: "delivery" },
    { id: "BDO-1039", customer: "Jennifer T.", items: "1× Mole Poblano, 1× Churros, 1× Atole", total: 29.47, status: "completed", time: "10:45 AM", type: "pickup" },
    { id: "BDO-1038", customer: "David M.", items: "3× Quesabirria Tacos, 1× Mexican Coke", total: 42.46, status: "completed", time: "10:30 AM", type: "pickup" },
  ]);

  const [checkoutForm, setCheckoutForm] = useState({
    name: "", phone: "", email: "", address: "", notes: ""
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }, []);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`${item.name} added to cart`);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0));
  };

  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const tax = cartTotal * 0.1025;
  const deliveryFee = orderType === "delivery" ? 4.99 : 0;
  const grandTotal = cartTotal + tax + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const placeOrder = () => {
    const orderNum = `BDO-${1042 + orders.length}`;
    const newOrder = {
      id: orderNum,
      customer: checkoutForm.name || "Guest",
      items: cart.map(c => `${c.qty}× ${c.name}`).join(", "),
      total: grandTotal,
      status: "new",
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      type: orderType,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCheckoutOpen(false);
    setSuccessOrder(orderNum);
    setCart([]);
    setCheckoutForm({ name: "", phone: "", email: "", address: "", notes: "" });
  };

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const submitReview = () => {
    if (!reviewForm.name || !reviewForm.text || !reviewForm.rating) return;
    const newReview = {
      id: reviews.length + 1,
      name: reviewForm.name,
      rating: reviewForm.rating,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      text: reviewForm.text,
      avatar: reviewForm.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2),
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewForm({ name: "", text: "", rating: 0 });
    showToast("Thank you for your review!");
  };

  const scrollTo = (id) => {
    setMobileNav(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const todayIdx = new Date().getDay();
  const dayMap = [6, 0, 1, 2, 3, 4, 5]; // JS Sunday=0 → our array Monday=0
  const todayHoursIdx = dayMap[todayIdx];

  const currentItems = MENU_DATA[menuCat].items;
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <>
      <style>{CSS}</style>

      {/* ── NAV ── */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => scrollTo("hero")}>
          <span className="icon">🐑</span> EL BORREGO DE ORO
        </div>
        <div className={`nav-links ${mobileNav ? "open" : ""}`}>
          <a onClick={() => scrollTo("menu")}>Menu</a>
          <a onClick={() => scrollTo("about")}>About</a>
          <a onClick={() => scrollTo("reviews")}>Reviews</a>
          <a onClick={() => scrollTo("contact")}>Contact</a>
          <button className="nav-order-btn cart-badge" onClick={() => setCartOpen(true)}>
            🛒 Cart {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
        <button className="mobile-toggle" onClick={() => setMobileNav(!mobileNav)}>☰</button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="hero-content">
          <div className="hero-badge">⭐ Berwyn's #1 Mexican Restaurant</div>
          <h1 className="hero-title">El Borrego<br/>De Oro</h1>
          <p className="hero-subtitle">The Golden Lamb — Since 2024</p>
          <p className="hero-desc">
            Authentic Mexican cuisine rooted in tradition. Slow-braised lamb specialties,
            handmade tortillas, and family recipes from Jalisco — served with heart in Berwyn, Illinois.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("menu")}>Order Online</button>
            <button className="btn-secondary" onClick={() => scrollTo("menu")}>View Menu</button>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats-bar">
        <div className="stat">
          <div className="stat-num">⭐ {avgRating}</div>
          <div className="stat-label">{reviews.length} Reviews</div>
        </div>
        <div className="stat">
          <div className="stat-num">2024</div>
          <div className="stat-label">Est. Berwyn, IL</div>
        </div>
        <div className="stat">
          <div className="stat-num">100%</div>
          <div className="stat-label">Fresh Daily</div>
        </div>
        <div className="stat">
          <div className="stat-num">25+</div>
          <div className="stat-label">Menu Items</div>
        </div>
      </div>

      {/* ── MENU ── */}
      <div className="menu-bg" id="menu">
        <div className="section">
          <div className="section-label">Our Menu</div>
          <h2 className="section-title">Taste Tradition</h2>
          <p className="section-desc">
            Every dish tells a story — from slow-braised birria to handmade tamales,
            crafted with recipes passed down through generations.
          </p>
          <div className="menu-cats">
            {MENU_DATA.map((cat, i) => (
              <button
                key={i}
                className={`menu-cat-btn ${menuCat === i ? "active" : ""}`}
                onClick={() => setMenuCat(i)}
              >
                {cat.icon} {cat.category}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {currentItems.map(item => (
              <div className="menu-card" key={item.id}>
                {item.popular && <div className="menu-card-popular">Popular</div>}
                <div className="menu-card-icon">{item.img}</div>
                <div className="menu-card-name">{item.name}</div>
                <div className="menu-card-desc">{item.desc}</div>
                <div className="menu-card-bottom">
                  <div className="menu-card-price">${item.price.toFixed(2)}</div>
                  <button className="add-btn" onClick={() => addToCart(item)}>+</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT ── */}
      <div id="about">
        <div className="section">
          <div className="about-grid">
            <div>
              <div className="section-label">Our Story</div>
              <h2 className="section-title">Born from Tradition</h2>
              <div className="about-text">
                <p>
                  El Borrego De Oro — "The Golden Lamb" — was founded on one simple belief: great food
                  starts with great ingredients and time-honored recipes. Our lamb specialties are
                  slow-braised for hours using techniques from Jalisco, Mexico.
                </p>
                <p>
                  Located in the heart of Berwyn, Illinois, we serve our community with the same warmth
                  and generosity that defined our family's kitchen. Every tortilla is handmade,
                  every salsa freshly ground, and every plate made to order.
                </p>
                <p>
                  From our birria de borrego to our signature mole poblano, we invite you to experience
                  the flavors that have brought families together for generations.
                </p>
              </div>
            </div>
            <div>
              <div className="about-img-wrapper">
                <div className="about-img-inner">🐑</div>
                <div className="about-img-overlay">
                  <div className="about-img-tag">Family Recipes from Jalisco</div>
                </div>
              </div>
              <div className="hours-table">
                <h4 style={{ color: "var(--cream-light)", marginBottom: 12, fontSize: 16, fontWeight: 600 }}>Hours</h4>
                {HOURS.map((h, i) => (
                  <div className={`hours-row ${i === todayHoursIdx ? "today" : ""}`} key={i}>
                    <span className="day">{h.day} {i === todayHoursIdx && "(Today)"}</span>
                    <span className="time">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── REVIEWS ── */}
      <div className="menu-bg" id="reviews">
        <div className="section">
          <div className="section-label">Reviews</div>
          <h2 className="section-title">What People Say</h2>
          <p className="section-desc">
            Our guests are our biggest advocates. Here's what the community is saying about El Borrego De Oro.
          </p>
          <div className="reviews-grid">
            {reviews.map(r => (
              <div className="review-card" key={r.id}>
                <div className="review-top">
                  <div className="review-avatar">{r.avatar}</div>
                  <div className="review-meta">
                    <div className="review-name">{r.name}</div>
                    <div className="review-date">{r.date}</div>
                  </div>
                  <div className="review-stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                </div>
                <div className="review-text">{r.text}</div>
              </div>
            ))}
          </div>

          {/* Review Form */}
          <div className="review-form-card">
            <h3>Leave a Review</h3>
            <div className="form-row">
              <label>Your Name</label>
              <input
                className="form-input"
                placeholder="e.g. María G."
                value={reviewForm.name}
                onChange={e => setReviewForm(p => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div className="form-row">
              <label>Rating</label>
              <div className="star-picker">
                {[1, 2, 3, 4, 5].map(s => (
                  <button
                    key={s}
                    className={`star-pick ${reviewForm.rating >= s ? "active" : ""}`}
                    onClick={() => setReviewForm(p => ({ ...p, rating: s }))}
                  >★</button>
                ))}
              </div>
            </div>
            <div className="form-row">
              <label>Your Review</label>
              <textarea
                className="form-input"
                placeholder="Tell us about your experience..."
                value={reviewForm.text}
                onChange={e => setReviewForm(p => ({ ...p, text: e.target.value }))}
              />
            </div>
            <button className="submit-review-btn" onClick={submitReview}>Submit Review</button>
          </div>
        </div>
      </div>

      {/* ── CONTACT ── */}
      <div id="contact">
        <div className="section">
          <div className="section-label">Visit Us</div>
          <h2 className="section-title">Come Hungry, Leave Happy</h2>
          <p className="section-desc">
            We're right in the heart of Berwyn. Stop by for dine-in, or order online for pickup and delivery.
          </p>
          <div className="contact-grid">
            <div className="contact-info-card">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-detail">
                  <h4>Address</h4>
                  <p>6026 Cermak Rd, Berwyn, IL 60402</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-detail">
                  <h4>Phone</h4>
                  <p>(708) 982-3941</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕐</div>
                <div className="contact-detail">
                  <h4>Today's Hours</h4>
                  <p>{HOURS[todayHoursIdx].hours}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🚗</div>
                <div className="contact-detail">
                  <h4>Parking</h4>
                  <p>Free lot in rear + street parking on Cermak</p>
                </div>
              </div>
            </div>
            <div className="map-placeholder">
              <span>📍</span>
              <p>6026 Cermak Rd, Berwyn, IL 60402</p>
              <a href="https://maps.google.com/?q=6026+Cermak+Rd+Berwyn+IL" target="_blank" rel="noopener"
                style={{ color: "var(--gold)", fontSize: 14 }}>Open in Google Maps →</a>
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-brand-name">🐑 El Borrego De Oro</div>
              <p>Authentic Mexican cuisine rooted in tradition. Slow-braised lamb specialties and family recipes from Jalisco, served in Berwyn, Illinois.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <a onClick={() => scrollTo("menu")}>Menu</a>
              <a onClick={() => scrollTo("about")}>About</a>
              <a onClick={() => scrollTo("reviews")}>Reviews</a>
              <a onClick={() => scrollTo("contact")}>Contact</a>
            </div>
            <div className="footer-col">
              <h4>Order</h4>
              <a onClick={() => { scrollTo("menu"); }}>Online Ordering</a>
              <a href="tel:7089823941">Call to Order</a>
              <a onClick={() => setCartOpen(true)}>View Cart</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 El Borrego De Oro. All rights reserved.</span>
            <span>Made with 🐑 in Berwyn, IL</span>
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      <div className={`cart-overlay ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Order</h2>
          <button className="cart-close" onClick={() => setCartOpen(false)}>×</button>
        </div>
        <div className="order-type-btns" style={{ padding: "16px 24px 0" }}>
          <button className={`order-type-btn ${orderType === "pickup" ? "active" : ""}`} onClick={() => setOrderType("pickup")}>
            🏪 Pickup
          </button>
          <button className={`order-type-btn ${orderType === "delivery" ? "active" : ""}`} onClick={() => setOrderType("delivery")}>
            🚗 Delivery
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🌮</span>
              <p>Your cart is empty</p>
              <p style={{ fontSize: 13, marginTop: 4 }}>Browse the menu to add items</p>
            </div>
          ) : (
            cart.map(c => (
              <div className="cart-item" key={c.id}>
                <div className="cart-item-info">
                  <div className="cart-item-name">{c.name}</div>
                  <div className="cart-item-price">${(c.price * c.qty).toFixed(2)}</div>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(c.id, -1)}>−</button>
                  <span className="qty-num">{c.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(c.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="cart-subtotal"><span>Tax (10.25%)</span><span>${tax.toFixed(2)}</span></div>
            {orderType === "delivery" && (
              <div className="cart-subtotal"><span>Delivery Fee</span><span>$4.99</span></div>
            )}
            <div className="cart-total"><span>Total</span><span className="amount">${grandTotal.toFixed(2)}</span></div>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        )}
      </div>

      {/* ── CHECKOUT MODAL ── */}
      <div className={`modal-overlay ${checkoutOpen ? "open" : ""}`}>
        <div className="modal">
          <h2>Checkout — {orderType === "pickup" ? "Pickup" : "Delivery"}</h2>
          <div className="checkout-form">
            <div className="form-row">
              <label>Full Name *</label>
              <input className="form-input" placeholder="Your name" value={checkoutForm.name}
                onChange={e => setCheckoutForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="form-grid">
              <div className="form-row">
                <label>Phone *</label>
                <input className="form-input" placeholder="(708) 555-0000" value={checkoutForm.phone}
                  onChange={e => setCheckoutForm(p => ({ ...p, phone: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>Email</label>
                <input className="form-input" placeholder="you@email.com" value={checkoutForm.email}
                  onChange={e => setCheckoutForm(p => ({ ...p, email: e.target.value }))} />
              </div>
            </div>
            {orderType === "delivery" && (
              <div className="form-row">
                <label>Delivery Address *</label>
                <input className="form-input" placeholder="123 Main St, Berwyn, IL" value={checkoutForm.address}
                  onChange={e => setCheckoutForm(p => ({ ...p, address: e.target.value }))} />
              </div>
            )}
            <div className="form-row">
              <label>Special Instructions</label>
              <textarea className="form-input" placeholder="Allergies, extra salsa, etc." value={checkoutForm.notes}
                onChange={e => setCheckoutForm(p => ({ ...p, notes: e.target.value }))} />
            </div>
            <div style={{ background: "var(--dark-card)", borderRadius: 8, padding: 16, marginBottom: 16, border: "1px solid var(--dark-border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-secondary)", marginBottom: 4 }}>
                <span>{cart.length} item{cart.length !== 1 ? "s" : ""}</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-secondary)", marginBottom: 4 }}>
                <span>Tax</span><span>${tax.toFixed(2)}</span>
              </div>
              {orderType === "delivery" && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-secondary)", marginBottom: 4 }}>
                  <span>Delivery</span><span>$4.99</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "var(--gold)", marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--dark-border)" }}>
                <span>Total</span><span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button className="place-order-btn" onClick={placeOrder}>
              Place Order — ${grandTotal.toFixed(2)}
            </button>
            <button style={{ width: "100%", background: "none", border: "none", color: "var(--text-muted)", padding: 12, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}
              onClick={() => setCheckoutOpen(false)}>Cancel</button>
          </div>
        </div>
      </div>

      {/* ── SUCCESS MODAL ── */}
      <div className={`modal-overlay ${successOrder ? "open" : ""}`}>
        <div className="modal success-modal">
          <div className="success-icon">✅</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream-light)" }}>Order Confirmed!</h2>
          <p>Your order has been received and is being prepared.</p>
          <div className="success-order-num">{successOrder}</div>
          <p>Show this number when you {orderType === "pickup" ? "pick up" : "receive"} your order.</p>
          <div className="success-time">
            Estimated {orderType === "pickup" ? "pickup" : "delivery"}: 20-30 min
          </div>
          <button className="btn-primary" style={{ marginTop: 28, fontSize: 14, padding: "14px 32px" }}
            onClick={() => setSuccessOrder(null)}>Done</button>
        </div>
      </div>

      {/* ── ADMIN TOGGLE ── */}
      <button className="admin-toggle" onClick={() => setAdminOpen(true)} title="Admin Dashboard">
        ⚙
      </button>

      {/* ── ADMIN PANEL ── */}
      <div className={`admin-panel ${adminOpen ? "open" : ""}`}>
        <div className="admin-header">
          <h1>⚙ Admin Dashboard — El Borrego De Oro</h1>
          <button className="admin-close" onClick={() => setAdminOpen(false)}>✕ Close Dashboard</button>
        </div>
        <div className="admin-body">
          <div className="admin-stats">
            <div className="admin-stat-card">
              <div className="admin-stat-label">Today's Revenue</div>
              <div className="admin-stat-value">${orders.reduce((s, o) => s + o.total, 0).toFixed(2)}</div>
              <div className="admin-stat-change up">↑ 12% vs last Monday</div>
            </div>
            <div className="admin-stat-card">
              <div className="admin-stat-label">Orders Today</div>
              <div className="admin-stat-value">{orders.length}</div>
              <div className="admin-stat-change up">↑ 3 more than avg</div>
            </div>
            <div className="admin-stat-card">
              <div className="admin-stat-label">Avg. Order Value</div>
              <div className="admin-stat-value">${(orders.reduce((s, o) => s + o.total, 0) / (orders.length || 1)).toFixed(2)}</div>
              <div className="admin-stat-change up">↑ 8%</div>
            </div>
            <div className="admin-stat-card">
              <div className="admin-stat-label">Reviews</div>
              <div className="admin-stat-value">⭐ {avgRating}</div>
              <div className="admin-stat-change up">{reviews.length} total reviews</div>
            </div>
          </div>

          <div className="admin-tabs">
            <button className={`admin-tab ${adminTab === "orders" ? "active" : ""}`} onClick={() => setAdminTab("orders")}>
              📋 Live Orders
            </button>
            <button className={`admin-tab ${adminTab === "menu" ? "active" : ""}`} onClick={() => setAdminTab("menu")}>
              🍽️ Menu Items
            </button>
            <button className={`admin-tab ${adminTab === "reviews" ? "active" : ""}`} onClick={() => setAdminTab("reviews")}>
              ⭐ Reviews
            </button>
          </div>

          {adminTab === "orders" && (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th><th>Customer</th><th>Items</th><th>Type</th><th>Total</th><th>Time</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 600, color: "var(--gold)" }}>{o.id}</td>
                    <td style={{ color: "var(--cream-light)" }}>{o.customer}</td>
                    <td style={{ maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.items}</td>
                    <td style={{ textTransform: "capitalize" }}>{o.type}</td>
                    <td style={{ color: "var(--cream-light)", fontWeight: 600 }}>${o.total.toFixed(2)}</td>
                    <td>{o.time}</td>
                    <td><span className={`status-badge ${o.status}`}>{o.status}</span></td>
                    <td>
                      <select className="status-select" value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}>
                        <option value="new">New</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {adminTab === "menu" && (
            <table className="admin-table">
              <thead>
                <tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Popular</th></tr>
              </thead>
              <tbody>
                {MENU_DATA.flatMap(cat => cat.items.map(item => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td style={{ color: "var(--cream-light)", fontWeight: 500 }}>{item.name}</td>
                    <td>{cat.category}</td>
                    <td style={{ color: "var(--gold)" }}>${item.price.toFixed(2)}</td>
                    <td>{item.popular ? <span className="status-badge new">Popular</span> : "—"}</td>
                  </tr>
                )))}
              </tbody>
            </table>
          )}

          {adminTab === "reviews" && (
            <table className="admin-table">
              <thead>
                <tr><th>Customer</th><th>Rating</th><th>Date</th><th>Review</th></tr>
              </thead>
              <tbody>
                {reviews.map(r => (
                  <tr key={r.id}>
                    <td style={{ color: "var(--cream-light)", fontWeight: 500 }}>{r.name}</td>
                    <td style={{ color: "var(--gold)" }}>{"★".repeat(r.rating)}</td>
                    <td>{r.date}</td>
                    <td style={{ maxWidth: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ── TOAST ── */}
      <div className={`toast ${toast ? "show" : ""}`}>✓ {toast}</div>
    </>
  );
}
