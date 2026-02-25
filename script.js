// Advanced Product Catalog - 60+ Products
let products = [
    // Electronics (15 products)
    {id: 1, name: "Premium Laptop", price: 50000, originalPrice: 65000, image: "images/laptop.jpg", category: "electronics", rating: 4.5, reviews: 128, badge: "Best Seller", stock: 15},
    {id: 2, name: "Smartphone Pro", price: 20000, originalPrice: 25000, image: "images/phone.jpg", category: "electronics", rating: 4.7, reviews: 256, badge: "New", stock: 25},
    {id: 3, name: "4K Smart TV 55\"", price: 45000, originalPrice: 60000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500", category: "electronics", rating: 4.6, reviews: 198, badge: "Sale", stock: 10},
    {id: 4, name: "Gaming Console", price: 35000, originalPrice: 42000, image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500", category: "electronics", rating: 4.8, reviews: 342, badge: "Trending", stock: 8},
    {id: 5, name: "Tablet Pro 12.9\"", price: 38000, originalPrice: 48000, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500", category: "electronics", rating: 4.4, reviews: 167, badge: "", stock: 20},
    {id: 6, name: "Bluetooth Speaker", price: 2500, originalPrice: 3500, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500", category: "electronics", rating: 4.3, reviews: 234, badge: "", stock: 50},
    {id: 7, name: "Smartwatch Ultra", price: 15000, originalPrice: 20000, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500", category: "electronics", rating: 4.5, reviews: 289, badge: "New", stock: 30},
    {id: 8, name: "Wireless Earbuds", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500", category: "electronics", rating: 4.6, reviews: 412, badge: "Best Seller", stock: 45},
    {id: 9, name: "Digital Camera 4K", price: 55000, originalPrice: 70000, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500", category: "electronics", rating: 4.7, reviews: 156, badge: "New", stock: 12},
    {id: 10, name: "Wireless Mouse", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500", category: "electronics", rating: 4.2, reviews: 567, badge: "", stock: 100},
    {id: 11, name: "Mechanical Keyboard", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500", category: "electronics", rating: 4.6, reviews: 234, badge: "Trending", stock: 35},
    {id: 12, name: "Portable SSD 1TB", price: 8500, originalPrice: 12000, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500", category: "electronics", rating: 4.5, reviews: 189, badge: "", stock: 40},
    {id: 13, name: "Webcam HD Pro", price: 4500, originalPrice: 6500, image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500", category: "electronics", rating: 4.4, reviews: 278, badge: "Sale", stock: 28},
    {id: 14, name: "Power Bank 20000mAh", price: 2000, originalPrice: 3000, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500", category: "electronics", rating: 4.3, reviews: 445, badge: "", stock: 60},
    {id: 15, name: "USB-C Hub", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500", category: "electronics", rating: 4.1, reviews: 312, badge: "", stock: 75},
    
    // Fashion (15 products)
    {id: 16, name: "Designer Sneakers", price: 4000, originalPrice: 5500, image: "images/shoes.jpg", category: "fashion", rating: 4.6, reviews: 145, badge: "Trending", stock: 22},
    {id: 17, name: "Leather Jacket", price: 8500, originalPrice: 12000, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", category: "fashion", rating: 4.7, reviews: 178, badge: "New", stock: 15},
    {id: 18, name: "Denim Jeans", price: 2500, originalPrice: 3500, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", category: "fashion", rating: 4.4, reviews: 267, badge: "", stock: 40},
    {id: 19, name: "Casual T-Shirt", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", category: "fashion", rating: 4.2, reviews: 523, badge: "Sale", stock: 80},
    {id: 20, name: "Running Shoes", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", category: "fashion", rating: 4.8, reviews: 389, badge: "Best Seller", stock: 35},
    {id: 21, name: "Formal Shirt", price: 1800, originalPrice: 2500, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", category: "fashion", rating: 4.3, reviews: 156, badge: "", stock: 45},
    {id: 22, name: "Winter Coat", price: 6500, originalPrice: 9000, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500", category: "fashion", rating: 4.6, reviews: 198, badge: "", stock: 18},
    {id: 23, name: "Sports Shorts", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500", category: "fashion", rating: 4.1, reviews: 234, badge: "", stock: 55},
    {id: 24, name: "Hoodie", price: 2200, originalPrice: 3200, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", category: "fashion", rating: 4.5, reviews: 312, badge: "Trending", stock: 38},
    {id: 25, name: "Dress Pants", price: 2800, originalPrice: 4000, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500", category: "fashion", rating: 4.4, reviews: 189, badge: "", stock: 30},
    {id: 26, name: "Polo Shirt", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500", category: "fashion", rating: 4.3, reviews: 267, badge: "", stock: 42},
    {id: 27, name: "Blazer", price: 5500, originalPrice: 8000, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500", category: "fashion", rating: 4.6, reviews: 145, badge: "New", stock: 20},
    {id: 28, name: "Sweatpants", price: 1800, originalPrice: 2600, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500", category: "fashion", rating: 4.2, reviews: 298, badge: "", stock: 48},
    {id: 29, name: "Tank Top", price: 600, originalPrice: 900, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500", category: "fashion", rating: 4.0, reviews: 412, badge: "Sale", stock: 65},
    {id: 30, name: "Cardigan", price: 3200, originalPrice: 4500, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500", category: "fashion", rating: 4.5, reviews: 178, badge: "", stock: 25},
    
    // Accessories (12 products)
    {id: 31, name: "Wireless Headphones", price: 3000, originalPrice: 4500, image: "images/headphones.jpg", category: "accessories", rating: 4.3, reviews: 89, badge: "Sale", stock: 32},
    {id: 32, name: "Leather Wallet", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500", category: "accessories", rating: 4.5, reviews: 312, badge: "", stock: 50},
    {id: 33, name: "Sunglasses", price: 2000, originalPrice: 3000, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500", category: "accessories", rating: 4.4, reviews: 267, badge: "Trending", stock: 40},
    {id: 34, name: "Backpack", price: 2800, originalPrice: 4000, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", category: "accessories", rating: 4.6, reviews: 445, badge: "Best Seller", stock: 35},
    {id: 35, name: "Wrist Watch", price: 5500, originalPrice: 8000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", category: "accessories", rating: 4.7, reviews: 289, badge: "New", stock: 22},
    {id: 36, name: "Phone Case", price: 500, originalPrice: 800, image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500", category: "accessories", rating: 4.2, reviews: 678, badge: "", stock: 100},
    {id: 37, name: "Belt", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=500", category: "accessories", rating: 4.3, reviews: 156, badge: "", stock: 60},
    {id: 38, name: "Cap", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500", category: "accessories", rating: 4.1, reviews: 234, badge: "Sale", stock: 70},
    {id: 39, name: "Scarf", price: 1000, originalPrice: 1500, image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500", category: "accessories", rating: 4.4, reviews: 189, badge: "", stock: 45},
    {id: 40, name: "Tie Set", price: 1800, originalPrice: 2500, image: "https://images.unsplash.com/photo-1589756823695-278bc8356c63?w=500", category: "accessories", rating: 4.3, reviews: 123, badge: "", stock: 38},
    {id: 41, name: "Laptop Bag", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500", category: "accessories", rating: 4.6, reviews: 267, badge: "Trending", stock: 28},
    {id: 42, name: "Travel Pouch", price: 900, originalPrice: 1400, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500", category: "accessories", rating: 4.2, reviews: 198, badge: "", stock: 55}
];

// Home & Living (10 products)
products.push(
    {id: 43, name: "Coffee Maker", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500", category: "home", rating: 4.5, reviews: 198, badge: "New", stock: 25},
    {id: 44, name: "Air Purifier", price: 8500, originalPrice: 12000, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500", category: "home", rating: 4.6, reviews: 267, badge: "Best Seller", stock: 18},
    {id: 45, name: "Desk Lamp", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500", category: "home", rating: 4.3, reviews: 145, badge: "", stock: 40},
    {id: 46, name: "Wall Clock", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500", category: "home", rating: 4.2, reviews: 189, badge: "", stock: 50},
    {id: 47, name: "Cushion Set", price: 2000, originalPrice: 3000, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500", category: "home", rating: 4.4, reviews: 234, badge: "Sale", stock: 35},
    {id: 48, name: "Vacuum Cleaner", price: 6500, originalPrice: 9000, image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500", category: "home", rating: 4.7, reviews: 312, badge: "Trending", stock: 20},
    {id: 49, name: "Bedsheet Set", price: 2500, originalPrice: 3500, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500", category: "home", rating: 4.5, reviews: 278, badge: "", stock: 45},
    {id: 50, name: "Kitchen Mixer", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500", category: "home", rating: 4.4, reviews: 167, badge: "", stock: 28},
    {id: 51, name: "Table Runner", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500", category: "home", rating: 4.1, reviews: 145, badge: "", stock: 60},
    {id: 52, name: "Aroma Diffuser", price: 1800, originalPrice: 2600, image: "https://images.unsplash.com/photo-1602874801006-c2b5e8c2b10e?w=500", category: "home", rating: 4.6, reviews: 223, badge: "New", stock: 32}
);

// Sports & Fitness (10 products)
products.push(
    {id: 53, name: "Yoga Mat", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500", category: "sports", rating: 4.5, reviews: 456, badge: "Best Seller", stock: 50},
    {id: 54, name: "Dumbbell Set", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500", category: "sports", rating: 4.6, reviews: 289, badge: "", stock: 25},
    {id: 55, name: "Gym Bag", price: 1800, originalPrice: 2500, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", category: "sports", rating: 4.3, reviews: 178, badge: "", stock: 40},
    {id: 56, name: "Protein Shaker", price: 500, originalPrice: 800, image: "https://images.unsplash.com/photo-1622484211850-cc1f8f6b1a2e?w=500", category: "sports", rating: 4.2, reviews: 567, badge: "Sale", stock: 80},
    {id: 57, name: "Resistance Bands", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500", category: "sports", rating: 4.4, reviews: 345, badge: "New", stock: 55},
    {id: 58, name: "Cycling Gloves", price: 1000, originalPrice: 1500, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500", category: "sports", rating: 4.1, reviews: 123, badge: "", stock: 45},
    {id: 59, name: "Jump Rope", price: 400, originalPrice: 600, image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=500", category: "sports", rating: 4.3, reviews: 412, badge: "", stock: 70},
    {id: 60, name: "Foam Roller", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=500", category: "sports", rating: 4.5, reviews: 234, badge: "Trending", stock: 35},
    {id: 61, name: "Sports Watch", price: 2500, originalPrice: 3500, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500", category: "sports", rating: 4.6, reviews: 298, badge: "", stock: 30},
    {id: 62, name: "Water Bottle", price: 600, originalPrice: 900, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500", category: "sports", rating: 4.2, reviews: 523, badge: "", stock: 90}
);

// Beauty & Personal Care (8 products)
products.push(
    {id: 63, name: "Hair Dryer", price: 2500, originalPrice: 3500, image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500", category: "beauty", rating: 4.4, reviews: 234, badge: "Trending", stock: 28},
    {id: 64, name: "Electric Shaver", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500", category: "beauty", rating: 4.5, reviews: 198, badge: "Best Seller", stock: 22},
    {id: 65, name: "Perfume Set", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500", category: "beauty", rating: 4.6, reviews: 312, badge: "New", stock: 18},
    {id: 66, name: "Makeup Kit", price: 3000, originalPrice: 4500, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500", category: "beauty", rating: 4.3, reviews: 445, badge: "Sale", stock: 25},
    {id: 67, name: "Facial Steamer", price: 2200, originalPrice: 3200, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500", category: "beauty", rating: 4.4, reviews: 189, badge: "", stock: 30},
    {id: 68, name: "Nail Care Kit", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500", category: "beauty", rating: 4.2, reviews: 267, badge: "", stock: 40},
    {id: 69, name: "Hair Straightener", price: 2800, originalPrice: 4000, image: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=500", category: "beauty", rating: 4.5, reviews: 223, badge: "", stock: 24},
    {id: 70, name: "Skincare Set", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500", category: "beauty", rating: 4.7, reviews: 356, badge: "New", stock: 20}
);

// Books & Media (8 products)
products.push(
    {id: 71, name: "Business Strategy Book", price: 800, originalPrice: 1200, image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=500", category: "books", rating: 4.6, reviews: 234, badge: "Best Seller", stock: 45},
    {id: 72, name: "Fiction Novel Set", price: 1500, originalPrice: 2200, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500", category: "books", rating: 4.5, reviews: 312, badge: "", stock: 38},
    {id: 73, name: "Cookbook Collection", price: 1200, originalPrice: 1800, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500", category: "books", rating: 4.4, reviews: 189, badge: "New", stock: 30},
    {id: 74, name: "Self-Help Guide", price: 600, originalPrice: 900, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500", category: "books", rating: 4.7, reviews: 445, badge: "Trending", stock: 50},
    {id: 75, name: "Photography Book", price: 2000, originalPrice: 3000, image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500", category: "books", rating: 4.5, reviews: 167, badge: "", stock: 25},
    {id: 76, name: "Children's Story Set", price: 1000, originalPrice: 1500, image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500", category: "books", rating: 4.8, reviews: 523, badge: "Best Seller", stock: 42},
    {id: 77, name: "Tech Magazine Bundle", price: 500, originalPrice: 800, image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500", category: "books", rating: 4.2, reviews: 278, badge: "Sale", stock: 60},
    {id: 78, name: "Art & Design Book", price: 1800, originalPrice: 2600, image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500", category: "books", rating: 4.6, reviews: 198, badge: "", stock: 28}
);

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentFilter = 'all';
let currentSort = 'default';
let currentPriceRange = 'all';
let filteredProducts = [...products];
let viewMode = 'grid';

// Display Products with Advanced Features
function displayProducts() {
    const productList = document.getElementById("product-list");
    const productCount = document.getElementById("product-count");
    if (!productList) return;
    
    if (productCount) {
        productCount.textContent = `(${filteredProducts.length} items)`;
    }
    
    if (filteredProducts.length === 0) {
        productList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px;"><i class="fas fa-search" style="font-size: 60px; color: #ccc; margin-bottom: 20px;"></i><h2>No products found</h2><p>Try adjusting your filters</p></div>';
        return;
    }
    
    productList.className = viewMode === 'list' ? 'products list-view' : 'products';
    
    let html = "";
    filteredProducts.forEach(p => {
        const isInWishlist = wishlist.some(item => item.id === p.id);
        const stars = generateStars(p.rating);
        const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
        
        html += `
        <div class="product" data-category="${p.category}">
            <div class="product-image-container">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlistItem(${p.id})">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="quick-view-btn" onclick="openQuickView(${p.id})">
                    <i class="fas fa-eye"></i> Quick View
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${p.category}</div>
                <h3>${p.name}</h3>
                <div class="product-rating">
                    ${stars}
                    <span>(${p.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${p.price.toLocaleString()}</span>
                    <span class="original-price">₹${p.originalPrice.toLocaleString()}</span>
                </div>
                <div class="stock-info ${p.stock < 10 ? 'low-stock' : ''}">
                    <i class="fas fa-box"></i> ${p.stock < 10 ? `Only ${p.stock} left!` : `In Stock (${p.stock})`}
                </div>
                <div class="product-actions">
                    <button onclick="addToCart(${p.id})" ${p.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button onclick="addToCompare(${p.id})" class="btn-secondary" title="Add to Compare">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
    });
    
    productList.innerHTML = html;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Quick View Modal
function openQuickView(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById("quick-view-modal");
    const body = document.getElementById("quick-view-body");
    
    if (!product || !modal || !body) return;
    
    const stars = generateStars(product.rating);
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    body.innerHTML = `
        <div class="quick-view-grid">
            <div class="quick-view-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="quick-view-details">
                <div class="product-category">${product.category}</div>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${stars}
                    <span>(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${product.price.toLocaleString()}</span>
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                    ${discount > 0 ? `<span class="discount-tag">${discount}% OFF</span>` : ''}
                </div>
                <div class="stock-info ${product.stock < 10 ? 'low-stock' : ''}">
                    <i class="fas fa-box"></i> ${product.stock < 10 ? `Only ${product.stock} left in stock!` : `In Stock (${product.stock} available)`}
                </div>
                <div class="product-description">
                    <h4>Product Details:</h4>
                    <ul>
                        <li><i class="fas fa-check"></i> Premium Quality</li>
                        <li><i class="fas fa-check"></i> Fast Delivery Available</li>
                        <li><i class="fas fa-check"></i> 30-Day Return Policy</li>
                        <li><i class="fas fa-check"></i> Warranty Included</li>
                    </ul>
                </div>
                <div class="quick-view-actions">
                    <button onclick="addToCart(${product.id}); closeQuickView();" class="btn-primary" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button onclick="toggleWishlistItem(${product.id}); displayProducts();" class="btn-secondary">
                        <i class="fas fa-heart"></i> Add to Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add("active");
}

function closeQuickView() {
    const modal = document.getElementById("quick-view-modal");
    if (modal) modal.classList.remove("active");
}

// Filter by Price Range
function filterByPrice() {
    const priceRange = document.getElementById("price-range");
    if (!priceRange) return;
    
    currentPriceRange = priceRange.value;
    applyFilters();
}

function applyFilters() {
    filteredProducts = [...products];
    
    // Category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentFilter);
    }
    
    // Price range filter
    if (currentPriceRange !== 'all') {
        const [min, max] = currentPriceRange.split('-').map(Number);
        filteredProducts = filteredProducts.filter(p => p.price >= min && p.price <= max);
    }
    
    // Search filter
    const searchInput = document.getElementById("search-input");
    if (searchInput && searchInput.value) {
        const query = searchInput.value.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
    }
    
    applySorting();
    displayProducts();
}

function filterByCategory(category) {
    currentFilter = category;
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    applyFilters();
}

function searchProducts() {
    applyFilters();
}

// Sort Products
function sortProducts() {
    const sortSelect = document.getElementById("sort-select");
    if (!sortSelect) return;
    
    currentSort = sortSelect.value;
    applySorting();
    displayProducts();
}

function applySorting() {
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
}

// Toggle View Mode
function toggleView(mode) {
    viewMode = mode;
    
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    displayProducts();
}

// Cart Functions
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product || product.stock === 0) {
        showToast('Product is out of stock!', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            showToast('Cannot add more. Stock limit reached!', 'error');
            return;
        }
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`, 'success');
}

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (count) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        count.innerText = totalItems;
    }
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const emptyCart = document.getElementById("empty-cart");
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        updateCartSummary(0, 0, 0, 0);
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    cartItems.style.display = 'block';
    
    let html = "";
    cart.forEach((item, index) => {
        html += `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="product-category">${item.category}</p>
                <div class="cart-item-price">₹${item.price.toLocaleString()} × ${item.quantity}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">${item.quantity || 1}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-btn" onclick="removeItem(${index})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
        `;
    });
    
    cartItems.innerHTML = html;
    calculateTotal();
}

function updateQuantity(index, change) {
    const product = products.find(p => p.id === cart[index].id);
    const newQuantity = (cart[index].quantity || 1) + change;
    
    if (newQuantity > product.stock) {
        showToast('Cannot add more. Stock limit reached!', 'error');
        return;
    }
    
    cart[index].quantity = newQuantity;
    
    if (cart[index].quantity <= 0) {
        removeItem(index);
        return;
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function removeItem(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
    showToast(`${itemName} removed from cart`, 'info');
}

function calculateTotal() {
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.price * (item.quantity || 1);
    });
    
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = Math.round(subtotal * (appliedCoupon.discount / 100));
        } else {
            discount = appliedCoupon.discount;
        }
    }
    
    const subtotalAfterDiscount = subtotal - discount;
    const shipping = subtotalAfterDiscount > 999 ? 0 : 100;
    const tax = Math.round(subtotalAfterDiscount * 0.18);
    const total = subtotalAfterDiscount + shipping + tax;
    
    // Calculate total savings
    const originalTotal = cart.reduce((sum, item) => sum + (item.originalPrice * (item.quantity || 1)), 0);
    const totalSavings = originalTotal - subtotal + discount;
    
    updateCartSummary(subtotal, shipping, tax, total, discount, totalSavings);
}

function updateCartSummary(subtotal, shipping, tax, total, discount = 0, totalSavings = 0) {
    const subtotalEl = document.getElementById("subtotal");
    const shippingEl = document.getElementById("shipping");
    const taxEl = document.getElementById("tax");
    const totalEl = document.getElementById("total-price");
    const discountEl = document.getElementById("discount");
    const discountRow = document.getElementById("discount-row");
    const savingsInfo = document.getElementById("savings-info");
    const totalSavingsEl = document.getElementById("total-savings");
    
    if (subtotalEl) subtotalEl.innerText = `₹${subtotal.toLocaleString()}`;
    if (shippingEl) shippingEl.innerText = shipping === 0 ? 'FREE' : `₹${shipping}`;
    if (taxEl) taxEl.innerText = `₹${tax.toLocaleString()}`;
    if (totalEl) totalEl.innerText = `₹${total.toLocaleString()}`;
    
    if (discountEl && discountRow) {
        if (discount > 0) {
            discountEl.innerText = `-₹${discount.toLocaleString()}`;
            discountRow.style.display = 'flex';
        } else {
            discountRow.style.display = 'none';
        }
    }
    
    if (savingsInfo && totalSavingsEl) {
        if (totalSavings > 0) {
            totalSavingsEl.innerText = `₹${totalSavings.toLocaleString()}`;
            savingsInfo.style.display = 'block';
        } else {
            savingsInfo.style.display = 'none';
        }
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    showLoading();
    setTimeout(() => {
        hideLoading();
        showToast('Order placed successfully! 🎉', 'success');
        setTimeout(() => {
            alert('Thank you for shopping with ShopElite! 🎉\n\nYour order has been placed successfully.\nOrder ID: #' + Math.random().toString(36).substr(2, 9).toUpperCase() + '\n\nYou will receive a confirmation email shortly.');
            cart = [];
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCart();
            updateCartCount();
        }, 500);
    }, 1500);
}

// Wishlist Functions
function toggleWishlistItem(id) {
    const product = products.find(p => p.id === id);
    const index = wishlist.findIndex(item => item.id === id);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlist.push(product);
        showToast(`${product.name} added to wishlist!`, 'success');
    }
    
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    displayProducts();
    displayWishlist();
}

function updateWishlistCount() {
    const count = document.getElementById("wishlist-count");
    if (count) count.innerText = wishlist.length;
}

function toggleWishlist() {
    const modal = document.getElementById("wishlist-modal");
    if (modal) {
        modal.classList.toggle("active");
        displayWishlist();
    }
}

function displayWishlist() {
    const wishlistItems = document.getElementById("wishlist-items");
    if (!wishlistItems) return;
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><i class="fas fa-heart" style="font-size: 60px; color: #ccc; margin-bottom: 20px;"></i><h3>Your wishlist is empty</h3><p>Add products you love!</p></div>';
        return;
    }
    
    let html = "";
    wishlist.forEach(item => {
        html += `
        <div class="product">
            <div class="product-image-container">
                <img src="${item.image}" alt="${item.name}">
                <button class="wishlist-btn active" onclick="toggleWishlistItem(${item.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h3>${item.name}</h3>
                <div class="product-price">
                    <span class="current-price">₹${item.price.toLocaleString()}</span>
                </div>
                <button onclick="addToCart(${item.id});">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
        `;
    });
    
    wishlistItems.innerHTML = html;
}

// Utility Functions
function scrollToProducts() {
    const productList = document.getElementById("product-list");
    if (productList) {
        productList.scrollIntoView({ behavior: "smooth" });
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) {
        mobileMenu.classList.toggle("active");
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById("toast");
    if (!toast) return;
    
    const icons = {
        success: '<i class="fas fa-check-circle"></i>',
        error: '<i class="fas fa-exclamation-circle"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    
    toast.innerHTML = `${icons[type]} ${message}`;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function showLoading() {
    const loading = document.getElementById("loading");
    if (loading) loading.style.display = 'flex';
}

function hideLoading() {
    const loading = document.getElementById("loading");
    if (loading) loading.style.display = 'none';
}

// Event Listeners
window.onclick = function(event) {
    const wishlistModal = document.getElementById("wishlist-modal");
    const quickViewModal = document.getElementById("quick-view-modal");
    
    if (event.target === wishlistModal) {
        wishlistModal.classList.remove("active");
    }
    if (event.target === quickViewModal) {
        quickViewModal.classList.remove("active");
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeUser();
    
    if (document.getElementById("product-list")) {
        displayProducts();
        updateCartCount();
        updateWishlistCount();
        updateCompareCount();
    }
    
    if (document.getElementById("cart-items")) {
        displayCart();
        updateCartCount();
    }
});

// Advanced Features
let compareList = JSON.parse(localStorage.getItem("compareList")) || [];
let appliedCoupon = null;
let coupons = [
    {code: "SAVE10", discount: 10, minOrder: 1000, type: "percentage", description: "Get 10% off on orders above ₹1000"},
    {code: "SAVE500", discount: 500, minOrder: 5000, type: "fixed", description: "Get ₹500 off on orders above ₹5000"},
    {code: "FIRST20", discount: 20, minOrder: 500, type: "percentage", description: "First order? Get 20% off!"},
    {code: "MEGA50", discount: 50, minOrder: 10000, type: "percentage", description: "Mega sale! 50% off on orders above ₹10000"},
    {code: "FLAT1000", discount: 1000, minOrder: 8000, type: "fixed", description: "Flat ₹1000 off on orders above ₹8000"}
];

// Compare Functions
function addToCompare(id) {
    const product = products.find(p => p.id === id);
    
    if (compareList.length >= 4) {
        showToast('You can compare maximum 4 products!', 'error');
        return;
    }
    
    if (compareList.some(item => item.id === id)) {
        showToast('Product already in compare list!', 'info');
        return;
    }
    
    compareList.push(product);
    localStorage.setItem("compareList", JSON.stringify(compareList));
    updateCompareCount();
    showToast(`${product.name} added to compare!`, 'success');
}

function removeFromCompare(id) {
    compareList = compareList.filter(item => item.id !== id);
    localStorage.setItem("compareList", JSON.stringify(compareList));
    updateCompareCount();
    displayCompare();
    showToast('Product removed from compare', 'info');
}

function updateCompareCount() {
    const count = document.getElementById("compare-count");
    if (count) count.innerText = compareList.length;
}

function toggleCompare() {
    const modal = document.getElementById("compare-modal");
    if (modal) {
        modal.classList.toggle("active");
        displayCompare();
    }
}

function displayCompare() {
    const compareItems = document.getElementById("compare-items");
    if (!compareItems) return;
    
    if (compareList.length === 0) {
        compareItems.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><i class="fas fa-balance-scale" style="font-size: 60px; color: #ccc; margin-bottom: 20px;"></i><h3>No products to compare</h3><p>Add products to compare features!</p></div>';
        return;
    }
    
    let html = '<table class="compare-table"><thead><tr><th>Feature</th>';
    compareList.forEach(item => {
        html += `<th><img src="${item.image}" alt="${item.name}"><h4>${item.name}</h4></th>`;
    });
    html += '</tr></thead><tbody>';
    
    // Price comparison
    html += '<tr><td><strong>Price</strong></td>';
    compareList.forEach(item => {
        html += `<td><span class="current-price">₹${item.price.toLocaleString()}</span></td>`;
    });
    html += '</tr>';
    
    // Rating comparison
    html += '<tr><td><strong>Rating</strong></td>';
    compareList.forEach(item => {
        html += `<td>${generateStars(item.rating)} (${item.rating})</td>`;
    });
    html += '</tr>';
    
    // Reviews comparison
    html += '<tr><td><strong>Reviews</strong></td>';
    compareList.forEach(item => {
        html += `<td>${item.reviews} reviews</td>`;
    });
    html += '</tr>';
    
    // Stock comparison
    html += '<tr><td><strong>Stock</strong></td>';
    compareList.forEach(item => {
        html += `<td class="${item.stock < 10 ? 'low-stock' : ''}">${item.stock} available</td>`;
    });
    html += '</tr>';
    
    // Actions
    html += '<tr><td><strong>Actions</strong></td>';
    compareList.forEach(item => {
        html += `<td><button onclick="addToCart(${item.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button><button onclick="removeFromCompare(${item.id})" class="btn-secondary"><i class="fas fa-times"></i> Remove</button></td>`;
    });
    html += '</tr>';
    
    html += '</tbody></table>';
    compareItems.innerHTML = html;
}

// Coupon Functions
function applyCoupon() {
    const couponInput = document.getElementById("coupon-input");
    if (!couponInput) return;
    
    const code = couponInput.value.toUpperCase().trim();
    if (!code) {
        showToast('Please enter a coupon code!', 'error');
        return;
    }
    
    const coupon = coupons.find(c => c.code === code);
    if (!coupon) {
        showToast('Invalid coupon code!', 'error');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    
    if (subtotal < coupon.minOrder) {
        showToast(`Minimum order of ₹${coupon.minOrder} required for this coupon!`, 'error');
        return;
    }
    
    appliedCoupon = coupon;
    couponInput.value = '';
    calculateTotal();
    showToast(`Coupon applied! You saved ${coupon.type === 'percentage' ? coupon.discount + '%' : '₹' + coupon.discount}`, 'success');
    
    const couponApplied = document.getElementById("coupon-applied");
    if (couponApplied) {
        couponApplied.style.display = 'block';
        couponApplied.innerHTML = `<i class="fas fa-check-circle"></i> ${coupon.code} applied <button onclick="removeCoupon()"><i class="fas fa-times"></i></button>`;
    }
}

function removeCoupon() {
    appliedCoupon = null;
    calculateTotal();
    const couponApplied = document.getElementById("coupon-applied");
    if (couponApplied) couponApplied.style.display = 'none';
    showToast('Coupon removed', 'info');
}

function showCoupons() {
    const modal = document.getElementById("coupon-modal");
    const couponList = document.getElementById("coupon-list");
    
    if (!modal || !couponList) return;
    
    let html = '';
    coupons.forEach(coupon => {
        html += `
        <div class="coupon-card">
            <div class="coupon-code">${coupon.code}</div>
            <div class="coupon-desc">${coupon.description}</div>
            <div class="coupon-min">Min order: ₹${coupon.minOrder}</div>
            <button onclick="copyCoupon('${coupon.code}')"><i class="fas fa-copy"></i> Copy Code</button>
        </div>
        `;
    });
    
    couponList.innerHTML = html;
    modal.classList.add("active");
    toggleUserMenu();
}

function closeCouponModal() {
    const modal = document.getElementById("coupon-modal");
    if (modal) modal.classList.remove("active");
}

function copyCoupon(code) {
    navigator.clipboard.writeText(code);
    showToast(`Coupon ${code} copied!`, 'success');
    closeCouponModal();
}

// Payment System
function openPaymentModal() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    const modal = document.getElementById("payment-modal");
    if (modal) {
        modal.classList.add("active");
        switchPaymentTab('card');
    }
}

function closePaymentModal() {
    const modal = document.getElementById("payment-modal");
    if (modal) modal.classList.remove("active");
}

function switchPaymentTab(method) {
    document.querySelectorAll('.payment-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    const formsDiv = document.getElementById("payment-forms");
    if (!formsDiv) return;
    
    let html = '';
    
    if (method === 'card') {
        html = `
        <form class="payment-form" onsubmit="processPayment(event, 'card')">
            <div class="form-group">
                <label><i class="fas fa-credit-card"></i> Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" required>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" maxlength="5" required>
                </div>
                <div class="form-group">
                    <label>CVV</label>
                    <input type="password" placeholder="123" maxlength="3" required>
                </div>
            </div>
            <div class="form-group">
                <label><i class="fas fa-user"></i> Cardholder Name</label>
                <input type="text" placeholder="John Doe" required>
            </div>
            <button type="submit" class="pay-btn"><i class="fas fa-lock"></i> Pay Securely</button>
        </form>
        `;
    } else if (method === 'upi') {
        html = `
        <form class="payment-form" onsubmit="processPayment(event, 'upi')">
            <div class="form-group">
                <label><i class="fas fa-mobile-alt"></i> UPI ID</label>
                <input type="text" placeholder="yourname@upi" required>
            </div>
            <div class="upi-apps">
                <button type="button" class="upi-btn" onclick="selectUPI('gpay')"><img src="https://img.icons8.com/color/48/google-pay-india.png"> GPay</button>
                <button type="button" class="upi-btn" onclick="selectUPI('phonepe')"><img src="https://img.icons8.com/color/48/phonepe.png"> PhonePe</button>
                <button type="button" class="upi-btn" onclick="selectUPI('paytm')"><img src="https://img.icons8.com/color/48/paytm.png"> Paytm</button>
            </div>
            <button type="submit" class="pay-btn"><i class="fas fa-lock"></i> Pay with UPI</button>
        </form>
        `;
    } else if (method === 'wallet') {
        html = `
        <form class="payment-form" onsubmit="processPayment(event, 'wallet')">
            <div class="wallet-options">
                <label class="wallet-option">
                    <input type="radio" name="wallet" value="paytm" required>
                    <img src="https://img.icons8.com/color/48/paytm.png"> Paytm Wallet
                </label>
                <label class="wallet-option">
                    <input type="radio" name="wallet" value="phonepe">
                    <img src="https://img.icons8.com/color/48/phonepe.png"> PhonePe Wallet
                </label>
                <label class="wallet-option">
                    <input type="radio" name="wallet" value="amazon">
                    <img src="https://img.icons8.com/color/48/amazon.png"> Amazon Pay
                </label>
            </div>
            <button type="submit" class="pay-btn"><i class="fas fa-lock"></i> Pay with Wallet</button>
        </form>
        `;
    } else if (method === 'cod') {
        html = `
        <div class="cod-info">
            <i class="fas fa-money-bill-wave"></i>
            <h3>Cash on Delivery</h3>
            <p>Pay when you receive your order</p>
            <ul>
                <li><i class="fas fa-check"></i> No advance payment required</li>
                <li><i class="fas fa-check"></i> Pay in cash to delivery person</li>
                <li><i class="fas fa-check"></i> Extra ₹50 COD charges apply</li>
            </ul>
            <button onclick="processPayment(event, 'cod')" class="pay-btn"><i class="fas fa-check"></i> Confirm Order</button>
        </div>
        `;
    }
    
    formsDiv.innerHTML = html;
}

function selectUPI(app) {
    showToast(`Opening ${app.toUpperCase()}...`, 'info');
}

function processPayment(event, method) {
    if (event) event.preventDefault();
    
    if (!currentUser) {
        closePaymentModal();
        showToast('Please login to complete your order!', 'error');
        openAuthModal();
        return;
    }
    
    showLoading();
    closePaymentModal();
    
    setTimeout(() => {
        hideLoading();
        const orderId = '#' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const total = document.getElementById("total-price")?.innerText || '₹0';
        
        // Save order to user's order history
        const newOrder = {
            orderId,
            userId: currentUser.id,
            items: [...cart],
            total: parseInt(total.replace(/[^0-9]/g, '')),
            date: new Date().toISOString(),
            status: 'Processing',
            paymentMethod: method
        };
        
        userOrders.push(newOrder);
        localStorage.setItem("userOrders", JSON.stringify(userOrders));
        
        showToast('Payment successful! 🎉', 'success');
        
        setTimeout(() => {
            alert(`✅ Order Confirmed!\n\nOrder ID: ${orderId}\nAmount Paid: ${total}\nPayment Method: ${method.toUpperCase()}\n\nThank you for shopping with ShopElite!\nYou will receive a confirmation email shortly.`);
            
            cart = [];
            appliedCoupon = null;
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCart();
            updateCartCount();
        }, 500);
    }, 2000);
}

// User Account Functions
function toggleUserMenu() {
    const modal = document.getElementById("user-modal");
    if (modal) modal.classList.toggle("active");
}

function showOrders() {
    toggleUserMenu();
    showToast('Order history feature coming soon!', 'info');
}

function showProfile() {
    toggleUserMenu();
    showToast('Profile edit feature coming soon!', 'info');
}

function showAddresses() {
    toggleUserMenu();
    showToast('Address management feature coming soon!', 'info');
}

function logout() {
    toggleUserMenu();
    showToast('Logged out successfully!', 'success');
}

// User Authentication System
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let users = JSON.parse(localStorage.getItem("users")) || [];
let userOrders = JSON.parse(localStorage.getItem("userOrders")) || [];
let userAddresses = JSON.parse(localStorage.getItem("userAddresses")) || [];

// Initialize User on Load
function initializeUser() {
    updateUserDisplay();
    if (currentUser) {
        loadUserData();
    }
}

function updateUserDisplay() {
    const userName = document.getElementById("user-name");
    const accountLinks = document.querySelectorAll('.nav-item');
    
    accountLinks.forEach(link => {
        if (link.textContent.includes('Account')) {
            if (currentUser) {
                link.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name.split(' ')[0]}`;
            } else {
                link.innerHTML = `<i class="fas fa-user"></i> Account`;
            }
        }
    });
}

// Toggle User Menu
function toggleUserMenu() {
    const modal = document.getElementById("user-modal");
    const bodyContent = document.getElementById("user-body-content");
    
    if (!modal || !bodyContent) return;
    
    if (!currentUser) {
        modal.classList.remove("active");
        openAuthModal();
        return;
    }
    
    // Display logged-in user menu
    bodyContent.innerHTML = `
        <div class="user-body">
            <div class="user-header">
                <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                <h3>${currentUser.name}</h3>
                <p>${currentUser.email}</p>
                <span class="user-badge"><i class="fas fa-crown"></i> ${currentUser.membershipLevel || 'Silver'} Member</span>
            </div>
            <div class="user-stats">
                <div class="stat-card">
                    <i class="fas fa-shopping-bag"></i>
                    <div>
                        <h4>${userOrders.filter(o => o.userId === currentUser.id).length}</h4>
                        <p>Orders</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-heart"></i>
                    <div>
                        <h4>${wishlist.length}</h4>
                        <p>Wishlist</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-wallet"></i>
                    <div>
                        <h4>₹${currentUser.walletBalance || 0}</h4>
                        <p>Wallet</p>
                    </div>
                </div>
            </div>
            <div class="user-menu">
                <a href="#" onclick="showOrders()"><i class="fas fa-box"></i> My Orders</a>
                <a href="#" onclick="showProfile()"><i class="fas fa-user-edit"></i> Edit Profile</a>
                <a href="#" onclick="showAddresses()"><i class="fas fa-map-marker-alt"></i> Saved Addresses</a>
                <a href="#" onclick="toggleWishlist(); toggleUserMenu();"><i class="fas fa-heart"></i> Wishlist</a>
                <a href="#" onclick="showCoupons()"><i class="fas fa-ticket-alt"></i> My Coupons</a>
                <a href="#" onclick="showWallet()"><i class="fas fa-wallet"></i> Wallet</a>
                <a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
        </div>
    `;
    
    modal.classList.toggle("active");
}

// Authentication Modal
function openAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
        modal.classList.add("active");
        switchAuthTab('login');
    }
}

function closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) modal.classList.remove("active");
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    const formsDiv = document.getElementById("auth-forms");
    if (!formsDiv) return;
    
    if (tab === 'login') {
        formsDiv.innerHTML = `
            <form class="auth-form" onsubmit="handleLogin(event)">
                <h3><i class="fas fa-sign-in-alt"></i> Welcome Back!</h3>
                <div class="form-group">
                    <label><i class="fas fa-envelope"></i> Email</label>
                    <input type="email" id="login-email" placeholder="Enter your email" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-lock"></i> Password</label>
                    <input type="password" id="login-password" placeholder="Enter your password" required>
                </div>
                <div class="form-options">
                    <label><input type="checkbox"> Remember me</label>
                    <a href="#" onclick="showToast('Feature coming soon!', 'info')">Forgot Password?</a>
                </div>
                <button type="submit" class="auth-btn"><i class="fas fa-sign-in-alt"></i> Login</button>
                <div class="social-login">
                    <p>Or login with</p>
                    <div class="social-btns">
                        <button type="button" onclick="socialLogin('google')"><i class="fab fa-google"></i> Google</button>
                        <button type="button" onclick="socialLogin('facebook')"><i class="fab fa-facebook"></i> Facebook</button>
                    </div>
                </div>
            </form>
        `;
    } else {
        formsDiv.innerHTML = `
            <form class="auth-form" onsubmit="handleRegister(event)">
                <h3><i class="fas fa-user-plus"></i> Create Account</h3>
                <div class="form-group">
                    <label><i class="fas fa-user"></i> Full Name</label>
                    <input type="text" id="reg-name" placeholder="Enter your full name" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-envelope"></i> Email</label>
                    <input type="email" id="reg-email" placeholder="Enter your email" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-phone"></i> Phone Number</label>
                    <input type="tel" id="reg-phone" placeholder="Enter your phone number" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-lock"></i> Password</label>
                    <input type="password" id="reg-password" placeholder="Create a password" required minlength="6">
                </div>
                <div class="form-group">
                    <label><i class="fas fa-lock"></i> Confirm Password</label>
                    <input type="password" id="reg-confirm-password" placeholder="Confirm your password" required>
                </div>
                <div class="form-options">
                    <label><input type="checkbox" required> I agree to Terms & Conditions</label>
                </div>
                <button type="submit" class="auth-btn"><i class="fas fa-user-plus"></i> Register</button>
            </form>
        `;
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        closeAuthModal();
        updateUserDisplay();
        showToast(`Welcome back, ${user.name}! 🎉`, 'success');
    } else {
        showToast('Invalid email or password!', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const phone = document.getElementById("reg-phone").value;
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm-password").value;
    
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        showToast('Email already registered!', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        membershipLevel: 'Silver',
        walletBalance: 0,
        joinedDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    
    closeAuthModal();
    updateUserDisplay();
    showToast(`Account created successfully! Welcome ${name}! 🎉`, 'success');
}

function socialLogin(provider) {
    showToast(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login coming soon!`, 'info');
}

function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    updateUserDisplay();
    toggleUserMenu();
    showToast('Logged out successfully!', 'success');
}

// Profile Management
function showProfile() {
    const modal = document.getElementById("user-modal");
    const bodyContent = document.getElementById("user-body-content");
    
    if (!bodyContent) return;
    
    bodyContent.innerHTML = `
        <div class="profile-edit">
            <h2><i class="fas fa-user-edit"></i> Edit Profile</h2>
            <form onsubmit="updateProfile(event)">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="profile-name" value="${currentUser.name}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="profile-email" value="${currentUser.email}" required>
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" id="profile-phone" value="${currentUser.phone}" required>
                </div>
                <div class="form-group">
                    <label>Date of Birth</label>
                    <input type="date" id="profile-dob" value="${currentUser.dob || ''}">
                </div>
                <div class="form-group">
                    <label>Gender</label>
                    <select id="profile-gender">
                        <option value="">Select</option>
                        <option value="male" ${currentUser.gender === 'male' ? 'selected' : ''}>Male</option>
                        <option value="female" ${currentUser.gender === 'female' ? 'selected' : ''}>Female</option>
                        <option value="other" ${currentUser.gender === 'other' ? 'selected' : ''}>Other</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn-primary"><i class="fas fa-save"></i> Save Changes</button>
                    <button type="button" onclick="toggleUserMenu()" class="btn-secondary">Cancel</button>
                </div>
            </form>
        </div>
    `;
}

function updateProfile(event) {
    event.preventDefault();
    
    currentUser.name = document.getElementById("profile-name").value;
    currentUser.email = document.getElementById("profile-email").value;
    currentUser.phone = document.getElementById("profile-phone").value;
    currentUser.dob = document.getElementById("profile-dob").value;
    currentUser.gender = document.getElementById("profile-gender").value;
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem("users", JSON.stringify(users));
    }
    
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    updateUserDisplay();
    showToast('Profile updated successfully!', 'success');
    toggleUserMenu();
}

// Orders Management
function showOrders() {
    const modal = document.getElementById("user-modal");
    const bodyContent = document.getElementById("user-body-content");
    
    if (!bodyContent) return;
    
    const myOrders = userOrders.filter(o => o.userId === currentUser.id);
    
    let ordersHTML = '<div class="orders-section"><h2><i class="fas fa-box"></i> My Orders</h2>';
    
    if (myOrders.length === 0) {
        ordersHTML += '<div class="empty-state"><i class="fas fa-box-open"></i><h3>No orders yet</h3><p>Start shopping to see your orders here!</p></div>';
    } else {
        myOrders.reverse().forEach(order => {
            ordersHTML += `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <h4>Order ${order.orderId}</h4>
                            <p>${new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span class="order-status ${order.status}">${order.status}</span>
                    </div>
                    <div class="order-items">
                        ${order.items.slice(0, 3).map(item => `
                            <div class="order-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div>
                                    <h5>${item.name}</h5>
                                    <p>Qty: ${item.quantity} × ₹${item.price.toLocaleString()}</p>
                                </div>
                            </div>
                        `).join('')}
                        ${order.items.length > 3 ? `<p>+${order.items.length - 3} more items</p>` : ''}
                    </div>
                    <div class="order-footer">
                        <div class="order-total">Total: <strong>₹${order.total.toLocaleString()}</strong></div>
                        <button onclick="trackOrder('${order.orderId}')" class="btn-secondary"><i class="fas fa-truck"></i> Track Order</button>
                    </div>
                </div>
            `;
        });
    }
    
    ordersHTML += '</div>';
    bodyContent.innerHTML = ordersHTML;
}

function trackOrder(orderId) {
    showToast(`Tracking order ${orderId}...`, 'info');
    setTimeout(() => {
        alert(`Order ${orderId} Status:\n\n✅ Order Placed\n✅ Payment Confirmed\n🚚 Out for Delivery\n📦 Expected Delivery: Tomorrow`);
    }, 500);
}

// Address Management
function showAddresses() {
    const modal = document.getElementById("user-modal");
    const bodyContent = document.getElementById("user-body-content");
    
    if (!bodyContent) return;
    
    const myAddresses = userAddresses.filter(a => a.userId === currentUser.id);
    
    let addressHTML = '<div class="address-section"><h2><i class="fas fa-map-marker-alt"></i> Saved Addresses</h2>';
    addressHTML += '<button onclick="addNewAddress()" class="btn-primary"><i class="fas fa-plus"></i> Add New Address</button>';
    
    if (myAddresses.length === 0) {
        addressHTML += '<div class="empty-state"><i class="fas fa-map-marked-alt"></i><h3>No saved addresses</h3><p>Add an address for faster checkout!</p></div>';
    } else {
        myAddresses.forEach(addr => {
            addressHTML += `
                <div class="address-card ${addr.isDefault ? 'default' : ''}">
                    ${addr.isDefault ? '<span class="default-badge">Default</span>' : ''}
                    <h4>${addr.type} ${addr.isDefault ? '' : '<button onclick="setDefaultAddress(' + addr.id + ')" class="link-btn">Set as Default</button>'}</h4>
                    <p>${addr.name} | ${addr.phone}</p>
                    <p>${addr.address}, ${addr.city}, ${addr.state} - ${addr.pincode}</p>
                    <div class="address-actions">
                        <button onclick="editAddress(${addr.id})"><i class="fas fa-edit"></i> Edit</button>
                        <button onclick="deleteAddress(${addr.id})"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                </div>
            `;
        });
    }
    
    addressHTML += '</div>';
    bodyContent.innerHTML = addressHTML;
}

function addNewAddress() {
    const bodyContent = document.getElementById("user-body-content");
    bodyContent.innerHTML = `
        <div class="address-form">
            <h2><i class="fas fa-plus"></i> Add New Address</h2>
            <form onsubmit="saveAddress(event)">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="addr-name" required>
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" id="addr-phone" required>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <textarea id="addr-address" rows="3" required></textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>City</label>
                        <input type="text" id="addr-city" required>
                    </div>
                    <div class="form-group">
                        <label>State</label>
                        <input type="text" id="addr-state" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Pincode</label>
                        <input type="text" id="addr-pincode" maxlength="6" required>
                    </div>
                    <div class="form-group">
                        <label>Address Type</label>
                        <select id="addr-type">
                            <option value="Home">Home</option>
                            <option value="Work">Work</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>
                <div class="form-options">
                    <label><input type="checkbox" id="addr-default"> Set as default address</label>
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn-primary"><i class="fas fa-save"></i> Save Address</button>
                    <button type="button" onclick="showAddresses()" class="btn-secondary">Cancel</button>
                </div>
            </form>
        </div>
    `;
}

function saveAddress(event) {
    event.preventDefault();
    
    const newAddress = {
        id: Date.now(),
        userId: currentUser.id,
        name: document.getElementById("addr-name").value,
        phone: document.getElementById("addr-phone").value,
        address: document.getElementById("addr-address").value,
        city: document.getElementById("addr-city").value,
        state: document.getElementById("addr-state").value,
        pincode: document.getElementById("addr-pincode").value,
        type: document.getElementById("addr-type").value,
        isDefault: document.getElementById("addr-default").checked
    };
    
    if (newAddress.isDefault) {
        userAddresses.forEach(a => {
            if (a.userId === currentUser.id) a.isDefault = false;
        });
    }
    
    userAddresses.push(newAddress);
    localStorage.setItem("userAddresses", JSON.stringify(userAddresses));
    
    showToast('Address saved successfully!', 'success');
    showAddresses();
}

function setDefaultAddress(id) {
    userAddresses.forEach(a => {
        if (a.userId === currentUser.id) a.isDefault = false;
        if (a.id === id) a.isDefault = true;
    });
    localStorage.setItem("userAddresses", JSON.stringify(userAddresses));
    showToast('Default address updated!', 'success');
    showAddresses();
}

function deleteAddress(id) {
    if (confirm('Are you sure you want to delete this address?')) {
        userAddresses = userAddresses.filter(a => a.id !== id);
        localStorage.setItem("userAddresses", JSON.stringify(userAddresses));
        showToast('Address deleted!', 'info');
        showAddresses();
    }
}

function editAddress(id) {
    showToast('Edit address feature coming soon!', 'info');
}

// Wallet Management
function showWallet() {
    const bodyContent = document.getElementById("user-body-content");
    bodyContent.innerHTML = `
        <div class="wallet-section">
            <h2><i class="fas fa-wallet"></i> My Wallet</h2>
            <div class="wallet-balance">
                <h3>Available Balance</h3>
                <h1>₹${currentUser.walletBalance || 0}</h1>
            </div>
            <div class="wallet-actions">
                <button onclick="addMoney()" class="btn-primary"><i class="fas fa-plus"></i> Add Money</button>
                <button onclick="showTransactions()" class="btn-secondary"><i class="fas fa-history"></i> Transactions</button>
            </div>
            <div class="wallet-info">
                <h4>Benefits:</h4>
                <ul>
                    <li><i class="fas fa-check"></i> Instant refunds</li>
                    <li><i class="fas fa-check"></i> Faster checkout</li>
                    <li><i class="fas fa-check"></i> Exclusive cashback offers</li>
                </ul>
            </div>
        </div>
    `;
}

function addMoney() {
    const amount = prompt('Enter amount to add to wallet:');
    if (amount && !isNaN(amount) && amount > 0) {
        currentUser.walletBalance = (currentUser.walletBalance || 0) + parseInt(amount);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        showToast(`₹${amount} added to wallet!`, 'success');
        showWallet();
    }
}

function showTransactions() {
    showToast('Transaction history coming soon!', 'info');
}

function loadUserData() {
    // Load user-specific data
}
