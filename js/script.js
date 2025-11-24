// ============================================
// WORLD CLOCK APPLICATION - Main Script
// ============================================

// Global state
const state = {
  clocks: [],
  timeFormat: '24',
  theme: 'dark',
  updateInterval: null,
};

// DOM Elements
const clocksContainer = document.getElementById('clocksContainer');
const addCityBtn = document.getElementById('addCityBtn');
const addCityModal = document.getElementById('addCityModal');
const closeModal = document.getElementById('closeModal');
const citySearch = document.getElementById('citySearch');
const citySuggestions = document.getElementById('citySuggestions');
const formatSelect = document.getElementById('timeFormat');
const themeSelect = document.getElementById('theme');
const lastUpdated = document.getElementById('lastUpdated');

// ============================================
// INITIALIZATION
// ============================================

function init() {
  // Load saved state
  loadSavedState();
  
  // Set initial theme
  applyTheme(state.theme);
  
  // Add default cities if none exist
  if (state.clocks.length === 0) {
    state.clocks = [
      { name: 'London', country: 'United Kingdom', timezone: 'Europe/London' },
      { name: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo' },
      { name: 'New York', country: 'United States', timezone: 'America/New_York' },
    ];
  }
  
  // Render clocks
  renderClocks();
  
  // Start update loop
  startUpdateLoop();
  
  // Setup event listeners
  setupEventListeners();
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
  addCityBtn.addEventListener('click', openModal);
  closeModal.addEventListener('click', closeModalHandler);
  addCityModal.addEventListener('click', closeOnBackdrop);
  
  citySearch.addEventListener('input', handleCitySearch);
  citySearch.addEventListener('keydown', handleSearchKeydown);
  
  formatSelect.addEventListener('change', handleFormatChange);
  themeSelect.addEventListener('change', handleThemeChange);
}

function openModal() {
  addCityModal.classList.remove('hidden');
  citySearch.focus();
  citySearch.value = '';
  citySuggestions.innerHTML = '';
}

function closeModalHandler() {
  addCityModal.classList.add('hidden');
  citySearch.value = '';
  citySuggestions.innerHTML = '';
}

function closeOnBackdrop(e) {
  if (e.target === addCityModal) {
    closeModalHandler();
  }
}

function handleCitySearch(e) {
  const query = e.target.value.trim();
  
  if (query.length === 0) {
    citySuggestions.innerHTML = '';
    return;
  }
  
  const results = searchCities(query);
  displaySuggestions(results);
}

function handleSearchKeydown(e) {
  if (e.key === 'Escape') {
    closeModalHandler();
  }
}

function displaySuggestions(results) {
  citySuggestions.innerHTML = '';
  
  if (results.length === 0) {
    citySuggestions.innerHTML = '<div style="padding: 20px; text-align: center; color: rgba(224,224,224,0.5);">No cities found</div>';
    return;
  }
  
  results.forEach(city => {
    const div = document.createElement('div');
    div.className = 'city-suggestion-item';
    div.innerHTML = `
      <strong>${city.name}</strong> 
      <span style="opacity: 0.6;">${city.flag} ${city.country}</span>
    `;
    div.style.animation = 'slideInLeft 0.3s ease';
    div.addEventListener('click', () => addCity(city));
    citySuggestions.appendChild(div);
  });
}

function addCity(city) {
  // Check if city already exists
  const exists = state.clocks.some(c => c.timezone === city.timezone && c.name === city.name);
  if (exists) {
    showNotification('City already added!');
    return;
  }
  
  // Add city to state
  state.clocks.push({
    name: city.name,
    country: city.country,
    timezone: city.timezone,
    flag: city.flag || '🌍'
  });
  
  // Save state and render
  saveState();
  renderClocks();
  closeModalHandler();
  showNotification(`${city.name} added!`);
}

function removeCity(index) {
  const cityName = state.clocks[index].name;
  state.clocks.splice(index, 1);
  saveState();
  renderClocks();
  showNotification(`${cityName} removed`);
}

function handleFormatChange(e) {
  state.timeFormat = e.target.value;
  saveState();
  updateAllClocks();
}

function handleThemeChange(e) {
  state.theme = e.target.value;
  saveState();
  applyTheme(state.theme);
}

function showNotification(message) {
  // Simple notification (can be enhanced)
  console.log('Notification:', message);
}

// ============================================
// RENDERING
// ============================================

function renderClocks() {
  clocksContainer.innerHTML = '';
  
  state.clocks.forEach((clock, index) => {
    const card = createClockCard(clock, index);
    clocksContainer.appendChild(card);
    
    // Stagger animation
    setTimeout(() => {
      card.style.animation = `slideInUp 0.6s ease ${index * 0.1}s both`;
    }, 10);
  });
  
  if (state.clocks.length === 0) {
    clocksContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: rgba(224,224,224,0.5);">
        <p style="font-size: 1.2rem; margin-bottom: 20px;">🌍 No cities added yet</p>
        <p>Click "+ Add City" to get started!</p>
      </div>
    `;
  }
}

function createClockCard(clock, index) {
  const card = document.createElement('div');
  card.className = 'clock-card';
  
  const timeInfo = getTimeInfo(clock.timezone);
  
  card.innerHTML = `
    <div class="card-header">
      <div class="city-info">
        <div class="city-name">${clock.name}</div>
        <div class="country-name">${clock.country}</div>
      </div>
      <button class="remove-btn" title="Remove city">×</button>
    </div>
    
    <div class="digital-time">${formatTime(timeInfo)}</div>
    
    <div class="time-components">
      <div class="time-component">
        <div class="time-value">${String(timeInfo.hours).padStart(2, '0')}</div>
        <div class="time-label">Hour</div>
      </div>
      <div class="time-component">
        <div class="time-value">${String(timeInfo.minutes).padStart(2, '0')}</div>
        <div class="time-label">Minute</div>
      </div>
      <div class="time-component">
        <div class="time-value">${String(timeInfo.seconds).padStart(2, '0')}</div>
        <div class="time-label">Second</div>
      </div>
    </div>
    
    <div class="timezone-info">
      <div class="timezone-label">Timezone</div>
      <div class="timezone-value">${clock.timezone}</div>
    </div>
    
    <div class="additional-info">
      <div class="info-item">
        <span class="info-label">Date:</span>
        <span>${formatDate(timeInfo)}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Day:</span>
        <span>${getDayName(timeInfo)}</span>
      </div>
    </div>
  `;
  
  // Add remove button listener
  const removeBtn = card.querySelector('.remove-btn');
  removeBtn.addEventListener('click', () => {
    card.style.animation = 'slideInUp 0.6s ease reverse';
    setTimeout(() => removeCity(index), 300);
  });
  
  return card;
}

// ============================================
// TIME CALCULATIONS
// ============================================

function getTimeInfo(timezone) {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  
  const parts = formatter.formatToParts(now);
  const timeInfo = {};
  
  parts.forEach(({ type, value }) => {
    timeInfo[type] = value;
  });
  
  return {
    hours: parseInt(timeInfo.hour),
    minutes: parseInt(timeInfo.minute),
    seconds: parseInt(timeInfo.second),
    year: parseInt(timeInfo.year),
    month: parseInt(timeInfo.month),
    day: parseInt(timeInfo.day),
    date: now,
    timezone: timezone,
  };
}

function formatTime(timeInfo) {
  const { hours, minutes, seconds } = timeInfo;
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');
  
  if (state.timeFormat === '24') {
    return `${h}:${m}:${s}`;
  } else {
    let hour12 = hours % 12 || 12;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${String(hour12).padStart(2, '0')}:${m}:${s} ${ampm}`;
  }
}

function formatDate(timeInfo) {
  const { day, month, year } = timeInfo;
  return `${month}/${day}/${year}`;
}

function getDayName(timeInfo) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timeInfo.timezone,
    weekday: 'short',
  });
  return formatter.format(new Date());
}

// ============================================
// UPDATE LOOP
// ============================================

function startUpdateLoop() {
  // Update immediately
  updateAllClocks();
  
  // Then update every second
  if (state.updateInterval) clearInterval(state.updateInterval);
  state.updateInterval = setInterval(updateAllClocks, 1000);
}

function updateAllClocks() {
  const cards = document.querySelectorAll('.clock-card');
  cards.forEach((card, index) => {
    const clock = state.clocks[index];
    const timeInfo = getTimeInfo(clock.timezone);
    
    // Update digital time with animation
    const digitalTime = card.querySelector('.digital-time');
    digitalTime.style.animation = 'none';
    setTimeout(() => {
      digitalTime.textContent = formatTime(timeInfo);
      digitalTime.style.animation = 'flicker 0.5s ease-in-out';
    }, 10);
    
    // Update time components
    const components = card.querySelectorAll('.time-value');
    components[0].textContent = String(timeInfo.hours).padStart(2, '0');
    components[1].textContent = String(timeInfo.minutes).padStart(2, '0');
    components[2].textContent = String(timeInfo.seconds).padStart(2, '0');
  });
  
  // Update last updated time
  updateLastUpdatedTime();
}

function updateLastUpdatedTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  lastUpdated.textContent = `${hours}:${minutes}:${seconds}`;
}

// ============================================
// THEME MANAGEMENT
// ============================================

function applyTheme(theme) {
  document.body.classList.remove('light-theme', 'neon-theme');
  
  if (theme === 'light') {
    document.body.classList.add('light-theme');
  } else if (theme === 'neon') {
    document.body.classList.add('neon-theme');
  } else {
    // dark theme is default
  }
  
  themeSelect.value = theme;
}

// ============================================
// PERSISTENT STATE
// ============================================

function saveState() {
  localStorage.setItem('worldClockState', JSON.stringify({
    clocks: state.clocks,
    timeFormat: state.timeFormat,
    theme: state.theme,
  }));
}

function loadSavedState() {
  const saved = localStorage.getItem('worldClockState');
  if (saved) {
    const data = JSON.parse(saved);
    state.clocks = data.clocks || [];
    state.timeFormat = data.timeFormat || '24';
    state.theme = data.theme || 'dark';
    formatSelect.value = state.timeFormat;
    themeSelect.value = state.theme;
  }
}

// ============================================
// PAGE LIFECYCLE
// ============================================

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (state.updateInterval) clearInterval(state.updateInterval);
});
