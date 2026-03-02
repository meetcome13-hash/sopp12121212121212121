/* ===========================
   AL WATHBA - Main Stylesheet
   =========================== */

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Raleway:wght@300;400;500;600;700&family=Amiri:wght@400;700&family=Cairo:wght@300;400;600;700;900&display=swap');

:root {
  --gold: #C9A84C;
  --gold-light: #E8C96A;
  --gold-dark: #A07830;
  --black: #0A0A0A;
  --dark: #111111;
  --dark2: #1A1A1A;
  --white: #FFFFFF;
  --off-white: #F5F0E8;
  --gray: #888888;
  --transition: all 0.4s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Raleway', 'Cairo', sans-serif;
  background-color: var(--black);
  color: var(--white);
  overflow-x: hidden;
  direction: rtl;
}

/* ===========================
   SCROLLBAR
   =========================== */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--dark);
}
::-webkit-scrollbar-thumb {
  background: var(--gold);
  border-radius: 3px;
}

/* ===========================
   NAVIGATION
   =========================== */
nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%);
  transition: var(--transition);
}

nav.scrolled {
  background: rgba(10, 10, 10, 0.98);
  padding: 14px 40px;
  box-shadow: 0 2px 30px rgba(201, 168, 76, 0.15);
  backdrop-filter: blur(10px);
}

.nav-logo {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.nav-logo .en {
  font-family: 'Playfair Display', serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--gold);
  text-transform: uppercase;
}

.nav-logo .ar {
  font-family: 'Cairo', sans-serif;
  font-size: 11px;
  color: rgba(255,255,255,0.7);
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  gap: 35px;
  list-style: none;
  align-items: center;
}

.nav-links a {
  font-family: 'Cairo', sans-serif;
  color: rgba(255,255,255,0.85);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  transition: var(--transition);
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  right: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transition: var(--transition);
}

.nav-links a:hover {
  color: var(--gold);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-whatsapp {
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white !important;
  padding: 8px 20px;
  border-radius: 25px;
  font-size: 13px !important;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: var(--transition) !important;
}

.nav-whatsapp:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(37, 211, 102, 0.4);
}

.nav-whatsapp::after {
  display: none !important;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 5px;
}

.hamburger span {
  width: 25px;
  height: 2px;
  background: var(--gold);
  transition: var(--transition);
  display: block;
}

/* ===========================
   HERO SECTION
   =========================== */
#hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-image: url('../images/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  filter: brightness(0.18) saturate(0.8);
  transform: scale(1.05);
  transition: transform 8s ease;
}

#hero:hover .hero-bg {
  transform: scale(1.0);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, rgba(0,0,0,0.6) 70%);
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 0 20px;
  max-width: 900px;
  animation: fadeInUp 1.2s ease forwards;
}

.hero-badge {
  display: inline-block;
  border: 1px solid var(--gold);
  color: var(--gold);
  font-family: 'Raleway', sans-serif;
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  padding: 6px 20px;
  margin-bottom: 30px;
  animation: fadeInDown 1s ease 0.2s both;
}

.hero-title-en {
  font-family: 'Playfair Display', serif;
  font-size: clamp(28px, 5vw, 62px);
  font-weight: 900;
  color: var(--white);
  letter-spacing: 3px;
  text-transform: uppercase;
  line-height: 1.1;
  margin-bottom: 10px;
  animation: fadeInUp 1s ease 0.4s both;
}

.hero-title-en span {
  color: var(--gold);
  display: block;
}

.hero-divider {
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 20px auto;
  animation: fadeIn 1s ease 0.6s both;
}

.hero-title-ar {
  font-family: 'Cairo', sans-serif;
  font-size: clamp(20px, 3.5vw, 42px);
  font-weight: 700;
  color: var(--gold-light);
  margin-bottom: 25px;
  animation: fadeInUp 1s ease 0.7s both;
}

.hero-subtitle {
  font-family: 'Cairo', sans-serif;
  font-size: clamp(14px, 2vw, 18px);
  color: rgba(255,255,255,0.75);
  font-weight: 400;
  letter-spacing: 1px;
  margin-bottom: 45px;
  line-height: 1.8;
  animation: fadeInUp 1s ease 0.9s both;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  animation: fadeInUp 1s ease 1.1s both;
}

.btn-primary {
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  color: var(--black);
  font-family: 'Cairo', sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 15px 40px;
  border: none;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: var(--transition);
  letter-spacing: 1px;
  clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(201, 168, 76, 0.4);
}

.btn-whatsapp {
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white;
  font-family: 'Cairo', sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 15px 40px;
  border: none;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: var(--transition);
  letter-spacing: 1px;
  border-radius: 3px;
}

.btn-whatsapp:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(37, 211, 102, 0.4);
}

.hero-scroll {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: bounce 2s infinite;
  cursor: pointer;
  z-index: 2;
}

.hero-scroll span {
  font-size: 11px;
  letter-spacing: 3px;
  color: var(--gold);
  font-family: 'Raleway', sans-serif;
  text-transform: uppercase;
}

.hero-scroll svg {
  width: 20px;
  height: 20px;
  fill: var(--gold);
}

/* ===========================
   SECTION STYLES
   =========================== */
section {
  padding: 100px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 70px;
}

.section-tag {
  font-family: 'Raleway', sans-serif;
  font-size: 11px;
  letter-spacing: 5px;
  text-transform: uppercase;
  color: var(--gold);
  display: block;
  margin-bottom: 15px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 15px;
  line-height: 1.2;
}

.section-title-ar {
  font-family: 'Cairo', sans-serif;
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 600;
  color: var(--gold-light);
  margin-bottom: 20px;
}

.section-line {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--gold-light));
  margin: 0 auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
}

/* ===========================
   ABOUT SECTION
   =========================== */
#about {
  background: var(--dark2);
  position: relative;
  overflow: hidden;
}

#about::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
  pointer-events: none;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.about-text h3 {
  font-family: 'Cairo', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 20px;
}

.about-text p {
  font-family: 'Cairo', sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.75);
  line-height: 2;
  margin-bottom: 15px;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 40px;
}

.stat-item {
  text-align: center;
  padding: 25px 15px;
  border: 1px solid rgba(201,168,76,0.2);
  background: rgba(201,168,76,0.05);
  transition: var(--transition);
}

.stat-item:hover {
  border-color: var(--gold);
  background: rgba(201,168,76,0.1);
  transform: translateY(-5px);
}

.stat-number {
  font-family: 'Playfair Display', serif;
  font-size: 42px;
  font-weight: 700;
  color: var(--gold);
  display: block;
}

.stat-label {
  font-family: 'Cairo', sans-serif;
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  margin-top: 5px;
}

.about-features {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 25px;
  background: rgba(255,255,255,0.03);
  border-right: 3px solid var(--gold);
  transition: var(--transition);
}

.feature-item:hover {
  background: rgba(201,168,76,0.08);
  transform: translateX(-5px);
}

.feature-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--gold), var(--gold-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 22px;
}

.feature-text h4 {
  font-family: 'Cairo', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 6px;
}

.feature-text p {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.6);
  line-height: 1.7;
}

/* ===========================
   SERVICES / PRODUCTS
   =========================== */
#services {
  background: var(--black);
  position: relative;
}

#services::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('../images/background.jpg') center/cover no-repeat;
  opacity: 0.04;
  pointer-events: none;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 30px;
}

.service-card {
  background: var(--dark2);
  border: 1px solid rgba(201,168,76,0.15);
  overflow: hidden;
  transition: var(--transition);
  position: relative;
  cursor: pointer;
  group: true;
}

.service-card::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
  transform: scaleX(0);
  transition: var(--transition);
}

.service-card:hover {
  transform: translateY(-10px);
  border-color: rgba(201,168,76,0.5);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(201,168,76,0.1);
}

.service-card:hover::before {
  transform: scaleX(1);
}

.service-img-wrap {
  position: relative;
  overflow: hidden;
  height: 220px;
}

.service-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
  filter: brightness(0.85) saturate(0.9);
}

.service-card:hover .service-img-wrap img {
  transform: scale(1.08);
  filter: brightness(1) saturate(1.1);
}

.service-img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%);
}

.service-number {
  position: absolute;
  top: 15px;
  left: 15px;
  font-family: 'Playfair Display', serif;
  font-size: 13px;
  color: var(--gold);
  background: rgba(0,0,0,0.7);
  padding: 4px 10px;
  border: 1px solid rgba(201,168,76,0.4);
  letter-spacing: 2px;
}

.service-body {
  padding: 28px;
}

.service-title {
  font-family: 'Cairo', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 12px;
  transition: var(--transition);
}

.service-card:hover .service-title {
  color: var(--gold);
}

.service-desc {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.65);
  line-height: 1.8;
  margin-bottom: 20px;
}

.service-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--gold);
  font-family: 'Cairo', sans-serif;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  letter-spacing: 1px;
  transition: var(--transition);
}

.service-link:hover {
  gap: 14px;
  color: var(--gold-light);
}

/* ===========================
   WHY US SECTION
   =========================== */
#why-us {
  background: var(--dark2);
  position: relative;
  overflow: hidden;
}

.why-us-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201,168,76,0.05) 0%, transparent 50%, rgba(201,168,76,0.03) 100%);
  pointer-events: none;
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
}

.why-card {
  text-align: center;
  padding: 45px 25px;
  border: 1px solid rgba(201,168,76,0.15);
  background: rgba(255,255,255,0.02);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.why-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  transform: scaleX(0);
  transition: var(--transition);
}

.why-card:hover {
  background: rgba(201,168,76,0.06);
  border-color: rgba(201,168,76,0.4);
  transform: translateY(-8px);
}

.why-card:hover::before {
  transform: scaleX(1);
}

.why-icon {
  font-size: 42px;
  margin-bottom: 20px;
  display: block;
}

.why-title {
  font-family: 'Cairo', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 12px;
}

.why-desc {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
}

/* ===========================
   CTA SECTION
   =========================== */
#cta {
  background: linear-gradient(135deg, var(--dark2) 0%, var(--black) 100%);
  position: relative;
  overflow: hidden;
  padding: 80px 0;
}

.cta-bg-pattern {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.05) 0%, transparent 60%);
  pointer-events: none;
}

.cta-content {
  text-align: center;
  position: relative;
  z-index: 1;
}

.cta-title {
  font-family: 'Cairo', sans-serif;
  font-size: clamp(24px, 4vw, 42px);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 15px;
}

.cta-subtitle {
  font-family: 'Cairo', sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.65);
  margin-bottom: 40px;
  line-height: 1.8;
}

.cta-phone {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  color: var(--gold);
  font-weight: 700;
  display: block;
  margin-bottom: 30px;
  letter-spacing: 2px;
  direction: ltr;
}

/* ===========================
   FOOTER
   =========================== */
footer {
  background: #050505;
  padding: 60px 0 30px;
  border-top: 1px solid rgba(201,168,76,0.2);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 50px;
}

.footer-brand .logo-en {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 2px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 5px;
}

.footer-brand .logo-ar {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  display: block;
  margin-bottom: 20px;
}

.footer-brand p {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  line-height: 1.9;
  max-width: 300px;
}

.footer-heading {
  font-family: 'Cairo', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 25px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(201,168,76,0.2);
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-links a {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.55);
  text-decoration: none;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-links a:hover {
  color: var(--gold);
  padding-right: 5px;
}

.footer-contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.footer-contact-icon {
  width: 38px;
  height: 38px;
  background: rgba(201,168,76,0.1);
  border: 1px solid rgba(201,168,76,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.footer-contact-text {
  font-family: 'Cairo', sans-serif;
  font-size: 14px;
  color: rgba(255,255,255,0.65);
}

.footer-contact-text a {
  color: rgba(255,255,255,0.65);
  text-decoration: none;
  transition: var(--transition);
  direction: ltr;
  display: inline-block;
}

.footer-contact-text a:hover {
  color: var(--gold);
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-copy {
  font-family: 'Cairo', sans-serif;
  font-size: 13px;
  color: rgba(255,255,255,0.35);
}

.footer-copy span {
  color: var(--gold);
}

.footer-admin-link {
  font-family: 'Cairo', sans-serif;
  font-size: 12px;
  color: rgba(255,255,255,0.2);
  text-decoration: none;
  transition: var(--transition);
  letter-spacing: 1px;
}

.footer-admin-link:hover {
  color: var(--gold);
}

/* ===========================
   WHATSAPP FLOATING BUTTON
   =========================== */
.whatsapp-float {
  position: fixed;
  bottom: 30px;
  left: 30px;
  z-index: 999;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #25D366, #128C7E);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4);
  animation: pulse-green 2s infinite;
  transition: var(--transition);
}

.whatsapp-float:hover {
  transform: scale(1.1);
  box-shadow: 0 8px 35px rgba(37, 211, 102, 0.6);
}

.whatsapp-float svg {
  width: 30px;
  height: 30px;
  fill: white;
}

.whatsapp-tooltip {
  position: absolute;
  right: 70px;
  background: rgba(0,0,0,0.9);
  color: white;
  font-family: 'Cairo', sans-serif;
  font-size: 13px;
  padding: 8px 15px;
  border-radius: 5px;
  white-space: nowrap;
  border: 1px solid rgba(37,211,102,0.3);
  opacity: 0;
  pointer-events: none;
  transition: var(--transition);
}

.whatsapp-float:hover .whatsapp-tooltip {
  opacity: 1;
}

/* ===========================
   ANIMATIONS
   =========================== */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(8px); }
}

@keyframes pulse-green {
  0% { box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4); }
  50% { box-shadow: 0 5px 40px rgba(37, 211, 102, 0.7), 0 0 0 10px rgba(37, 211, 102, 0.1); }
  100% { box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4); }
}

.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ===========================
   MOBILE MENU
   =========================== */
.mobile-menu {
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  width: 280px;
  height: 100vh;
  background: rgba(10,10,10,0.98);
  z-index: 1100;
  padding: 80px 30px 30px;
  flex-direction: column;
  gap: 10px;
  border-left: 1px solid rgba(201,168,76,0.2);
  transform: translateX(100%);
  transition: transform 0.4s ease;
  backdrop-filter: blur(20px);
}

.mobile-menu.open {
  display: flex;
  transform: translateX(0);
}

.mobile-menu a {
  font-family: 'Cairo', sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.85);
  text-decoration: none;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  transition: var(--transition);
}

.mobile-menu a:hover {
  color: var(--gold);
  padding-right: 10px;
}

.mobile-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  color: var(--gold);
  font-size: 24px;
  cursor: pointer;
}

.overlay-menu {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  z-index: 1050;
}

.overlay-menu.open {
  display: block;
}

/* ===========================
   RESPONSIVE
   =========================== */
@media (max-width: 1024px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }
  
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
  
  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  nav {
    padding: 15px 20px;
  }
  
  nav.scrolled {
    padding: 12px 20px;
  }
  
  .nav-links {
    display: none;
  }
  
  .hamburger {
    display: flex;
  }
  
  .container {
    padding: 0 20px;
  }
  
  section {
    padding: 70px 0;
  }
  
  .about-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
  }
  
  .stat-number {
    font-size: 30px;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
    max-width: 420px;
    margin: 0 auto;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary, .btn-whatsapp {
    width: 100%;
    max-width: 280px;
    justify-content: center;
  }
  
  .why-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .about-stats {
    grid-template-columns: 1fr;
    max-width: 200px;
    margin: 30px auto 0;
  }
  
  .why-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-title-en {
    font-size: 24px;
  }
}

/* ===========================
   GOLD DECORATIVE LINE
   =========================== */
.gold-line {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 0;
}

/* ===========================
   LOADING ANIMATION
   =========================== */
.page-loader {
  position: fixed;
  inset: 0;
  background: var(--black);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  transition: opacity 0.5s ease, visibility 0.5s ease;
}

.page-loader.hidden {
  opacity: 0;
  visibility: hidden;
}

.loader-logo {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  color: var(--gold);
  letter-spacing: 4px;
  text-transform: uppercase;
  animation: pulse 1.5s ease infinite;
}

.loader-bar {
  width: 200px;
  height: 2px;
  background: rgba(201,168,76,0.2);
  position: relative;
  overflow: hidden;
}

.loader-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  animation: loading 1.2s ease infinite;
}

@keyframes loading {
  to { left: 100%; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
