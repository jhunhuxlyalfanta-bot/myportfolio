document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("fullCertImg");
    const captionText = document.getElementById("caption");
    const closeBtn = document.querySelector(".close-modal");

    const viewableImages = document.querySelectorAll('.viewable-cert');

    viewableImages.forEach(img => {
        img.onclick = () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
            captionText.innerHTML = img.alt; 
            document.body.style.overflow = "hidden"; 
        }
    });

    const closeModal = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; 
    }

    closeBtn.onclick = closeModal;

    window.onclick = (e) => {
        if (e.target == modal) closeModal();
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") closeModal();
    });
});