const BASE_URL = 'http://localhost:8080/api';

function registerUser() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    fetch(`${BASE_URL}/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('register-message').innerText = `Registered! Your User ID is ${data.id}. Save it!`;
    })
    .catch(error => {
        document.getElementById('register-message').innerText = 'Error registering.';
    });
}

function loginUser() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    fetch(`${BASE_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(response => response.text())
    .then(data => {
        document.getElementById('login-message').innerText = data;
    })
    .catch(error => {
        document.getElementById('login-message').innerText = 'Error logging in.';
    });
}

function logMood() {
    const userId = document.getElementById('userId').value;
    const mood = document.getElementById('mood').value;
    const intensity = document.getElementById('intensity').value;
    const notes = document.getElementById('notes').value;

    fetch(`${BASE_URL}/moods/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood, intensity, notes })
    })
    .then(response => response.text())
    .then(data => {
        document.getElementById('mood-message').innerText = data;
        getMoodHistory(userId);
    })
    .catch(error => {
        document.getElementById('mood-message').innerText = 'Error logging mood.';
    });
}

function getMoodHistory(userId) {
    fetch(`${BASE_URL}/moods/${userId}`)
    .then(response => response.json())
    .then(data => {
        const historyDiv = document.getElementById('mood-history');
        historyDiv.innerHTML = '';
        data.forEach(mood => {
            const p = document.createElement('p');
            p.innerText = `${mood.timestamp}: ${mood.mood} (Intensity: ${mood.intensity}) - ${mood.notes}`;
            historyDiv.appendChild(p);
        });
    })
    .catch(error => {
        document.getElementById('mood-history').innerText = 'Error loading history.';
    });
}

function suggestActivity() {
    fetch(`${BASE_URL}/activities/suggest`)
    .then(response => response.text())
    .then(data => {
        document.getElementById('activity-suggestion').innerText = data;
    })
    .catch(error => {
        document.getElementById('activity-suggestion').innerText = 'Error getting activity.';
    });
}

function getAllActivities() {
    fetch(`${BASE_URL}/activities`)
    .then(response => response.json())
    .then(data => {
        const listDiv = document.getElementById('activities-list');
        listDiv.innerHTML = '';
        data.forEach(activity => {
            const p = document.createElement('p');
            p.innerText = `${activity.name}: ${activity.description}`;
            listDiv.appendChild(p);
        });
    })
    .catch(error => {
        document.getElementById('activities-list').innerText = 'Error loading activities.';
    });
}

function getRandomQuote() {
    fetch(`${BASE_URL}/quotes/random`)
    .then(response => response.text())
    .then(data => {
        document.getElementById('quote-display').innerText = data;
    })
    .catch(error => {
        document.getElementById('quote-display').innerText = 'Error getting quote.';
    });
}

function getAllQuotes() {
    fetch(`${BASE_URL}/quotes`)
    .then(response => response.json())
    .then(data => {
        const listDiv = document.getElementById('quotes-list');
        listDiv.innerHTML = '';
        data.forEach(quote => {
            const p = document.createElement('p');
            p.innerText = `"${quote.text}" - ${quote.author}`;
            listDiv.appendChild(p);
        });
    })
    .catch(error => {
        document.getElementById('quotes-list').innerText = 'Error loading quotes.';
    });
}

if (window.location.pathname.includes('activities.html')) {
    getAllActivities();
}
if (window.location.pathname.includes('quotes.html')) {
    getAllQuotes();
}