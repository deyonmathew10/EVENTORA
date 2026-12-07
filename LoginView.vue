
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
  {
    name: 'Admin',
    icon: '🛡️',
    desc: 'Full system access',
  },
  {
    name: 'Event Manager',
    icon: '📅',
    desc: 'Manage events',
  },
  {
    name: 'Volunteer',
    icon: '🙋',
    desc: 'View assigned duties',
  },
]

const login = () => {
  errorMessage.value = ''
  successMessage.value = ''

  // Check email
  if (!email.value.trim()) {
    errorMessage.value = 'Please enter your email address.'
    return
  }

  // Validate email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email.value.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  // Check password
  if (!password.value.trim()) {
    errorMessage.value = 'Please enter your password.'
    return
  }

  // Check password length
  if (password.value.length < 6) {
    errorMessage.value = 'Password must contain at least 6 characters.'
    return
  }

  // Admin dashboard navigation
  if (selectedRole.value === 'Admin') {
    router.push('/admin-dashboard')
  } else {
    successMessage.value =
      `${selectedRole.value} demo login successful! Dashboard connection will be added later.`
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-container">

      <!-- Logo -->
      <router-link to="/" class="logo">
        <span class="logo-icon">E</span>
        <span>EVENTORA</span>
      </router-link>

      <!-- Heading -->
      <div class="login-heading">
        <p class="small-heading">WELCOME BACK</p>
        <h1>Sign In to EVENTORA</h1>
        <p class="subtitle">
          Manage your events and team from one place.
        </p>
      </div>

      <!-- Role Selection -->
      <div class="role-section">
        <label class="section-label">SELECT YOUR ROLE</label>

        <div class="role-options">
          <button
            v-for="role in roles"
            :key="role.name"
            type="button"
            class="role-card"
            :class="{ active: selectedRole === role.name }"
            @click="selectedRole = role.name"
          >
            <span class="role-icon">{{ role.icon }}</span>
            <span class="role-name">{{ role.name }}</span>
            <span class="role-description">{{ role.desc }}</span>
          </button>
        </div>
      </div>

      <!-- Login Form -->
      <form class="login-form" @submit.prevent="login">

        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your email address"
            autocomplete="email"
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            autocomplete="current-password"
          />
        </div>

        <!-- Error Message -->
        <p v-if="errorMessage" class="message error-message">
          {{ errorMessage }}
        </p>

        <!-- Success Message -->
        <p v-if="successMessage" class="message success-message">
          {{ successMessage }}
        </p>

        <button type="submit" class="login-button">
          Sign In
          <span>→</span>
        </button>

      </form>

      <!-- Admin Registration Link -->
      <p v-if="selectedRole === 'Admin'" class="register-link">
        Don't have an account?
        <router-link to="/admin-register">
          Create Admin Account
        </router-link>
      </p>

      <!-- Footer -->
      <p class="login-footer">
        © 2026 EVENTORA. All rights reserved.
      </p>

      <router-link to="/" class="back-home">
        ← Back to Home
      </router-link>

    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  width: 100%;
  background: #101010;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: #ffffff;
  font-family: Arial, sans-serif;
}

.login-container {
  width: 100%;
  max-width: 520px;
  background: #191919;
  border: 1px solid #303030;
  border-radius: 18px;
  padding: 38px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.3);
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #ffffff;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 1px;
  text-decoration: none;
  margin-bottom: 38px;
}

.logo-icon {
  width: 42px;
  height: 42px;
  background: #f04d68;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  color: white;
}

.login-heading {
  text-align: center;
  margin-bottom: 30px;
}

.small-heading {
  color: #f04d68;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.login-heading h1 {
  font-size: 30px;
  margin: 12px 0;
  color: #ffffff;
}

.subtitle {
  color: #999999;
  font-size: 14px;
  line-height: 1.6;
}

.section-label {
  display: block;
  color: #cccccc;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  margin-bottom: 14px;
}

.role-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.role-card {
  background: #222222;
  border: 1px solid #383838;
  border-radius: 12px;
  padding: 16px 8px;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  transition: 0.3s;
}

.role-card:hover {
  border-color: #f04d68;
  transform: translateY(-3px);
}

.role-card.active {
  background: rgba(240, 77, 104, 0.12);
  border-color: #f04d68;
}

.role-icon {
  font-size: 24px;
}

.role-name {
  font-size: 13px;
  font-weight: bold;
}

.role-description {
  font-size: 10px;
  color: #999999;
  text-align: center;
}

.login-form {
  margin-top: 28px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 13px;
  color: #dddddd;
  margin-bottom: 9px;
}

.form-group input {
  width: 100%;
  padding: 14px 15px;
  border: 1px solid #383838;
  border-radius: 9px;
  background: #222222;
  color: #ffffff;
  font-size: 14px;
  outline: none;
  transition: 0.3s;
}

.form-group input:focus {
  border-color: #f04d68;
  box-shadow: 0 0 0 2px rgba(240, 77, 104, 0.12);
}

.form-group input::placeholder {
  color: #777777;
}

.login-button {
  width: 100%;
  padding: 15px;
  background: #f04d68;
  color: #ffffff;
  border: none;
  border-radius: 9px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

.login-button:hover {
  background: #d93c57;
  transform: translateY(-2px);
}

.message {
  font-size: 13px;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  line-height: 1.5;
}

.error-message {
  color: #ff758b;
  background: rgba(240, 77, 104, 0.12);
  border: 1px solid rgba(240, 77, 104, 0.3);
}

.success-message {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.1);
  border: 1px solid rgba(74, 222, 128, 0.3);
}

.register-link {
  text-align: center;
  color: #999999;
  font-size: 13px;
  margin-top: 25px;
}

.register-link a {
  color: #f04d68;
  font-weight: bold;
  text-decoration: none;
  margin-left: 4px;
}

.register-link a:hover {
  text-decoration: underline;
}

.login-footer {
  text-align: center;
  color: #666666;
  font-size: 11px;
  margin-top: 35px;
}

.back-home {
  display: block;
  text-align: center;
  color: #aaaaaa;
  font-size: 13px;
  margin-top: 15px;
  text-decoration: none;
}

.back-home:hover {
  color: #f04d68;
}

@media (max-width: 500px) {
  .login-container {
    padding: 25px 18px;
  }

  .login-heading h1 {
    font-size: 25px;
  }

  .role-options {
    gap: 6px;
  }

  .role-card {
    padding: 13px 5px;
  }

  .role-name {
    font-size: 11px;
  }

  .role-description {
    font-size: 9px;
  }
}
</style>
