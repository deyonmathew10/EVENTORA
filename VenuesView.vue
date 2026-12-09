<script setup>
import { ref, computed } from 'vue'

const showForm = ref(false)
const showBookingForm = ref(false)
const editingId = ref(null)
const searchText = ref('')
const message = ref('')
const messageType = ref('')
const recommendedVenues = ref([])

const venues = ref([
  {
    id: 1,
    name: 'Grand Palace Hall',
    location: 'Kanjirappally',
    capacity: 500,
    type: 'Convention Hall',
    facilities: 'AC, Parking, Stage',
  },
  {
    id: 2,
    name: 'Royal Convention Centre',
    location: 'Pala',
    capacity: 800,
    type: 'Convention Hall',
    facilities: 'AC, Parking, Catering',
  },
  {
    id: 3,
    name: 'Main Auditorium',
    location: 'Amal Jyothi College',
    capacity: 300,
    type: 'Auditorium',
    facilities: 'Stage, Sound System, Projector',
  },
])

// Sample booking
const bookings = ref([
  {
    id: 1,
    venueId: 1,
    eventName: 'Wedding Ceremony',
    date: '2027-01-15',
    startTime: '10:00',
    endTime: '14:00',
  },
])

const form = ref({
  name: '',
  location: '',
  capacity: '',
  type: 'Convention Hall',
  facilities: '',
})

const bookingForm = ref({
  venueId: '',
  eventName: '',
  date: '',
  startTime: '',
  endTime: '',
  guestCount: '',
})

// Search venues
const filteredVenues = computed(() => {
  const search = searchText.value.toLowerCase()

  return venues.value.filter(venue =>
    venue.name.toLowerCase().includes(search) ||
    venue.location.toLowerCase().includes(search) ||
    venue.type.toLowerCase().includes(search)
  )
})

// Dashboard calculations
const totalCapacity = computed(() =>
  venues.value.reduce(
    (total, venue) => total + Number(venue.capacity),
    0
  )
)

// Reset venue form
const resetForm = () => {
  form.value = {
    name: '',
    location: '',
    capacity: '',
    type: 'Convention Hall',
    facilities: '',
  }

  editingId.value = null
}

// Reset booking form
const resetBookingForm = () => {
  bookingForm.value = {
    venueId: '',
    eventName: '',
    date: '',
    startTime: '',
    endTime: '',
    guestCount: '',
  }

  recommendedVenues.value = []
}

// Add or update venue
const saveVenue = () => {
  if (
    !form.value.name.trim() ||
    !form.value.location.trim() ||
    !form.value.capacity ||
    Number(form.value.capacity) <= 0
  ) {
    alert('Please enter valid venue details.')
    return
  }

  if (editingId.value !== null) {
    const index = venues.value.findIndex(
      venue => venue.id === editingId.value
    )

    if (index !== -1) {
      venues.value[index] = {
        ...form.value,
        id: editingId.value,
        capacity: Number(form.value.capacity),
      }
    }

    message.value = 'Venue updated successfully!'
  } else {
    venues.value.push({
      ...form.value,
      id: Date.now(),
      capacity: Number(form.value.capacity),
    })

    message.value = 'New venue added successfully!'
  }

  messageType.value = 'success'
  showForm.value = false
  resetForm()
}

// Edit venue
const editVenue = (venue) => {
  editingId.value = venue.id

  form.value = {
    name: venue.name,
    location: venue.location,
    capacity: venue.capacity,
    type: venue.type,
    facilities: venue.facilities,
  }

  showForm.value = true
}

// Delete venue
const deleteVenue = (id) => {
  const hasBookings = bookings.value.some(
    booking => booking.venueId === id
  )

  if (hasBookings) {
    alert('This venue has bookings. Remove its bookings before deleting it.')
    return
  }

  if (confirm('Are you sure you want to delete this venue?')) {
    venues.value = venues.value.filter(
      venue => venue.id !== id
    )

    message.value = 'Venue deleted successfully!'
    messageType.value = 'success'
  }
}

// Check time overlap
const hasTimeConflict = (venueId, date, startTime, endTime) => {
  return bookings.value.find(booking => {
    if (
      booking.venueId !== Number(venueId) ||
      booking.date !== date
    ) {
      return false
    }

    return (
      startTime < booking.endTime &&
      endTime > booking.startTime
    )
  })
}

// Find alternative venues
const findAlternativeVenues = () => {
  const selected = bookingForm.value
  const guests = Number(selected.guestCount)

  return venues.value.filter(venue => {
    if (venue.id === Number(selected.venueId)) {
      return false
    }

    if (Number(venue.capacity) < guests) {
      return false
    }

    const conflict = hasTimeConflict(
      venue.id,
      selected.date,
      selected.startTime,
      selected.endTime
    )

    return !conflict
  })
}

// Smart Venue Allocation
const checkAvailability = () => {
  message.value = ''
  messageType.value = ''
  recommendedVenues.value = []

  const selected = bookingForm.value

  // Validate required fields
  if (
    !selected.venueId ||
    !selected.eventName.trim() ||
    !selected.date ||
    !selected.startTime ||
    !selected.endTime ||
    !selected.guestCount
  ) {
    message.value = 'Please complete all booking details.'
    messageType.value = 'error'
    return
  }

  const guests = Number(selected.guestCount)

  // Validate guest count
  if (!Number.isInteger(guests) || guests <= 0) {
    message.value = 'Please enter a valid guest count.'
    messageType.value = 'error'
    return
  }

  // Validate time
  if (selected.endTime <= selected.startTime) {
    message.value = 'End time must be later than start time.'
    messageType.value = 'error'
    return
  }

  // Find selected venue
  const venue = venues.value.find(
    v => v.id === Number(selected.venueId)
  )

  if (!venue) {
    message.value = 'Selected venue not found.'
    messageType.value = 'error'
    return
  }

  // Capacity check
  if (Number(venue.capacity) < guests) {
    message.value =
      `Insufficient capacity! ${venue.name} can accommodate only ${venue.capacity} guests, but ${guests} guests are expected.`

    messageType.value = 'error'
    recommendedVenues.value = findAlternativeVenues()
    return
  }

  // Booking conflict check
  const conflict = hasTimeConflict(
    venue.id,
    selected.date,
    selected.startTime,
    selected.endTime
  )

  if (conflict) {
    message.value =
      `Venue unavailable! Already booked for "${conflict.eventName}" from ${conflict.startTime} to ${conflict.endTime}.`

    messageType.value = 'error'
    recommendedVenues.value = findAlternativeVenues()
    return
  }

  // Duplicate booking prevention
  const duplicate = bookings.value.some(booking =>
    booking.venueId === venue.id &&
    booking.date === selected.date &&
    booking.startTime === selected.startTime &&
    booking.endTime === selected.endTime &&
    booking.eventName.toLowerCase() ===
      selected.eventName.trim().toLowerCase()
  )

  if (duplicate) {
    message.value = 'This booking already exists.'
    messageType.value = 'error'
    return
  }

  // Save booking
  bookings.value.push({
    id: Date.now(),
    venueId: venue.id,
    eventName: selected.eventName.trim(),
    date: selected.date,
    startTime: selected.startTime,
    endTime: selected.endTime,
  })

  // Success notification
  message.value =
    `Success! ${venue.name} has been booked for ${guests} guests.`

  messageType.value = 'success'

  // Reset booking form
  resetBookingForm()

  // Close popup after successful booking
  showBookingForm.value = false
}

// Select alternative venue
const selectAlternative = (venue) => {
  bookingForm.value.venueId = venue.id

  message.value =
    `${venue.name} selected. Click Check & Book to confirm availability.`

  messageType.value = 'success'
  recommendedVenues.value = []
}

// Close booking form
const closeBookingForm = () => {
  showBookingForm.value = false
  resetBookingForm()
  message.value = ''
  messageType.value = ''
}
</script>

<template>
  <div class="venues-page">

    <!-- Page Header -->
    <div class="page-header">
      <div>
        <p class="eyebrow">VENUE MANAGEMENT</p>
        <h1>Venues</h1>
        <p class="subtitle">
          Manage venues and check their booking availability.
        </p>
      </div>

      <div class="header-actions">
        <button
          class="booking-button"
          @click="showBookingForm = true"
        >
          Check Availability
        </button>

        <button
          class="add-button"
          @click="showForm = true"
        >
          + Add Venue
        </button>
      </div>
    </div>

    <!-- Statistics -->
    <div class="stats-grid">

      <div class="stat-card">
        <span class="stat-icon">🏢</span>
        <div>
          <p>Total Venues</p>
          <h2>{{ venues.length }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon">👥</span>
        <div>
          <p>Total Capacity</p>
          <h2>{{ totalCapacity.toLocaleString('en-IN') }}</h2>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon">📅</span>
        <div>
          <p>Recorded Bookings</p>
          <h2>{{ bookings.length }}</h2>
        </div>
      </div>

    </div>

    <!-- Notification -->
    <div
      v-if="message && !showBookingForm"
      class="message"
      :class="messageType"
    >
      {{ message }}

      <button @click="message = ''">×</button>
    </div>

    <!-- Add / Edit Venue Form -->
    <div v-if="showForm" class="overlay">
      <div class="form-card">

        <div class="form-heading">
          <div>
            <h2>
              {{ editingId !== null ? 'Edit Venue' : 'Add New Venue' }}
            </h2>
            <p>Enter the venue information.</p>
          </div>

          <button
            class="close-btn"
            @click="showForm = false; resetForm()"
          >
            ×
          </button>
        </div>

        <form @submit.prevent="saveVenue">

          <div class="input-group">
            <label>Venue Name</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter venue name"
              required
            />
          </div>

          <div class="input-group">
            <label>Location</label>
            <input
              v-model="form.location"
              type="text"
              placeholder="Enter location"
              required
            />
          </div>

          <div class="input-group">
            <label>Capacity</label>
            <input
              v-model="form.capacity"
              type="number"
              min="1"
              placeholder="Maximum number of people"
              required
            />
          </div>

          <div class="input-group">
            <label>Venue Type</label>
            <select v-model="form.type">
              <option>Convention Hall</option>
              <option>Auditorium</option>
              <option>Outdoor Venue</option>
              <option>Meeting Room</option>
              <option>Banquet Hall</option>
              <option>Other</option>
            </select>
          </div>

          <div class="input-group">
            <label>Facilities</label>
            <textarea
              v-model="form.facilities"
              placeholder="Example: AC, Parking, Stage, Sound System"
            ></textarea>
          </div>

          <div class="form-actions">
            <button
              type="button"
              class="cancel-btn"
              @click="showForm = false; resetForm()"
            >
              Cancel
            </button>

            <button type="submit" class="save-btn">
              {{ editingId !== null ? 'Update Venue' : 'Save Venue' }}
            </button>
          </div>

        </form>
      </div>
    </div>

    <!-- Smart Availability Form -->
    <div v-if="showBookingForm" class="overlay">
      <div class="form-card">

        <div class="form-heading">
          <div>
            <h2>Smart Venue Allocation</h2>
            <p>Check availability and find suitable venues.</p>
          </div>

          <button
            class="close-btn"
            @click="closeBookingForm"
          >
            ×
          </button>
        </div>

        <form @submit.prevent="checkAvailability">

          <div class="input-group">
            <label>Select Venue</label>

            <select
              v-model="bookingForm.venueId"
              required
            >
              <option value="" disabled>Select a venue</option>

              <option
                v-for="venue in venues"
                :key="venue.id"
                :value="venue.id"
              >
                {{ venue.name }} (Capacity: {{ venue.capacity }})
              </option>
            </select>
          </div>

          <div class="input-group">
            <label>Event Name</label>
            <input
              v-model="bookingForm.eventName"
              type="text"
              placeholder="Enter event name"
              required
            />
          </div>

          <div class="input-group">
            <label>Expected Guest Count</label>
            <input
              v-model="bookingForm.guestCount"
              type="number"
              min="1"
              placeholder="Enter expected number of guests"
              required
            />
          </div>

          <div class="input-group">
            <label>Event Date</label>
            <input
              v-model="bookingForm.date"
              type="date"
              required
            />
          </div>

          <div class="time-grid">

            <div class="input-group">
              <label>Start Time</label>
              <input
                v-model="bookingForm.startTime"
                type="time"
                required
              />
            </div>

            <div class="input-group">
              <label>End Time</label>
              <input
                v-model="bookingForm.endTime"
                type="time"
                required
              />
            </div>

          </div>

          <!-- Booking Error Message INSIDE POPUP -->
          <div
            v-if="message && messageType === 'error'"
            class="booking-error"
            role="alert"
          >
            <strong>Booking unavailable</strong>
            <p>{{ message }}</p>
          </div>

          <!-- Alternative Suggestions -->
          <div
            v-if="recommendedVenues.length"
            class="recommendations"
          >

            <h3>Recommended Alternative Venues</h3>

            <p>
              These venues match your guest count and selected time.
            </p>

            <div
              v-for="venue in recommendedVenues"
              :key="venue.id"
              class="recommendation-card"
            >

              <div>
                <strong>{{ venue.name }}</strong>

                <small>
                  {{ venue.location }} · Capacity: {{ venue.capacity }}
                </small>
              </div>

              <button
                type="button"
                class="edit-btn"
                @click="selectAlternative(venue)"
              >
                Select Venue
              </button>

            </div>

          </div>

          <div class="form-actions">

            <button
              type="button"
              class="cancel-btn"
              @click="closeBookingForm"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="save-btn"
            >
              Check & Book
            </button>

          </div>

        </form>
      </div>
    </div>

    <!-- All Venues -->
    <section class="venue-section">

      <div class="section-heading">

        <div>
          <h2>All Venues</h2>
          <p>View and manage registered venues.</p>
        </div>

        <input
          v-model="searchText"
          type="text"
          class="search-input"
          placeholder="Search venues..."
        />

      </div>

      <div class="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>VENUE NAME</th>
              <th>LOCATION</th>
              <th>CAPACITY</th>
              <th>TYPE</th>
              <th>FACILITIES</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="venue in filteredVenues"
              :key="venue.id"
            >

              <td class="venue-name">{{ venue.name }}</td>
              <td>{{ venue.location }}</td>
              <td>{{ venue.capacity }}</td>
              <td>{{ venue.type }}</td>
              <td>{{ venue.facilities || 'Not specified' }}</td>

              <td>
                <div class="actions">

                  <button
                    class="edit-btn"
                    @click="editVenue(venue)"
                  >
                    Edit
                  </button>

                  <button
                    class="delete-btn"
                    @click="deleteVenue(venue.id)"
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>

            <tr v-if="filteredVenues.length === 0">
              <td colspan="6" class="empty">
                No venues found.
              </td>
            </tr>

          </tbody>

        </table>

      </div>
    </section>

    <!-- Venue Bookings -->
    <section class="venue-section bookings-section">

      <div class="section-heading">
        <div>
          <h2>Venue Bookings</h2>
          <p>Recorded event bookings and time slots.</p>
        </div>
      </div>

      <div class="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>EVENT</th>
              <th>VENUE</th>
              <th>DATE</th>
              <th>START TIME</th>
              <th>END TIME</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="booking in bookings"
              :key="booking.id"
            >

              <td class="venue-name">{{ booking.eventName }}</td>

              <td>
                {{ venues.find(v => v.id === booking.venueId)?.name || 'Venue unavailable' }}
              </td>

              <td>{{ booking.date }}</td>
              <td>{{ booking.startTime }}</td>
              <td>{{ booking.endTime }}</td>

            </tr>

            <tr v-if="bookings.length === 0">
              <td colspan="5" class="empty">
                No bookings recorded.
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </section>

  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.venues-page {
  width: 100%;
  color: #fff;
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

.header-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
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

.booking-button {
  background: #242424;
  border: 1px solid #555;
  color: white;
  padding: 12px 18px;
  border-radius: 8px;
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

/* Notifications */
.message {
  padding: 13px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}

.message.success {
  color: #4ade80;
  background: #183024;
}

.message.error {
  color: #ff758b;
  background: #321d22;
}

.message button {
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
}

/* Venue Section */
.venue-section {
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

/* Tables */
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

.venue-name {
  color: white;
  font-weight: bold;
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

.time-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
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

/* Booking Error Message */
.booking-error {
  margin: 15px 0;
  padding: 14px 16px;
  color: #ff758b;
  background: #321d22;
  border: 1px solid #743442;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.5;
}

.booking-error strong {
  display: block;
  margin-bottom: 5px;
  color: #ff8da0;
}

.booking-error p {
  margin: 0;
}

/* Alternative Recommendations */
.recommendations {
  margin: 20px 0;
  padding: 15px;
  background: #202020;
  border: 1px solid #454545;
  border-radius: 9px;
}

.recommendations h3 {
  color: #f04d68;
  font-size: 15px;
  margin: 0 0 8px;
}

.recommendations p {
  color: #999;
  font-size: 12px;
  margin-bottom: 14px;
}

.recommendation-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid #383838;
}

.recommendation-card strong,
.recommendation-card small {
  display: block;
}

.recommendation-card strong {
  color: white;
  font-size: 13px;
}

.recommendation-card small {
  color: #999;
  font-size: 11px;
  margin-top: 5px;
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
  .header-actions {
    width: 100%;
  }

  .header-actions button {
    flex: 1;
    padding: 11px 8px;
    font-size: 11px;
  }

  .venue-section {
    padding: 15px;
  }

  .recommendation-card {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>