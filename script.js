document.addEventListener('DOMContentLoaded', () => {
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach(el => observer.observe(el));


    const contactForm = document.getElementById('contactForm');
    const sendBtn = document.getElementById('sendBtn');
    const modal = document.getElementById('popupModal');
    const closeModal = document.querySelector('.close-modal');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // UI Feedback
            const originalBtnText = sendBtn.innerText;
            sendBtn.innerText = 'Sending...';
            sendBtn.disabled = true;

            const formData = new FormData(contactForm);
            
            // FormSubmit AJAX
            fetch("https://formsubmit.co/ajax/skmoen18@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                // Reset Form
                contactForm.reset();
                sendBtn.innerText = originalBtnText;
                sendBtn.disabled = false;
                
                // Show Popup
                showModal();
            })
            .catch(error => {
                console.error('Error:', error);
                sendBtn.innerText = 'Failed. Try Again.';
                sendBtn.disabled = false;
                alert('Something went wrong. Please try again later.');
            });
        });
    }

    function showModal() {
        modal.style.display = 'flex';
        // Small delay to allow display:flex to apply before adding opacity class for transition
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }

    function hideModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Wait for transition
    }

    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }

    // Close on click outside
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            hideModal();
        }
    });

});
