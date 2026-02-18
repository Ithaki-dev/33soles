/**
 * 33Soles - Script Principal
 * Funcionalidades dinámicas del sitio web
 */

/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Menu show
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

// Menu hidden
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction() {
  const navMenu = document.getElementById('nav-menu');
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*=============== CHANGE BACKGROUND HEADER ===============*/
function scrollHeader() {
  const header = document.getElementById('header');
  // When the scroll is greater than 50 viewport height, add the scroll-header class
  if (this.scrollY >= 50) {
    header.classList.add('scroll-header');
  } else {
    header.classList.remove('scroll-header');
  }
}
window.addEventListener('scroll', scrollHeader);

/*=============== SHOW SCROLL TOP ===============*/
function scrollTop() {
  const scrollTop = document.getElementById('scroll-top');
  // When the scroll is higher than 560 viewport height, add the show-scroll class
  if (this.scrollY >= 560) {
    scrollTop.classList.add('show-scroll');
  } else {
    scrollTop.classList.remove('show-scroll');
  }
}
window.addEventListener('scroll', scrollTop);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');

    const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');
    
    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active-link');
      } else {
        navLink.classList.remove('active-link');
      }
    }
  });
}
window.addEventListener('scroll', scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with animation classes
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
  observer.observe(el);
});

/*=============== SMOOTH SCROLL ===============*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/*=============== PRODUCTS RENDERING ===============*/
let productsContainer;

/**
 * Render products dynamically
 * @param {Array} productsToRender - Array of products to display
 */
function renderProducts(productsToRender) {
  // Get container if not already set
  if (!productsContainer) {
    productsContainer = document.getElementById('products-container');
  }
  
  // Check if container exists
  if (!productsContainer) {
    console.error('Products container not found');
    return;
  }
  
  // Use products from global scope if none provided
  if (!productsToRender) {
    productsToRender = products;
  }
  
  // Clear container
  productsContainer.innerHTML = '';
  
  // Check if there are products
  if (productsToRender.length === 0) {
    const noProductsText = typeof t === 'function' && typeof currentLanguage === 'function' ? 
      (currentLanguage() === 'es' ? 'No se encontraron productos en esta categoría.' : 'No products found in this category.') :
      'No se encontraron productos en esta categoría.';
    
    productsContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <p style="color: var(--color-text-light); font-size: var(--font-size-xl);">
          ${noProductsText}
        </p>
      </div>
    `;
    return;
  }
  
  // Render each product
  productsToRender.forEach((product, index) => {
    const productCard = document.createElement('div');
    productCard.className = 'product__card fade-in';
    
    // Get translated values
    const productName = typeof t === 'function' ? t(product.nameKey) : product.nameKey;
    const productDesc = typeof t === 'function' ? t(product.descKey) : product.descKey;
    const productCategory = typeof t === 'function' ? t(product.categoryKey) : product.categoryKey;
    const featuredText = typeof t === 'function' && typeof currentLanguage === 'function' ? 
      (currentLanguage() === 'es' ? 'Destacado' : 'Featured') : 'Destacado';
    const consultText = typeof t === 'function' && typeof currentLanguage === 'function' ? 
      (currentLanguage() === 'es' ? 'Consultar' : 'Inquire') : 'Consultar';
    
    productCard.setAttribute('data-category', productCategory);
    productCard.style.animationDelay = `${index * 0.1}s`;
    
    productCard.innerHTML = `
      <div class="product__image">
        <img src="${product.image}" alt="${productName}" onerror="this.onerror=null; this.src='assets/images/placeholder.png';">
        ${product.featured ? `<span class="product__badge">${featuredText}</span>` : ''}
      </div>
      <div class="product__content">
        <span class="product__category">${productCategory}</span>
        <h3 class="product__title">${productName}</h3>
        <p class="product__description">${productDesc}</p>
        <div class="product__footer">
          <span class="product__price">${product.price}</span>
          <button class="product__button" onclick="contactProduct('${productName}')">
            ${consultText}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </button>
        </div>
      </div>
    `;
    
    productsContainer.appendChild(productCard);
  });
  
  // Re-observe new elements for animation
  document.querySelectorAll('.product__card.fade-in').forEach(el => {
    observer.observe(el);
  });
}

/**
 * Contact about a specific product
 * @param {string} productName - Name of the product
 */
function contactProduct(productName) {
  // Scroll to contact section
  const contactSection = document.getElementById('contact');
  const headerHeight = document.querySelector('.header').offsetHeight;
  const targetPosition = contactSection.offsetTop - headerHeight;
  
  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  });
  
  // Pre-fill message
  setTimeout(() => {
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
      messageTextarea.value = `Hola, estoy interesado en el producto: ${productName}. Me gustaría recibir más información.`;
      messageTextarea.focus();
    }
  }, 800);
}

// Initial render of all products - wait for DOM and i18n to be ready
document.addEventListener('DOMContentLoaded', function() {
  // Initialize products container
  productsContainer = document.getElementById('products-container');
  
  // Wait a bit for i18n to initialize
  setTimeout(function() {
    if (typeof products !== 'undefined' && productsContainer) {
      console.log('Rendering products:', products.length);
      renderProducts(products);
    } else {
      console.error('Products or container not found', {
        products: typeof products !== 'undefined',
        container: !!productsContainer
      });
    }
  }, 100);
});

/*=============== PRODUCT FILTERS ===============*/
const filterButtons = document.querySelectorAll('.filter__button');

filterButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('filter-active'));
    
    // Add active class to clicked button
    this.classList.add('filter-active');
    
    // Get filter category
    const filterCategory = this.getAttribute('data-filter');
    
    // Filter products
    if (filterCategory === 'all') {
      renderProducts(products);
    } else {
      // Get translated category name
      const categoryKey = `category_${filterCategory.toLowerCase()}`;
      const translatedCategory = typeof t === 'function' ? t(categoryKey) : filterCategory;
      
      const filteredProducts = products.filter(product => {
        const productCategory = typeof t === 'function' ? t(product.categoryKey) : product.categoryKey;
        return productCategory === translatedCategory;
      });
      renderProducts(filteredProducts);
    }
    
    // Smooth scroll to catalog
    const catalogSection = document.getElementById('catalog');
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = catalogSection.offsetTop - headerHeight - 50;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

/*=============== CONTACT FORM ===============*/
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      message: document.getElementById('message').value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      showFormMessage('Por favor, completa todos los campos.', 'error');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showFormMessage('Por favor, ingresa un email válido.', 'error');
      return;
    }
    
    // Simulate form submission (replace with actual API call)
    showFormMessage('Enviando mensaje...', 'success');
    
    setTimeout(() => {
      showFormMessage('¡Gracias por contactarnos! Te responderemos pronto.', 'success');
      contactForm.reset();
      
      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

/**
 * Show form message
 * @param {string} message - Message to display
 * @param {string} type - Type of message (success or error)
 */
function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form__message ${type}`;
  formMessage.style.display = 'block';
}

/*=============== NEWSLETTER FORM ===============*/
const newsletterForm = document.querySelector('.footer__newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = this.querySelector('.footer__newsletter-input');
    const email = emailInput.value;
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Por favor, ingresa un email válido.');
      return;
    }
    
    // Simulate subscription (replace with actual API call)
    alert('¡Gracias por suscribirte a nuestro newsletter!');
    emailInput.value = '';
  });
}

/*=============== PERFORMANCE OPTIMIZATION ===============*/
// Lazy loading for images
if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// Console welcome message
console.log('%c33Soles', 'font-size: 40px; font-weight: bold; color: #6B8E23;');
console.log('%cProductos Naturales para el Cuidado de la Piel', 'font-size: 14px; color: #666;');
console.log('%c🌿 Desarrollado con amor y código limpio', 'font-size: 12px; color: #999;');