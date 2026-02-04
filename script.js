document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const messageDiv = document.getElementById('message');
    
    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle eye icon
        const eyeIcon = this.querySelector('i');
        if (type === 'text') {
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        } else {
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
        }
    });
    
    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Simple validation
        if (!username || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        // For demo purposes - in real application, this would connect to a server
        // Check for demo credentials
        const demoCredentials = [
            { username: 'student123', password: 'school2023' },
            { username: 'john.doe@school.edu', password: 'password123' },
            { username: 'admin', password: 'admin' }
        ];
        
        const isValid = demoCredentials.some(cred => 
            (cred.username === username || cred.username === username.toLowerCase()) && 
            cred.password === password
        );
        
        if (isValid) {
            showMessage('Login successful! Redirecting to dashboard...', 'success');
            
            // Simulate redirect (in real app, this would be actual page navigation)
            setTimeout(() => {
                alert(`Welcome, ${username}! In a real application, you would be redirected to the dashboard.`);
                // Reset form
                loginForm.reset();
                hideMessage();
            }, 2000);
        } else {
            showMessage('Invalid credentials. Please try again.', 'error');
        }
    });
    
    // Demo login buttons (for quick testing)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const isGoogle = this.classList.contains('google');
            const service = isGoogle ? 'Google' : 'Microsoft';
            
            showMessage(`Redirecting to ${service} authentication...`, 'success');
            
            setTimeout(() => {
                alert(`In a real application, this would redirect to ${service} OAuth login.`);
                hideMessage();
            }, 1500);
        });
    });
    
    // Forgot password link
    document.querySelector('.forgot-link').addEventListener('click', function(e) {
        e.preventDefault();
        const email = prompt('Please enter your email to reset password:');
        if (email) {
            showMessage(`Password reset instructions sent to ${email}`, 'success');
            setTimeout(hideMessage, 3000);
        }
    });
    
    // Activate account link
    document.querySelector('.signup-link a').addEventListener('click', function(e) {
        e.preventDefault();
        alert('Account activation page would open here.');
    });
    
    // Helper function to show messages
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = 'message ' + type;
        messageDiv.style.display = 'block';
    }
    
    // Helper function to hide messages
    function hideMessage() {
        messageDiv.style.display = 'none';
    }
    
    // Auto-fill demo credentials for testing (optional)
    document.getElementById('username').addEventListener('dblclick', function() {
        this.value = 'student123';
        document.getElementById('password').value = 'school2023';
        showMessage('Demo credentials loaded. Click login to continue.', 'success');
        setTimeout(hideMessage, 2000);
    });
});