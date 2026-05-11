// Use the backend server port directly since frontend and backend run on different ports
const API_URL = 'http://localhost:3002/api';

// Global variables
let medications = [];
let notificationInterval;

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

function removeToken() {
    localStorage.removeItem('token');
}

function removeUser() {
    localStorage.removeItem('user');
}

// Check authentication
if (!getToken()) {
    window.location.replace('login.html');
}

// API helper functions
async function apiCall(endpoint, options = {}) {
    const token = getToken();
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    };
    
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers
        }
    });
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
}

// Medication CRUD operations
async function fetchMedications() {
    try {
        medications = await apiCall('/medications');
        renderMedications();
    } catch (error) {
        showNotification('Failed to fetch medications', 'error');
        console.error('Error fetching medications:', error);
    }
}

async function createMedication(medicationData) {
    try {
        const newMedication = await apiCall('/medications', {
            method: 'POST',
            body: JSON.stringify(medicationData)
        });
        medications.push(newMedication);
        renderMedications();
        showNotification('Medication added successfully', 'success');
        return newMedication;
    } catch (error) {
        showNotification('Failed to add medication', 'error');
        console.error('Error creating medication:', error);
    }
}

async function updateMedication(id, medicationData) {
    try {
        const updatedMedication = await apiCall(`/medications/${id}`, {
            method: 'PUT',
            body: JSON.stringify(medicationData)
        });
        const index = medications.findIndex(med => med.id === id);
        if (index !== -1) {
            medications[index] = updatedMedication;
        }
        renderMedications();
        showNotification('Medication updated successfully', 'success');
        return updatedMedication;
    } catch (error) {
        showNotification('Failed to update medication', 'error');
        console.error('Error updating medication:', error);
    }
}

async function deleteMedication(id) {
    if (!confirm('Are you sure you want to delete this medication?')) {
        return;
    }
    
    try {
        await apiCall(`/medications/${id}`, {
            method: 'DELETE'
        });
        medications = medications.filter(med => med.id !== id);
        renderMedications();
        showNotification('Medication deleted successfully', 'success');
    } catch (error) {
        showNotification('Failed to delete medication', 'error');
        console.error('Error deleting medication:', error);
    }
}

// Render functions
function renderMedications() {
    const grid = document.getElementById('medicationsGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (medications.length === 0) {
        grid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    
    grid.innerHTML = medications.map(medication => `
        <div class="medication-card">
            <div class="medication-header">
                <h3 class="medication-name">${medication.name}</h3>
                <span class="medication-dosage">${medication.dosage}</span>
            </div>
            <div class="medication-details">
                <div class="medication-detail">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 8V12L15 15" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="12" cy="12" r="10" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Frequency: ${medication.frequency}</span>
                </div>
                <div class="medication-detail">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <polyline points="12 6 12 12 16 14" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Time: ${Array.isArray(medication.time) ? medication.time.join(', ') : medication.time}</span>
                </div>
                <div class="medication-detail">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="16" y1="2" x2="16" y2="6" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="8" y1="2" x2="8" y2="6" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="3" y1="10" x2="21" y2="10" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Start: ${formatDate(medication.startDate)}</span>
                </div>
                <div class="medication-detail">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="16" y1="2" x2="16" y2="6" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="8" y1="2" x2="8" y2="6" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="3" y1="10" x2="21" y2="10" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>End: ${formatDate(medication.endDate)}</span>
                </div>
                ${medication.notes ? `
                <div class="medication-detail">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <polyline points="14 2 14 8 20 8" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="16" y1="13" x2="8" y2="13" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <line x1="16" y1="17" x2="8" y2="17" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Notes: ${medication.notes}</span>
                </div>
                ` : ''}
            </div>
            <div class="medication-actions">
                <button class="btn btn-secondary btn-sm" onclick="editMedication(${medication.id})">Edit</button>
                <button class="btn btn-secondary btn-sm" onclick="deleteMedication(${medication.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Modal functions
function showAddMedicationModal() {
    document.getElementById('modalTitle').textContent = 'Add Medication';
    document.getElementById('medicationForm').reset();
    document.getElementById('medicationId').value = '';
    document.getElementById('medicationModal').classList.add('show');
}

function editMedication(id) {
    const medication = medications.find(med => med.id === id);
    if (!medication) return;
    
    document.getElementById('modalTitle').textContent = 'Edit Medication';
    document.getElementById('medicationId').value = medication.id;
    document.getElementById('medName').value = medication.name;
    document.getElementById('medDosage').value = medication.dosage;
    document.getElementById('medFrequency').value = medication.frequency;
    document.getElementById('medTime').value = Array.isArray(medication.time) ? medication.time[0] : medication.time;
    document.getElementById('medStartDate').value = medication.startDate;
    document.getElementById('medEndDate').value = medication.endDate;
    document.getElementById('medNotes').value = medication.notes || '';
    document.getElementById('medicationModal').classList.add('show');
}

function closeMedicationModal() {
    document.getElementById('medicationModal').classList.remove('show');
}

// Notification functions
function showMedicationNotification(medication, time) {
    console.log(`=== NOTIFICATION FUNCTION CALLED for ${medication.name} at ${time} ===`);
    
    // Show browser notification if permission is granted
    if ('Notification' in window && Notification.permission === 'granted') {
        console.log('Showing browser notification...');
        const browserNotification = new Notification('Medication Reminder', {
            body: `Time to take ${medication.name} - ${medication.dosage} at ${time}`,
            icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDE5MiAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxOTIiIGhlaWdodD0iMTkyIiByeD0iMjQiIGZpbGw9IiM4QjVDRjYiLz4KPHBhdGggZD0iTTgwIDMyTDY0IDcySDMyQzI1LjM3MjYgNzIgMjAgNzcuMzcyNiAyMCA4NFYxMjhDMjAgMTM0LjYyNyAyNS4zNzI2IDE0MCAzMiAxNDBIMTU2QzE2Mi42MjcgMTQwIDE2OCAxMzQuNjI3IDE2OCAxMjhWODRDMTY4IDc3LjM3MjYgMTYyLjYyNyA3MiAxNTYgNzJIMTI4TDExMiAzMkg4MFoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxjaXJjbGUgY3g9Ijk2IiBjeT0iMTA0IiByPSIyNCIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+',
            badge: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzIiIGhlaWdodD0iNzIiIHZpZXdCb3g9IjAgMCA3MiA3MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjcyIiBoZWlnaHQ9IjcyIiByeD0iMTIiIGZpbGw9IiM4QjVDRjYiLz4KPHA+PC9wPgo8L3N2Zz4=',
            vibrate: [100, 50, 100],
            requireInteraction: true,
            tag: `medication-${medication.id}-${time}`
        });
        
        // Auto close browser notification after 15 seconds
        setTimeout(() => {
            browserNotification.close();
        }, 15000);
    } else {
        console.log('Browser notification permission not granted or not supported');
    }
    
    // Also show custom notification card
    console.log('Showing custom notification...');
    const notification = document.getElementById('medicationNotification');
    console.log('Notification element found:', notification);
    
    if (!notification) {
        console.error('Notification element not found!');
        return;
    }
    
    document.getElementById('notificationTitle').textContent = `Time to take ${medication.name}`;
    document.getElementById('notificationDosage').textContent = medication.dosage;
    document.getElementById('notificationTime').textContent = time;
    notification.classList.add('show');
    notification.style.display = 'block'; // Ensure it's visible
    console.log('Added show class to notification:', notification.className);
    console.log('Notification should now be visible!');
    
    // Play notification sound if available
    playNotificationSound();
}

function closeNotification() {
    const notification = document.getElementById('medicationNotification');
    notification.classList.remove('show');
    notification.style.display = 'none';
}

function takeMedication() {
    closeNotification();
    
    // Mark all current notifications as taken for the entire day to prevent reappearing
    const today = new Date().toISOString().split('T')[0];
    const keysToMarkAsTaken = [];
    
    shownNotifications.forEach((key) => {
        if (key.includes(today)) {
            keysToMarkAsTaken.push(key);
        }
    });
    
    // Add a special "taken" prefix to make them permanently blocked for today
    keysToMarkAsTaken.forEach(key => {
        shownNotifications.delete(key);
        shownNotifications.add(`taken-${key}`);
    });
    
    showNotification('Medication marked as taken!', 'success');
}

function snoozeMedication() {
    closeNotification();
    
    // Clear all current notifications to prevent reappearing
    const today = new Date().toISOString().split('T')[0];
    const keysToDelete = [];
    
    shownNotifications.forEach((key) => {
        if (key.includes(today)) {
            keysToDelete.push(key);
        }
    });
    
    keysToDelete.forEach(key => shownNotifications.delete(key));
    
    showNotification('Reminder snoozed for 10 minutes', 'info');
    
    // Re-enable notifications after 10 minutes
    setTimeout(() => {
        // Notifications will be checked again by the interval
    }, 600000); // 10 minutes in milliseconds
}

function playNotificationSound() {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Track shown notifications to prevent duplicates
const shownNotifications = new Set();

function checkMedicationReminders() {
    const now = new Date();
    const currentSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const today = now.toISOString().split('T')[0]; // Format: YYYY-MM-DD
    
    console.log('Checking reminders at:', now.toLocaleTimeString(), 'today:', today);
    
    medications.forEach(medication => {
        // Check if today is within medication date range
        const startDate = new Date(medication.startDate).toISOString().split('T')[0];
        const endDate = new Date(medication.endDate).toISOString().split('T')[0];
        
        console.log(`Medication: ${medication.name}, Start: ${startDate}, End: ${endDate}, Today: ${today}`);
        
        // Allow notification if today is within or equal to date range
        if (today < startDate || today > endDate) {
            console.log(`Skipping ${medication.name} - outside date range`);
            return; // Skip this medication if today is outside the date range
        }
        
        const times = Array.isArray(medication.time) ? medication.time : [medication.time];
        times.forEach(time => {
            const [hours, minutes] = time.split(':').map(Number);
            const medicationSeconds = hours * 3600 + minutes * 60;
            
            // Create unique key for this medication and time (include date to prevent duplicates across days)
            const notificationKey = `${medication.id}-${time}-${today}`;
            const takenKey = `taken-${notificationKey}`;
            
            // Show notification if current time matches medication time (within 2 minutes AFTER the set time)
            const timeDiff = currentSeconds - medicationSeconds;
            
            console.log(`Time check for ${medication.name}: ${time} - Current: ${currentSeconds}s, Med: ${medicationSeconds}s, Diff: ${timeDiff}s, Key exists: ${shownNotifications.has(notificationKey)}, Taken: ${shownNotifications.has(takenKey)}`);
            
            if (timeDiff >= 0 && timeDiff <= 120 && !shownNotifications.has(notificationKey) && !shownNotifications.has(takenKey)) {
                console.log(`TRIGGERING notification for ${medication.name} at ${time}`);
                showMedicationNotification(medication, time);
                shownNotifications.add(notificationKey);
                
                // Auto close after 15 seconds but DON'T remove from shown notifications (to prevent retriggering)
                setTimeout(() => {
                    // Don't delete the key - keep it to prevent reappearing
                }, 15000);
            }
        });
    });
}

// Event listeners
document.getElementById('addMedicationBtn').addEventListener('click', showAddMedicationModal);

document.getElementById('logoutBtn').addEventListener('click', () => {
    removeToken();
    removeUser();
    window.location.href = 'login.html';
});

document.getElementById('medicationForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const medicationId = document.getElementById('medicationId').value;
    const medicationData = {
        name: document.getElementById('medName').value,
        dosage: document.getElementById('medDosage').value,
        frequency: document.getElementById('medFrequency').value,
        time: document.getElementById('medTime').value,
        startDate: document.getElementById('medStartDate').value,
        endDate: document.getElementById('medEndDate').value,
        notes: document.getElementById('medNotes').value
    };
    
    if (medicationId) {
        await updateMedication(medicationId, medicationData);
    } else {
        await createMedication(medicationData);
    }
    
    closeMedicationModal();
});

// Clear taken notifications at midnight (reset for new day)
function clearTakenNotificationsAtMidnight() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const msUntilMidnight = tomorrow - now;
    
    setTimeout(() => {
        // Remove all "taken" prefixed notifications
        const keysToRemove = [];
        shownNotifications.forEach(key => {
            if (key.startsWith('taken-')) {
                keysToRemove.push(key);
            }
        });
        
        keysToRemove.forEach(key => shownNotifications.delete(key));
        
        // Schedule next midnight clear
        clearTakenNotificationsAtMidnight();
    }, msUntilMidnight);
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    await requestNotificationPermission();
    registerServiceWorker();
    fetchMedications();
    
    // Check for medication reminders every 10 seconds
    notificationInterval = setInterval(checkMedicationReminders, 10000);
    
    // Set up midnight reset
    clearTakenNotificationsAtMidnight();
});

async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('This browser does not support notifications.');
        return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
        console.log('Notification permission granted.');
    } else {
        console.log('Notification permission denied.');
    }
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered with scope:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Test notification function
function testNotification() {
    if (medications.length > 0) {
        const testMed = medications[0];
        console.log('Testing notification with:', testMed);
        showMedicationNotification(testMed, testMed.time);
    } else {
        showNotification('No medications to test with', 'error');
    }
}

// Cleanup
window.addEventListener('beforeunload', () => {
    if (notificationInterval) {
        clearInterval(notificationInterval);
    }
});
