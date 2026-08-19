// --- Biruk Melese Portfolio JS ---

// 1. Floating Coding Icons Logic
const icons = [
    'fa-react', 'fa-node-js', 'fa-js-square', 'fa-css3-alt', 
    'fa-html5', 'fa-python', 'fa-git-alt', 'fa-docker', 'fa-aws'
];

const container = document.getElementById('floating-icons');

if (container) {
    // Generate 20 floating icons
    for (let i = 0; i < 20; i++) {
        const icon = document.createElement('i');
        
        // Pick a random icon from the array
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        icon.className = `fab ${randomIcon} floating-icon`;
        
        // Randomize horizontal position (0 to 100% of screen width)
        icon.style.left = `${Math.random() * 100}vw`;
        
        // Randomize animation duration (between 15s and 30s)
        icon.style.animationDuration = `${Math.random() * 15 + 15}s`;
        
        // Randomize animation delay
        icon.style.animationDelay = `${Math.random() * 10}s`;
        
        // Randomize icon size
        icon.style.fontSize = `${Math.random() * 3 + 1.5}rem`;
        
        container.appendChild(icon);
    }
}

// 2. Scroll Reveal Logic
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 3. Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 4. Contact Form AJAX Submission (FormSubmit.co)
const contactForm = document.querySelector('#contact form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnHTML = submitBtn.innerHTML;
        
        // Show sending state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
        
        const subjectValue = contactForm.querySelector('input[name="subject"]').value;
        const nameValue = contactForm.querySelector('input[name="name"]').value;
        
        const formData = {
            name: nameValue,
            email: contactForm.querySelector('input[name="email"]').value,
            _subject: `Portfolio Message from ${nameValue}: ${subjectValue || 'Inquiry'}`,
            message: contactForm.querySelector('textarea[name="message"]').value,
            _captcha: "false",
            _template: "table"
        };
        
        fetch('https://formsubmit.co/ajax/biruk.melese.m@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // FormSubmit returns boolean true or string "true"
            if (data.success === true || data.success === 'true' || data.message) {
                // Show success state
                submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
                submitBtn.style.background = '#06b6d4'; // Teal-cyan success color
                submitBtn.style.color = '#0a0e17';
                contactForm.reset();
                
                // Reset button after 3.5 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                }, 3500);
            } else {
                throw new Error(data.message || 'Form submission failed');
            }
        })
        .catch(error => {
            console.error('Contact Form Error:', error);
            submitBtn.innerHTML = '<span>Error! Try Again</span> <i class="fas fa-exclamation-triangle"></i>';
            submitBtn.style.background = '#ef4444'; // Red error color
            submitBtn.style.color = '#ffffff';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
            }, 3500);
        });
    });
}
