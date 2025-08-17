document.addEventListener('DOMContentLoaded', function() {
    // Fetch products from API
    fetchProducts();
    
    // Initialize event listeners
    initEventListeners();
});

// Mock API URL - Replace with your actual API endpoint
const API_URL = 'https://api.example.com/products';

async function fetchProducts() {
    try {
        // Show loading state
        document.getElementById('productsGrid').innerHTML = `
            <div class="loader">
                <div class="spinner"></div>
                <p>Loading our premium bulbs...</p>
            </div>
        `;
        
        // In a real app, you would use:
        // const response = await fetch(API_URL);
        // const products = await response.json();
        
        // Mock data for demonstration
        const products = [
            {
                id: 1,
                title: "Pro LED",
                price: 199,
                rating: 5,
                reviews: 42,
                description: "Ultra-bright 15W LED with 50,000hr lifespan. Perfect for home and office use with energy saving technology.",
                category: "led",
                images: [
                    "https://images.unsplash.com/photo-1532007271951-c487760934ae?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVkJTIwYnVsYnxlbnwwfHwwfHx8MA%3D%3D",
                    "https://m.media-amazon.com/images/I/410boaQ+iIL._AC_UF350,350_QL80_.jpg",
                    "https://m.media-amazon.com/images/I/61M6XZJvwsL._AC_UF894,1000_QL80_.jpg"
                ],
                specs: [
                    { name: "Wattage", value: "15W (100W equivalent)" },
                    { name: "Lumens", value: "1600 lm" },
                    { name: "Color Temperature", value: "2700K (Warm White)" },
                    { name: "Base Type", value: "E26" },
                    { name: "Dimmable", value: "Yes" },
                    { name: "Lifespan", value: "50,000 hours" }
                ],
                reviews: [
                    {
                        author: "John D.",
                        rating: 5,
                        date: "2023-05-15",
                        comment: "These bulbs are amazing! Super bright and the color is perfect for my living room."
                    },
                    {
                        author: "Sarah M.",
                        rating: 4,
                        date: "2023-04-22",
                        comment: "Great bulbs, but a bit pricey. The quality is excellent though."
                    }
                ]
            },
            
        ];
        
        renderProducts(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        document.getElementById('productsGrid').innerHTML = `
            <div class="error-message">
                <p>Failed to load products. Please try again later.</p>
                <button class="btn retry-btn">Retry</button>
            </div>
        `;
        
        document.querySelector('.retry-btn').addEventListener('click', fetchProducts);
    }
}

function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card animate__animated animate__fadeInUp';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">Rs.${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <div class="product-actions">
                    <button class="btn view-details-btn" data-id="${product.id}">View Details</button>
                    <button class="wishlist-btn"><i class="bi bi-heart"></i></button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to view details buttons
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            openProductModal(productId);
        });
    });
    
    // Add event listeners to wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
}

function openProductModal(productId) {
    // In a real app, you would fetch the specific product details
    // For demo, we'll use mock data
    const mockProduct = {
        id: 1,
        title: "Pro LED",
        price: 199.00,
        rating: 5,
        reviews: 42,
        description: "Ultra-bright 15W LED with 50,000hr lifespan. Perfect for home and office use with energy saving technology.",
        category: "led",
        images: [
            "https://images.unsplash.com/photo-1532007271951-c487760934ae?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVkJTIwYnVsYnxlbnwwfHwwfHx8MA%3D%3D",
            "https://m.media-amazon.com/images/I/410boaQ+iIL._AC_UF350,350_QL80_.jpg",
            "https://m.media-amazon.com/images/I/61M6XZJvwsL._AC_UF894,1000_QL80_.jpg"
        ],
        specs: [
            { name: "Wattage", value: "15W (100W equivalent)" },
            { name: "Lumens", value: "1600 lm" },
            { name: "Color Temperature", value: "2700K (Warm White)" },
            { name: "Base Type", value: "E26" },
            { name: "Dimmable", value: "Yes" },
            { name: "Lifespan", value: "50,000 hours" }
        ],
        reviews: [
            {
                author: "John D.",
                rating: 5,
                date: "2023-05-15",
                comment: "These bulbs are amazing! Super bright and the color is perfect for my living room."
            },
            {
                author: "Sarah M.",
                rating: 4,
                date: "2023-04-22",
                comment: "Great bulbs, but a bit pricey. The quality is excellent though."
            }
        ]
    };
    
    // Populate modal with product data
    document.getElementById('modalProductTitle').textContent = mockProduct.title;
    document.getElementById('modalProductPrice').textContent = `Rs.${mockProduct.price.toFixed(2)}`;
    document.getElementById('modalProductDescription').textContent = mockProduct.description;
    document.getElementById('modalProductRating').innerHTML = '★'.repeat(mockProduct.rating) + '☆'.repeat(5 - mockProduct.rating);
    document.getElementById('modalReviewCount').textContent = `(${mockProduct.reviews} reviews)`;
    
    // Set main image
    document.getElementById('modalMainImage').src = mockProduct.images[0];
    
    // Create thumbnails
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    thumbnailContainer.innerHTML = '';
    mockProduct.images.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail' + (index === 0 ? ' active' : '');
        thumbnail.innerHTML = `<img src="${image}" alt="Thumbnail ${index + 1}">`;
        thumbnail.addEventListener('click', function() {
            document.getElementById('modalMainImage').src = image;
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
        thumbnailContainer.appendChild(thumbnail);
    });
    
    // Populate specifications
    const specsList = document.getElementById('modalProductSpecs');
    specsList.innerHTML = '';
    mockProduct.specs.forEach(spec => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${spec.name}:</span> ${spec.value}`;
        specsList.appendChild(li);
    });
    
    // Populate reviews
    const reviewsContainer = document.getElementById('reviewsContainer');
    reviewsContainer.innerHTML = '';
    mockProduct.reviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'review';
        reviewDiv.innerHTML = `
            <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
            <p class="review-comment">${review.comment}</p>
        `;
        reviewsContainer.appendChild(reviewDiv);
    });
    
    // Set up quantity controls
    const quantityInput = document.getElementById('quantity');
    document.querySelector('.quantity-btn.minus').addEventListener('click', function() {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });
    document.querySelector('.quantity-btn.plus').addEventListener('click', function() {
        quantityInput.value = parseInt(quantityInput.value) + 1;
    });
    
    // Set up add to cart button
    document.querySelector('.add-to-cart-btn').addEventListener('click', function() {
        addToCart(mockProduct, parseInt(quantityInput.value));
    });
    
    // Set up buy now button
    document.querySelector('.buy-now-btn').addEventListener('click', function() {
        addToCart(mockProduct, parseInt(quantityInput.value));
        // In a real app, you would redirect to checkout
        alert('Proceeding to checkout');
    });
    
    // Set up like button
    const likeBtn = document.querySelector('.like-btn');
    likeBtn.addEventListener('click', function() {
        this.classList.toggle('active');
    });
    
    // Set up review stars
    document.querySelectorAll('.stars i').forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            const stars = document.querySelectorAll('.stars i');
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
    
    // Set up submit review button
    document.querySelector('.submit-review').addEventListener('click', function() {
        alert('Review submitted! Thank you for your feedback.');
    });
    
    // Open modal
    document.getElementById('productModal').style.display = 'block';
}

function addToCart(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0],
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${quantity} ${product.title} added to cart!`);
}

function initEventListeners() {
    // Close modal when clicking X
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('productModal').style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === document.getElementById('productModal')) {
            document.getElementById('productModal').style.display = 'none';
        }
    });
    
    // Filter products
    document.getElementById('categoryFilter').addEventListener('change', function() {
        // In a real app, you would filter the products
        console.log('Filter by category:', this.value);
    });
    
    document.getElementById('priceFilter').addEventListener('change', function() {
        // In a real app, you would filter the products
        console.log('Filter by price:', this.value);
    });
    
    document.getElementById('sortBy').addEventListener('change', function() {
        // In a real app, you would sort the products
        console.log('Sort by:', this.value);
    });
}