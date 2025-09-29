class PresentationApp {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 15;
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideEl = document.querySelector('.current-slide');
        this.progressFill = document.querySelector('.progress-fill');
        
        this.init();
    }
    
    init() {
        this.updateSlide();
        this.bindEvents();
        this.updateNavigation();
    }
    
    bindEvents() {
        // Navigation button events
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowRight':
                case ' ': // Space bar
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
            }
        });
        
        // Touch/swipe events for mobile
        let touchStartX = null;
        let touchStartY = null;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!touchStartX || !touchStartY) return;
            
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const diffX = touchStartX - touchEndX;
            const diffY = touchStartY - touchEndY;
            
            // Only process horizontal swipes (ignore vertical scrolling)
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe left - next slide
                    this.nextSlide();
                } else {
                    // Swipe right - previous slide
                    this.previousSlide();
                }
            }
            
            touchStartX = null;
            touchStartY = null;
        });
        
        // Click anywhere to advance (except on navigation)
        document.addEventListener('click', (e) => {
            // Don't advance if clicking on navigation buttons
            if (e.target.closest('.navigation')) return;
            
            // Advance to next slide
            this.nextSlide();
        });
        
        // Prevent context menu on long press (mobile)
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlide();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlide();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlide();
        }
    }
    
    updateSlide() {
        // Remove active class from all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'prev');
        });
        
        // Add active class to current slide
        const currentSlideEl = document.querySelector(`[data-slide="${this.currentSlide}"]`);
        if (currentSlideEl) {
            currentSlideEl.classList.add('active');
        }
        
        // Add prev class to previous slide for exit animation
        if (this.currentSlide > 1) {
            const prevSlideEl = document.querySelector(`[data-slide="${this.currentSlide - 1}"]`);
            if (prevSlideEl) {
                setTimeout(() => {
                    prevSlideEl.classList.add('prev');
                }, 50);
            }
        }
        
        // Update navigation
        this.updateNavigation();
        
        // Update progress bar
        this.updateProgressBar();
        
        // Update slide indicator
        this.updateSlideIndicator();
        
        // Add slide-specific animations
        this.addSlideAnimations();
    }
    
    updateNavigation() {
        // Update previous button state
        this.prevBtn.disabled = this.currentSlide === 1;
        
        // Update next button state
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }
    
    updateProgressBar() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        this.progressFill.style.width = `${progress}%`;
    }
    
    updateSlideIndicator() {
        this.currentSlideEl.textContent = this.currentSlide;
    }
    
    addSlideAnimations() {
        const currentSlideEl = document.querySelector(`[data-slide="${this.currentSlide}"]`);
        if (!currentSlideEl) return;
        
        // Remove any existing animation classes
        const animatedElements = currentSlideEl.querySelectorAll('.animate-in');
        animatedElements.forEach(el => el.classList.remove('animate-in'));
        
        // Add animations based on slide type
        const slideContent = currentSlideEl.querySelector('.slide-content');
        const slideType = this.getSlideType(this.currentSlide);
        
        switch (slideType) {
            case 'title':
                this.animateTitle(slideContent);
                break;
            case 'question':
                this.animateQuestion(slideContent);
                break;
            case 'list':
                this.animateList(slideContent);
                break;
            case 'benefits':
                this.animateBenefits(slideContent);
                break;
            default:
                this.animateDefault(slideContent);
        }
    }
    
    getSlideType(slideNumber) {
        const slideTypes = {
            1: 'title',
            2: 'question',
            3: 'list',
            4: 'statement',
            5: 'analogy',
            6: 'question',
            7: 'key-point',
            8: 'transition',
            9: 'concept',
            10: 'advice',
            11: 'response',
            12: 'benefits',
            13: 'revelation',
            14: 'final-question',
            15: 'closing'
        };
        return slideTypes[slideNumber] || 'default';
    }
    
    animateTitle(slideContent) {
        const title = slideContent.querySelector('h1');
        const subtitle = slideContent.querySelector('h2');
        const emoji = slideContent.querySelector('.title-emoji');
        
        if (title) {
            setTimeout(() => title.style.animation = 'fadeInUp 0.8s ease-out', 100);
        }
        if (subtitle) {
            setTimeout(() => subtitle.style.animation = 'fadeInUp 0.8s ease-out', 300);
        }
        if (emoji) {
            setTimeout(() => emoji.style.animation = 'bounceIn 1s ease-out', 600);
        }
    }
    
    animateQuestion(slideContent) {
        const question = slideContent.querySelector('h1');
        const visuals = slideContent.querySelector('.visual-elements');
        
        if (question) {
            setTimeout(() => question.style.animation = 'fadeInUp 0.8s ease-out', 100);
        }
        if (visuals) {
            setTimeout(() => visuals.style.animation = 'fadeInUp 0.8s ease-out', 400);
        }
    }
    
    animateList(slideContent) {
        const title = slideContent.querySelector('h1');
        const listItems = slideContent.querySelectorAll('li');
        
        if (title) {
            setTimeout(() => title.style.animation = 'fadeInUp 0.6s ease-out', 100);
        }
        
        listItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = 'fadeInLeft 0.6s ease-out';
            }, 300 + (index * 200));
        });
    }
    
    animateBenefits(slideContent) {
        this.animateList(slideContent);
    }
    
    animateDefault(slideContent) {
        const title = slideContent.querySelector('h1');
        const subtitle = slideContent.querySelector('h2');
        const emoji = slideContent.querySelector('div[class*="emoji"]');
        
        if (title) {
            setTimeout(() => title.style.animation = 'fadeInUp 0.8s ease-out', 100);
        }
        if (subtitle) {
            setTimeout(() => subtitle.style.animation = 'fadeInUp 0.8s ease-out', 300);
        }
        if (emoji) {
            setTimeout(() => emoji.style.animation = 'bounceIn 1s ease-out', 500);
        }
    }
}

// CSS animations for slide content
const animationStyles = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.3) translateY(20px);
        }
        50% {
            opacity: 1;
            transform: scale(1.05) translateY(-10px);
        }
        70% {
            transform: scale(0.95) translateY(5px);
        }
        100% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
`;

// Add animation styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PresentationApp();
    
    // Add loading completion class
    document.body.classList.add('loaded');
    
    // Show instructions briefly
    const instructions = document.createElement('div');
    instructions.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 1001;
            animation: fadeInOut 4s ease-in-out;
        ">
            Use ← → keys, click, or swipe to navigate
        </div>
    `;
    
    document.body.appendChild(instructions);
    
    // Remove instructions after animation
    setTimeout(() => {
        if (instructions.parentNode) {
            instructions.parentNode.removeChild(instructions);
        }
    }, 4000);
});

// Add fade in/out animation for instructions
const instructionStyle = document.createElement('style');
instructionStyle.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(-10px); }
        20% { opacity: 1; transform: translateY(0); }
        80% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-10px); }
    }
`;
document.head.appendChild(instructionStyle);