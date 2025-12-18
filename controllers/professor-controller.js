/**
 * Professor Controller
 * Handles professor-specific operations and data management
 */
class ProfessorController {
    constructor() {
        this.currentProfessor = null;
        this.classes = [];
        this.students = [];
        this.grades = [];
        this.init();
    }

    /**
     * Initialize the professor controller
     */
    init() {
        console.log('Professor Controller initialized');
        this.loadProfessorData();
        this.loadClasses();
        this.loadStudents();
        this.loadGrades();
        this.setupEventListeners();
    }

    /**
     * Load current professor data from session
     */
    loadProfessorData() {
        const userData = sessionStorage.getItem('currentUser');
        if (userData) {
            this.currentProfessor = JSON.parse(userData);
            console.log('Professor data loaded:', this.currentProfessor);
        }
    }

    /**
     * Load professor's classes
     */
    loadClasses() {
        // In a real application, this would come from an API
        // For now, using static data
        this.classes = [
            { id: 'bsc-cs-3-1', name: 'BSCS 3-1', subject: 'Computer Science', students: 25 },
            { id: 'bsc-cs-3-2', name: 'BSCS 3-2', subject: 'Computer Science', students: 28 },
            { id: 'bs-is-3-1', name: 'BSIS 3-1', subject: 'Information Systems', students: 22 },
            { id: 'bs-is-3-2', name: 'BSIS 3-2', subject: 'Information Systems', students: 26 },
            { id: 'bs-it-3-2', name: 'BSIT 3-2', subject: 'Information Technology', students: 30 },
            { id: 'bs-it-3-3', name: 'BSIT 3-3', subject: 'Information Technology', students: 24 },
            { id: 'bs-it-3-4', name: 'BSIT 3-4', subject: 'Information Technology', students: 27 },
            { id: 'btv-ted-3-1', name: 'BTVTED 3-1', subject: 'Technical Education', students: 20 }
        ];
        console.log('Classes loaded:', this.classes.length);
    }

    /**
     * Load students data
     */
    loadStudents() {
        // In a real application, this would come from an API
        this.students = [
            { email: 'Nikihagosojos@gmail.com', name: 'Niki Hagosojos', class: 'BSCS 3-1', status: 'active' },
            { email: 'Bryangelligo1@gmail.com', name: 'Bryan Gelligo', class: 'BSCS 3-2', status: 'active' }
        ];
        console.log('Students loaded:', this.students.length);
    }

    /**
     * Load grades data
     */
    loadGrades() {
        // In a real application, this would come from an API
        this.grades = [
            // Grades data would be stored here
        ];
        console.log('Grades loaded:', this.grades.length);
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // This would be called when the page loads
        console.log('Professor event listeners setup');
    }

    /**
     * Get students for a specific class
     * @param {string} classId - The class ID
     * @returns {Array} Array of students in the class
     */
    getStudentsForClass(classId) {
        return this.students.filter(student => student.class === classId);
    }

    /**
     * Get class information by ID
     * @param {string} classId - The class ID
     * @returns {Object|null} Class information or null if not found
     */
    getClassById(classId) {
        return this.classes.find(cls => cls.id === classId) || null;
    }

    /**
     * Get all classes for the current professor
     * @returns {Array} Array of classes
     */
    getProfessorClasses() {
        return this.classes;
    }

    /**
     * Get student grades for a specific assignment
     * @param {string} assignmentId - The assignment ID
     * @param {string} classId - The class ID
     * @returns {Array} Array of student grades
     */
    getAssignmentGrades(assignmentId, classId) {
        // In a real application, this would query the database
        // For now, return mock data
        const classStudents = this.getStudentsForClass(classId);
        return classStudents.map(student => ({
            studentId: student.email,
            studentName: student.name,
            grade: this.generateRandomGrade(),
            status: 'graded',
            submittedDate: new Date().toISOString(),
            feedback: this.generateRandomFeedback()
        }));
    }

    /**
     * Submit grade for a student
     * @param {string} studentId - The student ID
     * @param {string} assignmentId - The assignment ID
     * @param {string} grade - The grade
     * @param {string} feedback - The feedback
     * @returns {boolean} Success status
     */
    submitGrade(studentId, assignmentId, grade, feedback) {
        try {
            // In a real application, this would save to database
            const gradeData = {
                studentId,
                assignmentId,
                grade,
                feedback,
                submittedBy: this.currentProfessor.email,
                submittedDate: new Date().toISOString()
            };

            this.grades.push(gradeData);
            console.log('Grade submitted:', gradeData);
            return true;
        } catch (error) {
            console.error('Error submitting grade:', error);
            return false;
        }
    }

    /**
     * Get student statistics
     * @param {string} classId - The class ID
     * @returns {Object} Statistics object
     */
    getClassStatistics(classId) {
        const classStudents = this.getStudentsForClass(classId);
        const totalStudents = classStudents.length;

        // Mock statistics - in real app, this would be calculated from actual data
        return {
            totalStudents,
            gradedAssignments: Math.floor(Math.random() * 5) + 1,
            averageGrade: (Math.random() * 20 + 80).toFixed(1), // 80-100 range
            submissionRate: Math.floor(Math.random() * 20 + 80) // 80-100%
        };
    }

    /**
     * Export class data
     * @param {string} classId - The class ID
     * @param {string} format - Export format (csv, pdf, etc.)
     */
    exportClassData(classId, format = 'csv') {
        const classData = this.getClassById(classId);
        const students = this.getStudentsForClass(classId);
        const statistics = this.getClassStatistics(classId);

        // In a real application, this would generate and download the file
        console.log(`Exporting ${classData.name} data in ${format} format`);
        console.log('Class:', classData);
        console.log('Students:', students);
        console.log('Statistics:', statistics);

        // Mock download
        alert(`Class data for ${classData.name} exported successfully in ${format.toUpperCase()} format!`);
    }

    /**
     * Send notification to students
     * @param {string} classId - The class ID
     * @param {string} message - The notification message
     */
    sendNotification(classId, message) {
        const classData = this.getClassById(classId);
        const students = this.getStudentsForClass(classId);

        // In a real application, this would send actual notifications
        console.log(`Sending notification to ${students.length} students in ${classData.name}`);
        console.log('Message:', message);

        alert(`Notification sent to ${students.length} students in ${classData.name}`);
    }

    /**
     * Generate random grade for mock data
     * @returns {string} Random grade
     */
    generateRandomGrade() {
        const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
        return grades[Math.floor(Math.random() * grades.length)];
    }

    /**
     * Generate random feedback for mock data
     * @returns {string} Random feedback
     */
    generateRandomFeedback() {
        const feedbacks = [
            'Excellent work! Keep it up.',
            'Good job on this assignment.',
            'Well done, shows good understanding.',
            'Satisfactory work, room for improvement.',
            'Needs more attention to detail.',
            'Great effort and analysis.',
            'Solid work with good structure.',
            'Very thorough and well-researched.',
            'Good progress, keep improving.',
            'Outstanding performance!'
        ];
        return feedbacks[Math.floor(Math.random() * feedbacks.length)];
    }

    /**
     * Get professor dashboard statistics
     * @returns {Object} Dashboard statistics
     */
    getDashboardStats() {
        const totalClasses = this.classes.length;
        const totalStudents = this.students.length;
        const totalAssignments = 5; // Mock data
        const pendingGrades = Math.floor(Math.random() * 20) + 5;

        return {
            totalClasses,
            totalStudents,
            totalAssignments,
            pendingGrades,
            averageGrade: (Math.random() * 10 + 85).toFixed(1)
        };
    }

    /**
     * Logout professor
     */
    logout() {
        // Clear session data
        sessionStorage.removeItem('currentUser');
        this.currentProfessor = null;

        // Redirect to login page
        window.location.href = '../shared/register.html';
    }
}

// Create global instance
window.professorController = new ProfessorController();
