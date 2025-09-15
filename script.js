document.addEventListener('DOMContentLoaded', () => {
    const categories = [
        { name: 'Physics', description: 'Notes on physics topics.' },
        { name: 'Chemistry', description: 'Notes on chemistry topics.' },
        { name: 'Computer Science', description: 'Notes on computer science topics.' },
        { name: 'Mathematics', description: 'Notes on math topics.' },
        { name: 'Biology', description: 'Notes on biology topics.' },
        { name: 'History', description: 'Notes on history topics.' }
    ];

    const categoryGrid = document.querySelector('.category-grid');

    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.classList.add('category-card');
        categoryCard.innerHTML = `
            <h3>${category.name}</h3>
            <p>${category.description}</p>
        `;
        categoryCard.addEventListener('click', () => {
            window.location.href = `notes.html?category=${category.name}`;
        });
        categoryGrid.appendChild(categoryCard);
    });
});