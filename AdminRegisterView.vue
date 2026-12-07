
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const fullName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')

const errorMessage = ref('')
const successMessage = ref('')

const registerAdmin = () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!fullName.value.trim() || !email.value.trim() ||
      !phone.value.trim() || !password.value ||
      !confirmPassword.value) {
    errorMessage.value = 'Please fill in all fields.'
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email.value.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  if (!/^[0-9]{10}$/.test(phone.value)) {
    errorMessage.value = 'Enter a valid 10-digit phone number.'
    return
  }

  if (password.value.length < 6) {
    errorMessage.value = 'Password must contain at least 6 characters.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  successMessage.value =
    'Registration details are valid! Backend registration will be connected later.'
}
</script>

<template>
  <main class="register-page">

    <header class="register-header">
      <a href="/" class="brand">
        <span class="brand-icon">E</span>
        EVENTORA
      </a>

      <button class="back-link" @click="router.push('/login')">
        ← Back to Login
      </button>
    </header>

    <section class="register-container">

      <div class="register-intro">
        <span class="eyebrow">EVENTORA ADMIN PORTAL</span>
        <h1>Create <span>Account.</span></h1>
        <p>Set up your administrator account to manage your event operations.</p>
      </div>

      <div class="register-card">

        <div class="admin-label">
          <span>🛡️</span>
          <div>
            <strong>Administrator Registration</strong>
            <small>Create your main admin account</small>
          </div>
        </div>

        <form @submit.prevent="registerAdmin">

          <label for="name">Full Name</label>
          <input
            id="name"
            v-model="fullName"
            type="text"
            placeholder="Enter your full name"
          />

          <label for="email">Email Address</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your email address"
          />

          <label for="phone">Phone Number</label>
          <input
            id="phone"
            v-model="phone"
            type="tel"
            maxlength="10"
            placeholder="Enter 10-digit phone number"
          />

          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Create a password"
          />

          <label for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
          />

          <p v-if="errorMessage" class="error-message">
            ⚠️ {{ errorMessage }}
          </p>

          <p v-if="successMessage" class="success-message">
            ✓ {{ successMessage }}
          </p>

          <button class="register-btn" type="submit">
            Create Admin Account →
          </button>

        </form>

        <p class="security-note">
          🔒 Admin access is restricted to authorized users.
        </p>

      </div>

      <p class="register-footer">
        EVENTORA · Smart Event Management Platform
      </p>

    </section>
  </main>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.register-page {
  min-height: 100vh;
  background: #101010;
  color: #fff;
  font-family: Inter, Arial, sans-serif;
}

.register-header {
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
  background: transparent;
  border: none;
  font-size: 14px;
  cursor: pointer;
}

.back-link:hover {
  color: #ed5267;
}

.register-container {
  max-width: 540px;
  margin: 0 auto;
  padding: 55px 22px 35px;
}

.register-intro {
  text-align: center;
  margin-bottom: 30px;
}

.eyebrow {
  color: #ed5267;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.register-intro h1 {
  font-family: Georgia, serif;
  font-size: 43px;
  margin: 14px 0;
}

.register-intro h1 span {
  color: #ed5267;
}

.register-intro p {
  color: #999;
  font-size: 14px;
  line-height: 1.7;
}

.register-card {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 60px #0005;
}

.admin-label {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 15px;
  background: #321d22;
  border: 1px solid #71313e;
  border-radius: 10px;
  margin-bottom: 25px;
}

.admin-label > span {
  font-size: 25px;
}

.admin-label div {
  display: grid;
  gap: 5px;
}

.admin-label strong {
  font-size: 14px;
}

.admin-label small {
  color: #aaa;
  font-size: 11px;
}

.register-card label {
  display: block;
  color: #eee;
  font-size: 13px;
  font-weight: 700;
  margin: 18px 0 9px;
}

.register-card input {
  width: 100%;
  padding: 14px;
  color: white;
  background: #222;
  border: 1px solid #383838;
  border-radius: 8px;
  outline: none;
  font-size: 13px;
}

.register-card input:focus {
  border-color: #ed5267;
}

.register-card input::placeholder {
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

.register-btn {
  width: 100%;
  margin-top: 25px;
  padding: 15px;
  color: white;
  background: #ed5267;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s;
}

.register-btn:hover {
  background: #d83e55;
  transform: translateY(-2px);
}

.security-note {
  color: #888;
  font-size: 11px;
  text-align: center;
  margin-top: 22px;
}

.register-footer {
  text-align: center;
  color: #777;
  font-size: 11px;
  margin-top: 28px;
}

@media (max-width: 480px) {
  .register-header {
    padding: 0 18px;
  }

  .register-container {
    padding-top: 35px;
  }

  .register-intro h1 {
    font-size: 36px;
  }

  .register-card {
    padding: 22px 17px;
  }
}
</style>
