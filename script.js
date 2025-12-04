const btn = document.querySelector('.magnetic-btn');
const strength = 40;

document.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const btnX = rect.left + rect.width / 2;
    const btnY = rect.top + rect.height / 2;

    const deltaX = e.clientX - btnX;
    const deltaY = e.clientY - btnY;

    const distance = Math.hypot(deltaX, deltaY);

    if (distance < 150) {
        btn.style.transform = `translate(${deltaX / 6}px, ${deltaY / 6}px`;
    } else {
        btn.style.transform = `translate(0, 0)`;
    }
});