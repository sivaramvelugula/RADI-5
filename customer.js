document.addEventListener('DOMContentLoaded', function() {
    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            
            if (this.classList.contains('active')) {
                answer.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.classList.remove('active');
                answer.style.maxHeight = '0';
            }
            
            // Toggle icon
            const icon = this.querySelector('i');
            icon.classList.toggle('bi-chevron-down');
            icon.classList.toggle('bi-chevron-up');
        });
    });
    
    // Support search functionality
    const searchInput = document.querySelector('.search-support input');
    const searchButton = document.querySelector('.search-support button');
    
    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            // In a real app, you would search your knowledge base
            alert(`Searching for: "${query}"`);
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });
    
    // Start chat button
    document.querySelector('.start-chat').addEventListener('click', function() {
        // In a real app, you would open a chat widget
        alert('Live chat is currently unavailable. Please try again later or contact us via email.');
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (name && email && subject && message) {
            // In a real app, you would send this to your backend
            alert(`Thank you for your message, ${name}! We'll get back to you soon at ${email}.`);
            contactForm.reset();
        } else {
            alert('Please fill in all fields');
        }
    });
});