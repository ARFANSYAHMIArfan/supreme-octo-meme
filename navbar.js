/* LOCKedInSPM27 V2 — shared responsive navigation */
(function () {
    const container = document.getElementById('site-navbar');
    if (!container) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const subjectPages = [
        'pendidikan-islam.html', 'bahasa-melayu.html', 'sejarah.html',
        'matematik.html', 'sains.html'
    ];
    const links = [
        { label: 'Home', href: 'index.html', active: currentPage === 'index.html' },
        { label: 'Subjek', href: 'index.html#fields', active: subjectPages.includes(currentPage) },
        { label: 'Study Room', href: 'study-room.html', active: currentPage === 'study-room.html' },
        { label: 'Student Hub', href: 'student-dashboard.html', active: currentPage === 'student-dashboard.html' },
        { label: 'Progress', href: 'progress-tracker.html', active: currentPage === 'progress-tracker.html' }
    ];

    container.innerHTML = `
        <header class="navbar">
            <a href="index.html" class="logo" aria-label="LOCKedInSPM27 — Home">
                LOCK<span>ed</span>InSPM27
            </a>
            <nav aria-label="Navigasi utama">
                ${links.map(link => `
                    <a href="${link.href}"${link.active ? ' class="active" aria-current="page"' : ''}>${link.label}</a>
                `).join('')}
            </nav>
            <div class="nav-actions">
                <a href="https://t.me/LOCKedSPM27" class="nav-telegram" target="_blank" rel="noopener noreferrer">Group LOCKed</a>
                <a href="tutor.html" class="nav-dashboard">Tutor Dashboard</a>
                <a href="admin-login.html" class="nav-admin">Portal Login</a>
            </div>
        </header>`;
})();
