document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const loginPassword = document.getElementById('loginPassword');
    
    toggleLoginPassword.addEventListener('click', function() {
        const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        loginPassword.setAttribute('type', type);
        this.classList.toggle('bi-eye');
        this.classList.toggle('bi-eye-slash');
    });
    
    // Close button functionality
    const closeBtn = document.getElementById('closeBtn');
    closeBtn.addEventListener('click', function() {
        window.location.href = 'radi5main.html'; // Change to your home page
    });
    
    // Form validation and login
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = loginPassword.value;
        const rememberMe = document.getElementById('loginRemember').checked;
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Find user
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store current user in session
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            
            // Remember email if checked
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            
            // Update navbar with user's name
            updateNavbar(user.fullName);
            
            // Redirect to shop page
            window.location.href = 'radi5shop.html'; // Change to your shop page
        } else {
            alert('Invalid email or password!');
        }
    });
    
    // Check if email was remembered
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('loginRemember').checked = true;
    }
    
    // Function to update navbar (should be included in your main JS file)
    function updateNavbar(userName) {
        // Check if navbar exists
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        // Create or update user info in navbar
        let userInfo = navbar.querySelector('.user-info');
        if (!userInfo) {
            userInfo = document.createElement('div');
            userInfo.className = 'user-info';
            navbar.appendChild(userInfo);
        }
        
        userInfo.innerHTML = `
            <span>Welcome, ${userName}</span>
            <button id="logoutBtn">Logout</button>
        `;
        
        // Add logout functionality
        document.getElementById('logoutBtn').addEventListener('click', function() {
            sessionStorage.removeItem('currentUser');
            window.location.href = 'radi5main.html';
        });
    }
    
    // Check if user is already logged in when page loads
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        updateNavbar(currentUser.fullName);
    }
});