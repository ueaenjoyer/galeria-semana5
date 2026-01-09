# Galería de Imágenes Interactiva

Una aplicación web moderna para gestionar una galería de imágenes con funcionalidades completas de agregar, seleccionar y eliminar imágenes dinámicamente.

## 📁 Estructura del Proyecto

```
semana5/
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS con diseño responsive
├── script.js           # Lógica JavaScript de la aplicación
├── assets/
│   └── img/           # Directorio para imágenes locales (opcional)
└── README.md          # Documentación del proyecto
```

## 🚀 Funcionalidades

### ✅ Agregar Imágenes
- Campo de entrada para URL de imágenes
- Validación de URLs en tiempo real
- Botón para agregar imágenes dinámicamente
- Soporte para tecla Enter como atajo

### ✅ Seleccionar Imágenes
- Click para seleccionar una imagen
- Resaltado visual con borde y sombra
- Solo una imagen puede estar seleccionada a la vez
- Click en la imagen seleccionada la deselecciona

### ✅ Eliminar Imágenes
- Botón para eliminar la imagen seleccionada
- Atajo de teclado (Delete/Backspace) para eliminar
- Animación suave al eliminar
- Estado vacío cuando no hay imágenes

## 🎨 Características de Diseño

- **Diseño Moderno**: Gradientes y sombras elegantes
- **Responsive**: Adaptado para móviles, tablets y desktop
- **Animaciones**: Transiciones suaves al agregar/eliminar
- **Interfaz Intuitiva**: Feedback visual para todas las acciones
- **Grid Layout**: Galería con diseño adaptable

## 🔧 Tecnologías Utilizadas

### HTML5
- Estructura semántica
- Elementos `<main>`, `<section>`, `<header>`
- Atributos de accesibilidad

### CSS3
- **Grid Layout**: Para la galería de imágenes
- **Flexbox**: Para controles y alineación
- **Animaciones**: `@keyframes` para transiciones
- **Media Queries**: Diseño responsive
- **Gradientes**: Fondos modernos
- **Variables CSS**: Para consistencia de colores

### JavaScript ES6+
- **Clases**: `ImageGallery` para organización del código
- **DOM Manipulation**: `createElement`, `addEventListener`
- **Event Handling**: Click, input, keydown
- **Validación**: URLs con expresiones regulares
- **Gestión de Estado**: Seguimiento de imagen seleccionada

## 📱 Compatibilidad

- **Navegadores Modernos**: Chrome, Firefox, Safari, Edge
- **Dispositivos**: Desktop, Tablet, Móvil
- **Resolución**: Desde 320px hasta 4K

## 🎯 Métodos del DOM Utilizados

- `document.getElementById()`: Seleccionar elementos por ID
- `document.querySelector()`: Selector CSS avanzado
- `createElement()`: Crear nuevos elementos HTML
- `addEventListener()`: Manejar eventos de usuario
- `classList.add/remove()`: Gestión de clases CSS
- `appendChild()`: Agregar elementos al DOM
- `remove()`: Eliminar elementos del DOM

## 🎮 Eventos Implementados

- **click**: Seleccionar imágenes, botones
- **input**: Validación de URL en tiempo real
- **keydown**: Atajos de teclado (Enter, Delete, Backspace)
- **load**: Confirmar carga de imágenes
- **error**: Manejar errores de carga

## 🚀 Cómo Usar

1. **Abrir la aplicación**: Abre `index.html` en tu navegador
2. **Agregar imágenes**: Ingresa una URL válida y haz clic en "Agregar Imagen"
3. **Seleccionar**: Haz clic en cualquier imagen para resaltarla
4. **Eliminar**: Selecciona una imagen y haz clic en "Eliminar Imagen Seleccionada" o presiona Delete

## 🎨 Personalización

### Colores
Modifica los gradientes en `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Tamaño de Imágenes
Ajusta en `.gallery-item img`:
```css
height: 200px; /* Cambia este valor */
```

### Grid Layout
Modifica las columnas en `.gallery-grid`:
```css
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
```

## 🔍 Validación de URLs

La aplicación valida URLs usando:
- Protocolos HTTP/HTTPS únicamente
- Formato de URL válido con `URL` constructor
- Feedback visual en tiempo real

## 📊 Estados de la Aplicación

- **Estado Vacío**: Mensaje cuando no hay imágenes
- **Estado con Imágenes**: Grid con galería activa
- **Estado de Selección**: Imagen resaltada
- **Estado de Error**: Mensajes de validación

## 🎯 Buenas Prácticas Implementadas

- **Separación de Responsabilidades**: HTML, CSS, JavaScript separados
- **Código Modular**: Clase `ImageGallery` encapsulada
- **Manejo de Errores**: Validación y feedback
- **Accesibilidad**: Etiquetas y semántica HTML5
- **Performance**: Animaciones CSS optimizadas
- **UX**: Feedback visual inmediato

## 🚀 Mejoras Futuras

- [ ] Drag & Drop para agregar imágenes
- [ ] Carga de imágenes locales
- [ ] Edición de títulos/descripciones
- [ ] Filtrado y búsqueda
- [ ] Exportación de galería
- [ ] Temas personalizados

---

**Creado para la Semana 5 - Desarrollo Web Interactivo**
# galeria-semana5
