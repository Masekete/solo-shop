/* ============================================
   SOLOBLUEPRINT - JAVASCRIPT
   Clean, organized, and fully functional
   ============================================ */

// ========== PRODUCT DATA ==========
const products = [
  // EXISTING T-SHIRTS
  {
    id: 0,
    name: '"BOY" Graphic Tee',
    price: 'R250',
    images: ['./BOY.jpg', './BOY.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'The "BOY" graphic tee represents the raw energy and fearless spirit of youth. Crafted for those who refuse to be defined by others, this piece embodies the journey of self-discovery and the courage to bet on yourself.',
    details: {
      fit: '',
      material: '',
      neckType: ''
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 2,
    name: 'Soloblueprint T-shirt Yellow',
    price: 'R250',
    images: ['./originals 2.jpg', './originals 1.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'The original. The foundation. This Soloblueprint tee represents where it all began, a simple idea that grew into a movement. Crafted for those who are brave enough to walk alone and proud enough to stand different. Yellow represents clarity, optimism, and fearless ambition. You don’t wait for light, you are the light.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 4,
    name: 'Solo Graphic Tee Red',
    price: 'R250',
    images: ['./solo graphic.jpg', './originals8.jpeg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'Sometimes you have to go solo to discover your true power. This graphic tee celebrates the courage it takes to walk your own path, to trust your vision when no one else can see it.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  
  
  {
    id: 6,
    name: 'Soloblueprint T-shirt Black',
    price: 'R250',
    images: ['./originals7.jpeg', './originals7.jpeg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'The original. The foundation. This Soloblueprint tee represents where it all began, a simple idea that grew into a movement. Crafted for those who are brave enough to walk alone and proud enough to stand different. Black represents power, resilience, and self-mastery. You move different. You don’t fold.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 7,
    name: 'Soloblueprint T-shirt Blue',
    price: 'R250',
    images: ['./originals9.jpeg', './originals9.jpeg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'The original. The foundation. This Soloblueprint tee represents where it all began, a simple idea that grew into a movement. Crafted for those who are brave enough to walk alone and proud enough to stand different. Blue represents loyalty, confidence, and vision. You build in silence. You win with purpose.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 8,
    name: 'Soloblueprint T-shirt Red',
    price: 'R250',
    images: ['./originals11.jpeg', './originals11.jpeg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'The original. The foundation. This Soloblueprint tee represents where it all began, a simple idea that grew into a movement. Crafted for those who are brave enough to walk alone and proud enough to stand different. Red represents passion, hunger, and bold action. You don’t chase, you dominate.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  
  
   
  {
    id: 11,
    name: 'OM Graphic Tee',
    price: 'R250',
    images: ['./originals6.jpeg', './INSERT_IMAGE_LINK_HERE.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'Your product story here...',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 12,
    name: 'Solo Graphic Tee Purple',
    price: 'R250',
    images: ['./originals8.jpeg', './solo graphic.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 't-shirt',
    story: 'Sometimes you have to go solo to discover your true power. This graphic tee celebrates the courage it takes to walk your own path, to trust your vision when no one else can see it. Purple represent royalty, a represatation of the Kings and Queens we are.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Round'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  
  // EXISTING HOODIES
  {
    id: 1,
    name: 'Soloblueprint Hoodie BY',
    price: 'R350',
    images: ['./hoodie 1.jpg', './HoodieRw.jpeg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'hoodie',
    story: 'Designed for dreamers and doers, this Soloblueprint hoodie is more than just comfort—it\'s a statement. Born from late-night hustle sessions and early morning ambitions, it wraps you in the warmth of your own potential.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Hooded'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 3,
    name: 'Soloblueprint Hoodie RW',
    price: 'R350',
    images: ['./hoodie 3.jpg', './hoodie 3.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'hoodie',
    story: 'Excellence is not an accident, it is a choice. This premium hoodie was crafted for the relentless, the ones who show up when motivation fades. Built for comfort during long grinds and styled for celebration.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Hooded'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  
  {
    id: 16,
    name: 'Soloblueprint Hoodie WB',
    price: 'R350',
    images: ['./HoodieBw.jpeg', './HoodieBw.jpeg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'hoodie',
    story: 'This heavyweight Hoodie was designed for the builders, the ones laying bricks in silence while the world sleeps. Made for the late nights, the early mornings, and the vision that refuses to die. Crafted for durability through the grind and styled for the moment your hard work speaks for itself.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Hooded'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  },
  {
    id: 17,
    name: 'White and Black Hoodie BW',
    price: 'R350',
    images: ['./HoodieWb.jpeg', 'HoodieWb.jpeg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'hoodie',
    story: 'Comfort is earned, not given.This premium hoodie was designed for the self-made, the ones who stay locked in when nobody’s watching. Crafted for warmth through cold seasons and colder doubts. Built for the grind, styled for the glow-up.',
    details: {
      fit: 'Relaxed',
      material: 'Cotton',
      neckType: 'Hooded'
    },
    careInstructions: [
      'Do not iron on print',
      'Wash and iron inside out',
      'Wash with similar colours',
      'Do not dry clean'
    ]
  }
];

// ========== STATE MANAGEMENT ==========
// Cart and Wishlist work in MEMORY - no database needed!
// They reset when page is refreshed (perfect for demo)
let currentProduct = null;
let quantity = 1;
let currentCarouselIndex = 0;
let currentImageIndex = 0;
let isWishlisted = false;
let cart = []; // Stores items in browser memory only
let wishlist = []; // Stores items in browser memory only

// ========== DOM ELEMENTS ==========
const elements = {
  hamburger: document.getElementById('hamburger'),
  navMenu: document.getElementById('nav-menu'),
  shopToggle: document.getElementById('shop-toggle'),
  shopDropdown: document.getElementById('shop-dropdown'),
  productGrid: document.getElementById('productGrid'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  carouselDots: document.getElementById('carouselDots'),
  modal: document.getElementById('quickViewModal'),
  modalOverlay: document.getElementById('modalOverlay'),
  closeModalBtn: document.getElementById('closeModal'),
  modalImg: document.getElementById('modalImg'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  productStory: document.getElementById('productStory'),
  productDetailsList: document.getElementById('productDetailsList'),
  careInstructionsList: document.getElementById('careInstructionsList'),
  imageThumbnails: document.getElementById('imageThumbnails'),
  prevImage: document.getElementById('prevImage'),
  nextImage: document.getElementById('nextImage'),
  sizeOptions: document.getElementById('sizeOptions'),
  qtyInput: document.getElementById('qtyInput'),
  qtyMinus: document.getElementById('qtyMinus'),
  qtyPlus: document.getElementById('qtyPlus'),
  addToCartBtn: document.getElementById('addToCartBtn'),
  addToWishlistBtn: document.getElementById('addToWishlistBtn'),
  hoodiesGrid: document.getElementById('hoodiesGrid'),
  tshirtsGrid: document.getElementById('tshirtsGrid'),
  accessoriesGrid: document.getElementById('accessoriesGrid'),
  
  // Cart & Wishlist panels
  cartIcon: document.getElementById('cartIcon'),
  wishlistIcon: document.getElementById('wishlistIcon'),
  cartBadge: document.getElementById('cartBadge'),
  wishlistBadge: document.getElementById('wishlistBadge'),
  cartPanel: document.getElementById('cartPanel'),
  wishlistPanel: document.getElementById('wishlistPanel'),
  cartOverlay: document.getElementById('cartOverlay'),
  wishlistOverlay: document.getElementById('wishlistOverlay'),
  closeCart: document.getElementById('closeCart'),
  closeWishlist: document.getElementById('closeWishlist'),
  cartItems: document.getElementById('cartItems'),
  wishlistItems: document.getElementById('wishlistItems'),
  cartFooter: document.getElementById('cartFooter'),
  cartTotal: document.getElementById('cartTotal')
};

// ========== SHOP SECTIONS FUNCTIONS ==========

function renderShopSections() {
  const hoodies = products.filter(p => p.category === 'hoodie');
  const tshirts = products.filter(p => p.category === 't-shirt');
  const accessories = products.filter(p => p.category === 'accessory');
  
  if (elements.hoodiesGrid && hoodies.length > 0) {
    elements.hoodiesGrid.innerHTML = hoodies.map(product => createShopProductCard(product)).join('');
  }
  
  if (elements.tshirtsGrid && tshirts.length > 0) {
    elements.tshirtsGrid.innerHTML = tshirts.map(product => createShopProductCard(product)).join('');
  }
  
  if (elements.accessoriesGrid) {
    if (accessories.length > 0) {
      elements.accessoriesGrid.innerHTML = accessories.map(product => createShopProductCard(product)).join('');
    } else {
      elements.accessoriesGrid.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1 / -1;">Coming soon...</p>';
    }
  }
  
  setTimeout(() => {
    document.querySelectorAll('.shop-product-card').forEach(card => {
      const productId = parseInt(card.dataset.productId);
      card.addEventListener('click', () => openModal(productId));
    });
  }, 100);
}

function createShopProductCard(product) {
  return `
    <div class="product-card shop-product-card" data-product-id="${product.id}">
      <div class="product-img-wrapper">
        <img src="${product.images[0]}" alt="${product.name}" class="product-img">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${product.price}</p>
      </div>
    </div>
  `;
}

// ========== NAVIGATION FUNCTIONS ==========

function toggleMobileMenu() {
  elements.navMenu.classList.toggle('active');
  const icon = elements.hamburger.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
}

function toggleShopDropdown(e) {
  e.preventDefault();
  elements.shopDropdown.classList.toggle('open');
  const caret = elements.shopToggle.querySelector('.fa-caret-down');
  if (caret) {
    caret.classList.toggle('fa-caret-up');
  }
}

function closeDropdownOutside(e) {
  if (!elements.shopToggle.contains(e.target) && !elements.shopDropdown.contains(e.target)) {
    elements.shopDropdown.classList.remove('open');
    const caret = elements.shopToggle.querySelector('.fa-caret-down');
    if (caret) {
      caret.classList.remove('fa-caret-up');
    }
  }
}

function closeMobileMenuOutside(e) {
  if (!elements.navMenu.contains(e.target) && !elements.hamburger.contains(e.target)) {
    elements.navMenu.classList.remove('active');
    const icon = elements.hamburger.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  }
}

// ========== CAROUSEL FUNCTIONS ==========

function initCarouselDots() {
  if (window.innerWidth >= 1200) {
    const totalSlides = Math.ceil(products.length / 3);
    elements.carouselDots.innerHTML = '';
    
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = `dot ${i === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => goToSlide(i));
      elements.carouselDots.appendChild(dot);
    }
  }
}

function updateActiveDot() {
  const dots = elements.carouselDots.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentCarouselIndex);
  });
}

function goToSlide(index) {
  if (window.innerWidth >= 1200) {
    const totalSlides = Math.ceil(products.length / 3);
    currentCarouselIndex = Math.max(0, Math.min(index, totalSlides - 1));
    
    const cardWidth = elements.productGrid.querySelector('.product-card').offsetWidth;
    const gap = 30;
    const offset = -(currentCarouselIndex * 3 * (cardWidth + gap));
    
    elements.productGrid.style.transform = `translateX(${offset}px)`;
    updateActiveDot();
    updateCarouselButtons();
  }
}

function navigateCarousel(direction) {
  if (window.innerWidth >= 1200) {
    const totalSlides = Math.ceil(products.length / 3);
    const newIndex = currentCarouselIndex + direction;
    
    if (newIndex >= 0 && newIndex < totalSlides) {
      goToSlide(newIndex);
    }
  }
}

function updateCarouselButtons() {
  if (window.innerWidth >= 1200) {
    const totalSlides = Math.ceil(products.length / 3);
    elements.prevBtn.disabled = currentCarouselIndex === 0;
    elements.nextBtn.disabled = currentCarouselIndex === totalSlides - 1;
  }
}

function handleResize() {
  if (window.innerWidth >= 1200) {
    initCarouselDots();
    updateCarouselButtons();
    elements.productGrid.style.transform = 'translateX(0)';
    currentCarouselIndex = 0;
  } else {
    elements.carouselDots.innerHTML = '';
    elements.productGrid.style.transform = 'translateX(0)';
  }
}

// ========== IMAGE CAROUSEL FUNCTIONS ==========

function updateModalImage() {
  if (!currentProduct || !currentProduct.images) return;
  
  elements.modalImg.src = currentProduct.images[currentImageIndex];
  
  const thumbnails = elements.imageThumbnails.querySelectorAll('.thumbnail');
  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle('active', index === currentImageIndex);
  });
  
  if (elements.prevImage && elements.nextImage) {
    elements.prevImage.disabled = currentImageIndex === 0;
    elements.nextImage.disabled = currentImageIndex === currentProduct.images.length - 1;
  }
}

function navigateImage(direction) {
  if (!currentProduct) return;
  
  const newIndex = currentImageIndex + direction;
  if (newIndex >= 0 && newIndex < currentProduct.images.length) {
    currentImageIndex = newIndex;
    updateModalImage();
  }
}

function renderImageThumbnails() {
  if (!currentProduct || !elements.imageThumbnails) return;
  
  elements.imageThumbnails.innerHTML = '';
  
  currentProduct.images.forEach((image, index) => {
    const thumb = document.createElement('img');
    thumb.src = image;
    thumb.alt = `${currentProduct.name} view ${index + 1}`;
    thumb.className = `thumbnail ${index === currentImageIndex ? 'active' : ''}`;
    thumb.addEventListener('click', () => {
      currentImageIndex = index;
      updateModalImage();
    });
    elements.imageThumbnails.appendChild(thumb);
  });
}

// ========== PRODUCT DETAILS FUNCTIONS ==========

function renderProductDetails() {
  if (!currentProduct || !elements.productDetailsList) return;
  
  const details = currentProduct.details;
  elements.productDetailsList.innerHTML = '';
  
  if (details.fit) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="detail-label">Fit:</span> ${details.fit}`;
    elements.productDetailsList.appendChild(li);
  }
  
  if (details.material) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="detail-label">Material:</span> ${details.material}`;
    elements.productDetailsList.appendChild(li);
  }
  
  if (details.neckType) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="detail-label">Neck Type:</span> ${details.neckType}`;
    elements.productDetailsList.appendChild(li);
  }
  
  if (!details.fit && !details.material && !details.neckType) {
    elements.productDetailsList.innerHTML = '<li style="list-style: none;">Details coming soon...</li>';
  }
}

function renderCareInstructions() {
  if (!currentProduct || !elements.careInstructionsList) return;
  
  elements.careInstructionsList.innerHTML = '';
  
  currentProduct.careInstructions.forEach(instruction => {
    const li = document.createElement('li');
    li.textContent = instruction;
    elements.careInstructionsList.appendChild(li);
  });
}

// ========== MODAL FUNCTIONS ==========

function getSimilarProducts(currentProductId) {
  const current = products.find(p => p.id === currentProductId);
  if (!current) return [];
  
  return products.filter(p => 
    p.id !== currentProductId && 
    p.category === current.category
  );
}

function renderSimilarProducts(productId) {
  const similarProducts = getSimilarProducts(productId);
  const container = document.getElementById('similarProductsGrid');
  
  if (!container) return;
  
  container.innerHTML = '';
  
  const section = document.getElementById('similarProductsSection');
  if (similarProducts.length === 0) {
    if (section) section.style.display = 'none';
    return;
  }
  
  if (section) section.style.display = 'block';
  
  similarProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'similar-product-card';
    card.innerHTML = `
      <img src="${product.images[0]}" alt="${product.name}" class="similar-product-img">
      <div class="similar-product-info">
        <div class="similar-product-name">${product.name}</div>
        <div class="similar-product-price">${product.price}</div>
      </div>
    `;
    
    card.addEventListener('click', () => {
      openModal(product.id);
    });
    
    container.appendChild(card);
  });
}

function openModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  if (!currentProduct) return;
  
  quantity = 1;
  currentImageIndex = 0;
  isWishlisted = wishlist.some(item => item.id === productId);
  
  elements.modalImg.src = currentProduct.images[0];
  elements.modalImg.alt = currentProduct.name;
  elements.modalTitle.textContent = currentProduct.name;
  elements.modalPrice.textContent = currentProduct.price;
  elements.qtyInput.value = quantity;
  
  if (elements.productStory) {
    elements.productStory.textContent = currentProduct.story;
  }
  
  updateWishlistButton();
  populateSizes();
  renderImageThumbnails();
  renderProductDetails();
  renderCareInstructions();
  updateModalImage();
  renderSimilarProducts(productId);
  
  elements.modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  elements.modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  elements.modal.classList.remove('active');
  document.body.style.overflow = '';
  elements.modal.setAttribute('aria-hidden', 'true');
  currentProduct = null;
}

function populateSizes() {
  elements.sizeOptions.innerHTML = '';
  
  currentProduct.sizes.forEach((size, index) => {
    const btn = document.createElement('button');
    btn.className = 'size-btn';
    btn.textContent = size;
    btn.setAttribute('data-size', size);
    btn.addEventListener('click', selectSize);
    
    if (index === 0) {
      btn.classList.add('selected');
    }
    
    elements.sizeOptions.appendChild(btn);
  });
}

function selectSize(e) {
  e.stopPropagation();
  
  elements.sizeOptions.querySelectorAll('.size-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  
  e.currentTarget.classList.add('selected');
}

function changeQuantity(change) {
  quantity = Math.max(1, Math.min(10, quantity + change));
  elements.qtyInput.value = quantity;
}

function addToCart() {
  const selectedSize = elements.sizeOptions.querySelector('.size-btn.selected');
  
  if (!selectedSize) {
    showNotification('Please select a size!', 'warning');
    return;
  }
  
  const cartItem = {
    ...currentProduct,
    size: selectedSize.dataset.size,
    quantity: quantity
  };
  
  const existingItemIndex = cart.findIndex(
    item => item.id === cartItem.id && item.size === cartItem.size
  );
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push(cartItem);
  }
  
  showNotification(
    `${currentProduct.name} (Size: ${selectedSize.textContent}, Qty: ${quantity}) added to cart!`,
    'success'
  );
  
  closeModal();
  updateCartCount();
}

function toggleWishlist() {
  const existingIndex = wishlist.findIndex(item => item.id === currentProduct.id);
  
  if (existingIndex > -1) {
    wishlist.splice(existingIndex, 1);
    isWishlisted = false;
    showNotification(`${currentProduct.name} removed from wishlist`, 'info');
  } else {
    wishlist.push(currentProduct);
    isWishlisted = true;
    showNotification(`${currentProduct.name} added to wishlist`, 'success');
  }
  
  updateWishlistButton();
  updateWishlistCount();
}

function updateWishlistButton() {
  const icon = elements.addToWishlistBtn.querySelector('i');
  
  if (isWishlisted) {
    elements.addToWishlistBtn.classList.add('active');
    icon.className = 'fas fa-heart';
  } else {
    elements.addToWishlistBtn.classList.remove('active');
    icon.className = 'far fa-heart';
  }
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  console.log(`Cart total: ${totalItems} items`);
  
  // Update badge
  if (elements.cartBadge) {
    elements.cartBadge.textContent = totalItems;
    if (totalItems > 0) {
      elements.cartBadge.classList.add('active');
    } else {
      elements.cartBadge.classList.remove('active');
    }
  }
  
  // Re-render cart panel if open
  if (elements.cartPanel && elements.cartPanel.classList.contains('active')) {
    renderCartItems();
  }
}

function updateWishlistCount() {
  console.log(`Wishlist total: ${wishlist.length} items`);
  
  // Update badge
  if (elements.wishlistBadge) {
    elements.wishlistBadge.textContent = wishlist.length;
    if (wishlist.length > 0) {
      elements.wishlistBadge.classList.add('active');
    } else {
      elements.wishlistBadge.classList.remove('active');
    }
  }
  
  // Re-render wishlist panel if open
  if (elements.wishlistPanel && elements.wishlistPanel.classList.contains('active')) {
    renderWishlistItems();
  }
}

// ========== CART & WISHLIST PANEL FUNCTIONS ==========

function openCart() {
  elements.cartPanel.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}

function closeCart() {
  elements.cartPanel.classList.remove('active');
  document.body.style.overflow = '';
}

function openWishlist() {
  elements.wishlistPanel.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderWishlistItems();
}

function closeWishlist() {
  elements.wishlistPanel.classList.remove('active');
  document.body.style.overflow = '';
}

function renderCartItems() {
  if (!elements.cartItems) return;
  
  if (cart.length === 0) {
    elements.cartItems.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
      </div>
    `;
    elements.cartFooter.style.display = 'none';
    return;
  }
  
  elements.cartItems.innerHTML = cart.map(item => `
    <div class="cart-item" data-item-id="${item.id}" data-item-size="${item.size}">
      <img src="${item.images[0]}" alt="${item.name}" class="item-image">
      <div class="item-details">
        <h4 class="item-name">${item.name}</h4>
        <p class="item-meta">Size: ${item.size} | Qty: ${item.quantity}</p>
        <p class="item-price">${item.price}</p>
      </div>
      <div class="item-actions">
        <button class="remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')" title="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
  
  // Calculate and show total
  const total = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace('R', ''));
    return sum + (price * item.quantity);
  }, 0);
  
  elements.cartTotal.textContent = `R${total}`;
  elements.cartFooter.style.display = 'block';
}

function renderWishlistItems() {
  if (!elements.wishlistItems) return;
  
  if (wishlist.length === 0) {
    elements.wishlistItems.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-heart"></i>
        <p>Your wishlist is empty</p>
      </div>
    `;
    return;
  }
  
  elements.wishlistItems.innerHTML = wishlist.map(item => `
    <div class="wishlist-item" data-item-id="${item.id}">
      <img src="${item.images[0]}" alt="${item.name}" class="item-image">
      <div class="item-details">
        <h4 class="item-name">${item.name}</h4>
        <p class="item-price">${item.price}</p>
        <button class="move-to-cart-btn" onclick="moveToCart(${item.id})">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
      <div class="item-actions">
        <button class="remove-btn" onclick="removeFromWishlist(${item.id})" title="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function removeFromCart(productId, size) {
  const index = cart.findIndex(item => item.id === productId && item.size === size);
  if (index > -1) {
    const item = cart[index];
    cart.splice(index, 1);
    showNotification(`${item.name} removed from cart`, 'info');
    updateCartCount();
  }
}

function removeFromWishlist(productId) {
  const index = wishlist.findIndex(item => item.id === productId);
  if (index > -1) {
    const item = wishlist[index];
    wishlist.splice(index, 1);
    showNotification(`${item.name} removed from wishlist`, 'info');
    updateWishlistCount();
  }
}

function moveToCart(productId) {
  const product = wishlist.find(item => item.id === productId);
  if (!product) return;
  
  // Remove from wishlist
  removeFromWishlist(productId);
  
  // Add to cart with first size as default
  const cartItem = {
    ...product,
    size: product.sizes[0],
    quantity: 1
  };
  
  const existingItemIndex = cart.findIndex(
    item => item.id === cartItem.id && item.size === cartItem.size
  );
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push(cartItem);
  }
  
  showNotification(`${product.name} moved to cart`, 'success');
  updateCartCount();
}

// ========== FOOTER FUNCTIONS ==========

// FAQ Accordion
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqId = question.getAttribute('data-faq');
      const answer = document.getElementById(`faq-${faqId}`);
      const isActive = question.classList.contains('active');
      
      // Close all FAQs
      document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('active'));
      
      // Open clicked FAQ if it wasn't active
      if (!isActive) {
        question.classList.add('active');
        answer.classList.add('active');
      }
    });
  });
}

// Support Accordion
function initSupportAccordion() {
  const supportQuestions = document.querySelectorAll('.support-question');
  
  supportQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const supportId = question.getAttribute('data-support');
      const answer = document.getElementById(`support-${supportId}`);
      const isActive = question.classList.contains('active');
      
      // Close all support items
      document.querySelectorAll('.support-question').forEach(q => q.classList.remove('active'));
      document.querySelectorAll('.support-answer').forEach(a => a.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        question.classList.add('active');
        answer.classList.add('active');
      }
    });
  });
}

// Order Tracking
function initOrderTracking() {
  const trackingBtn = document.getElementById('trackingBtn');
  const trackingInput = document.getElementById('trackingInput');
  const trackingResult = document.getElementById('trackingResult');
  
  if (trackingBtn && trackingInput && trackingResult) {
    trackingBtn.addEventListener('click', () => {
      const orderNumber = trackingInput.value.trim();
      
      if (!orderNumber) {
        trackingResult.innerHTML = `
          <p style="color: #f59e0b;"><i class="fas fa-exclamation-triangle"></i> Please enter an order number</p>
        `;
        trackingResult.classList.add('show');
        return;
      }
      
      // Simulate tracking (replace with real API call in production)
      trackingResult.innerHTML = `
        <p style="color: var(--accent-color); margin-bottom: 10px;"><i class="fas fa-info-circle"></i> <strong>Order #${orderNumber}</strong></p>
        <p>This is a demo. In production, this would connect to Paxi tracking API to show real-time delivery status.</p>
      `;
      trackingResult.classList.add('show');
      
      // Clear after 5 seconds
      setTimeout(() => {
        trackingResult.classList.remove('show');
        trackingInput.value = '';
      }, 5000);
    });
    
    // Allow Enter key to track
    trackingInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        trackingBtn.click();
      }
    });
  }
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${getNotificationIcon(type)}"></i>
      <span>${message}</span>
    </div>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${getNotificationColor(type)};
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 3000;
    animation: slideInRight 0.3s ease;
    max-width: 400px;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function getNotificationIcon(type) {
  const icons = {
    success: 'check-circle',
    warning: 'exclamation-triangle',
    error: 'times-circle',
    info: 'info-circle'
  };
  return icons[type] || icons.info;
}

function getNotificationColor(type) {
  const colors = {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6'
  };
  return colors[type] || colors.info;
}

const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
  }
  
  .notification-content i {
    font-size: 1.2rem;
  }
`;
document.head.appendChild(style);

// ========== EVENT LISTENERS ==========

document.addEventListener('DOMContentLoaded', () => {
  renderShopSections();
  
  // Initialize footer functionality
  initFAQAccordion();
  initSupportAccordion();
  initOrderTracking();
  
  if (elements.hamburger) {
    elements.hamburger.addEventListener('click', toggleMobileMenu);
  }
  
  if (elements.shopToggle) {
    elements.shopToggle.addEventListener('click', toggleShopDropdown);
  }
  
  document.addEventListener('click', (e) => {
    closeDropdownOutside(e);
    closeMobileMenuOutside(e);
  });
  
  if (elements.prevBtn) {
    elements.prevBtn.addEventListener('click', () => navigateCarousel(-1));
  }
  
  if (elements.nextBtn) {
    elements.nextBtn.addEventListener('click', () => navigateCarousel(1));
  }
  
  initCarouselDots();
  updateCarouselButtons();
  
  window.addEventListener('resize', handleResize);
  
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    const productId = parseInt(card.dataset.productId);
    card.addEventListener('click', () => {
      openModal(productId);
    });
    card.style.cursor = 'pointer';
  });
  
  if (elements.closeModalBtn) {
    elements.closeModalBtn.addEventListener('click', closeModal);
  }
  
  if (elements.modalOverlay) {
    elements.modalOverlay.addEventListener('click', closeModal);
  }
  
  if (elements.prevImage) {
    elements.prevImage.addEventListener('click', () => navigateImage(-1));
  }
  
  if (elements.nextImage) {
    elements.nextImage.addEventListener('click', () => navigateImage(1));
  }
  
  if (elements.qtyMinus) {
    elements.qtyMinus.addEventListener('click', () => changeQuantity(-1));
  }
  
  if (elements.qtyPlus) {
    elements.qtyPlus.addEventListener('click', () => changeQuantity(1));
  }
  
  if (elements.addToCartBtn) {
    elements.addToCartBtn.addEventListener('click', addToCart);
  }
  
  if (elements.addToWishlistBtn) {
    elements.addToWishlistBtn.addEventListener('click', toggleWishlist);
  }
  
  // Cart and Wishlist panel events
  if (elements.cartIcon) {
    elements.cartIcon.addEventListener('click', openCart);
  }
  
  if (elements.wishlistIcon) {
    elements.wishlistIcon.addEventListener('click', openWishlist);
  }
  
  if (elements.closeCart) {
    elements.closeCart.addEventListener('click', closeCart);
  }
  
  if (elements.closeWishlist) {
    elements.closeWishlist.addEventListener('click', closeWishlist);
  }
  
  if (elements.cartOverlay) {
    elements.cartOverlay.addEventListener('click', closeCart);
  }
  
  if (elements.wishlistOverlay) {
    elements.wishlistOverlay.addEventListener('click', closeWishlist);
  }
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.modal.classList.contains('active')) {
      closeModal();
    }
    
    if (elements.modal.classList.contains('active')) {
      if (e.key === 'ArrowLeft') {
        navigateImage(-1);
      } else if (e.key === 'ArrowRight') {
        navigateImage(1);
      }
    }
  });
  
  if (elements.modal) {
    elements.modal.addEventListener('wheel', (e) => {
      e.stopPropagation();
    }, { passive: true });
  }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#shop') {
      return;
    }
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

console.log('%c🔥 SoloBlueprint 🔥', 'font-size: 20px; font-weight: bold; color: #e91e63;');
console.log('%cBet On Yourself', 'font-size: 14px; color: #0c1e90;');
console.log('%cWebsite loaded successfully!', 'color: #10b981;');

window.SoloBlueprint = {
  cart,
  wishlist,
  openModal,
  closeModal,
  addToCart,
  toggleWishlist,
  showNotification
};