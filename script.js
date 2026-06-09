// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: 'Daster luna 1',
        color: 'hitam',
        size: ['small', 'medium', 'large'],
        price: 85000,
        originalPrice: 120000,
        image: 'daster smok.jpeg',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Minimalis+Hitam+1',
            'https://via.placeholder.com/400x400?text=Dater+Minimalis+Hitam+2',
            'https://via.placeholder.com/400x400?text=Dater+Minimalis+Hitam+3'
        ],
        description: 'Dompet dater minimalis warna hitam dengan desain yang elegan dan sederhana. Bahan rayon viscose premium yang soft dan tahan lama.',
        rating: 4.8,
        reviews: 156,
        badge: 'Bestseller',
        tieredPricing: {
            '1-2 pcs': 85000,
            '3-5 pcs': 75000,
            '6-10 pcs': 65000,
            '10+ pcs': 55000
        },
        reviews_data: [
            { name: 'Siti Nurhaliza', rating: 5, date: '2 hari lalu', text: 'Kualitasnya bagus banget! Bahannya lembut dan warnanya tidak cepat pudar. Recommended!' },
            { name: 'Rina Cahyani', rating: 5, date: '5 hari lalu', text: 'Sesuai ekspektasi, packaging rapi, pengiriman cepat. Terima kasih!' },
            { name: 'Dewi Lestari', rating: 4, date: '1 minggu lalu', text: 'Bagus, tapi perlu ukuran yang lebih besar.' }
        ]
    },
    {
        id: 2,
        name: 'Dater Ombre Gradient',
        color: 'merah',
        size: ['small', 'medium', 'large'],
        price: 95000,
        originalPrice: 130000,
        image: 'https://via.placeholder.com/400x400?text=Dater+Ombre+Gradient',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Ombre+Gradient+1',
            'https://via.placeholder.com/400x400?text=Dater+Ombre+Gradient+2',
            'https://via.placeholder.com/400x400?text=Dater+Ombre+Gradient+3'
        ],
        description: 'Dater dengan gradasi warna ombre yang eye-catching. Cocok untuk outfit kamu yang stylish dan modern.',
        rating: 4.7,
        reviews: 98,
        badge: 'New',
        tieredPricing: {
            '1-2 pcs': 95000,
            '3-5 pcs': 85000,
            '6-10 pcs': 75000,
            '10+ pcs': 65000
        },
        reviews_data: [
            { name: 'Tina Sari', rating: 5, date: '3 hari lalu', text: 'Warna gradasi sangat bagus! Berbeda dari yang lain.' },
            { name: 'Maya Putri', rating: 4, date: '1 minggu lalu', text: 'Lumayan, tapi warna sedikit berbeda dari foto.' }
        ]
    },
    {
        id: 3,
        name: 'Dater Polos Putih',
        color: 'putih',
        size: ['small', 'medium'],
        price: 75000,
        originalPrice: 110000,
        image: 'https://via.placeholder.com/400x400?text=Dater+Polos+Putih',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Polos+Putih+1',
            'https://via.placeholder.com/400x400?text=Dater+Polos+Putih+2',
            'https://via.placeholder.com/400x400?text=Dater+Polos+Putih+3'
        ],
        description: 'Dater polos putih yang clean dan versatile. Cocok dipasangkan dengan berbagai style outfit.',
        rating: 4.9,
        reviews: 203,
        badge: 'Bestseller',
        tieredPricing: {
            '1-2 pcs': 75000,
            '3-5 pcs': 65000,
            '6-10 pcs': 55000,
            '10+ pcs': 45000
        },
        reviews_data: [
            { name: 'Hana Wijaya', rating: 5, date: '1 hari lalu', text: 'Cantik! Putihnya tetap bersih meskipun sudah dipakai seminggu.' },
            { name: 'Lily Artista', rating: 5, date: '4 hari lalu', text: 'Sangat puas dengan pembelian ini. Kualitas premium!' }
        ]
    },
    {
        id: 4,
        name: 'Dater Biru Navy',
        color: 'biru',
        size: ['small', 'medium', 'large'],
        price: 85000,
        originalPrice: 120000,
        image: 'https://via.placeholder.com/400x400?text=Dater+Biru+Navy',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Biru+Navy+1',
            'https://via.placeholder.com/400x400?text=Dater+Biru+Navy+2',
            'https://via.placeholder.com/400x400?text=Dater+Biru+Navy+3'
        ],
        description: 'Dater warna biru navy yang profesional dan elegan. Cocok untuk berbagai kesempatan.',
        rating: 4.8,
        reviews: 142,
        badge: '',
        tieredPricing: {
            '1-2 pcs': 85000,
            '3-5 pcs': 75000,
            '6-10 pcs': 65000,
            '10+ pcs': 55000
        },
        reviews_data: [
            { name: 'Jeny Kompas', rating: 5, date: '2 hari lalu', text: 'Warna biru navy sangat cocok untuk kantor!' },
            { name: 'Sofia Rini', rating: 4, date: '5 hari lalu', text: 'Bagus dan tahan lama.' }
        ]
    },
    {
        id: 5,
        name: 'Dater Hijau Sage',
        color: 'hijau',
        size: ['medium', 'large'],
        price: 80000,
        originalPrice: 115000,
        image: 'https://via.placeholder.com/400x400?text=Dater+Hijau+Sage',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Hijau+Sage+1',
            'https://via.placeholder.com/400x400?text=Dater+Hijau+Sage+2',
            'https://via.placeholder.com/400x400?text=Dater+Hijau+Sage+3'
        ],
        description: 'Dater warna hijau sage yang trendy dan cocok untuk aesthetic IG. Nyaman dan praktis.',
        rating: 4.6,
        reviews: 87,
        badge: 'New',
        tieredPricing: {
            '1-2 pcs': 80000,
            '3-5 pcs': 70000,
            '6-10 pcs': 60000,
            '10+ pcs': 50000
        },
        reviews_data: [
            { name: 'Cantika Mae', rating: 5, date: '6 hari lalu', text: 'Warna hijau sage nya cantik! Exactly apa yang aku cari!' },
            { name: 'Rara Wijaya', rating: 4, date: '1 minggu lalu', text: 'Lumayan, tapi sedikit lebih kecil dari yang dibayangkan.' }
        ]
    },
    {
        id: 6,
        name: 'Dater Kuning Sunshine',
        color: 'kuning',
        size: ['small', 'medium'],
        price: 82000,
        originalPrice: 118000,
        image: 'https://via.placeholder.com/400x400?text=Dater+Kuning+Sunshine',
        images: [
            'https://via.placeholder.com/400x400?text=Dater+Kuning+Sunshine+1',
            'https://via.placeholder.com/400x400?text=Dater+Kuning+Sunshine+2',
            'https://via.placeholder.com/400x400?text=Dater+Kuning+Sunshine+3'
        ],
        description: 'Dater warna kuning cerah yang fun dan energik. Bikin outfit mu lebih ceria!',
        rating: 4.7,
        reviews: 76,
        badge: '',
        tieredPricing: {
            '1-2 pcs': 82000,
            '3-5 pcs': 72000,
            '6-10 pcs': 62000,
            '10+ pcs': 52000
        },
        reviews_data: [
            { name: 'Yesha Aurora', rating: 5, date: '3 hari lalu', text: 'Sangat ceria dan bikin mood jadi happy!' },
            { name: 'Dina Kusuma', rating: 4, date: '1 minggu lalu', text: 'Bagus tapi warna kuning agak pudar setelah dicuci.' }
        ]
    }
];

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId, quantity, size) {
    const product = products.find(p => p.id === productId);
    if (!product || !size) {
        alert('Pilih ukuran terlebih dahulu!');
        return;
    }

    const existingItem = cart.find(item => item.productId === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            quantity
        });
    }
    
    updateCartCount();
    alert(`${quantity} ${product.name} berhasil ditambahkan ke keranjang!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

// ===== PRODUCTS DISPLAY =====
function displayProducts(productsToDisplay = products) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const stars = '⭐'.repeat(Math.round(product.rating));
        const badgeHTML = product.badge ? `<span class="badge">${product.badge}</span>` : '';
        
        productCard.innerHTML = `
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>(${product.reviews} review)</span>
                </div>
                <div class="product-price">
                    Rp ${product.price.toLocaleString('id-ID')}
                </div>
                ${product.originalPrice ? `<div class="product-original-price">Rp ${product.originalPrice.toLocaleString('id-ID')}</div>` : ''}
                <p class="product-description">${product.description}</p>
                <button class="product-btn" onclick="showProductModal(${product.id})">Lihat Detail</button>
            </div>
        `;
        
        productGrid.appendChild(productCard);
    });
}

// ===== PRODUCT MODAL =====
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    
    // Populate product info
    document.getElementById('modalMainImage').src = product.image;
    document.getElementById('modalMainImage').dataset.scale = 1;
    document.getElementById('modalProductName').textContent = product.name;
    
    const stars = '⭐'.repeat(Math.round(product.rating));
    document.getElementById('modalRating').innerHTML = `${stars} ${product.rating}`;
    document.getElementById('modalReviewCount').textContent = `(${product.reviews} ulasan)`;
    
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `Rp ${product.price.toLocaleString('id-ID')}`;
    
    // Populate thumbnails
    product.images.forEach((img, index) => {
        document.getElementById(`thumb${index + 1}`).src = img;
    });
    
    // Populate tiered pricing
    const tieredPricesHTML = Object.entries(product.tieredPricing)
        .map(([quantity, price]) => `<li>${quantity} pcs: <strong>Rp ${price.toLocaleString('id-ID')}</strong></li>`)
        .join('');
    document.getElementById('tieredPrices').innerHTML = tieredPricesHTML;
    
    // Populate reviews
    displayReviews(product.reviews_data);
    
    // Reset quantity and size
    document.getElementById('quantityInput').value = 1;
    document.getElementById('sizeSelect').value = '';
    
    // Setup buttons
    document.getElementById('addToCartBtn').onclick = function() {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        const size = document.getElementById('sizeSelect').value;
        addToCart(product.id, quantity, size);
    };
    
    document.getElementById('buyNowBtn').onclick = function() {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        const size = document.getElementById('sizeSelect').value;
        addToCart(product.id, quantity, size);
        setTimeout(() => showCheckoutModal(), 500);
    };
    
    document.getElementById('whatsappBtn').onclick = function() {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        const size = document.getElementById('sizeSelect').value;
        if (!size) {
            alert('Pilih ukuran terlebih dahulu!');
            return;
        }
        const message = `Halo! Saya ingin pesan ${product.name} (${size}) sebanyak ${quantity} pcs. Harganya berapa?`;
        window.open(`https://wa.me/6282277773053?text=${encodeURIComponent(message)}`);
    };
    
    modal.classList.add('show');
}

function changeImage(imageSrc) {
    document.getElementById('modalMainImage').src = imageSrc;
}

function displayReviews(reviews) {
    const reviewsList = document.getElementById('reviewsList');
    reviewsList.innerHTML = '';
    
    reviews.forEach(review => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        const stars = '⭐'.repeat(review.rating);
        
        reviewItem.innerHTML = `
            <div class="review-header">
                <span class="review-name">${review.name}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-rating">${stars}</div>
            <p class="review-text">${review.text}</p>
        `;
        
        reviewsList.appendChild(reviewItem);
    });
}

// ===== QUANTITY CONTROLS =====
document.getElementById('decreaseQty')?.addEventListener('click', function() {
    const input = document.getElementById('quantityInput');
    if (input.value > 1) {
        input.value = parseInt(input.value) - 1;
    }
});

document.getElementById('increaseQty')?.addEventListener('click', function() {
    const input = document.getElementById('quantityInput');
    input.value = parseInt(input.value) + 1;
});

// ===== SIZE CHART MODAL =====
document.getElementById('sizeChartBtn')?.addEventListener('click', function() {
    document.getElementById('sizeChartModal').classList.add('show');
});

document.querySelector('.close-size-chart')?.addEventListener('click', function() {
    document.getElementById('sizeChartModal').classList.remove('show');
});

// ===== ZOOM MODAL =====
document.getElementById('zoomBtn')?.addEventListener('click', function() {
    const mainImage = document.getElementById('modalMainImage').src;
    document.getElementById('zoomImage').src = mainImage;
    document.getElementById('zoomModal').classList.add('show');
});

document.querySelector('.close-zoom')?.addEventListener('click', function() {
    document.getElementById('zoomModal').classList.remove('show');
});

let zoomLevel = 1;
document.getElementById('zoomIn')?.addEventListener('click', function() {
    zoomLevel += 0.2;
    document.getElementById('zoomImage').style.transform = `scale(${zoomLevel})`;
});

document.getElementById('zoomOut')?.addEventListener('click', function() {
    if (zoomLevel > 0.5) {
        zoomLevel -= 0.2;
        document.getElementById('zoomImage').style.transform = `scale(${zoomLevel})`;
    }
});

document.getElementById('zoomReset')?.addEventListener('click', function() {
    zoomLevel = 1;
    document.getElementById('zoomImage').style.transform = `scale(1)`;
});

// ===== FILTER =====
document.getElementById('colorFilter')?.addEventListener('change', applyFilters);
document.getElementById('priceFilter')?.addEventListener('change', applyFilters);
document.getElementById('sizeFilter')?.addEventListener('change', applyFilters);

function applyFilters() {
    const colorFilter = document.getElementById('colorFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const sizeFilter = document.getElementById('sizeFilter').value;
    
    let filtered = products.filter(product => {
        // Color filter
        if (colorFilter && product.color !== colorFilter) return false;
        
        // Size filter
        if (sizeFilter && !product.size.includes(sizeFilter)) return false;
        
        // Price filter
        if (priceFilter) {
            if (priceFilter === '0-50000' && product.price > 50000) return false;
            if (priceFilter === '50000-100000' && (product.price < 50000 || product.price > 100000)) return false;
            if (priceFilter === '100000-150000' && (product.price < 100000 || product.price > 150000)) return false;
            if (priceFilter === '150000' && product.price < 150000) return false;
        }
        
        return true;
    });
    
    displayProducts(filtered);
}

document.getElementById('clearFilterBtn')?.addEventListener('click', function() {
    document.getElementById('colorFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('sizeFilter').value = '';
    displayProducts();
});

// ===== SEARCH =====
document.getElementById('searchBtn')?.addEventListener('click', performSearch);
document.getElementById('searchInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') performSearch();
});

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        alert('Produk tidak ditemukan');
        return;
    }
    
    displayProducts(filtered);
    document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
}

// ===== CART MODAL =====
document.getElementById('cartBtn')?.addEventListener('click', function() {
    document.getElementById('cartModal').classList.add('show');
    displayCart();
});

document.querySelector('.close-cart')?.addEventListener('click', function() {
    document.getElementById('cartModal').classList.remove('show');
});

function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang Anda kosong</p>';
        document.getElementById('subtotal').textContent = 'Rp 0';
        document.getElementById('shipping').textContent = 'Rp 0';
        document.getElementById('total').textContent = 'Rp 0';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" class="cart-item-image">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Ukuran: ${item.size} | Qty: ${item.quantity}</p>
            </div>
            <div class="cart-item-price">
                Rp ${(item.price * item.quantity).toLocaleString('id-ID')}
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">Hapus</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    const shipping = 15000; // Default shipping
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('shipping').textContent = `Rp ${shipping.toLocaleString('id-ID')}`;
    document.getElementById('total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

// ===== CHECKOUT =====
document.getElementById('checkoutBtn')?.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }
    document.getElementById('cartModal').classList.remove('show');
    showCheckoutModal();
});

document.getElementById('whatsappCheckoutBtn')?.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }
    
    let message = 'Halo! Saya ingin memesan:\n\n';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `- ${item.name} (${item.size}) x${item.quantity} = Rp ${itemTotal.toLocaleString('id-ID')}\n`;
    });
    
    message += `\nTotal: Rp ${total.toLocaleString('id-ID')} + ongkir`;
    
    window.open(`https://wa.me/6282277773053?text=${encodeURIComponent(message)}`);
    document.getElementById('cartModal').classList.remove('show');
});

document.getElementById('codCheckoutBtn')?.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }
    document.getElementById('cartModal').classList.remove('show');
    alert('Metode COD (Bayar di Tempat) telah dipilih. Lanjutkan ke form checkout untuk mengisi data pengiriman.');
    showCheckoutModal();
});

function showCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('show');
}

document.querySelector('.close-checkout')?.addEventListener('click', function() {
    document.getElementById('checkoutModal').classList.remove('show');
});

document.getElementById('checkoutForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const postal = document.getElementById('postal').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const notes = document.getElementById('notes').value;
    
    // Create order summary
    let message = `Pesanan Baru:\n\n`;
    message += `Nama: ${fullName}\nEmail: ${email}\nNo. HP: ${phone}\n`;
    message += `Alamat: ${address}, ${city} ${postal}\n\n`;
    message += `Produk:\n`;
    
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `- ${item.name} (${item.size}) x${item.quantity} = Rp ${itemTotal.toLocaleString('id-ID')}\n`;
    });
    
    message += `\nTotal + Ongkir: Rp ${(total + 15000).toLocaleString('id-ID')}`;
    message += `\nMetode Pembayaran: ${paymentMethod}`;
    if (notes) message += `\nCatatan: ${notes}`;
    
    if (paymentMethod === 'cod') {
        // COD order
        window.open(`https://wa.me/6282277773053?text=${encodeURIComponent(message)}`);
    } else if (paymentMethod === 'transfer' || paymentMethod === 'ewallet') {
        // Show payment instructions
        alert(`Pesanan Anda berhasil! Silakan transfer ke:\n\nBCA: 123456789 (A.N Dater Kekinian)\nMandiri: 987654321 (A.N Dater Kekinian)\n\nKonfirmasi pembayaran akan dikirim via WhatsApp ke ${phone}`);
        window.open(`https://wa.me/6282277773053?text=${encodeURIComponent(message)}`);
    }
    
    cart = [];
    updateCartCount();
    document.getElementById('checkoutModal').classList.remove('show');
    alert('Terima kasih telah berbelanja! Konfirmasi pesanan akan kami kirimkan segera.');
});

// ===== MODAL CLOSE ON OUTSIDE CLICK =====
window.addEventListener('click', function(event) {
    const productModal = document.getElementById('productModal');
    const sizeChartModal = document.getElementById('sizeChartModal');
    const zoomModal = document.getElementById('zoomModal');
    const cartModal = document.getElementById('cartModal');
    const checkoutModal = document.getElementById('checkoutModal');
    
    if (event.target === productModal) {
        productModal.classList.remove('show');
    }
    if (event.target === sizeChartModal) {
        sizeChartModal.classList.remove('show');
    }
    if (event.target === zoomModal) {
        zoomModal.classList.remove('show');
    }
    if (event.target === cartModal) {
        cartModal.classList.remove('show');
    }
    if (event.target === checkoutModal) {
        checkoutModal.classList.remove('show');
    }
});

// ===== CLOSE BUTTONS =====
document.querySelector('.close')?.addEventListener('click', function() {
    document.getElementById('productModal').classList.remove('show');
});

// ===== INITIALIZATION =====
window.addEventListener('load', function() {
    displayProducts();
    updateCartCount();
    
    // Shop button
    document.getElementById('shopBtn')?.addEventListener('click', function() {
        document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
    });
});

// Add some console logging for debugging
console.log('🎨 Dater Kekinian Website Loaded Successfully!');
console.log('📱 WhatsApp: 082277773053');
