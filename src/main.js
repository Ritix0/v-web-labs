
document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.product-card__button');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.textContent = 'В корзине';
            button.disabled = true;
        });
    });

    const searchInput = document.querySelector('#search-input');
    const productCards = document.querySelectorAll('.product-card');

    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase().trim();

        productCards.forEach(card => {
            const titleElement = card.querySelector('.product-card__title');
            const productTitle = titleElement.textContent.toLowerCase();
            if (productTitle.includes(searchTerm)) {
                card.style.display = 'flex'; 
            } else {
                card.style.display = 'none';
            }
        });
    });
});