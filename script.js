// Login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const role = document.getElementById('role').value;
    const alertDiv = document.getElementById('alert');

    // Simple validation
    if (!username || !password || !role) {
        showAlert('Please fill in all fields.', 'error');
        return;
    }

    // Mock login success (in real app, send to server)
    showAlert('Login successful!', 'success');
    setTimeout(() => {
        showDashboard(role);
    }, 1000);
});

// Show alert
function showAlert(message, type) {
    const alertDiv = document.getElementById('alert');
    alertDiv.textContent = message;
    alertDiv.className = `alert ${type}`;
    alertDiv.style.display = 'block';

    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 3000);
}

// Show dashboard based on role
function showDashboard(role) {
    document.querySelector('.form-container').style.display = 'none';
    const dashboard = document.getElementById('dashboard');
    dashboard.style.display = 'block';

    const roleCards = document.getElementById('roleCards');
    roleCards.className = `cards ${role}`;

    const cardsData = {
        student: [
            { icon: '📚', title: 'Grades', description: 'View your grades' },
            { icon: '📅', title: 'Schedule', description: 'Check your class schedule' },
            { icon: '📝', title: 'Assignments', description: 'Submit and view assignments' }
        ],
        professor: [
            { icon: '👥', title: 'Classes', description: 'Manage your classes' },
            { icon: '🎓', title: 'Students', description: 'View student information' },
            { icon: '📊', title: 'Grades', description: 'Enter and view grades' }
        ],
        admin: [
            { icon: '👤', title: 'Users', description: 'Manage user accounts' },
            { icon: '📈', title: 'Reports', description: 'View system reports' },
            { icon: '⚙️', title: 'Settings', description: 'System configuration' }
        ]
    };

    roleCards.innerHTML = cardsData[role].map(card => `
        <div class="card">
            <div class="icon">${card.icon}</div>
            <h4>${card.title}</h4>
            <p>${card.description}</p>
        </div>
    `).join('');
}
