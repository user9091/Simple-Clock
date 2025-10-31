document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const timeElement = document.getElementById('time-display').querySelector('h1');
    const dateElement = document.getElementById('date-display').querySelector('h2');
    const timeContainer = document.getElementById('time-display');
    const dateContainer = document.getElementById('date-display');
    const themeToggleButton = document.getElementById('theme-toggle');
    const themeIcon = themeToggleButton.querySelector('span');
    const htmlElement = document.documentElement;
    const settingsButton = document.getElementById('settings-button');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsButton = document.getElementById('close-settings-button');
    const timeFormatOptions = document.getElementById('time-format-options');
    const dateFormatOptions = document.getElementById('date-format-options');
    const timeSizeSlider = document.getElementById('time-size-slider');
    const dateSizeSlider = document.getElementById('date-size-slider');

    // State
    let timeFormat = localStorage.getItem('timeFormat') || '24h-seconds';
    let dateFormat = localStorage.getItem('dateFormat') || 'full-day';
    let timeSize = localStorage.getItem('timeSize') || '100';
    let dateSize = localStorage.getItem('dateSize') || '100';

    function formatTime(date) {
        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        let ampm = '';

        switch (timeFormat) {
            case '12h-seconds':
                ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12;
                hours = hours ? hours : 12; // the hour '0' should be '12'
                return `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
            case '12h':
                ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12;
                hours = hours ? hours : 12;
                return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
            case '24h':
                return `${String(hours).padStart(2, '0')}:${minutes}`;
            case '24h-seconds':
            default:
                return `${String(hours).padStart(2, '0')}:${minutes}:${seconds}`;
        }
    }

    function formatDate(date) {
        const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' });
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const monthLong = date.toLocaleDateString('en-US', { month: 'long' });
        const year = date.getFullYear();

        switch (dateFormat) {
            case 'long':
                return `${monthLong} ${day}, ${year}`;
            case 'mmddyyyy':
                return `${month}/${day}/${year}`;
            case 'ddmmyyyy':
                return `${day}/${month}/${year}`;
            case 'yyyymmdd':
                return `${year}-${month}-${day}`;
            case 'full-day':
            default:
                return `${dayOfWeek}, ${day} ${monthLong} ${year}`;
        }
    }

    function updateClock() {
        const now = new Date();
        const currentTime = formatTime(now);
        const currentDate = formatDate(now);

        timeElement.textContent = currentTime;
        timeContainer.setAttribute('datetime', currentTime);
        dateElement.textContent = currentDate;
        dateContainer.setAttribute('datetime', now.toISOString().split('T')[0]);
    }

    function applyTheme(theme) {
        if (theme === 'dark') {
            htmlElement.classList.add('dark');
            themeIcon.textContent = 'dark_mode';
        } else {
            htmlElement.classList.remove('dark');
            themeIcon.textContent = 'light_mode';
        }
    }

    function updateSettingsUI() {
        document.querySelector(`input[name="time-format"][value="${timeFormat}"]`).checked = true;
        document.querySelector(`input[name="date-format"][value="${dateFormat}"]`).checked = true;
    }

    function applyTimeSize(size) {
        const baseSize = 8; // base size for text-9xl in rem
        timeElement.style.fontSize = `${(size / 100) * baseSize}rem`;
        timeElement.style.lineHeight = '1';
        timeSizeSlider.value = size;
    }

    function applyDateSize(size) {
        const baseSize = 1.875; // base size for text-3xl in rem
        dateElement.style.fontSize = `${(size / 100) * baseSize}rem`;
        dateElement.style.lineHeight = '1.2';
        dateSizeSlider.value = size;
    }

    // Event Listeners
    themeToggleButton.addEventListener('click', () => {
        const currentTheme = htmlElement.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem('theme', currentTheme);
        applyTheme(currentTheme);
    });

    settingsButton.addEventListener('click', () => {
        settingsModal.classList.remove('hidden');
    });

    closeSettingsButton.addEventListener('click', () => {
        settingsModal.classList.add('hidden');
    });

    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.add('hidden');
        }
    });

    timeFormatOptions.addEventListener('change', (e) => {
        timeFormat = e.target.value;
        localStorage.setItem('timeFormat', timeFormat);
        updateClock();
    });

    dateFormatOptions.addEventListener('change', (e) => {
        dateFormat = e.target.value;
        localStorage.setItem('dateFormat', dateFormat);
        updateClock();
    });

    timeSizeSlider.addEventListener('input', (e) => {
        timeSize = e.target.value;
        localStorage.setItem('timeSize', timeSize);
        applyTimeSize(timeSize);
    });

    dateSizeSlider.addEventListener('input', (e) => {
        dateSize = e.target.value;
        localStorage.setItem('dateSize', dateSize);
        applyDateSize(dateSize);
    });

    // Initial Setup
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
    updateSettingsUI();
    applyTimeSize(timeSize);
    applyDateSize(dateSize);
    updateClock();
    setInterval(updateClock, 1000);
});
