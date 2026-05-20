// Theme Toggle Logic with Icon Switching
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn.querySelector('i');

// Helper to update icon
function updateThemeIcon(theme) {
    if (theme === 'light') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Check Local Storage for Theme on load
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.classList.add(currentTheme + '-theme');
    updateThemeIcon(currentTheme);
} else {
    // If no preference, start as dark (premium default)
    body.classList.add('dark-theme');
    updateThemeIcon('dark');
}

themeBtn.addEventListener('click', () => {
    // Determine the new theme
    let newTheme = 'light';
    if (!body.classList.contains('light-theme')) {
        newTheme = 'dark';
    }

    // Toggle body classes
    body.classList.toggle('dark-theme');
    body.classList.toggle('light-theme');
    
    // Check which one is active now (always exactly one should be)
    let currentActiveTheme = 'dark';
    if(body.classList.contains('light-theme')) {
        currentActiveTheme = 'light';
    }

    // Update icon and local storage
    updateThemeIcon(currentActiveTheme);
    localStorage.setItem('theme', currentActiveTheme);
});

// Scroll Reveal Animations (Intersection Observer)
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Once revealed, no need to hide again
            observer.unobserve(entry.target); 
        }
    });
}, {
    threshold: 0.1 // Triggers when 10% of the element is visible
});

hiddenElements.forEach((el) => observer.observe(el));