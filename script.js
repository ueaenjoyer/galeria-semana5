class ImageGallery {
    constructor() {
        this.selectedImage = null;
        this.init();
    }

    init() {
        this.gallery = document.getElementById('gallery');
        this.imageUrlInput = document.getElementById('imageUrl');
        this.addImageButton = document.getElementById('addImage');
        this.deleteButton = document.getElementById('deleteSelected');
        
        this.setupEventListeners();
        if (!this.hasExistingImages()) {
            this.showEmptyState();
        } else {
            this.setupExistingImages();
        }
    }

    hasExistingImages() {
        const existingImages = this.gallery.querySelectorAll('.gallery-item img');
        return existingImages.length > 0;
    }

    setupExistingImages() {
        const existingItems = this.gallery.querySelectorAll('.gallery-item');
        existingItems.forEach(item => {
            item.addEventListener('click', () => this.selectImage(item));
        });
    }

    setupEventListeners() {
        this.addImageButton.addEventListener('click', () => this.addImage());
        this.deleteButton.addEventListener('click', () => this.deleteSelectedImage());
        this.imageUrlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.addImage();
            }
        });
        
        this.imageUrlInput.addEventListener('input', () => {
            this.validateUrl();
        });
    }

    validateUrl() {
        const url = this.imageUrlInput.value.trim();
        const isValid = this.isValidUrl(url);
        
        if (url && !isValid) {
            this.imageUrlInput.style.borderColor = '#dc3545';
        } else {
            this.imageUrlInput.style.borderColor = '';
        }
        
        return isValid;
    }

    isValidUrl(string) {
        try {
            const url = new URL(string);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (_) {
            return false;
        }
    }

    addImage() {
        const imageUrl = this.imageUrlInput.value.trim();
        
        if (!imageUrl) {
            this.showMessage('Por favor, ingresa una URL de imagen', 'error');
            return;
        }
        
        if (!this.validateUrl()) {
            this.showMessage('Por favor, ingresa una URL válida', 'error');
            return;
        }
        
        this.createImageElement(imageUrl);
        this.imageUrlInput.value = '';
        this.imageUrlInput.style.borderColor = '';
        this.showMessage('Imagen agregada exitosamente', 'success');
    }

    createImageElement(imageUrl) {
        if (!this.gallery.querySelector('.gallery-grid')) {
            this.hideEmptyState();
            const grid = document.createElement('div');
            grid.className = 'gallery-grid';
            this.gallery.appendChild(grid);
        }
        
        const grid = this.gallery.querySelector('.gallery-grid');
        
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.imageUrl = imageUrl;
        
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = 'Imagen de galería';
        
        img.addEventListener('error', () => {
            this.showMessage('Error al cargar la imagen', 'error');
            galleryItem.remove();
            this.checkEmptyState();
        });
        
        img.addEventListener('load', () => {
            galleryItem.style.animation = 'slideIn 0.4s ease-out';
        });
        
        galleryItem.appendChild(img);
        galleryItem.addEventListener('click', () => this.selectImage(galleryItem));
        
        grid.appendChild(galleryItem);
    }

    selectImage(galleryItem) {
        if (this.selectedImage === galleryItem) {
            this.deselectImage();
            return;
        }
        
        this.deselectImage();
        galleryItem.classList.add('selected');
        this.selectedImage = galleryItem;
        this.deleteButton.disabled = false;
    }

    deselectImage() {
        if (this.selectedImage) {
            this.selectedImage.classList.remove('selected');
            this.selectedImage = null;
            this.deleteButton.disabled = true;
        }
    }

    deleteSelectedImage() {
        if (!this.selectedImage) {
            return;
        }
        
        const itemToDelete = this.selectedImage;
        itemToDelete.classList.add('removing');
        
        setTimeout(() => {
            itemToDelete.remove();
            this.selectedImage = null;
            this.deleteButton.disabled = true;
            this.checkEmptyState();
            this.showMessage('Imagen eliminada', 'success');
        }, 300);
    }

    checkEmptyState() {
        const grid = this.gallery.querySelector('.gallery-grid');
        if (grid && grid.children.length === 0) {
            this.showEmptyState();
        }
    }

    showEmptyState() {
        this.gallery.innerHTML = `
            <div class="empty-state">
                <h2>No hay imágenes en la galería</h2>
                <p>Agrega tu primera imagen usando el formulario de arriba</p>
            </div>
        `;
    }

    hideEmptyState() {
        const emptyState = this.gallery.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
    }

    showMessage(message, type) {
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        `;
        
        if (type === 'error') {
            messageDiv.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
        } else if (type === 'success') {
            messageDiv.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
        const gallery = document.querySelector('.gallery');
        if (gallery && document.activeElement !== document.getElementById('imageUrl')) {
            const deleteButton = document.getElementById('deleteSelected');
            if (!deleteButton.disabled) {
                deleteButton.click();
            }
        }
    }
});
