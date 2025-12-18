// Credentials database
const credentials = [
    { email: 'admin@example.com', password: 'admin123', role: 'admin', class: null },
    { email: 'Isaiah.gabion@gmail.com', password: '12345Isaiah', role: 'professor', class: null },
    { email: 'Nikihagosojos@gmail.com', password: 'Niki1234*', role: 'student', class: 'BSCS 3-1' },
    { email: 'Bryangelligo1@gmail.com', password: '1234555bry*', role: 'student', class: 'BSCS 3-2' }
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
        showDashboard(user);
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
function showDashboard(user) {
    // Store user session for other pages to access
    sessionStorage.setItem('currentUser', JSON.stringify(user));

    // Navigate to appropriate dashboard
    if (user.role === 'professor') {
        window.location.href = '../professors/professor-dashboard.html';
    } else if (user.role === 'admin') {
        window.location.href = '../admin/dashboard.html';
    } else {
        window.location.href = '../students/student-dashboard.html';
    }
}
