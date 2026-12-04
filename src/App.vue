
<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

const features = [
  { icon: '📅', title: 'Event Management', desc: 'Create, organize and manage events from one central platform.' },
  { icon: '🏛️', title: 'Venue Booking', desc: 'Check availability, prevent double bookings and manage schedules.' },
  { icon: '👥', title: 'Team Management', desc: 'Assign staff, coordinate volunteers and track duties.' },
  { icon: '⚡', title: 'Live Issue Management', desc: 'Report event problems and track their resolution.' },
  { icon: '🔄', title: 'Volunteer Replacement', desc: 'Manage shift replacement requests with ease.' },
  { icon: '🧠', title: 'AI Predictions', desc: 'Predict attendance, recommend volunteers and estimate budgets.' }
]

const goTo = (id) => {
  menuOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="site">
    <header class="navbar">
      <a class="brand" href="#" @click.prevent="goTo('home')">
        <span class="brand-icon">E</span> EVENTORA<span class="dot">.</span>
      </a>

      <button class="menu-toggle" @click="menuOpen = !menuOpen">☰</button>

      <nav :class="{ open: menuOpen }">
        <a @click="goTo('home')">Home</a>
        <a @click="goTo('features')">Features</a>
        <a @click="goTo('about')">About</a>
        <a @click="goTo('advanced')">Advanced</a>
        <a @click="goTo('contact')">Contact</a>
        <button class="login-btn" @click="goTo('get-started')">Login</button>
      </nav>
    </header>

    <main>
      <section id="home" class="hero">
        <div class="hero-content">
          <span class="eyebrow">SMART EVENT MANAGEMENT PLATFORM</span>
          <h1>EVERY EVENT,<br /><span>PERFECTLY MANAGED.</span></h1>
          <p>
            Plan smarter, manage teams effortlessly and organize
            every event with one powerful platform.
          </p>
          <div class="hero-actions">
            <button class="primary-btn" @click="goTo('get-started')">
              Get Started <span>→</span>
            </button>
            <button class="outline-btn" @click="goTo('features')">
              Explore Features
            </button>
          </div>
          <div class="hero-note">✦ One platform. Every detail. Complete control.</div>
        </div>

        <div class="hero-visual">
          <div class="visual-glow"></div>
          <div class="visual-card">
            <div class="visual-top">
              <span>EVENTORA OVERVIEW</span>
              <span class="live-dot">● LIVE</span>
            </div>
            <div class="visual-heading">Your events, under control.</div>
            <div class="stats-grid">
              <div><small>Total Events</small><strong>24</strong></div>
              <div><small>Volunteers</small><strong>86</strong></div>
              <div><small>Upcoming</small><strong>08</strong></div>
              <div><small>Issues</small><strong>03</strong></div>
            </div>
            <div class="event-line">
              <span class="event-symbol">✦</span>
              <div><b>Wedding Celebration</b><small>Venue booking confirmed</small></div>
              <span class="status">Confirmed</span>
            </div>
            <div class="event-line">
              <span class="event-symbol">✦</span>
              <div><b>Corporate Event</b><small>Team assignment pending</small></div>
              <span class="status pending">Pending</span>
            </div>
            <div class="visual-bottom">✦ Smart planning starts here</div>
          </div>
          <div class="floating-tag">✦ Intelligent Event Planning</div>
        </div>
      </section>

      <section id="features" class="section">
        <div class="section-heading">
          <span class="eyebrow">WHAT WE OFFER</span>
          <h2>Everything You Need.<br /><span>One Platform.</span></h2>
          <p>All your event operations connected in one place.</p>
        </div>
        <div class="feature-grid">
          <article v-for="item in features" :key="item.title" class="feature-card">
            <div class="feature-icon">{{ item.icon }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="card-arrow">Explore →</span>
          </article>
        </div>
      </section>

      <section id="about" class="about-section">
        <div>
          <span class="eyebrow">ABOUT EVENTORA</span>
          <h2>Making Event Management <span>Simpler.</span></h2>
        </div>
        <p>
          EVENTORA is an integrated event management platform designed
          to help event teams manage clients, venues, bookings, volunteers,
          finances and event operations efficiently.
        </p>
      </section>

      <section id="advanced" class="advanced-section">
        <span class="eyebrow">SMARTER MANAGEMENT</span>
        <h2>Beyond Basic <span>Event Planning.</span></h2>
        <div class="advanced-grid">
          <div class="advanced-card">
            <span>🧠</span><h3>AI Attendance Prediction</h3>
            <p>Estimate expected attendance using previous event data.</p>
          </div>
          <div class="advanced-card">
            <span>🤝</span><h3>AI Volunteer Recommendation</h3>
            <p>Find suitable volunteers based on skills and availability.</p>
          </div>
          <div class="advanced-card">
            <span>💰</span><h3>AI Budget Prediction</h3>
            <p>Estimate event budgets using historical expense data.</p>
          </div>
        </div>
      </section>

      <section id="get-started" class="cta-section">
        <span class="eyebrow">GET STARTED WITH EVENTORA</span>
        <h2>Ready to Manage Events <span>Smarter?</span></h2>
        <p>One platform for your entire event management team.</p>
        <button class="primary-btn" @click="goTo('contact')">Get Started →</button>
        <p class="portal-note">Admin · Event Manager · Volunteer portals</p>
      </section>

      <section id="contact" class="contact-section">
        <span class="eyebrow">GET IN TOUCH</span>
        <h2>Let's Make Every Event <span>Special.</span></h2>
        <p>EVENTORA – Every Event, Perfectly Managed.</p>
      </section>
    </main>

    <footer>
      <a class="brand" href="#" @click.prevent="goTo('home')">EVENTORA<span class="dot">.</span></a>
      <p>© 2026 EVENTORA. All rights reserved.</p>
      <a @click="goTo('home')">Back to top ↑</a>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #f5f5f5;
  background: #101010;
  font-synthesis: none;
  scroll-behavior: smooth;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; }
button, a { font: inherit; }
button { cursor: pointer; }
.site { overflow: hidden; background: #101010; }

.navbar {
  height: 78px; padding: 0 6%;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(8,8,8,.94); border-bottom: 1px solid #292929;
  position: sticky; top: 0; z-index: 20; backdrop-filter: blur(14px);
}
.brand { color: white; font-size: 23px; font-weight: 800; text-decoration: none; letter-spacing: 1px; display:flex; align-items:center; gap:9px; }
.brand-icon { background:#e43e54; padding:5px 11px; border-radius:9px; }
.dot, h1 span, h2 span { color: #ed5265; }
nav { display:flex; align-items:center; gap:30px; }
nav a, footer a { color:#ddd; text-decoration:none; cursor:pointer; transition:.25s; }
nav a:hover, footer a:hover { color:#ed5265; }
.login-btn, .primary-btn {
  border:0; color:white; background:#e94358; padding:13px 23px;
  border-radius:8px; font-weight:700; transition:.3s;
}
.login-btn:hover, .primary-btn:hover { background:#ff6478; transform:translateY(-3px); box-shadow:0 10px 28px #e9435840; }
.menu-toggle { display:none; color:white; background:none; border:0; font-size:27px; }

.hero {
  min-height:650px; padding:100px 7%; display:grid;
  grid-template-columns:1.1fr .9fr; align-items:center; gap:60px;
  background:radial-gradient(ellipse at 80% 40%,#481c272e,transparent 42%),#101010;
}
.hero-content { animation:fadeUp .8s ease both; }
.eyebrow { color:#ef6878; font-size:11px; font-weight:800; letter-spacing:2.5px; }
h1,h2 { font-family:'Playfair Display',serif; line-height:1.13; }
h1 { font-size:clamp(42px,5.3vw,72px); margin:22px 0; }
.hero-content>p, .section-heading>p, .about-section>p, .cta-section>p, .contact-section>p { color:#aaa; line-height:1.9; }
.hero-content>p { max-width:550px; font-size:16px; }
.hero-actions { display:flex; gap:14px; margin-top:30px; flex-wrap:wrap; }
.outline-btn { border:1px solid #555; color:white; background:transparent; border-radius:8px; padding:13px 22px; transition:.3s; }
.outline-btn:hover { border-color:#ed5265; color:#ed5265; transform:translateY(-3px); }
.hero-note { color:#888; font-size:12px; margin-top:30px; }
.hero-visual { position:relative; animation:fadeUp 1s .15s ease both; }
.visual-glow { position:absolute; inset:10%; background:#e94358; filter:blur(100px); opacity:.16; }
.visual-card { position:relative; background:#1d1d1d; border:1px solid #383838; border-radius:20px; padding:27px; box-shadow:0 25px 70px #0008; transition:.35s; }
.visual-card:hover { transform:translateY(-7px); border-color:#e9435870; }
.visual-top { display:flex; justify-content:space-between; color:#999; font-size:10px; letter-spacing:1.5px; }
.live-dot { color:#55d69a; }
.visual-heading { font-size:22px; font-weight:700; margin:24px 0; }
.stats-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.stats-grid>div { background:#292929; padding:17px; border-radius:10px; }
.stats-grid small,.event-line small { display:block; color:#999; font-size:11px; margin-bottom:7px; }
.stats-grid strong { font-size:27px; }
.event-line { display:flex; align-items:center; gap:12px; padding:16px 0; border-bottom:1px solid #343434; }
.event-symbol { color:#ed5265; font-size:20px; }
.event-line>div { flex:1; font-size:12px; }
.status { color:#62d9a0; font-size:10px; }
.status.pending { color:#edb75d; }
.visual-bottom { color:#999; font-size:11px; margin-top:18px; }
.floating-tag { position:absolute; bottom:-20px; left:-22px; padding:13px 18px; background:#e94358; border-radius:9px; font-size:11px; font-weight:700; box-shadow:0 10px 30px #0008; }

.section { padding:110px 7%; }
.section-heading { text-align:center; margin-bottom:55px; }
h2 { font-size:clamp(34px,4vw,49px); margin:17px 0; }
.section-heading>p { font-size:14px; }
.feature-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
.feature-card,.advanced-card { background:#1d1d1d; border:1px solid #303030; border-radius:14px; padding:30px; transition:all .3s ease; }
.feature-card:hover,.advanced-card:hover { transform:translateY(-9px); border-color:#e94358; box-shadow:0 18px 40px #e9435814; }
.feature-icon { font-size:30px; }
.feature-card h3,.advanced-card h3 { font-size:17px; margin:22px 0 10px; }
.feature-card p,.advanced-card p { color:#999; line-height:1.8; font-size:13px; }
.card-arrow { display:inline-block; color:#ed5265; margin-top:12px; font-size:12px; }
.about-section { padding:90px 10%; display:grid; grid-template-columns:1fr 1fr; gap:70px; align-items:center; background:#191919; }
.about-section h2 { font-size:40px; }
.advanced-section { padding:110px 7%; text-align:center; }
.advanced-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:45px; text-align:left; }
.advanced-card>span { font-size:30px; }
.cta-section { margin:30px 7% 100px; padding:80px 25px; text-align:center; background:linear-gradient(130deg,#35161e,#211719); border:1px solid #61303a; border-radius:20px; }
.cta-section>p { margin-bottom:25px; }
.portal-note { font-size:12px; color:#888; margin-top:24px; }
.contact-section { padding:70px 7%; text-align:center; }
footer { border-top:1px solid #303030; padding:30px 7%; display:flex; align-items:center; justify-content:space-between; gap:20px; }
footer p { color:#777; font-size:12px; }

@keyframes fadeUp {
  from { opacity:0; transform:translateY(25px); }
  to { opacity:1; transform:translateY(0); }
}
@media (max-width:850px) {
  .hero { grid-template-columns:1fr; padding:80px 7%; gap:55px; }
  .feature-grid { grid-template-columns:repeat(2,1fr); }
  .about-section { grid-template-columns:1fr; gap:15px; }
}
@media (max-width:600px) {
  .navbar { height:68px; padding:0 5%; }
  .menu-toggle { display:block; }
  nav { display:none; position:absolute; top:68px; left:0; right:0; background:#171717; padding:25px; flex-direction:column; align-items:stretch; gap:22px; border-bottom:1px solid #333; }
  nav.open { display:flex; }
  nav a { padding:5px 0; }
  .hero { padding:75px 6%; min-height:auto; }
  h1 { font-size:43px; }
  .visual-card { padding:19px; }
  .floating-tag { left:-5px; }
  .section,.advanced-section { padding:75px 6%; }
  .feature-grid,.advanced-grid { grid-template-columns:1fr; }
  .about-section { padding:75px 7%; }
  .about-section h2 { font-size:34px; }
  .cta-section { margin:10px 5% 70px; padding:60px 18px; }
  footer { flex-direction:column; text-align:center; }
}
</style>
