// Auth Module
const Auth = {
    init: function() {
        this.checkLoginStatus();
        this.setupEventListeners();
    },
    
    checkLoginStatus: function() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            this.updateUI(currentUser);
        }
    },
    
    setupEventListeners: function() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
            
            // Password toggle
            document.getElementById('togglePassword')?.addEventListener('click', function() {
                const passwordInput = document.getElementById('loginPassword');
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                this.classList.toggle('bi-eye-slash');
                this.classList.toggle('bi-eye');
            });
            
            // Check for remembered email
            const rememberedEmail = localStorage.getItem('rememberedEmail');
            if (rememberedEmail) {
                document.getElementById('loginEmail').value = rememberedEmail;
                document.getElementById('rememberMe').checked = true;
            }
        }
        
        // Signup form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
            
            // Password toggles
            ['togglePassword', 'toggleConfirmPassword'].forEach(id => {
                document.getElementById(id)?.addEventListener('click', function() {
                    const inputId = id === 'togglePassword' ? 'password' : 'confirmPassword';
                    const input = document.getElementById(inputId);
                    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                    input.setAttribute('type', type);
                    this.classList.toggle('bi-eye-slash');
                    this.classList.toggle('bi-eye');
                });
            });
        }
        
        // Logout button
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.handleLogout());
    },
    
    handleLogin: function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe')?.checked;
        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            
            this.updateUI(user);
            window.location.href = 'radi5main.html';
        } else {
            alert('Invalid email or password');
        }
    },
    
    handleSignup: function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (password.length < 8) {
            alert('Password must be at least 8 characters!');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        if (users.some(user => user.email === email)) {
            alert('Email already registered!');
            return;
        }
        
        const newUser = {
            id: Date.now().toString(),
            fullName,
            email,
            password,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        this.updateUI(newUser);
        window.location.href = 'radi5main.html';
    },
    
    handleLogout: function() {
        localStorage.removeItem('currentUser');
        document.getElementById('userSection').classList.remove('logged-in');
        document.getElementById('loginLink').style.display = 'block';
        document.getElementById('userGreeting').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'none';
        window.location.href = 'radi5main.html';
    },
    
    updateUI: function(user) {
        const userSection = document.getElementById('userSection');
        if (userSection) {
            userSection.classList.add('logged-in');
            document.getElementById('userGreeting').textContent = user.fullName.split(' ')[0];
        }
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    Auth.init();
});