const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('.icon');
const htmlElement = document.documentElement;

// চেক করা হচ্ছে আগে কোনো থিম সেভ করা আছে কিনা
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateButton(savedTheme);
}

// বাটন ক্লিক ইভেন্ট
themeToggleBtn.addEventListener('click', () => {
    let currentTheme = htmlElement.getAttribute('data-theme');
    let targetTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);

    updateButton(targetTheme);
});

// বাটন টেক্সট ও আইকন আপডেট করার ফাংশন
function updateButton(theme) {
    if (theme === 'dark') {
        themeToggleBtn.innerHTML = '<span class="icon">☀️</span> Light Mode';
    } else {
        themeToggleBtn.innerHTML = '<span class="icon">🌙</span> Dark Mode';
    }
}