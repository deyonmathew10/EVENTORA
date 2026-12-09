
<script setup>
import { ref, computed } from 'vue'

const showForm = ref(false)
const editingId = ref(null)
const searchText = ref('')
const message = ref('')

const clients = ref([
  {
    id: 1,
    name: 'Arun Mathew',
    email: 'arun@gmail.com',
    phone: '9876543210',
    company: 'Personal',
    type: 'Individual',
    address: 'Kanjirappally, Kerala',
  },
  {
    id: 2,
    name: 'John Thomas',
    email: 'john@gmail.com',
    phone: '9876501234',
    company: 'Thomas Events',
    type: 'Organization',
    address: 'Pala, Kerala',
  },
  {
    id: 3,
    name: 'Anjali Joseph',
    email: 'anjali@gmail.com',
    phone: '9895012345',
    company: 'Personal',
    type: 'Individual',
    address: 'Kottayam, Kerala',
  },
])

const form = ref({
  name: '',
  email: '',
  phone: '',
  company: '',
  type: 'Individual',
  address: '',
})

// Search clients
const filteredClients = computed(() => {
  const search = searchText.value.toLowerCase()

  return clients.value.filter(client =>
    client.name.toLowerCase().includes(search) ||
    client.email.toLowerCase().includes(search) ||
    client.phone.includes(search) ||
    client.company.toLowerCase().includes(search)
  )
})

// Statistics
const totalClients = computed(() => clients.value.length)

const individualClients = computed(() =>
  clients.value.filter(client => client.type === 'Individual').length
)

const organizationClients = computed(() =>
  clients.value.filter(client => client.type === 'Organization').length
)

// Reset form
const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    company: '',
    type: 'Individual',
    address: '',
  }

  editingId.value = null
}

// Open add form
const openAddForm = () => {
  resetForm()
  message.value = ''
  showForm.value = true
}

// Save client
const saveClient = () => {
  const phone = form.value.phone.trim()

  if (
    !form.value.name.trim() ||
    !form.value.email.trim() ||
    !/^\d{10}$/.test(phone)
  ) {
    alert('Please enter valid client details and a 10-digit phone number.')
    return
  }

  const email = form.value.email.trim().toLowerCase()

  const duplicateEmail = clients.value.some(client =>
    client.email.toLowerCase() === email &&
    client.id !== editingId.value
  )

  if (duplicateEmail) {
    alert('A client with this email address already exists.')
    return
  }

  const clientData = {
    ...form.value,
    name: form.value.name.trim(),
    email,
    phone,
    company: form.value.company.trim() || 'Not specified',
    address: form.value.address.trim() || 'Not specified',
  }

  if (editingId.value !== null) {
    const index = clients.value.findIndex(
      client => client.id === editingId.value
    )

    if (index !== -1) {
      clients.value[index] = {
        ...clientData,
        id: editingId.value,
      }
    }

    message.value = 'Client updated successfully!'
  } else {
    clients.value.push({
      ...clientData,
      id: Date.now(),
    })

    message.value = 'New client added successfully!'
  }

  showForm.value = false
  resetForm()
}

// Edit client
const editClient = (client) => {
  editingId.value = client.id

  form.value = {
    name: client.name,
    email: client.email,
    phone: client.phone,
    company: client.company === 'Not specified' ? '' : client.company,
    type: client.type,
    address: client.address === 'Not specified' ? '' : client.address,
  }

  message.value = ''
  showForm.value = true
}

// Delete client
const deleteClient = (id) => {
  if (confirm('Are you sure you want to delete this client?')) {
    clients.value = clients.value.filter(
      client => client.id !== id
    )

    message.value = 'Client deleted successfully!'
  }
}

// Close form
const closeForm = () => {
  showForm.value = false
  resetForm()
}
</script>

<template>
  <div class="clients-page">

    <!-- Header -->
    <div class="page-header">
      <div>
        <p class="eyebrow">CLIENT MANAGEMENT</p>
        <h1>Clients</h1>
        <p class="subtitle">
          Manage client information and relationships.
        </p>
      </div>

      <button class="add-button" @click="openAddForm">
        + Add Client
      </button>
    </div>

    <!-- Statistics -->
    <div class="stats-grid">

      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div>
          <p>Total Clients</p>
          <h2>{{ totalClients }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">👤</div>
        <div>
          <p>Individual Clients</p>
          <h2>{{ individualClients }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">🏢</div>
        <div>
          <p>Organizations</p>
          <h2>{{ organizationClients }}</h2>
        </div>
      </div>

    </div>

    <!-- Notification -->
    <div v-if="message" class="message">
      {{ message }}
      <button @click="message = ''">×</button>
    </div>

    <!-- Client List -->
    <section class="client-section">

      <div class="section-heading">
        <div>
          <h2>All Clients</h2>
          <p>View and manage registered clients.</p>
        </div>

        <input
          v-model="searchText"
          class="search-input"
          type="text"
          placeholder="Search clients..."
        />
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>CLIENT NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>COMPANY</th>
              <th>TYPE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="client in filteredClients"
              :key="client.id"
            >
              <td class="client-name">
                {{ client.name }}
              </td>

              <td>{{ client.email }}</td>
              <td>{{ client.phone }}</td>
              <td>{{ client.company }}</td>

              <td>
                <span
                  class="type-badge"
                  :class="client.type.toLowerCase()"
                >
                  {{ client.type }}
                </span>
              </td>

              <td>
                <div class="actions">
                  <button
                    class="edit-btn"
                    @click="editClient(client)"
                  >
                    Edit
                  </button>

                  <button
                    class="delete-btn"
                    @click="deleteClient(client.id)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="filteredClients.length === 0">
              <td colspan="6" class="empty">
                No clients found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Add / Edit Client Form -->
    <div v-if="showForm" class="overlay">
      <div class="form-card">

        <div class="form-heading">
          <div>
            <h2>
              {{ editingId !== null ? 'Edit Client' : 'Add New Client' }}
            </h2>
            <p>Enter the client information below.</p>
          </div>

          <button class="close-btn" @click="closeForm">
            ×
          </button>
        </div>

        <form @submit.prevent="saveClient">

          <div class="input-group">
            <label>Client Name *</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter full name"
              required
            />
          </div>

          <div class="input-group">
            <label>Email Address *</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="example@email.com"
              required
            />
          </div>

          <div class="input-group">
            <label>Phone Number *</label>
            <input
              v-model="form.phone"
              type="tel"
              maxlength="10"
              placeholder="10-digit mobile number"
              required
            />
          </div>

          <div class="input-group">
            <label>Client Type</label>
            <select v-model="form.type">
              <option value="Individual">Individual</option>
              <option value="Organization">Organization</option>
            </select>
          </div>

          <div class="input-group">
            <label>Company / Organization</label>
            <input
              v-model="form.company"
              type="text"
              placeholder="Enter company name"
            />
          </div>

          <div class="input-group">
            <label>Address</label>
            <textarea
              v-model="form.address"
              placeholder="Enter client address"
            ></textarea>
          </div>

          <div class="form-actions">
            <button
              type="button"
              class="cancel-btn"
              @click="closeForm"
            >
              Cancel
            </button>

            <button type="submit" class="save-btn">
              {{ editingId !== null ? 'Update Client' : 'Save Client' }}
            </button>
          </div>

        </form>
      </div>
    </div>

  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.clients-page {
  width: 100%;
  color: white;
  font-family: Inter, Arial, sans-serif;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
}

.eyebrow {
  color: #f04d68;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
}

.page-header h1 {
  font-size: 30px;
  margin: 8px 0;
}

.subtitle,
.section-heading p {
  color: #999;
  font-size: 13px;
}

.add-button,
.save-btn {
  background: #f04d68;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 25px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #191919;
  border: 1px solid #303030;
  border-radius: 12px;
}

.stat-icon {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  background: #292929;
  border-radius: 10px;
  font-size: 22px;
}

.stat-card p {
  color: #999;
  font-size: 12px;
  margin: 0 0 8px;
}

.stat-card h2 {
  font-size: 24px;
  margin: 0;
}

.message {
  padding: 13px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  color: #4ade80;
  background: #183024;
  display: flex;
  justify-content: space-between;
}

.message button {
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
}

.client-section {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 22px;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.section-heading h2 {
  font-size: 19px;
  margin: 0 0 8px;
}

.search-input {
  background: #222;
  border: 1px solid #383838;
  border-radius: 8px;
  padding: 12px 14px;
  color: white;
  outline: none;
}

.search-input:focus {
  border-color: #f04d68;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}

th {
  color: #888;
  font-size: 10px;
  text-align: left;
  padding: 15px 12px;
  border-bottom: 1px solid #333;
}

td {
  color: #ccc;
  font-size: 12px;
  padding: 17px 12px;
  border-bottom: 1px solid #292929;
}

.client-name {
  color: white;
  font-weight: bold;
}

.type-badge {
  display: inline-block;
  padding: 6px 9px;
  border-radius: 6px;
  font-size: 10px;
}

.type-badge.individual {
  color: #60a5fa;
  background: #172a40;
}

.type-badge.organization {
  color: #c084fc;
  background: #30203f;
}

.actions {
  display: flex;
  gap: 8px;
}

.edit-btn,
.delete-btn {
  background: transparent;
  border: 1px solid #444;
  padding: 7px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 11px;
}

.edit-btn {
  color: #60a5fa;
}

.delete-btn {
  color: #f87171;
}

.empty {
  text-align: center;
  padding: 30px;
  color: #888;
}

/* Forms */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, .78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.form-card {
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  background: #191919;
  border: 1px solid #383838;
  border-radius: 14px;
  padding: 25px;
}

.form-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.form-heading h2 {
  font-size: 21px;
  margin: 0 0 8px;
}

.form-heading p {
  color: #999;
  font-size: 12px;
  margin: 0;
}

.close-btn {
  color: white;
  background: transparent;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

.input-group {
  margin-bottom: 17px;
}

.input-group label {
  display: block;
  color: #ccc;
  font-size: 12px;
  margin-bottom: 8px;
}

.input-group input,
.input-group select,
.input-group textarea {
  width: 100%;
  padding: 12px;
  background: #222;
  color: white;
  border: 1px solid #383838;
  border-radius: 7px;
  outline: none;
}

.input-group textarea {
  min-height: 75px;
  resize: vertical;
}

.input-group input:focus,
.input-group select:focus,
.input-group textarea:focus {
  border-color: #f04d68;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}

.cancel-btn {
  background: #303030;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 7px;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 750px) {
  .page-header,
  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .search-input {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .client-section {
    padding: 15px;
  }

  .page-header .add-button {
    width: 100%;
  }
}
</style>
