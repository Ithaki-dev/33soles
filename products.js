/**
 * 33Soles - Catálogo de Productos
 * Array de productos naturales para el cuidado de la piel
 */

const products = [
  {
    id: 1,
    nameKey: "product_facial_cream",
    descKey: "product_facial_cream_desc",
    price: "$25",
    categoryKey: "category_creams",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 2,
    nameKey: "product_lavender_soap",
    descKey: "product_lavender_soap_desc",
    price: "$8",
    categoryKey: "category_soaps",
    image: "https://images.unsplash.com/photo-1600857544200-2d914a5b1f20?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 3,
    nameKey: "product_rosehip_oil",
    descKey: "product_rosehip_oil_desc",
    price: "$18",
    categoryKey: "category_oils",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 4,
    nameKey: "product_shea_cream",
    descKey: "product_shea_cream_desc",
    price: "$22",
    categoryKey: "category_creams",
    image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 5,
    nameKey: "product_charcoal_soap",
    descKey: "product_charcoal_soap_desc",
    price: "$10",
    categoryKey: "category_soaps",
    image: "https://images.unsplash.com/photo-1600857062241-98e5e6bad0b1?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 6,
    nameKey: "product_vitamin_serum",
    descKey: "product_vitamin_serum_desc",
    price: "$28",
    categoryKey: "category_cosmetics",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 7,
    nameKey: "product_honey_soap",
    descKey: "product_honey_soap_desc",
    price: "$9",
    categoryKey: "category_soaps",
    image: "https://images.unsplash.com/photo-1588016367439-eab58cb3f066?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 8,
    nameKey: "product_tea_tree_oil",
    descKey: "product_tea_tree_oil_desc",
    price: "$15",
    categoryKey: "category_oils",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 9,
    nameKey: "product_night_cream",
    descKey: "product_night_cream_desc",
    price: "$32",
    categoryKey: "category_creams",
    image: "https://images.unsplash.com/photo-1556228852-80a1e36d3c2f?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 10,
    nameKey: "product_lip_balm",
    descKey: "product_lip_balm_desc",
    price: "$6",
    categoryKey: "category_cosmetics",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 11,
    nameKey: "product_coffee_soap",
    descKey: "product_coffee_soap_desc",
    price: "$10",
    categoryKey: "category_soaps",
    image: "https://images.unsplash.com/photo-1600857062241-98e5e6bad0b1?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 12,
    nameKey: "product_argan_oil",
    descKey: "product_argan_oil_desc",
    price: "$24",
    categoryKey: "category_oils",
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop",
    featured: true
  },
  {
    id: 13,
    nameKey: "product_clay_mask",
    descKey: "product_clay_mask_desc",
    price: "$16",
    categoryKey: "category_cosmetics",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 14,
    nameKey: "product_hand_cream",
    descKey: "product_hand_cream_desc",
    price: "$12",
    categoryKey: "category_creams",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 15,
    nameKey: "product_rosemary_soap",
    descKey: "product_rosemary_soap_desc",
    price: "$8",
    categoryKey: "category_soaps",
    image: "https://images.unsplash.com/photo-1600857062241-98e5e6bad0b1?w=400&h=400&fit=crop",
    featured: false
  },
  {
    id: 16,
    nameKey: "product_rose_toner",
    descKey: "product_rose_toner_desc",
    price: "$14",
    categoryKey: "category_cosmetics",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    featured: false
  }
];

// Exportar productos para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}