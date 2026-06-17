const slider = document.getElementById('volumeSlider');
const display = document.getElementById('volumeDisplay');
const lockBtn = document.getElementById('lockBtn');

slider.value=50;
display.textContent=50;

let chaoticVolume = 50;      
let isDragging = false;      
let currentDirection = 1;    
let startSliderValue = 50;   
let startVolume = 50;        

const dragStart = () => {
    isDragging = true;
    currentDirection = Math.random() > 0.5 ? 1 : -1;
    startSliderValue = Number(slider.value);
    startVolume = chaoticVolume;
};

slider.addEventListener('mousedown', dragStart);
slider.addEventListener('touchstart', dragStart); 

slider.addEventListener('input', () => {
    if (!isDragging) return;
    const currentSliderVal = Number(slider.value);
    const delta = currentSliderVal - startSliderValue;
    chaoticVolume = startVolume + (delta * currentDirection);
    chaoticVolume = Math.max(0, Math.min(100, chaoticVolume));
    display.textContent = Math.round(chaoticVolume);
});

const dragEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    slider.value = chaoticVolume;
};

window.addEventListener('mouseup', dragEnd);
window.addEventListener('touchend', dragEnd);

lockBtn.addEventListener('mouseover', () => {
    const randomX = Math.random() * (window.innerWidth - 150);
    const randomY = Math.random() * (window.innerHeight - 50);
    lockBtn.style.left = randomX + 'px';
    lockBtn.style.top = randomY + 'px';
});

lockBtn.addEventListener('click', () => {
    const volumeLevel = chaoticVolume / 100; 

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(volumeLevel, audioCtx.currentTime); 

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    setTimeout(() => { oscillator.stop(); }, 1000);
});
