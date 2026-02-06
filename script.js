document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const historyList = document.getElementById('history-list');
    const themeToggle = document.getElementById('theme-toggle');
    const clearHistoryBtn = document.getElementById('clear-history');

    // --- 1. Theme Logic ---
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        // Save preference
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Load saved theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
    }

    // --- 2. Calculator Logic ---
    document.querySelector('.buttons').addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') return;

        const val = e.target.innerText;

        if (val === 'AC') {
            display.value = '';
        } 
        else if (val === 'DEL') {
            display.value = display.value.slice(0, -1);
        } 
        else if (val === '=') {
            executeCalculation();
        } 
        else {
            // Prevent leading operators
            if (display.value === '' && isNaN(val) && val !== '.') return;
            display.value += val;
        }
    });

    function executeCalculation() {
        try {
            const expression = display.value;
            if (!expression) return;

            // Using Function constructor instead of eval for slightly better safety
            const result = new Function('return ' + expression)();
            
            display.value = result;
            addHistory(expression, result);
        } catch (err) {
            display.value = "Error";
            setTimeout(() => display.value = '', 1500);
        }
    }

    // --- 3. History Logic ---
    function addHistory(expr, res) {
        // Remove "No history" message if it exists
        const emptyMsg = historyList.querySelector('.empty-msg');
        if (emptyMsg) emptyMsg.remove();

        const li = document.createElement('li');
        li.innerHTML = `<span>${expr}</span> = <strong>${res}</strong>`;
        historyList.prepend(li);
    }

    clearHistoryBtn.addEventListener('click', () => {
        historyList.innerHTML = '<li class="empty-msg">No calculations yet</li>';
    });
});