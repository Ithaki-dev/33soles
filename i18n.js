/**
 * 33Soles - Internationalization (i18n)
 * Sistema de traducción para inglés y español
 */

const translations = {
  es: {
    // Navigation
    nav_home: "Inicio",
    nav_catalog: "Catálogo",
    nav_about: "Nosotros",
    nav_contact: "Contacto",
    
    // Hero Section
    hero_welcome: "Bienvenido a 33Soles",
    hero_title: "Cuidado Natural para tu Piel",
    hero_description: "Productos artesanales elaborados con ingredientes naturales para revelar la belleza natural de tu piel",
    hero_button: "Ver Catálogo",
    
    // Features Section
    feature1_title: "100% Natural",
    feature1_desc: "Ingredientes orgánicos y naturales",
    feature2_title: "Hecho a Mano",
    feature2_desc: "Elaboración artesanal con amor",
    feature3_title: "Sin Químicos",
    feature3_desc: "Libre de parabenos y sulfatos",
    
    // Catalog Section
    catalog_subtitle: "Nuestros Productos",
    catalog_title: "Catálogo Natural",
    catalog_description: "Descubre nuestra selección de productos naturales para el cuidado de tu piel",
    filter_all: "Todos",
    filter_creams: "Cremas",
    filter_soaps: "Jabones",
    filter_cosmetics: "Cosméticos",
    filter_oils: "Aceites",
    
    // About Section
    about_subtitle: "Nuestra Historia",
    about_title: "Sobre 33Soles",
    about_text1: "En <strong>33Soles</strong>, creemos que la naturaleza nos brinda todo lo necesario para cuidar nuestra piel de forma saludable y sostenible. Somos una empresa dedicada a la creación de productos naturales para el cuidado de la piel, elaborados artesanalmente con ingredientes orgánicos de la más alta calidad.",
    about_text2: "Cada producto es resultado de un proceso artesanal cuidadoso, donde combinamos técnicas tradicionales con conocimientos modernos sobre el cuidado de la piel. Utilizamos aceites esenciales, extractos botánicos y mantecas vegetales que respetan el equilibrio natural de tu piel.",
    about_badge_years: "Años de Experiencia",
    value1: "Ingredientes 100% naturales",
    value2: "Procesos artesanales",
    value3: "Sin crueldad animal",
    value4: "Empaques eco-friendly",
    
    // Contact Section
    contact_subtitle: "¿Tienes preguntas?",
    contact_title: "Contáctanos",
    contact_description: "Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos pronto",
    form_name_label: "Nombre Completo",
    form_name_placeholder: "Tu nombre",
    form_email_label: "Correo Electrónico",
    form_email_placeholder: "tu@email.com",
    form_message_label: "Mensaje",
    form_message_placeholder: "Escribe tu mensaje aquí...",
    form_button: "Enviar Mensaje",
    info_location_title: "Ubicación",
    info_location_text: "Envíos a todo el país",
    info_email_title: "Email",
    info_email_text: "contacto@33soles.com",
    info_phone_title: "WhatsApp",
    info_phone_text: "+XX XXX XXX XXXX",
    social_title: "Síguenos",
    
    // Footer
    footer_description: "Productos naturales artesanales para el cuidado de tu piel. Elaborados con amor y dedicación.",
    footer_links_title: "Enlaces Rápidos",
    footer_products_title: "Productos",
    footer_newsletter_title: "Newsletter",
    footer_newsletter_text: "Suscríbete para recibir novedades y ofertas especiales",
    footer_newsletter_placeholder: "Tu email",
    footer_copy: "© 2026 33Soles. Todos los derechos reservados.",
    footer_privacy: "Política de Privacidad",
    footer_terms: "Términos y Condiciones",
    
    // Products
    product_facial_cream: "Crema Facial Hidratante",
    product_facial_cream_desc: "Crema facial con aloe vera y aceite de jojoba. Hidratación profunda para todo tipo de piel.",
    product_lavender_soap: "Jabón Artesanal de Lavanda",
    product_lavender_soap_desc: "Jabón natural con aceites esenciales de lavanda. Propiedades relajantes y antisépticas.",
    product_rosehip_oil: "Aceite de Rosa Mosqueta",
    product_rosehip_oil_desc: "Aceite puro 100% natural. Regenerador celular y anti-edad para rostro y cuerpo.",
    product_shea_cream: "Crema Corporal de Karité",
    product_shea_cream_desc: "Crema corporal nutritiva con manteca de karité orgánica. Piel suave y sedosa.",
    product_charcoal_soap: "Jabón de Carbón Activado",
    product_charcoal_soap_desc: "Jabón detox con carbón activado. Limpieza profunda y purificación de la piel.",
    product_vitamin_serum: "Sérum Facial Vitamina C",
    product_vitamin_serum_desc: "Sérum iluminador con vitamina C natural. Reduce manchas y unifica el tono.",
    product_honey_soap: "Jabón de Miel y Avena",
    product_honey_soap_desc: "Jabón artesanal con miel pura y avena coloidal. Ideal para pieles sensibles.",
    product_tea_tree_oil: "Aceite Esencial de Árbol de Té",
    product_tea_tree_oil_desc: "Aceite esencial puro. Antibacteriano natural para tratamiento de imperfecciones.",
    product_night_cream: "Crema Antiedad Noche",
    product_night_cream_desc: "Crema regeneradora nocturna con retinol vegetal y colágeno marino.",
    product_lip_balm: "Bálsamo Labial Natural",
    product_lip_balm_desc: "Bálsamo labial con cera de abeja y aceite de coco. Hidratación y protección.",
    product_coffee_soap: "Jabón Exfoliante de Café",
    product_coffee_soap_desc: "Jabón artesanal con café orgánico molido. Exfoliación suave y anti-celulítico.",
    product_argan_oil: "Aceite de Argán Marroquí",
    product_argan_oil_desc: "Aceite de argán 100% puro. Nutrición intensa para cabello, rostro y cuerpo.",
    product_clay_mask: "Mascarilla Facial de Arcilla",
    product_clay_mask_desc: "Mascarilla purificante con arcilla verde. Limpia poros y elimina toxinas.",
    product_hand_cream: "Crema de Manos Reparadora",
    product_hand_cream_desc: "Crema de manos con manteca de cacao y vitamina E. Manos suaves todo el día.",
    product_rosemary_soap: "Jabón de Romero y Menta",
    product_rosemary_soap_desc: "Jabón artesanal estimulante con romero y menta. Efecto refrescante y tonificante.",
    product_rose_toner: "Tónico Facial de Rosas",
    product_rose_toner_desc: "Tónico facial con agua de rosas destilada. Refresca, tonifica y equilibra el pH.",
    
    // Categories
    category_creams: "Cremas",
    category_soaps: "Jabones",
    category_cosmetics: "Cosméticos",
    category_oils: "Aceites"
  },
  
  en: {
    // Navigation
    nav_home: "Home",
    nav_catalog: "Catalog",
    nav_about: "About",
    nav_contact: "Contact",
    
    // Hero Section
    hero_welcome: "Welcome to 33Soles",
    hero_title: "Natural Skin Care",
    hero_description: "Handcrafted products made with natural ingredients to reveal your skin's natural beauty",
    hero_button: "View Catalog",
    
    // Features Section
    feature1_title: "100% Natural",
    feature1_desc: "Organic and natural ingredients",
    feature2_title: "Handmade",
    feature2_desc: "Crafted with love and care",
    feature3_title: "Chemical Free",
    feature3_desc: "Free of parabens and sulfates",
    
    // Catalog Section
    catalog_subtitle: "Our Products",
    catalog_title: "Natural Catalog",
    catalog_description: "Discover our selection of natural skin care products",
    filter_all: "All",
    filter_creams: "Creams",
    filter_soaps: "Soaps",
    filter_cosmetics: "Cosmetics",
    filter_oils: "Oils",
    
    // About Section
    about_subtitle: "Our Story",
    about_title: "About 33Soles",
    about_text1: "At <strong>33Soles</strong>, we believe that nature provides everything we need to care for our skin in a healthy and sustainable way. We are a company dedicated to creating natural skin care products, handcrafted with the highest quality organic ingredients.",
    about_text2: "Each product is the result of a careful artisanal process, where we combine traditional techniques with modern skin care knowledge. We use essential oils, botanical extracts, and plant butters that respect your skin's natural balance.",
    about_badge_years: "Years of Experience",
    value1: "100% natural ingredients",
    value2: "Artisanal processes",
    value3: "Cruelty-free",
    value4: "Eco-friendly packaging",
    
    // Contact Section
    contact_subtitle: "Have questions?",
    contact_title: "Contact Us",
    contact_description: "We're here to help. Send us a message and we'll respond soon",
    form_name_label: "Full Name",
    form_name_placeholder: "Your name",
    form_email_label: "Email Address",
    form_email_placeholder: "your@email.com",
    form_message_label: "Message",
    form_message_placeholder: "Write your message here...",
    form_button: "Send Message",
    info_location_title: "Location",
    info_location_text: "Nationwide shipping",
    info_email_title: "Email",
    info_email_text: "contact@33soles.com",
    info_phone_title: "WhatsApp",
    info_phone_text: "+XX XXX XXX XXXX",
    social_title: "Follow Us",
    
    // Footer
    footer_description: "Handcrafted natural skin care products. Made with love and dedication.",
    footer_links_title: "Quick Links",
    footer_products_title: "Products",
    footer_newsletter_title: "Newsletter",
    footer_newsletter_text: "Subscribe to receive news and special offers",
    footer_newsletter_placeholder: "Your email",
    footer_copy: "© 2026 33Soles. All rights reserved.",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms & Conditions",
    
    // Products
    product_facial_cream: "Moisturizing Facial Cream",
    product_facial_cream_desc: "Facial cream with aloe vera and jojoba oil. Deep hydration for all skin types.",
    product_lavender_soap: "Lavender Artisanal Soap",
    product_lavender_soap_desc: "Natural soap with lavender essential oils. Relaxing and antiseptic properties.",
    product_rosehip_oil: "Rosehip Oil",
    product_rosehip_oil_desc: "100% pure natural oil. Cell regenerator and anti-aging for face and body.",
    product_shea_cream: "Shea Body Cream",
    product_shea_cream_desc: "Nourishing body cream with organic shea butter. Soft and silky skin.",
    product_charcoal_soap: "Activated Charcoal Soap",
    product_charcoal_soap_desc: "Detox soap with activated charcoal. Deep cleansing and skin purification.",
    product_vitamin_serum: "Vitamin C Facial Serum",
    product_vitamin_serum_desc: "Brightening serum with natural vitamin C. Reduces spots and evens tone.",
    product_honey_soap: "Honey and Oatmeal Soap",
    product_honey_soap_desc: "Artisanal soap with pure honey and colloidal oatmeal. Ideal for sensitive skin.",
    product_tea_tree_oil: "Tea Tree Essential Oil",
    product_tea_tree_oil_desc: "Pure essential oil. Natural antibacterial for treating imperfections.",
    product_night_cream: "Anti-Aging Night Cream",
    product_night_cream_desc: "Regenerating night cream with plant retinol and marine collagen.",
    product_lip_balm: "Natural Lip Balm",
    product_lip_balm_desc: "Lip balm with beeswax and coconut oil. Hydration and protection.",
    product_coffee_soap: "Coffee Exfoliating Soap",
    product_coffee_soap_desc: "Artisanal soap with ground organic coffee. Gentle exfoliation and anti-cellulite.",
    product_argan_oil: "Moroccan Argan Oil",
    product_argan_oil_desc: "100% pure argan oil. Intense nutrition for hair, face and body.",
    product_clay_mask: "Clay Facial Mask",
    product_clay_mask_desc: "Purifying mask with green clay. Cleanses pores and eliminates toxins.",
    product_hand_cream: "Restorative Hand Cream",
    product_hand_cream_desc: "Hand cream with cocoa butter and vitamin E. Soft hands all day.",
    product_rosemary_soap: "Rosemary and Mint Soap",
    product_rosemary_soap_desc: "Stimulating artisanal soap with rosemary and mint. Refreshing and toning effect.",
    product_rose_toner: "Rose Facial Toner",
    product_rose_toner_desc: "Facial toner with distilled rose water. Refreshes, tones and balances pH.",
    
    // Categories
    category_creams: "Creams",
    category_soaps: "Soaps",
    category_cosmetics: "Cosmetics",
    category_oils: "Oils"
  }
};

// Current language
let currentLanguage = localStorage.getItem('33soles-language') || 'es';

// Get translation
function t(key) {
  return translations[currentLanguage][key] || key;
}

// Change language
function changeLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('33soles-language', lang);
    updatePageContent();
    updateProductsDisplay();
  }
}

// Update page content
function updatePageContent() {
  // Update document language
  document.documentElement.lang = currentLanguage;
  
  // Update navigation
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      if (element.hasAttribute('placeholder')) {
        element.placeholder = t(key);
      }
    } else {
      element.innerHTML = t(key);
    }
  });
  
  // Update language selector button text
  const langButton = document.querySelector('.language-selector__current');
  if (langButton) {
    langButton.textContent = currentLanguage.toUpperCase();
  }
  
  // Update active language in dropdown
  document.querySelectorAll('.language-option').forEach(option => {
    option.classList.toggle('active', option.dataset.lang === currentLanguage);
  });
}

// Update products display based on language
function updateProductsDisplay() {
  if (typeof renderProducts === 'function' && typeof products !== 'undefined') {
    renderProducts(products);
  }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
  updatePageContent();
  
  // Language selector event listeners
  const langOptions = document.querySelectorAll('.language-option');
  langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = option.dataset.lang;
      changeLanguage(lang);
      // Close dropdown
      document.querySelector('.language-selector').classList.remove('active');
    });
  });
  
  // Toggle language dropdown
  const langSelector = document.querySelector('.language-selector__current');
  if (langSelector) {
    langSelector.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelector('.language-selector').classList.toggle('active');
    });
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    document.querySelector('.language-selector')?.classList.remove('active');
  });
});

// Export functions for use in other files
if (typeof window !== 'undefined') {
  window.t = t;
  window.changeLanguage = changeLanguage;
  window.currentLanguage = () => currentLanguage;
}
