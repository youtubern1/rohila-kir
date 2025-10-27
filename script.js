document.addEventListener('DOMContentLoaded', function() {
    // Background music
    const bgMusic = document.getElementById('bgMusic');
    
    // Create floating hearts
    function createHearts() {
        const heartsContainer = document.querySelector('.hearts');
        const heartCount = 15;
        
        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('i');
            heart.className = 'fas fa-heart';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = 5 + Math.random() * 10 + 's';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.opacity = Math.random() * 0.5 + 0.2;
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heartsContainer.appendChild(heart);
        }
    }
    
    // Create floating hearts on click
    function createClickHeart(e) {
        const heart = document.createElement('div');
        heart.className = 'click-heart';
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.animationDuration = 2 + Math.random() * 3 + 's';
        document.body.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
    
    // Heart button click effect
    const heartBtn = document.querySelector('.heart-btn');
    if (heartBtn) {
        heartBtn.addEventListener('click', function() {
            // Play/pause music
            if (bgMusic.paused) {
                bgMusic.play().catch(e => console.log('Autoplay prevented:', e));
                this.innerHTML = '<i class="fas fa-heart"></i><span>Men sizni yaxshi ko\'raman ❤️</span>';
            } else {
                bgMusic.pause();
                this.innerHTML = '<i class="fas fa-heart"></i><span>Men sizni yaxshi ko\'raman</span>';
            }
            
            // Add pulse effect
            this.classList.add('pulse');
            setTimeout(() => this.classList.remove('pulse'), 1000);
            
            // Create burst of hearts
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    const e = {
                        clientX: heartBtn.offsetLeft + heartBtn.offsetWidth / 2,
                        clientY: heartBtn.offsetTop + heartBtn.offsetHeight / 2
                    };
                    createClickHeart(e);
                }, i * 100);
            }
        });
    }
    
    // Add click effect to photos
    const photos = document.querySelectorAll('.photo');
    photos.forEach(photo => {
        photo.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1.1)';
            }, 100);
            
            // Create heart on photo click
            const rect = this.getBoundingClientRect();
            const e = {
                clientX: rect.left + rect.width / 2,
                clientY: rect.top + rect.height / 2
            };
            createClickHeart(e);
        });
    });
    
    // Initialize
    createHearts();
    
    // Add click effect to the whole document
    document.addEventListener('click', function(e) {
        // Only create hearts if not clicking on interactive elements
        if (!e.target.closest('button, a, .photo')) {
            createClickHeart(e);
        }
    });
    
    // Add styles for click hearts
    const style = document.createElement('style');
    style.textContent = `
        .click-heart {
            position: fixed;
            pointer-events: none;
            font-size: 20px;
            color: #ff6b6b;
            transform: translate(-50%, -50%);
            animation: float-up 3s ease-out forwards;
            z-index: 1000;
        }
        
        @keyframes float-up {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0.5);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -150%) scale(1.5);
            }
        }
        
        .pulse {
            animation: pulse 0.5s ease-out;
        }
    `;
    document.head.appendChild(style);
});