// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 15, 30, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 30, 0.8)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Chatbot functionality
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.querySelector('.chatbot-toggle');
const chatbotMessages = document.querySelector('.chatbot-messages');
const chatbotInput = document.querySelector('.chatbot-input input');
const chatbotSendBtn = document.querySelector('.chatbot-input button');

chatbotToggle.addEventListener('click', () => {
    chatbot.classList.toggle('active');
    if (chatbot.classList.contains('active')) {
        chatbotInput.focus();
    }
});

// Chatbot responses
const botResponses = {
    'services': 'I offer web development, UI/UX design, performance optimization, and full-stack solutions. Each service is tailored to meet your specific needs.',
    'projects': 'I\'ve worked on various projects including e-commerce platforms, SaaS dashboards, and modern portfolio websites. Check out the Projects section for live demos!',
    'contact': 'You can reach me at hello@example.com or connect with me on GitHub and LinkedIn. I\'m always open to discussing new projects!',
    'availability': 'I\'m currently available for new projects. Feel free to reach out and let\'s discuss how I can help bring your ideas to life.',
    'pricing': 'Project pricing varies based on scope and requirements. Contact me with your project details for a custom quote.',
    'technologies': 'I work with modern technologies including React, Vue.js, Node.js, Python, MongoDB, PostgreSQL, and more. I choose the best tools for each project.',
    'timeline': 'Project timelines depend on complexity. A typical website takes 2-4 weeks, while larger applications may take 2-3 months. Let\'s discuss your specific needs!',
    'default': 'Thanks for your message! I can help you with information about my services, projects, availability, or anything else. Feel free to ask!'
};

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    if (message.includes('service') || message.includes('what do you do')) {
        return botResponses.services;
    } else if (message.includes('project') || message.includes('work') || message.includes('portfolio')) {
        return botResponses.projects;
    } else if (message.includes('contact') || message.includes('email') || message.includes('reach')) {
        return botResponses.contact;
    } else if (message.includes('available') || message.includes('hire') || message.includes('availability')) {
        return botResponses.availability;
    } else if (message.includes('price') || message.includes('cost') || message.includes('pricing')) {
        return botResponses.pricing;
    } else if (message.includes('tech') || message.includes('stack') || message.includes('language')) {
        return botResponses.technologies;
    } else if (message.includes('time') || message.includes('how long') || message.includes('timeline')) {
        return botResponses.timeline;
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return 'Hello! How can I help you today? Feel free to ask about my services, projects, or availability.';
    } else {
        return botResponses.default;
    }
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    const p = document.createElement('p');
    p.textContent = text;
    messageDiv.appendChild(p);

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function sendMessage() {
    const message = chatbotInput.value.trim();

    if (message) {
        addMessage(message, true);
        chatbotInput.value = '';

        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, false);
        }, 500);
    }
}

chatbotSendBtn.addEventListener('click', sendMessage);

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add cursor glow effect
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15), transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
`;
document.body.appendChild(cursorGlow);

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;

    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';

    requestAnimationFrame(animateGlow);
}

animateGlow();

// Performance optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add typing indicator for chatbot
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.innerHTML = '<p><span></span><span></span><span></span></p>';
    typingDiv.style.cssText = 'display: flex; gap: 5px;';

    const style = document.createElement('style');
    style.textContent = `
        .typing-indicator span {
            width: 8px;
            height: 8px;
            background: var(--text-secondary);
            border-radius: 50%;
            display: inline-block;
            animation: typing 1.4s infinite;
        }
        .typing-indicator span:nth-child(2) {
            animation-delay: 0.2s;
        }
        .typing-indicator span:nth-child(3) {
            animation-delay: 0.4s;
        }
        @keyframes typing {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);

    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return typingDiv;
}

// Update sendMessage to use typing indicator
const originalSendMessage = sendMessage;
sendMessage = function() {
    const message = chatbotInput.value.trim();

    if (message) {
        addMessage(message, true);
        chatbotInput.value = '';

        const typingIndicator = showTypingIndicator();

        setTimeout(() => {
            typingIndicator.remove();
            const response = getBotResponse(message);
            addMessage(response, false);
        }, 800);
    }
};

chatbotSendBtn.removeEventListener('click', originalSendMessage);
chatbotSendBtn.addEventListener('click', sendMessage);

// Add page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
