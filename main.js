function createSnowflake() {
    const snowContainer = document.querySelector('.snow');
    const snowflake = document.createElement('div');
    
    snowflake.classList.add('snowflake');
    
    const size = Math.random() * 5 + 2 + 'px';
    const left = Math.random() * 100 + 'vw';
    const duration = Math.random() * 10 + 5 + 's';
    const opacity = Math.random() * 0.5 + 0.3;
    
    snowflake.style.width = size;
    snowflake.style.height = size;
    snowflake.style.left = left;
    snowflake.style.top = '-10px';
    snowflake.style.opacity = opacity;
    
    snowflake.animate([
        { transform: 'translateY(0) rotate(0)' },
        { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)` }
    ], {
        duration: parseFloat(duration) * 1000,
        easing: 'linear'
    }).onfinish = () => snowflake.remove();
    
    snowContainer.appendChild(snowflake);
}

// Initial snow
for (let i = 0; i < 50; i++) {
    setTimeout(createSnowflake, Math.random() * 5000);
}

// Constant snowfall
setInterval(createSnowflake, 200);

// Add some interaction: mouse movement affects Santa slightly?
const santa = document.querySelector('.santa');
document.addEventListener('mousemove', (e) => {
    const depth = 20;
    const moveX = (e.clientX - window.innerWidth / 2) / depth;
    const moveY = (e.clientY - window.innerHeight / 2) / depth;
    
    // Subtle parallax for the main content
    document.querySelector('.content').style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
});
