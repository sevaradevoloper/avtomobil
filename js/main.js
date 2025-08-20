// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const headerList = document.querySelector('.header__list');
            if (headerList) {
                headerList.style.display = headerList.style.display === 'flex' ? 'none' : 'flex';
            }
        });
    }
    
    // Mobile ingredients toggle
    const mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            const ingredientsList = document.getElementById('ingredientsList');
            if (ingredientsList) {
                ingredientsList.style.display = ingredientsList.style.display === 'flex' ? 'none' : 'flex';
            }
        });
    }
    
    // Model navigation
    const models = ["Внедорожник", "Купе", "Седаны", "Хэтчбек", "Универсалы", "Спортивный", "Микро автобусы", "Кабриолет"];
    let currentModelIndex = 0;
    const currentModelElement = document.getElementById('currentModel');
    
    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');
    
    if (nextBtn && currentModelElement) {
        nextBtn.addEventListener('click', function() {
            currentModelIndex = (currentModelIndex + 1) % models.length;
            currentModelElement.textContent = models[currentModelIndex];
        });
    }
    
    if (prevBtn && currentModelElement) {
        prevBtn.addEventListener('click', function() {
            currentModelIndex = (currentModelIndex - 1 + models.length) % models.length;
            currentModelElement.textContent = models[currentModelIndex];
        });
    }
    
    // Rasmlarni responsive qilish
    const modelImages = document.querySelectorAll('.models__img');
    modelImages.forEach(img => {
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
    });
    
    const mapImage = document.querySelector('.map__container img');
    if (mapImage) {
        mapImage.style.maxWidth = '100%';
        mapImage.style.height = 'auto';
    }
});