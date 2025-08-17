document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle
    const togglePassword = document.getElementById('togglePassword');
    const password = document.getElementById('password');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    togglePassword.addEventListener('click', function() {
        const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
        password.setAttribute('type', type);
        this.classList.toggle('bi-eye');
        this.classList.toggle('bi-eye-slash');
    });
    
    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPassword.setAttribute('type', type);
        this.classList.toggle('bi-eye');
        this.classList.toggle('bi-eye-slash');
    });
    
    // Close button functionality
    const closeBtn = document.getElementById('closeBtn');
    closeBtn.addEventListener('click', function() {
        window.location.href = 'radi5main.html'; // Change to your home page
    });
    
    // Form validation
    const signupForm = document.getElementById('signupForm');
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const passwordVal = password.value;
        const confirmPasswordVal = confirmPassword.value;
        
        // Simple validation
        if (passwordVal !== confirmPasswordVal) {
            alert('Passwords do not match!');
            return;
        }
        
        if (passwordVal.length < 8) {
            alert('Password must be at least 8 characters long!');
            return;
        }
        
        // Here you would typically send the data to your server
        console.log('Signup data:', { fullName, email, password: passwordVal });
        
        // Simulate successful signup
        alert('Account created successfully! Redirecting to login...');
        window.location.href = 'file:///C:/Users/sivar/OneDrive/Documents/html%20folder/html/MST%20Project/radi5login.html#'; // Change to your login page
    });
    
    // Check if remember me was checked previously
    const rememberMe = document.getElementById('rememberMe');
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        rememberMe.checked = true;
    }
    
    // Handle remember me checkbox
    rememberMe.addEventListener('change', function() {
        if (this.checked) {
            localStorage.setItem('rememberedEmail', document.getElementById('email').value);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
    });
});