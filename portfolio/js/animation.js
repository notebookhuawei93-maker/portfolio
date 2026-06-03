const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-block');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach((section) => {
    section.classList.add('hidden-block');
    observer.observe(section);
});
