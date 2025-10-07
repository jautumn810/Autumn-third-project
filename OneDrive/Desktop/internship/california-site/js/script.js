function validateEmailMatch() {
    const email = document.getElementById('email').value;
    const confirmEmail = document.getElementById('confirm-email').value;
    
    if (email !== confirmEmail) {
        alert("Email addresses do not match.");
        return false;
    }
    
    return true;
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div style="background-color: #d4edda; color: #155724; padding: 15px; border-radius: 5px; margin: 20px 0; border: 1px solid #c3e6cb;">
            <h3 style="margin: 0 0 10px 0; color: #155724;">✅ Thank You!</h3>
            <p style="margin: 0;">Your message has been received. We'll get back to you soon!</p>
        </div>
    `;
    
    const form = document.getElementById('contact-form');
    form.parentNode.insertBefore(successDiv, form.nextSibling);
    
    form.reset();
    
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (validateEmailMatch()) {
                showSuccessMessage();
            }
        });
    }
});
