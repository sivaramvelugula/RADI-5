// Scroll-triggered modal with animation
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-modal');
    
    // Show modal when user scrolls down 300px
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300 && !sessionStorage.getItem('modalShown')) {
            showModal();
        }
    });
    
    // Close modal when clicking X
    closeBtn.addEventListener('click', function() {
        hideModal();
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            hideModal();
        }
    });
    
    function showModal() {
        modal.style.display = 'block';
        document.querySelector('.modal-content').classList.add('animate__fadeInUp');
        sessionStorage.setItem('modalShown', 'true');
    }
    
    function hideModal() {
        modal.style.display = 'none';
        document.querySelector('.modal-content').classList.remove('animate__fadeInUp');
    }
    
    // Optional: Show modal after 30 seconds if user hasn't scrolled
    setTimeout(function() {
        if (!sessionStorage.getItem('modalShown') && window.scrollY < 300) {
            showModal();
        }
    }, 30000);
});
// Check and display user info on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        updateNavbar(currentUser.fullName);
    }
});

function updateNavbar(userName) {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let userInfo = navbar.querySelector('.user-info');
    if (!userInfo) {
        userInfo = document.createElement('div');
        userInfo.className = 'user-info';
        
        // Add it to the navbar (adjust based on your navbar structure)
        const menu = document.querySelector('.menu');
        if (menu) {
            menu.parentNode.insertBefore(userInfo, menu.nextSibling);
        } else {
            navbar.appendChild(userInfo);
        }
    }
    
    userInfo.innerHTML = `
        <span>Welcome, ${userName}</span>
        <button id="logoutBtn">Logout</button>
    `;
    
    document.getElementById('logoutBtn').addEventListener('click', function() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
}