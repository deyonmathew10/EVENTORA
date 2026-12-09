
<script setup>
import { ref, computed } from 'vue'

const showForm = ref(false)
const editingId = ref(null)
const searchText = ref('')
const message = ref('')

const members = ref([
  {
    id: 1,
    name: 'Arun Kumar',
    email: 'arun@gmail.com',
    phone: '9876543210',
    category: 'Staff',
    role: 'Event Coordinator',
    skills: 'Event Planning, Communication',
    availability: 'Available',
  },
  {
    id: 2,
    name: 'Anjali Joseph',
    email: 'anjali@gmail.com',
    phone: '9876501234',
    category: 'Volunteer',
    role: 'Registration Assistant',
    skills: 'Communication, Registration',
    availability: 'Available',
  },
  {
    id: 3,
    name: 'Rahul Mathew',
    email: 'rahul@gmail.com',
    phone: '9895012345',
    category: 'Volunteer',
    role: 'Technical Support',
    skills: 'Sound System, Technical Support',
    availability: 'Unavailable',
  },
])

const form = ref({
  name: '',
  email: '',
  phone: '',
  category: 'Staff',
  role: '',
  skills: '',
  availability: 'Available',
})

// Search members
const filteredMembers = computed(() => {
  const search = searchText.value.toLowerCase()

  return members.value.filter(member =>
    member.name.toLowerCase().includes(search) ||
    member.email.toLowerCase().includes(search) ||
    member.role.toLowerCase().includes(search) ||
    member.category.toLowerCase().includes(search) ||
    member.skills.toLowerCase().includes(search)
  )
})

// Dashboard statistics
const totalMembers = computed(() => members.value.length)

const totalStaff = computed(() =>
  members.value.filter(member => member.category === 'Staff').length
)

const totalVolunteers = computed(() =>
  members.value.filter(member => member.category === 'Volunteer').length
)

const availableMembers = computed(() =>
  members.value.filter(member => member.availability === 'Available').length
)

// Reset form
const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    category: 'Staff',
    role: '',
    skills: '',
    availability: 'Available',
  }

  editingId.value = null
}

// Open add form
const openAddForm = () => {
  resetForm()
  message.value = ''
  showForm.value = true
}

// Save member
const saveMember = () => {
  const phone = form.value.phone.trim()
  const email = form.value.email.trim().toLowerCase()

  if (
    !form.value.name.trim() ||
    !email ||
    !/^\d{10}$/.test(phone) ||
    !form.value.role.trim()
  ) {
    alert('Please enter valid details. Phone number must contain 10 digits.')
    return
  }

  const duplicateEmail = members.value.some(member =>
    member.email.toLowerCase() === email &&
    member.id !== editingId.value
  )

  if (duplicateEmail) {
    alert('A staff member or volunteer with this email already exists.')
    return
  }

  const memberData = {
    ...form.value,
    name: form.value.name.trim(),
    email,
    phone,
    role: form.value.role.trim(),
    skills: form.value.skills.trim() || 'Not specified',
  }

  if (editingId.value !== null) {
    const index = members.value.findIndex(
      member => member.id === editingId.value
    )

    if (index !== -1) {
      members.value[index] = {
        ...memberData,
        id: editingId.value,
      }
    }

    message.value = 'Member updated successfully!'
  } else {
    members.value.push({
      ...memberData,
      id: Date.now(),
    })

    message.value = 'New member added successfully!'
  }

  showForm.value = false
  resetForm()
}

// Edit member
const editMember = (member) => {
  editingId.value = member.id

  form.value = {
    name: member.name,
    email: member.email,
    phone: member.phone,
    category: member.category,
    role: member.role,
    skills: member.skills === 'Not specified' ? '' : member.skills,
    availability: member.availability,
  }

  message.value = ''
  showForm.value = true
}

// Delete member
const deleteMember = (id) => {
  if (confirm('Are you sure you want to delete this member?')) {
    members.value = members.value.filter(
      member => member.id !== id
    )

    message.value = 'Member deleted successfully!'
  }
}

// Close form
const closeForm = () => {
  showForm.value = false
  resetForm()
}
</script>

<template>
  <div class="staff-page">

    <!-- Header -->
    <div class="page-header">
      <div>
        <p class="eyebrow">TEAM MANAGEMENT</p>
        <h1>Staff & Volunteers</h1>
        <p class="subtitle">
          Manage your staff members and volunteers.
        </p>
      </div>

      <button class="add-button" @click="openAddForm">
        + Add Member
      </button>
    </div>

    <!-- Statistics -->
    <div class="stats-grid">

      <div class="stat-card">
        <span class="stat-icon">👥</span>
        <div>
          <p>Total Members</p>
          <h2>{{ totalMembers }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon">💼</span>
        <div>
          <p>Staff Members</p>
          <h2>{{ totalStaff }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon">🙋</span>
        <div>
          <p>Volunteers</p>
          <h2>{{ totalVolunteers }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon">✓</span>
        <div>
          <p>Available Members</p>
          <h2>{{ availableMembers }}</h2>
        </div>
      </div>

    </div>

    <!-- Notification -->
    <div v-if="message" class="message">
      {{ message }}
      <button @click="message = ''">×</button>
    </div>

    <!-- Members Table -->
    <section class="member-section">

      <div class="section-heading">
        <div>
          <h2>All Team Members</h2>
          <p>View and manage registered staff and volunteers.</p>
        </div>

        <input
          v-model="searchText"
          class="search-input"
          type="text"
          placeholder="Search members..."
        />
      </div>

      <div class="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>CATEGORY</th>
              <th>ROLE</th>
              <th>AVAILABILITY</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="member in filteredMembers"
              :key="member.id"
            >

              <td class="member-name">
                {{ member.name }}
                <small>{{ member.skills }}</small>
              </td>

              <td>{{ member.email }}</td>
              <td>{{ member.phone }}</td>

              <td>
                <span
                  class="category-badge"
                  :class="member.category.toLowerCase()"
                >
                  {{ member.category }}
                </span>
              </td>

              <td>{{ member.role }}</td>

              <td>
                <span
                  class="availability-badge"
                  :class="member.availability.toLowerCase()"
                >
                  {{ member.availability }}
                </span>
              </td>

              <td>
                <div class="actions">

                  <button
                    class="edit-btn"
                    @click="editMember(member)"
                  >
                    Edit
                  </button>

                  <button
                    class="delete-btn"
                    @click="deleteMember(member.id)"
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>

            <tr v-if="filteredMembers.length === 0">
              <td colspan="7" class="empty">
                No members found.
              </td>
            </tr>

          </tbody>

        </table>

      </div>
    </section>

    <!-- Add / Edit Member Form -->
    <div v-if="showForm" class="overlay">

      <div class="form-card">

        <div class="form-heading">
          <div>
            <h2>
              {{ editingId !== null ? 'Edit Member' : 'Add New Member' }}
            </h2>
            <p>Enter staff or volunteer information.</p>
          </div>

          <button class="close-btn" @click="closeForm">
            ×
          </button>
        </div>

        <form @submit.prevent="saveMember">

          <div class="input-group">
            <label>Full Name *</label>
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
            <label>Member Category *</label>
            <select v-model="form.category">
              <option value="Staff">Staff</option>
              <option value="Volunteer">Volunteer</option>
            </select>
          </div>

          <div class="input-group">
            <label>Role / Position *</label>
            <input
              v-model="form.role"
              type="text"
              placeholder="Example: Event Coordinator"
              required
            />
          </div>

          <div class="input-group">
            <label>Skills</label>
            <textarea
              v-model="form.skills"
              placeholder="Example: Event Planning, Communication, Technical Support"
            ></textarea>
          </div>

          <div class="input-group">
            <label>Availability</label>
            <select v-model="form.availability">
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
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
              {{ editingId !== null ? 'Update Member' : 'Save Member' }}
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

.staff-page {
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
  grid-template-columns: repeat(4, 1fr);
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

/* Notification */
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

/* Member Section */
.member-section {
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

/* Table */
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 950px;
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

.member-name {
  color: white;
  font-weight: bold;
}

.member-name small {
  display: block;
  color: #888;
  font-weight: normal;
  font-size: 10px;
  margin-top: 5px;
}

.category-badge,
.availability-badge {
  display: inline-block;
  padding: 6px 9px;
  border-radius: 6px;
  font-size: 10px;
}

.category-badge.staff {
  color: #60a5fa;
  background: #172a40;
}

.category-badge.volunteer {
  color: #c084fc;
  background: #30203f;
}

.availability-badge.available {
  color: #4ade80;
  background: #183024;
}

.availability-badge.unavailable {
  color: #f87171;
  background: #321d22;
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
@media (max-width: 1000px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 750px) {
  .page-header,
  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .search-input {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .member-section {
    padding: 15px;
  }

  .page-header .add-button {
    width: 100%;
  }
}
</style>
