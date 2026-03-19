document.addEventListener('DOMContentLoaded', () => {
    
    // 1. STICKY NAVIGATION
    // Changes the navbar background when the user scrolls down
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            navbar.style.padding = '10px 50px';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.padding = '20px 50px';
        }
    });

    // 2. LOAD MORE FUNCTIONALITY
    // Simulates loading more portfolio items when the button is clicked
    const loadMoreBtn = document.querySelector('.btn-load');
    const portfolioGrid = document.querySelector('.grid');

    loadMoreBtn.addEventListener('click', () => {
        loadMoreBtn.innerText = "LOADING...";
        loadMoreBtn.disabled = true;

        // Simulate a network delay of 1 second
        setTimeout(() => {
            for (let i = 0; i < 3; i++) {
                const newItem = document.createElement('div');
                newItem.classList.add('item');
                // Using a placeholder image service
                newItem.innerHTML = `<img src="https://picsum.photos/400/400?random=${Math.random()}" alt="New Work">`;
                portfolioGrid.appendChild(newItem);
            }
            loadMoreBtn.innerText = "LOAD MORE";
            loadMoreBtn.disabled = false;
        }, 1000);
    });

    // 3. SMOOTH SCROLLING
    // Makes clicking nav links slide smoothly to sections
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});