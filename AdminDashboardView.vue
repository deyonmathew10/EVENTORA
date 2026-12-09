
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeMenu = ref('Overview')

const menuItems = [
  { name: 'Overview', icon: '▦' },
  { name: 'Events', icon: '📅' },
  { name: 'Clients', icon: '👥' },
  { name: 'Venues', icon: '🏢' },
  { name: 'Staff & Volunteers', icon: '🙋' },
  { name: 'Tasks', icon: '✓' },
  { name: 'Finance', icon: '₹' },
  { name: 'AI Insights', icon: '✦' },
  { name: 'Reports', icon: '▤' },
  { name: 'Settings', icon: '⚙' }
]

const stats = [
  { title: 'Total Events', value: '24', change: '+12%', icon: '📅' },
  { title: 'Total Clients', value: '86', change: '+8%', icon: '👥' },
  { title: 'Team Members', value: '42', change: '+5%', icon: '🙋' },
  { title: 'Total Revenue', value: '₹4.8L', change: '+18%', icon: '₹' }
]

const events = [
  {
    name: 'Wedding Ceremony',
    client: 'Arun Mathew',
    date: '15 Jan 2027',
    venue: 'Grand Palace Hall',
    status: 'Confirmed'
  },
  {
    name: 'Birthday Celebration',
    client: 'Anjali Thomas',
    date: '18 Jan 2027',
    venue: 'Royal Convention Centre',
    status: 'Pending'
  },
  {
    name: 'Corporate Meeting',
    client: 'ABC Technologies',
    date: '22 Jan 2027',
    venue: 'City Conference Hall',
    status: 'Confirmed'
  }
]

const activities = [
  'New client enquiry received',
  'Wedding event booking confirmed',
  'Volunteer duty assignment updated',
  'New expense record added'
]

// Dashboard navigation
const selectMenu = (name) => {
  activeMenu.value = name

  if (name === 'Overview') {
    router.push('/admin-dashboard')
  } else if (name === 'Events') {
    router.push('/admin-events')
  } else if (name === 'Clients') {
    router.push('/admin-clients')
  } else if (name === 'Venues') {
    router.push('/admin-venues')
  } else if (name === 'Staff & Volunteers') {
    router.push('/admin-staff')
  } else {
    alert(name + ' module will be available soon.')
  }
}

const logout = () => {
  router.push('/login')
}
</script>

<template>
  <main class="dashboard">

    <!-- Sidebar -->
    <aside class="sidebar">

      <div class="brand">
        <span class="brand-icon">E</span>
        EVENTORA
      </div>

      <div class="sidebar-label">MAIN MENU</div>

      <nav class="navigation">
        <button
          v-for="item in menuItems"
          :key="item.name"
          class="nav-item"
          :class="{ active: activeMenu === item.name }"
          @click="selectMenu(item.name)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          {{ item.name }}
        </button>
      </nav>

      <div class="sidebar-bottom">

        <div class="admin-profile">
          <div class="avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <small>Super Admin</small>
          </div>
        </div>

        <button class="logout-btn" @click="logout">
          ↪ Logout
        </button>

      </div>
    </aside>

    <!-- Main Content -->
    <section class="main-content">

      <!-- Topbar -->
      <header class="topbar">

        <div>
          <h2>{{ activeMenu }}</h2>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <div class="topbar-right">
          <button class="notification">♧</button>
          <div class="top-avatar">A</div>
        </div>

      </header>

      <!-- Welcome Banner -->
      <section class="welcome-banner">

        <div>
          <span>ADMIN DASHBOARD</span>

          <h1>
            Manage Everything.<br />
            In One Place.
          </h1>

          <p>
            Monitor events, manage your team and track business performance.
          </p>
        </div>

        <div class="banner-icon">✦</div>

      </section>

      <!-- Statistics -->
      <section class="stats-grid">

        <div
          v-for="stat in stats"
          :key="stat.title"
          class="stat-card"
        >

          <div class="stat-top">
            <span>{{ stat.title }}</span>
            <span class="stat-icon">{{ stat.icon }}</span>
          </div>

          <h2>{{ stat.value }}</h2>

          <p>
            <span class="growth">{{ stat.change }}</span>
            <span class="muted"> compared to last month</span>
          </p>

        </div>

      </section>

      <!-- Events and Activity -->
      <section class="content-grid">

        <!-- Upcoming Events -->
        <div class="panel events-panel">

          <div class="panel-heading">

            <div>
              <h3>Upcoming Events</h3>
              <p>Recently scheduled events</p>
            </div>

            <button
              class="view-btn"
              @click="selectMenu('Events')"
            >
              View All →
            </button>

          </div>

          <div class="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                <tr
                  v-for="event in events"
                  :key="event.name"
                >

                  <td>
                    <strong>{{ event.name }}</strong>
                    <small>{{ event.client }}</small>
                  </td>

                  <td>{{ event.date }}</td>
                  <td>{{ event.venue }}</td>

                  <td>
                    <span
                      class="status"
                      :class="event.status.toLowerCase()"
                    >
                      {{ event.status }}
                    </span>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

        <!-- Recent Activity -->
        <div class="panel activity-panel">

          <div class="panel-heading">

            <div>
              <h3>Recent Activity</h3>
              <p>Latest system updates</p>
            </div>

          </div>

          <div class="activity-list">

            <div
              v-for="(activity, index) in activities"
              :key="index"
              class="activity-item"
            >
              <span class="activity-dot"></span>
              <p>{{ activity }}</p>
            </div>

          </div>

        </div>

      </section>

      <!-- Quick Actions -->
      <section class="panel quick-panel">

        <div class="panel-heading">

          <div>
            <h3>Quick Actions</h3>
            <p>Frequently used operations</p>
          </div>

        </div>

        <div class="quick-grid">

          <button @click="selectMenu('Events')">
            <span>＋</span>
            Create Event
          </button>

          <button @click="selectMenu('Clients')">
            <span>♙</span>
            Add Client
          </button>

          <button @click="selectMenu('Venues')">
            <span>⌂</span>
            Manage Venues
          </button>

          <button @click="selectMenu('Reports')">
            <span>▤</span>
            View Reports
          </button>

        </div>

      </section>

      <!-- Footer -->
      <footer class="dashboard-footer">
        © 2026 EVENTORA. Smart Event Management Platform.
      </footer>

    </section>

  </main>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.dashboard {
  min-height: 100vh;
  display: flex;
  background: #101010;
  color: #fff;
  font-family: Inter, Arial, sans-serif;
}

/* Sidebar */
.sidebar {
  width: 255px;
  min-width: 255px;
  background: #181818;
  border-right: 1px solid #303030;
  padding: 25px 16px;
  display: flex;
  flex-direction: column;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 0 10px 35px;
}

.brand-icon {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #ed5267;
}

.sidebar-label {
  color: #777;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  padding: 0 12px 14px;
}

.navigation {
  display: grid;
  gap: 6px;
}

.nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px;
  color: #aaa;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: .2s;
}

.nav-item:hover,
.nav-item.active {
  color: white;
  background: #321d22;
  border-color: #71313e;
}

.nav-item.active {
  color: #ed5267;
}

.nav-icon {
  width: 20px;
  text-align: center;
  font-size: 16px;
}

.sidebar-bottom {
  margin-top: auto;
  border-top: 1px solid #303030;
  padding-top: 20px;
}

.admin-profile {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 8px;
}

.avatar,
.top-avatar {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  background: #ed5267;
  border-radius: 50%;
  font-weight: bold;
}

.admin-profile div:last-child {
  display: grid;
  gap: 4px;
}

.admin-profile strong {
  font-size: 12px;
}

.admin-profile small {
  color: #888;
  font-size: 10px;
}

.logout-btn {
  width: 100%;
  padding: 11px;
  margin-top: 12px;
  color: #ed5267;
  background: transparent;
  border: 1px solid #373737;
  border-radius: 8px;
  cursor: pointer;
}

/* Main Content */
.main-content {
  flex: 1;
  min-width: 0;
  padding: 25px 32px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.topbar h2 {
  margin: 0 0 7px;
  font-size: 23px;
}

.topbar p,
.panel-heading p {
  color: #888;
  font-size: 12px;
  margin: 0;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.notification {
  color: #ccc;
  background: #222;
  border: 1px solid #383838;
  border-radius: 8px;
  width: 37px;
  height: 37px;
  cursor: pointer;
}

/* Welcome Banner */
.welcome-banner {
  min-height: 190px;
  padding: 28px 35px;
  border: 1px solid #70313e;
  border-radius: 14px;
  background: linear-gradient(110deg, #321d22, #1c191a);
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.welcome-banner span {
  color: #ed5267;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
}

.welcome-banner h1 {
  font-family: Georgia, serif;
  font-size: 32px;
  line-height: 1.2;
  margin: 13px 0;
}

.welcome-banner p {
  color: #aaa;
  font-size: 12px;
}

.banner-icon {
  color: #ed5267;
  font-size: 95px;
  padding-right: 35px;
}

/* Statistics */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 25px;
}

.stat-card {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 12px;
  padding: 19px;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #aaa;
  font-size: 12px;
}

.stat-icon {
  font-size: 19px;
}

.stat-card h2 {
  font-size: 27px;
  margin: 18px 0 8px;
}

.stat-card p {
  font-size: 10px;
}

.growth {
  color: #55d99a;
  font-weight: bold;
}

.muted {
  color: #777;
}

/* Panels */
.content-grid {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 17px;
  margin-bottom: 22px;
}

.panel {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 12px;
  padding: 20px;
  min-width: 0;
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 20px;
}

.panel-heading h3 {
  font-size: 15px;
  margin: 0 0 7px;
}

.view-btn {
  color: #ed5267;
  background: transparent;
  border: none;
  font-size: 11px;
  cursor: pointer;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  white-space: nowrap;
}

th {
  color: #888;
  font-size: 10px;
  font-weight: 600;
  padding: 12px 10px;
  border-bottom: 1px solid #333;
}

td {
  color: #bbb;
  font-size: 11px;
  padding: 15px 10px;
  border-bottom: 1px solid #292929;
}

td strong,
td small {
  display: block;
}

td strong {
  color: white;
  font-size: 11px;
  margin-bottom: 5px;
}

td small {
  color: #888;
  font-size: 10px;
}

.status {
  padding: 5px 8px;
  border-radius: 5px;
  font-size: 9px;
}

.status.confirmed {
  color: #55d99a;
  background: #183024;
}

.status.pending {
  color: #e9bd64;
  background: #352d1c;
}

/* Activity */
.activity-list {
  display: grid;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #292929;
}

.activity-dot {
  width: 8px;
  height: 8px;
  margin-top: 4px;
  background: #ed5267;
  border-radius: 50%;
}

.activity-item p {
  margin: 0;
  color: #bbb;
  font-size: 11px;
  line-height: 1.5;
}

/* Quick Actions */
.quick-panel {
  margin-bottom: 25px;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.quick-grid button {
  padding: 15px 8px;
  background: #222;
  color: #ddd;
  border: 1px solid #373737;
  border-radius: 8px;
  font-size: 11px;
  cursor: pointer;
  transition: .2s;
}

.quick-grid button:hover {
  border-color: #ed5267;
  color: #ed5267;
  transform: translateY(-2px);
}

.quick-grid button span {
  display: block;
  font-size: 22px;
  margin-bottom: 8px;
}

/* Footer */
.dashboard-footer {
  color: #666;
  font-size: 10px;
  text-align: center;
  padding: 10px;
}

/* Responsive */
@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .dashboard {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    min-width: 0;
    padding: 15px;
  }

  .brand {
    padding-bottom: 15px;
  }

  .navigation {
    display: flex;
    overflow-x: auto;
    padding-bottom: 10px;
  }

  .nav-item {
    width: auto;
    flex-shrink: 0;
  }

  .sidebar-bottom {
    display: none;
  }

  .main-content {
    padding: 20px 14px;
  }

  .welcome-banner {
    padding: 22px;
  }

  .welcome-banner h1 {
    font-size: 25px;
  }

  .banner-icon {
    font-size: 55px;
    padding: 0;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .stat-card {
    padding: 13px;
  }

  .quick-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 380px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
