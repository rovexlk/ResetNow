// Right-Edge Scroll Slider & Back to Top Button
const rightScrollThumb = document.getElementById('rightScrollThumb');
const backToTopBtn = document.getElementById('backToTop');

function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (rightScrollThumb) {
        rightScrollThumb.style.height = scrollPercent + '%';
    }

    if (backToTopBtn) {
        if (scrollTop > 250) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }
}

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();