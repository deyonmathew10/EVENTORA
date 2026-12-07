
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const selectedRole = ref('Admin')
const email = ref('')
const password = ref('')

const errorMessage = ref('')
const successMessage = ref('')

const roles = [
  { name: 'Admin', icon: '🛡️', desc: 'Full system access' },
  { name: 'Event Manager', icon: '📅', desc: 'Manage events' },
  { name: 'Volunteer', icon: '🙋', desc: 'View assigned duties' }
]

const login = () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!email.value.trim()) {
    errorMessage.value = 'Please enter your email address.'
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email.value.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  if (!password.value.trim()) {
    errorMessage.value = 'Please enter your password.'
    return
  }

  if (password.value.length < 6) {
    errorMessage.value = 'Password must contain at least 6 characters.'
    return
  }

  successMessage.value =
    `${selectedRole.value} demo login successful! Dashboard connection will be added later.`
}
</script>

<template>
  <main class="login-page">

    <header class="login-header">
      <a href="/" class="brand">
        <span class="brand-icon">E</span>
        EVENTORA
      </a>

      <a href="/" class="back-link">← Back to Home</a>
    </header>

    <section class="login-container">

      <div class="login-intro">
        <span class="eyebrow">WELCOME TO EVENTORA</span>
        <h1>Welcome <span>Back.</span></h1>
        <p>Sign in to manage events, teams and operations smarter.</p>
      </div>

      <div class="login-card">

        <h2>Sign In</h2>
        <p class="card-subtitle">Select your portal to continue</p>

        <label class="field-label">Choose Your Role</label>

        <div class="role-list">

          <button
            v-for="role in roles"
            :key="role.name"
            type="button"
            class="role-card"
            :class="{ active: selectedRole === role.name }"
            @click="selectedRole = role.name"
          >
            <span class="role-icon">{{ role.icon }}</span>

            <span class="role-info">
              <strong>{{ role.name }}</strong>
              <small>{{ role.desc }}</small>
            </span>

            <span class="role-check">
              {{ selectedRole === role.name ? '✓' : '' }}
            </span>
          </button>

        </div>

        <form @submit.prevent="login">

          <label class="field-label" for="email">
            Email Address
          </label>

          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your email address"
            autocomplete="email"
          />

          <label class="field-label" for="password">
            Password
          </label>

          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            autocomplete="current-password"
          />

          <p v-if="errorMessage" class="error-message">
            ⚠️ {{ errorMessage }}
          </p>

          <p v-if="successMessage" class="success-message">
            ✓ {{ successMessage }}
          </p>

          <button class="sign-in-btn" type="submit">
            Sign In <span>→</span>
          </button>

        </form>

        <p v-if="selectedRole === 'Admin'" class="register-link">
          Don't have an account?
          <router-link to="/admin-register">
            Create Admin Account
          </router-link>
        </p>

        <p class="security-note">
          🔒 Secure role-based portal access
        </p>

      </div>

      <p class="login-footer">
        EVENTORA · Smart Event Management Platform
      </p>

    </section>
  </main>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.login-page {
  min-height: 100vh;
  background: #101010;
  color: #fff;
  font-family: Inter, Arial, sans-serif;
}

.login-header {
  height: 82px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #292929;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-size: 23px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: 1px;
}

.brand-icon {
  background: #ed5267;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 10px;
}

.back-link {
  color: #bbb;
  text-decoration: none;
  font-size: 14px;
}

.back-link:hover {
  color: #ed5267;
}

.login-container {
  max-width: 520px;
  margin: 0 auto;
  padding: 65px 22px 35px;
}

.login-intro {
  text-align: center;
  margin-bottom: 32px;
}

.eyebrow {
  color: #ed5267;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.login-intro h1 {
  font-family: Georgia, serif;
  font-size: 46px;
  margin: 15px 0;
}

.login-intro h1 span {
  color: #ed5267;
}

.login-intro p,
.card-subtitle {
  color: #999;
  font-size: 14px;
  line-height: 1.7;
}

.login-card {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 60px #0005;
}

.login-card h2 {
  font-size: 23px;
  margin: 0 0 5px;
}

.card-subtitle {
  margin: 0 0 26px;
}

.field-label {
  display: block;
  color: #eee;
  font-size: 13px;
  font-weight: 700;
  margin: 19px 0 10px;
}

.role-list {
  display: grid;
  gap: 10px;
}

.role-card {
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  gap: 12px;
  padding: 13px;
  color: white;
  background: #222;
  border: 1px solid #373737;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.role-card:hover {
  border-color: #ed5267;
  transform: translateY(-2px);
}

.role-card.active {
  background: #321d22;
  border-color: #ed5267;
}

.role-icon {
  font-size: 23px;
}

.role-info {
  display: grid;
  gap: 4px;
  flex: 1;
}

.role-info strong {
  font-size: 14px;
}

.role-info small {
  color: #999;
  font-size: 11px;
}

.role-check {
  color: #ed5267;
  font-weight: bold;
}

.login-card input {
  width: 100%;
  padding: 14px;
  color: white;
  background: #222;
  border: 1px solid #383838;
  border-radius: 8px;
  outline: none;
  font-size: 13px;
}

.login-card input:focus {
  border-color: #ed5267;
}

.login-card input::placeholder {
  color: #777;
}

.error-message {
  color: #ff7788;
  background: #321d22;
  border: 1px solid #70313d;
  border-radius: 7px;
  padding: 11px;
  font-size: 12px;
  margin-top: 18px;
}

.success-message {
  color: #72dfa0;
  background: #183024;
  border: 1px solid #286443;
  border-radius: 7px;
  padding: 11px;
  font-size: 12px;
  margin-top: 18px;
}

.sign-in-btn {
  width: 100%;
  margin-top: 27px;
  padding: 15px;
  color: white;
  background: #ed5267;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}

.sign-in-btn:hover {
  background: #d83e55;
  transform: translateY(-2px);
}

.sign-in-btn span {
  margin-left: 8px;
}

.register-link {
  text-align: center;
  color: #999;
  font-size: 12px;
  margin-top: 20px;
  line-height: 1.8;
}

.register-link a {
  color: #ed5267;
  font-weight: 700;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}

.security-note {
  color: #888;
  font-size: 11px;
  text-align: center;
  margin-top: 23px;
}

.login-footer {
  text-align: center;
  color: #777;
  font-size: 11px;
  margin-top: 30px;
}

@media (max-width: 480px) {
  .login-header {
    padding: 0 18px;
  }

  .login-container {
    padding-top: 42px;
  }

  .login-intro h1 {
    font-size: 37px;
  }

  .login-card {
    padding: 22px 17px;
  }
}
</style>
