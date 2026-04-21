// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);
});

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / scrollHeight);
    scrollProgress.style.transform = `scaleX(${scrolled})`;
});

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Particle Background
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Draw connections
    particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 150)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Skills Animation with immediate color assignment
document.addEventListener('DOMContentLoaded', () => {
    // Assign colors immediately on page load
    const allProgressBars = document.querySelectorAll('.skill-progress');
    console.log('Found progress bars:', allProgressBars.length);

    allProgressBars.forEach(bar => {
        const progress = parseInt(bar.getAttribute('data-progress'));
        console.log('Progress:', progress);

        // Add color class based on percentage
        if (progress >= 90) {
            bar.classList.add('skill-expert');
            console.log('Added skill-expert class');
        } else if (progress >= 80) {
            bar.classList.add('skill-advanced');
            console.log('Added skill-advanced class');
        } else if (progress >= 60) {
            bar.classList.add('skill-intermediate');
        } else {
            bar.classList.add('skill-beginner');
        }
    });

    // Log classes after assignment
    setTimeout(() => {
        allProgressBars.forEach(bar => {
            console.log('Bar classes:', bar.className);
        });
    }, 100);
});

// Skills Animation
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// 3D Tilt Effect
function tiltEffect(element) {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
}

document.querySelectorAll('[data-tilt]').forEach(element => {
    tiltEffect(element);
});

document.querySelectorAll('.service-card').forEach(element => {
    tiltEffect(element);
});

// Copy to Clipboard Function
function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = element.querySelector('span').textContent;
        element.querySelector('span').textContent = 'Copied!';
        element.style.borderColor = 'var(--primary)';
        element.style.background = 'rgba(99, 102, 241, 0.1)';

        setTimeout(() => {
            element.querySelector('span').textContent = originalText;
            element.style.borderColor = '';
            element.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy. Please copy manually: ' + text);
    });
}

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
