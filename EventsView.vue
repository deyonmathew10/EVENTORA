
<script setup>
import { ref, computed } from 'vue'

const showForm = ref(false)
const searchText = ref('')
const editingId = ref(null)

const events = ref([
  {
    id: 1,
    name: 'Annual College Fest',
    client: 'Amal Jyothi College',
    date: '2027-01-15',
    venue: 'Main Auditorium',
    status: 'Upcoming',
  },
  {
    id: 2,
    name: 'Corporate Meet',
    client: 'ABC Technologies',
    date: '2027-01-20',
    venue: 'Conference Hall',
    status: 'Upcoming',
  },
  {
    id: 3,
    name: 'Wedding Reception',
    client: 'John Mathew',
    date: '2026-12-01',
    venue: 'Grand Convention Centre',
    status: 'Completed',
  },
])

const form = ref({
  name: '',
  client: '',
  date: '',
  venue: '',
  status: 'Upcoming',
})

const filteredEvents = computed(() => {
  return events.value.filter((event) => {
    const search = searchText.value.toLowerCase()

    return (
      event.name.toLowerCase().includes(search) ||
      event.client.toLowerCase().includes(search) ||
      event.venue.toLowerCase().includes(search)
    )
  })
})

const upcomingCount = computed(
  () => events.value.filter((e) => e.status === 'Upcoming').length,
)

const ongoingCount = computed(
  () => events.value.filter((e) => e.status === 'Ongoing').length,
)

const completedCount = computed(
  () => events.value.filter((e) => e.status === 'Completed').length,
)

const resetForm = () => {
  form.value = {
    name: '',
    client: '',
    date: '',
    venue: '',
    status: 'Upcoming',
  }

  editingId.value = null
}

const saveEvent = () => {
  if (
    !form.value.name.trim() ||
    !form.value.client.trim() ||
    !form.value.date ||
    !form.value.venue.trim()
  ) {
    alert('Please fill in all event details.')
    return
  }

  if (editingId.value !== null) {
    const index = events.value.findIndex(
      (event) => event.id === editingId.value,
    )

    if (index !== -1) {
      events.value[index] = {
        ...form.value,
        id: editingId.value,
      }
    }
  } else {
    events.value.push({
      ...form.value,
      id: Date.now(),
    })
  }

  resetForm()
  showForm.value = false
}

const editEvent = (event) => {
  editingId.value = event.id

  form.value = {
    name: event.name,
    client: event.client,
    date: event.date,
    venue: event.venue,
    status: event.status,
  }

  showForm.value = true
}

const deleteEvent = (id) => {
  const confirmDelete = confirm(
    'Are you sure you want to delete this event?',
  )

  if (confirmDelete) {
    events.value = events.value.filter(
      (event) => event.id !== id,
    )
  }
}

const formatDate = (date) => {
  if (!date) return ''

  return new Date(date + 'T00:00:00').toLocaleDateString(
    'en-IN',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    },
  )
}
</script>

<template>
  <div class="events-page">

    <!-- Page Heading -->
    <div class="page-header">
      <div>
        <p class="eyebrow">EVENT MANAGEMENT</p>
        <h1>Events</h1>
        <p class="subtitle">
          Create, manage and track all your events.
        </p>
      </div>

      <button class="add-button" @click="showForm = true">
        + Add New Event
      </button>
    </div>

    <!-- Statistics -->
    <div class="stats-grid">

      <div class="stat-card">
        <div class="stat-icon">📅</div>
        <div>
          <p>Total Events</p>
          <h2>{{ events.length }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">⏳</div>
        <div>
          <p>Upcoming Events</p>
          <h2>{{ upcomingCount }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">🎯</div>
        <div>
          <p>Ongoing Events</p>
          <h2>{{ ongoingCount }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div>
          <p>Completed Events</p>
          <h2>{{ completedCount }}</h2>
        </div>
      </div>

    </div>

    <!-- Event Form -->
    <div v-if="showForm" class="form-overlay">
      <div class="event-form">

        <div class="form-heading">
          <div>
            <h2>
              {{ editingId !== null ? 'Edit Event' : 'Create New Event' }}
            </h2>
            <p>Enter the event information below.</p>
          </div>

          <button class="close-button" @click="showForm = false; resetForm()">
            ×
          </button>
        </div>

        <form @submit.prevent="saveEvent">

          <div class="input-group">
            <label>Event Name</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter event name"
              required
            />
          </div>

          <div class="input-group">
            <label>Client Name</label>
            <input
              v-model="form.client"
              type="text"
              placeholder="Enter client name"
              required
            />
          </div>

          <div class="input-group">
            <label>Event Date</label>
            <input
              v-model="form.date"
              type="date"
              required
            />
          </div>

          <div class="input-group">
            <label>Venue</label>
            <input
              v-model="form.venue"
              type="text"
              placeholder="Enter venue name"
              required
            />
          </div>

          <div class="input-group">
            <label>Event Status</label>
            <select v-model="form.status">
              <option>Upcoming</option>
              <option>Ongoing</option>
              <option>Completed</option>
            </select>
          </div>

          <div class="form-actions">
            <button
              type="button"
              class="cancel-button"
              @click="showForm = false; resetForm()"
            >
              Cancel
            </button>

            <button type="submit" class="save-button">
              {{ editingId !== null ? 'Update Event' : 'Save Event' }}
            </button>
          </div>

        </form>
      </div>
    </div>

    <!-- Events Table -->
    <div class="events-section">

      <div class="table-header">
        <div>
          <h2>All Events</h2>
          <p>View and manage your event records.</p>
        </div>

        <input
          v-model="searchText"
          class="search-input"
          type="text"
          placeholder="Search events..."
        />
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>EVENT NAME</th>
              <th>CLIENT</th>
              <th>DATE</th>
              <th>VENUE</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="event in filteredEvents" :key="event.id">
              <td class="event-name">{{ event.name }}</td>
              <td>{{ event.client }}</td>
              <td>{{ formatDate(event.date) }}</td>
              <td>{{ event.venue }}</td>

              <td>
                <span
                  class="status"
                  :class="event.status.toLowerCase()"
                >
                  {{ event.status }}
                </span>
              </td>

              <td>
                <div class="actions">
                  <button
                    class="edit-button"
                    @click="editEvent(event)"
                  >
                    Edit
                  </button>

                  <button
                    class="delete-button"
                    @click="deleteEvent(event.id)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="filteredEvents.length === 0">
              <td colspan="6" class="empty-message">
                No events found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>

  </div>
</template>

<style scoped>
.events-page {
  color: #ffffff;
  width: 100%;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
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
.table-header p {
  color: #999999;
  font-size: 13px;
}

.add-button,
.save-button {
  background: #f04d68;
  color: white;
  border: none;
  padding: 13px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.add-button:hover,
.save-button:hover {
  background: #d93c57;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 30px;
}

.stat-card {
  background: #191919;
  border: 1px solid #303030;
  padding: 22px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  width: 45px;
  height: 45px;
  background: #292929;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 22px;
}

.stat-card p {
  color: #999999;
  font-size: 12px;
  margin: 0 0 8px;
}

.stat-card h2 {
  font-size: 24px;
  margin: 0;
}

.events-section {
  background: #191919;
  border: 1px solid #303030;
  border-radius: 12px;
  padding: 24px;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.table-header h2 {
  font-size: 19px;
  margin: 0 0 7px;
}

.search-input {
  background: #222222;
  border: 1px solid #383838;
  border-radius: 8px;
  padding: 11px 14px;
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
  min-width: 750px;
}

th {
  color: #888888;
  font-size: 10px;
  text-align: left;
  padding: 15px 12px;
  border-bottom: 1px solid #333333;
}

td {
  color: #cccccc;
  font-size: 12px;
  padding: 18px 12px;
  border-bottom: 1px solid #292929;
}

.event-name {
  color: #ffffff;
  font-weight: bold;
}

.status {
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 10px;
}

.upcoming {
  color: #f5c66b;
  background: rgba(245, 198, 107, 0.12);
}

.ongoing {
  color: #60a5fa;
  background: rgba(96, 165, 250, 0.12);
}

.completed {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.12);
}

.actions {
  display: flex;
  gap: 8px;
}

.edit-button,
.delete-button {
  background: transparent;
  border: 1px solid #444444;
  border-radius: 6px;
  padding: 7px 10px;
  cursor: pointer;
  font-size: 11px;
}

.edit-button {
  color: #60a5fa;
}

.delete-button {
  color: #f87171;
}

.empty-message {
  text-align: center;
  padding: 30px;
  color: #888888;
}

/* Event Form */
.form-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.event-form {
  background: #191919;
  border: 1px solid #383838;
  border-radius: 14px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
}

.form-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 25px;
}

.form-heading h2 {
  margin: 0 0 8px;
  font-size: 21px;
}

.form-heading p {
  color: #999999;
  font-size: 12px;
  margin: 0;
}

.close-button {
  background: transparent;
  color: #ffffff;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

.input-group {
  margin-bottom: 18px;
}

.input-group label {
  display: block;
  font-size: 12px;
  margin-bottom: 8px;
  color: #cccccc;
}

.input-group input,
.input-group select {
  width: 100%;
  padding: 12px;
  background: #222222;
  border: 1px solid #383838;
  border-radius: 7px;
  color: #ffffff;
  outline: none;
}

.input-group input:focus,
.input-group select:focus {
  border-color: #f04d68;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 25px;
}

.cancel-button {
  background: #303030;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 7px;
  cursor: pointer;
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .page-header,
  .table-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .stat-card {
    padding: 14px 10px;
    gap: 9px;
  }

  .stat-card h2 {
    font-size: 20px;
  }

  .stat-card p {
    font-size: 10px;
  }

  .events-section {
    padding: 15px;
  }

  .search-input {
    width: 100%;
  }
}
</style>
