document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    initEventListeners();
});

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    const cartStatusMessage = document.getElementById('cartStatusMessage');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="bi bi-cart-x"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet</p>
                <a href="file:///C:/Users/sivar/OneDrive/Documents/html%20folder/html/MST%20Project/shop.html" class="btn">Continue Shopping</a>
            </div>
        `;
        cartStatusMessage.textContent = '';
    } else {
        cartItemsContainer.innerHTML = '';
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.title}</h3>
                    <div class="cart-item-price">Rs.${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <input type="number" value="${item.quantity}" min="1" class="quantity-input" data-id="${item.id}">
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <div class="cart-item-remove" data-id="${item.id}">Remove</div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartStatusMessage.textContent = `You have ${cart.length} item(s) in your cart`;
    }
    
    updateCartSummary();
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    const shipping = subtotal > 500.00 ? 0 : 49.00;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `Rs.${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `Rs.${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `Rs.${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `Rs.${total.toFixed(2)}`;
}

function initEventListeners() {
    // Quantity controls
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('quantity-btn')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            const cart = JSON.parse(localStorage.getItem('cart'));
            const item = cart.find(item => item.id === itemId);
            
            if (e.target.classList.contains('minus')) {
                if (item.quantity > 1) {
                    item.quantity--;
                }
            } else if (e.target.classList.contains('plus')) {
                item.quantity++;
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCartItems();
        }
        
        // Remove item
        if (e.target.classList.contains('cart-item-remove')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            let cart = JSON.parse(localStorage.getItem('cart'));
            
            cart = cart.filter(item => item.id !== itemId);
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCartItems();
        }
    });
    
    // Manual quantity input
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            const newQuantity = parseInt(e.target.value);
            
            if (newQuantity > 0) {
                const cart = JSON.parse(localStorage.getItem('cart'));
                const item = cart.find(item => item.id === itemId);
                item.quantity = newQuantity;
                
                localStorage.setItem('cart', JSON.stringify(cart));
                loadCartItems();
            } else {
                e.target.value = 1;
            }
        }
    });
    
    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        if (cart.length === 0) {
            alert('Your cart is empty. Please add items before checkout.');
            return;
        }
        
        // Check if user is logged in (in a real app, you would check authentication)
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        
        if (!isLoggedIn) {
            if (confirm('You need to login to proceed to checkout. Would you like to login now?')) {
                // In a real app, redirect to login page
                window.location.href = 'login.html';
            }
            return;
        }
        
        openCheckoutModal();
    });
    
    // Apply coupon
    document.querySelector('.apply-coupon').addEventListener('click', function() {
        alert('Coupon applied!');
    });
}

function openCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.style.display = 'block';
    
    // Initialize checkout steps
    const steps = document.querySelectorAll('.step');
    const stepContents = document.querySelectorAll('.step-content');
    
    // Show first step by default
    steps[0].classList.add('active');
    stepContents[0].classList.remove('hidden');
    
    // Next step button
    document.querySelector('.next-step').addEventListener('click', function() {
        // Validate shipping form
        const shippingForm = document.getElementById('shippingForm');
        const inputs = shippingForm.querySelectorAll('input, select');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value) {
                input.style.borderColor = 'red';
                isValid = false;
            } else {
                input.style.borderColor = '#ddd';
            }
        });
        
        if (isValid) {
            steps[0].classList.remove('active');
            steps[1].classList.add('active');
            stepContents[0].classList.add('hidden');
            stepContents[1].classList.remove('hidden');
        }
    });
    
    // Back button
    document.querySelector('.back-step').addEventListener('click', function() {
        steps[1].classList.remove('active');
        steps[0].classList.add('active');
        stepContents[1].classList.add('hidden');
        stepContents[0].classList.remove('hidden');
    });
    
    // Complete order
    document.getElementById('paymentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate payment form
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !expiry || !cvv || !cardName) {
            alert('Please fill in all payment details');
            return;
        }
        
        // Process order (in a real app, you would send to payment processor)
        processOrder();
    });
    
    // Close modal
    document.querySelector('.close-modal').addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function processOrder() {
    // Generate random order number
    const orderNumber = 'RADI-' + Math.floor(Math.random() * 1000000);
    
    // Get shipping info
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    
    // Get cart items
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Move to confirmation step
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    document.getElementById('step2Content').classList.add('hidden');
    document.getElementById('step3Content').classList.remove('hidden');
    
    // Display order confirmation
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('confirmationEmail').textContent = email;
    
    // Create order summary
    const orderSummary = document.getElementById('finalOrderSummary');
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'order-item';
        itemDiv.innerHTML = `
            <div class="order-item-name">${item.title} x ${item.quantity}</div>
            <div class="order-item-price">Rs.${(item.price * item.quantity).toFixed(2)}</div>
        `;
        orderSummary.appendChild(itemDiv);
    });
    
    // Add totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500.00 ? 0 : 49.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const totalsDiv = document.createElement('div');
    totalsDiv.className = 'order-totals';
    totalsDiv.innerHTML = `
        <div class="order-total-row">
            <span>Subtotal:</span>
            <span>Rs.${subtotal.toFixed(2)}</span>
        </div>
        <div class="order-total-row">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : `Rs.${shipping.toFixed(2)}`}</span>
        </div>
        <div class="order-total-row">
            <span>Tax:</span>
            <span>Rs.${tax.toFixed(2)}</span>
        </div>
        <div class="order-total-row grand-total">
            <span>Total:</span>
            <span>Rs.${total.toFixed(2)}</span>
        </div>
    `;
    orderSummary.appendChild(totalsDiv);
    
    // Add shipping info
    const shippingDiv = document.createElement('div');
    shippingDiv.className = 'order-shipping';
    shippingDiv.innerHTML = `
        <h4>Shipping to:</h4>
        <p>${fullName}</p>
        <p>${document.getElementById('address').value}</p>
        <p>${document.getElementById('city').value}, ${document.getElementById('country').value} ${document.getElementById('zip').value}</p>
    `;
    orderSummary.appendChild(shippingDiv);
    
    // Clear cart
    localStorage.removeItem('cart');
    
    // In a real app, you would send the order to your backend
    console.log('Order processed:', orderNumber);
}