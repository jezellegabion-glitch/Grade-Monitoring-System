// Credentials database
const credentials = [
    { email: 'Isaiah.gabion@gmail.com', password: '12345Isaiah' },
    { email: 'Nikihagosojos@gmail.com', password: 'Niki1234*' },
    { email: 'Bryangelligo1@gmail.com', password: '1234555bry*' }
];

// Login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
        showAlert('Please fill in all fields.', 'error');
        return;
    }

    const user = credentials.find(user => user.email === email && user.password === password);
    if (!user) {
        showAlert('Invalid email or password.', 'error');
        return;
    }

    showAlert('Login successful!', 'success');
    setTimeout(() => {
        showDashboard();
    }, 1000);
});

// Show alert
function showAlert(message, type) {
    const alertDiv = document.getElementById('alert');
    alertDiv.textContent = message;
    alertDiv.className = `alert alert-${type}`;
    alertDiv.style.display = 'block';

    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 3000);
}

// Show dashboard
function showDashboard() {
    window.location.href = 'student-dashboard.html';
}
