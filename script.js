// Gestion du panier
let cart = [];
let cartCount = 0;
let cartTotal = 0;

// Éléments DOM
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cartModal');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const closeCartButton = document.querySelector('.close-cart');
const clearCartButton = document.querySelector('.clear-cart-btn');
const checkoutButton = document.querySelector('.checkout-btn');

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    updateCartUI();
    
    // Mobile menu toggle
    document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
        document.querySelector('nav').classList.toggle('active');
    });

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            const productPrice = parseFloat(this.getAttribute('data-price'));
            addToCart(productName, productPrice);
        });
    });

    // Show more functionality
    document.querySelector('.show-more-btn').addEventListener('click', function() {
        alert('Chargement de plus de produits...');
    });

    // Newsletter form submission
    document.querySelector('.newsletter-form form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Merci pour votre inscription avec l'adresse: ${email}`);
        this.reset();
    });

    // Cart functionality
    cartIcon.addEventListener('click', openCart);
    closeCartButton.addEventListener('click', closeCart);
    clearCartButton.addEventListener('click', clearCart);
    checkoutButton.addEventListener('click', checkout);

    // Fermer le panier en cliquant à l'extérieur
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCart();
        }
    });
});

// Fonctions du panier
function addToCart(productName, productPrice) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    updateCart();
    showAddToCartAnimation();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCart();
}

function updateQuantity(productName, change) {
    const item = cart.find(item => item.name === productName);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productName);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // Calculer le total et le nombre d'articles
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Sauvegarder dans le localStorage
    saveCartToStorage();
    
    // Mettre à jour l'interface
    updateCartUI();
}

function updateCartUI() {
    // Mettre à jour le compteur du panier
    cartCountElement.textContent = cartCount;
    
    // Mettre à jour le contenu du panier
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Votre panier est vide</p>';
    } else {
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)}€</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-product="${item.name}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn plus" data-product="${item.name}">+</button>
                    <button class="remove-item" data-product="${item.name}">🗑️</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemElement);
        });
        
        // j'ai ajouté les écouteurs d'événements pour les nouveaux boutons
        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-product');
                updateQuantity(productName, -1);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-product');
                updateQuantity(productName, 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-product');
                removeFromCart(productName);
            });
        });
    }
    
    // Mettre à jour le total
    cartTotalElement.textContent = cartTotal.toFixed(2);
}

function openCart() {
    cartModal.classList.add('active');
}

function closeCart() {
    cartModal.classList.remove('active');
}

function clearCart() {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
        cart = [];
        updateCart();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }
    
    alert(`Commande passée ! Total: ${cartTotal.toFixed(2)}€`);
    cart = [];
    updateCart();
    closeCart();
}

function showAddToCartAnimation() {
    const animation = document.createElement('div');
    animation.textContent = '✓ Ajouté au panier';
    animation.style.position = 'fixed';
    animation.style.top = '50%';
    animation.style.left = '50%';
    animation.style.transform = 'translate(-50%, -50%)';
    animation.style.backgroundColor = 'var(--green)';
    animation.style.color = 'white';
    animation.style.padding = '1rem 2rem';
    animation.style.borderRadius = '5px';
    animation.style.zIndex = '1001';
    animation.style.opacity = '0';
    animation.style.transition = 'opacity 0.3s';
    
    document.body.appendChild(animation);
    
    // Animation d'apparition
    setTimeout(() => {
        animation.style.opacity = '1';
    }, 10);
    
    // Animation de disparition
    setTimeout(() => {
        animation.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(animation);
        }, 300);
    }, 2000);
}

// Sauvegarde et chargement du panier
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}