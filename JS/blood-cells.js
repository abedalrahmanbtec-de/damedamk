// كريات الدم - الـ CSS يتحكم بكل شي
(function() {
    const bg = document.getElementById('bloodBg');
    if (!bg) return;
    for (let i = 0; i < 15; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        bg.appendChild(cell);
    }
})();
