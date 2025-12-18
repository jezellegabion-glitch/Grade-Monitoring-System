/**
 * Shared data store for submissions
 * In a real application, this would be stored on a server
 */
const submissionsStore = {
    // Structure: assignmentName -> studentEmail -> submissionData
    data: {},
    save: function() {
        localStorage.setItem('submissions', JSON.stringify(this.data));
    },
    load: function() {
        const stored = localStorage.getItem('submissions');
        if (stored) {
            this.data = JSON.parse(stored);
        }
    },
    addSubmission: function(assignmentName, studentEmail, fileName, fileSize, comments, timestamp) {
        if (!this.data[assignmentName]) {
            this.data[assignmentName] = {};
        }
        this.data[assignmentName][studentEmail] = {
            fileName: fileName,
            fileSize: fileSize,
            comments: comments,
            timestamp: timestamp,
            status: 'submitted',
            feedback: null,
            grade: null
        };
        this.save();
    },
    getSubmissions: function(assignmentName) {
        return this.data[assignmentName] || {};
    },
    updateFeedback: function(assignmentName, studentEmail, feedback, grade) {
        if (this.data[assignmentName] && this.data[assignmentName][studentEmail]) {
            this.data[assignmentName][studentEmail].feedback = feedback;
            this.data[assignmentName][studentEmail].grade = grade;
            this.data[assignmentName][studentEmail].status = 'graded';
            this.save();
        }
    }
};

/**
 * Assignments Controller
 * Handles the logic and interactions for the assignments page
 */
class AssignmentsController {
    constructor() {
        this.currentAssignment = null;
        this.currentUser = null;
        this.userRole = null;
        this.init();
    }

    /**
     * Initialize the controller and set up event listeners
     */
    init() {
        console.log('Assignments Controller initialized');
        // Load submissions data
        submissionsStore.load();
        // Get current user from session (simulated)
        this.getCurrentUser();
        // Set up modal if it exists
        this.setupModal();
        // Setup role-based UI
        this.setupRoleBasedUI();
    }

    /**
     * Get current user from session storage (simulated)
     */
    getCurrentUser() {
        // In a real app, this would come from session/authentication
        const userData = sessionStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.userRole = this.currentUser.role;
        }
        console.log('Current user:', this.currentUser);
    }

    /**
     * Set up the submission modal
     */
    setupModal() {
        // Modal will be initialized when opened
    }

    /**
     * Navigate back to appropriate dashboard based on role
     */
    goBack() {
        console.log('Going back to dashboard');
        if (this.userRole === 'professor') {
            window.location.href = '../professors/professor-dashboard.html';
        } else if (this.userRole === 'admin') {
            window.location.href = '../shared/register.html'; // Admin dashboard not implemented, go to login
        } else {
            window.location.href = '../students/student-dashboard.html';
        }
    }

    /**
     * Open submission modal for the selected assignment
     * @param {string} assignmentName - Name of the assignment
     */
    openSubmissionModal(assignmentName) {
        this.currentAssignment = assignmentName;
        console.log(`Opening submission modal for: ${assignmentName}`);

        // Show the modal
        const modal = new bootstrap.Modal(document.getElementById('submissionModal'));
        modal.show();

        // Update modal title
        document.getElementById('modalTitle').textContent = `Submit ${assignmentName}`;

        // Clear previous data
        document.getElementById('assignmentFile').value = '';
        document.getElementById('submissionComments').value = '';
    }

    /**
     * Handle assignment submission
     */
    submitAssignment() {
        const fileInput = document.getElementById('assignmentFile');
        const comments = document.getElementById('submissionComments').value.trim();

        // Basic validation
        if (!fileInput.files || fileInput.files.length === 0) {
            alert('Please select a file to submit.');
            return;
        }

        if (!this.currentUser) {
            alert('User session not found. Please log in again.');
            return;
        }

        const file = fileInput.files[0];
        console.log(`Submitting assignment: ${this.currentAssignment}`);
        console.log(`File: ${file.name}, Size: ${file.size} bytes`);
        console.log(`Comments: ${comments || 'None'}`);

        // Store the submission
        submissionsStore.addSubmission(
            this.currentAssignment,
            this.currentUser.email,
            file.name,
            file.size,
            comments,
            new Date().toISOString()
        );

        // Update the UI to show submitted status immediately
        this.updateAssignmentStatus(this.currentAssignment, 'Submitted');

        // Close the modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('submissionModal'));
        modal.hide();

        // Show success message after modal closes
        setTimeout(() => {
            alert(`Your assignment has been submitted successfully!\n\nAssignment: ${this.currentAssignment}\nFile: ${file.name}\nComments: ${comments || 'None'}`);
        }, 300);
    }

    /**
     * Update assignment status in the UI
     * @param {string} assignmentName - Name of the assignment
     * @param {string} status - New status
     */
    updateAssignmentStatus(assignmentName, status) {
        // Find the assignment card and update status
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const title = card.querySelector('.card-title');
            if (title && title.textContent === assignmentName) {
                const statusElement = card.querySelector('.card-text');
                if (statusElement) {
                    const dueDate = statusElement.textContent.split(' - ')[0];
                    statusElement.textContent = `${dueDate} - Status: ${status}`;
                }

                // Update submit button
                const submitBtn = card.querySelector('.btn-primary');
                if (submitBtn && status === 'Submitted') {
                    submitBtn.textContent = 'Submitted';
                    submitBtn.className = 'btn btn-success';
                    submitBtn.disabled = true;
                }
            }
        });
    }

    /**
     * View feedback for an assignment
     * @param {string} assignmentName - Name of the assignment
     */
    viewFeedback(assignmentName) {
        console.log(`Viewing feedback for: ${assignmentName}`);

        if (!this.currentUser) {
            alert('User session not found. Please log in again.');
            return;
        }

        const submissions = submissionsStore.getSubmissions(assignmentName);
        const userSubmission = submissions[this.currentUser.email];

        if (!userSubmission) {
            alert(`No submission found for ${assignmentName}. Please submit your assignment first.`);
            return;
        }

        let message = `Feedback for ${assignmentName}:\n\n`;
        message += `File: ${userSubmission.fileName}\n`;
        message += `Submitted: ${new Date(userSubmission.timestamp).toLocaleDateString()}\n`;
        message += `Status: ${userSubmission.status}\n`;

        if (userSubmission.comments) {
            message += `Your Comments: ${userSubmission.comments}\n`;
        }

        if (userSubmission.feedback) {
            message += `\nProfessor Feedback: ${userSubmission.feedback}\n`;
        } else {
            message += '\nProfessor Feedback: Not yet provided\n';
        }

        if (userSubmission.grade) {
            message += `Grade: ${userSubmission.grade}\n`;
        } else {
            message += 'Grade: Not yet assigned\n';
        }

        alert(message);
    }

    /**
     * View submitted files for an assignment
     * @param {string} assignmentName - Name of the assignment
     */
    viewSubmittedFiles(assignmentName) {
        console.log(`Viewing submitted files for: ${assignmentName}`);

        if (!this.currentUser) {
            alert('User session not found. Please log in again.');
            return;
        }

        // Mock submitted files - in real app, this would come from server
        const mockFiles = [
            { name: 'assignment1.pdf', size: '2.3 MB', type: 'PDF', date: '2025-01-15' },
            { name: 'project_report.docx', size: '1.8 MB', type: 'Word Document', date: '2025-01-20' }
        ];

        if (mockFiles.length > 0) {
            let message = `Submitted files for ${assignmentName}:\n\n`;
            mockFiles.forEach(file => {
                message += `📄 ${file.name}\n`;
                message += `   Size: ${file.size}\n`;
                message += `   Type: ${file.type}\n`;
                message += `   Submitted: ${file.date}\n\n`;
            });

            const viewFile = confirm(message + 'Would you like to download these files?');
            if (viewFile) {
                mockFiles.forEach(file => {
                    this.downloadFile(file.name);
                });
            }
        } else {
            alert(`No files submitted for ${assignmentName}.`);
        }
    }

    /**
     * Download a file (mock implementation)
     * @param {string} fileName - Name of the file to download
     */
    downloadFile(fileName) {
        // In a real application, this would trigger an actual download
        alert(`Downloading: ${fileName}\n\nIn a real application, this would start the file download from the server.`);
    }

    /**
     * Cancel submission and close modal
     */
    cancelSubmission() {
        console.log('Submission cancelled');
        // Modal will be closed by Bootstrap
    }

    /**
     * Set up role-based UI elements
     */
    setupRoleBasedUI() {
        if (!this.userRole) {
            console.warn('No user role found, defaulting to student view');
            this.userRole = 'student';
        }

        // Update page title and navigation
        this.updatePageForRole();

        // Setup different UI based on role
        if (this.userRole === 'professor') {
            this.setupProfessorView();
        } else if (this.userRole === 'admin') {
            this.setupAdminView();
        } else {
            this.setupStudentView();
        }
    }

    /**
     * Update page title and navigation based on role
     */
    updatePageForRole() {
        const titleElement = document.querySelector('h2');
        if (titleElement) {
            if (this.userRole === 'professor') {
                titleElement.textContent = 'Grade Assignments';
            } else if (this.userRole === 'admin') {
                titleElement.textContent = 'Assignment Management';
            } else {
                titleElement.textContent = 'Assignments';
            }
        }

        // Update back button destination
        const backBtn = document.querySelector('.btn-secondary');
        if (backBtn && backBtn.onclick && backBtn.onclick.toString().includes('goBack')) {
            if (this.userRole === 'professor') {
                backBtn.onclick = () => window.location.href = '../professors/professor-dashboard.html';
            } else if (this.userRole === 'admin') {
                backBtn.onclick = () => window.location.href = '../shared/register.html'; // Admin dashboard not implemented
            } else {
                backBtn.onclick = () => window.location.href = '../students/student-dashboard.html';
            }
        }
    }

    /**
     * Setup student view (default behavior)
     */
    setupStudentView() {
        console.log('Setting up student view');
        // Update assignment status based on submissions
        this.updateStudentSubmissionStatus();
    }

    /**
     * Setup professor grading view
     */
    setupProfessorView() {
        console.log('Setting up professor view');
        this.renderProfessorAssignmentView();
    }

    /**
     * Setup admin management view
     */
    setupAdminView() {
        console.log('Setting up admin view');
        this.renderAdminAssignmentView();
    }

    /**
     * Update student assignment status based on stored submissions
     */
    updateStudentSubmissionStatus() {
        if (!this.currentUser) return;

        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const title = card.querySelector('.card-title');
            if (title) {
                const assignmentName = title.textContent;
                const submissions = submissionsStore.getSubmissions(assignmentName);
                const userSubmission = submissions[this.currentUser.email];

                if (userSubmission) {
                    const statusElement = card.querySelector('.card-text');
                    if (statusElement) {
                        const dueDate = statusElement.textContent.split(' - ')[0];
                        const status = userSubmission.status === 'graded' ? 'Graded' : 'Submitted';
                        statusElement.textContent = `${dueDate} - Status: ${status}`;
                    }

                    // Update submit button
                    const submitBtn = card.querySelector('.btn-primary');
                    if (submitBtn) {
                        submitBtn.textContent = 'Submitted';
                        submitBtn.className = 'btn btn-success';
                        submitBtn.disabled = true;
                    }
                }
            }
        });
    }

    /**
     * Render professor view for grading assignments
     */
    renderProfessorAssignmentView() {
        const container = document.querySelector('.d-flex.flex-column');
        if (!container) return;

        // Clear existing content
        container.innerHTML = '';

        // Get all assignments and their submissions
        const assignments = ['Math Homework 1', 'Science Project', 'English Essay'];

        assignments.forEach(assignmentName => {
            const submissions = submissionsStore.getSubmissions(assignmentName);
            const submissionCount = Object.keys(submissions).length;

            const card = document.createElement('div');
            card.className = 'card';
            card.style.width = '700px';
            card.style.margin = '0 auto 1rem auto';
            card.innerHTML = `
                <div class="card-body d-flex align-items-center justify-content-between">
                    <div>
                        <h5 class="card-title">${assignmentName}</h5>
                        <p class="card-text mb-0">Submissions: ${submissionCount}</p>
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary" onclick="window.assignmentsController.viewSubmissions('${assignmentName}')">View Submissions</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    /**
     * Render admin view for managing all assignments
     */
    renderAdminAssignmentView() {
        const container = document.querySelector('.d-flex.flex-column');
        if (!container) return;

        // Clear existing content
        container.innerHTML = '';

        // Admin can see all submissions across all assignments
        const assignments = ['Math Homework 1', 'Science Project', 'English Essay'];
        let totalSubmissions = 0;

        assignments.forEach(assignmentName => {
            const submissions = submissionsStore.getSubmissions(assignmentName);
            totalSubmissions += Object.keys(submissions).length;
        });

        const card = document.createElement('div');
        card.className = 'card';
        card.style.width = '700px';
        card.style.margin = '0 auto 1rem auto';
        card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">Assignment System Overview</h5>
                <p class="card-text">Total assignments: ${assignments.length}</p>
                <p class="card-text">Total submissions: ${totalSubmissions}</p>
                <div class="d-flex gap-2 mt-3">
                    <button class="btn btn-primary" onclick="window.assignmentsController.viewAllSubmissions()">View All Submissions</button>
                    <button class="btn btn-warning" onclick="window.assignmentsController.clearAllData()">Clear All Data</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    }

    /**
     * View submissions for a specific assignment (professor)
     */
    viewSubmissions(assignmentName) {
        console.log(`Viewing submissions for: ${assignmentName}`);
        const submissions = submissionsStore.getSubmissions(assignmentName);

        if (Object.keys(submissions).length === 0) {
            alert(`No submissions found for ${assignmentName}`);
            return;
        }

        let message = `Submissions for ${assignmentName}:\n\n`;
        Object.entries(submissions).forEach(([email, submission]) => {
            message += `Student: ${email}\n`;
            message += `File: ${submission.fileName}\n`;
            message += `Status: ${submission.status}\n`;
            message += `Submitted: ${new Date(submission.timestamp).toLocaleDateString()}\n`;
            if (submission.comments) {
                message += `Comments: ${submission.comments}\n`;
            }
            message += '\n';
        });

        const grade = confirm(message + 'Would you like to provide feedback for these submissions?');
        if (grade) {
            this.openGradingModal(assignmentName, submissions);
        }
    }

    /**
     * View all submissions (admin)
     */
    viewAllSubmissions() {
        console.log('Viewing all submissions');
        let message = 'All Submissions:\n\n';
        let hasSubmissions = false;

        const assignments = ['Math Homework 1', 'Science Project', 'English Essay'];
        assignments.forEach(assignmentName => {
            const submissions = submissionsStore.getSubmissions(assignmentName);
            if (Object.keys(submissions).length > 0) {
                hasSubmissions = true;
                message += `=== ${assignmentName} ===\n`;
                Object.entries(submissions).forEach(([email, submission]) => {
                    message += `Student: ${email} | File: ${submission.fileName} | Status: ${submission.status}\n`;
                });
                message += '\n';
            }
        });

        if (!hasSubmissions) {
            message = 'No submissions found in the system.';
        }

        alert(message);
    }

    /**
     * Clear all submission data (admin only)
     */
    clearAllData() {
        if (this.userRole !== 'admin') {
            alert('Access denied: Admin privileges required.');
            return;
        }

        if (confirm('Are you sure you want to clear ALL submission data? This cannot be undone.')) {
            submissionsStore.data = {};
            submissionsStore.save();
            alert('All submission data has been cleared.');
            this.setupRoleBasedUI(); // Refresh UI
        }
    }

    /**
     * Open grading modal for professor feedback
     */
    openGradingModal(assignmentName, submissions) {
        // Create a simple grading interface
        let message = `Grade submissions for ${assignmentName}:\n\n`;

        Object.entries(submissions).forEach(([email, submission]) => {
            const feedback = prompt(`Enter feedback for ${email} (${submission.fileName}):`);
            const grade = prompt(`Enter grade for ${email} (e.g., A, B+, 95/100):`);

            if (feedback !== null && grade !== null) {
                submissionsStore.updateFeedback(assignmentName, email, feedback, grade);
                message += `${email}: Feedback provided\n`;
            }
        });

        alert(message);
    }
}

// Initialize the controller when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.assignmentsController = new AssignmentsController();
});
