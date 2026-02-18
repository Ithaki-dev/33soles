# Sistema de Internacionalización (i18n) - 33Soles

## Descripción

La página web de 33Soles ahora soporta múltiples idiomas: **Español** e **Inglés**. Los usuarios pueden cambiar el idioma usando el selector en la barra de navegación.

## Características

✅ **Cambio de idioma dinámico** - Sin recargar la página
✅ **Persistencia de preferencia** - El idioma seleccionado se guarda en localStorage
✅ **Traducción completa** - Todos los textos de la página están traducidos
✅ **Productos bilingües** - El catálogo de productos se muestra en el idioma seleccionado
✅ **Responsive** - El selector de idioma funciona en desktop y móvil

## Archivos del Sistema

### 1. `i18n.js`
Archivo principal de internacionalización que contiene:
- Diccionario de traducciones para español (`es`) e inglés (`en`)
- Función `t(key)` para obtener traducciones
- Función `changeLanguage(lang)` para cambiar el idioma
- Gestión de localStorage para persistencia

### 2. `products.js` (modificado)
Los productos ahora usan claves de traducción en lugar de texto fijo:
- `nameKey`: Clave para el nombre del producto
- `descKey`: Clave para la descripción
- `categoryKey`: Clave para la categoría

### 3. `index.html` (modificado)
Todos los textos estáticos ahora tienen atributos `data-i18n`:
```html
<h1 data-i18n="hero_title">Cuidado Natural para tu Piel</h1>
```

### 4. `styles.css` (actualizado)
Estilos para el selector de idioma en el header.

## Uso del Sistema

### Cambiar Idioma
Los usuarios pueden cambiar el idioma usando el selector en la navegación:
1. Click en el botón del idioma actual (ej: "ES")
2. Seleccionar el idioma deseado del dropdown
3. La página se actualiza automáticamente

### Agregar Nuevas Traducciones

Para agregar un nuevo texto traducible:

1. **Agregar la clave en `i18n.js`:**
```javascript
const translations = {
  es: {
    // ...
    nuevo_texto: "Texto en español"
  },
  en: {
    // ...
    nuevo_texto: "Text in English"
  }
};
```

2. **Usar en HTML:**
```html
<p data-i18n="nuevo_texto">Texto en español</p>
```

3. **Usar en JavaScript:**
```javascript
const texto = t('nuevo_texto');
```

### Agregar Nuevos Productos

Al agregar productos, usar claves de traducción:

```javascript
{
  id: 17,
  nameKey: "product_nuevo_nombre",
  descKey: "product_nuevo_desc",
  categoryKey: "category_creams",
  price: "$20",
  image: "assets/images/producto.jpg",
  featured: false
}
```

Luego agregar las traducciones en `i18n.js`:
```javascript
es: {
  product_nuevo_nombre: "Nombre del Producto",
  product_nuevo_desc: "Descripción del producto en español"
},
en: {
  product_nuevo_nombre: "Product Name",
  product_nuevo_desc: "Product description in English"
}
```

## Agregar un Nuevo Idioma

Para agregar soporte para un tercer idioma (ej: Francés):

1. **Agregar traducciones en `i18n.js`:**
```javascript
const translations = {
  es: { /* ... */ },
  en: { /* ... */ },
  fr: {
    nav_home: "Accueil",
    nav_catalog: "Catalogue",
    // ... todas las claves traducidas
  }
};
```

2. **Agregar opción en el selector de idioma (`index.html`):**
```html
<a href="#" class="language-option" data-lang="fr">
    <span class="language-flag">🇫🇷</span>
    <span>Français</span>
</a>
```

## Estructura de Claves

Las claves de traducción siguen esta convención:

- `nav_*` - Navegación
- `hero_*` - Sección hero
- `feature*_*` - Características
- `catalog_*` - Catálogo
- `filter_*` - Filtros
- `about_*` - Sección sobre nosotros
- `contact_*` - Sección contacto
- `form_*` - Formularios
- `info_*` - Información de contacto
- `footer_*` - Pie de página
- `product_*` - Productos
- `category_*` - Categorías

## Idioma por Defecto

El idioma por defecto es **Español** (`es`). Si el usuario no ha seleccionado un idioma previamente, se mostrará en español.

## Persistencia

La selección de idioma se guarda en `localStorage` con la clave `33soles-language`. Esto permite que la preferencia del usuario se mantenga entre sesiones.

## Testing

Para probar el sistema:
1. Abrir la página
2. Cambiar entre Español e Inglés
3. Verificar que todo el contenido se traduce correctamente
4. Recargar la página y verificar que se mantiene el idioma seleccionado
5. Probar los filtros de productos en ambos idiomas
6. Verificar el formulario de contacto en ambos idiomas

## Notas Técnicas

- El sistema usa `data-i18n` para marcar elementos traducibles
- Los placeholders de inputs se traducen automáticamente
- Los productos se re-renderizan al cambiar idioma
- Los filtros de categorías funcionan correctamente en ambos idiomas
- El sistema es extensible para agregar más idiomas fácilmente
