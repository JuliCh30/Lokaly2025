document.addEventListener('DOMContentLoaded', function () {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const triggers = document.querySelectorAll('.lightbox-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', function () {
            const src = this.getAttribute('data-src');
            const alt = this.getAttribute('data-alt');

            lightboxImg.src = src;
            lightboxImg.alt = alt;
            lightbox.style.display = 'flex';
        });
    });

    lightboxClose.addEventListener('click', function () {
        lightbox.style.display = 'none';
    });
});
