/* LOCKedInSPM27 — Shared responsive navigation */
(function () {
    const container = document.getElementById('site-navbar');
    if (!container) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = [
        { label: 'Home', href: 'index.html' },
        { label: 'Subjek', href: 'index.html#fields' },
        { label: 'Study Room', href: 'study-room.html' }
    ];

    container.innerHTML = `
        <header class="navbar">
            <a href="index.html" class="logo" aria-label="LOCKedInSPM27 — Home">
                LOCK<span>ed</span>InSPM27
            </a>
            <nav aria-label="Navigasi utama">
                ${links.map(link => {
                    const active = currentPage === link.href ||
                        (link.href === 'index.html#fields' &&
                         ['pendidikan-islam.html','bahasa-melayu.html','sejarah.html'].includes(currentPage));
                    return `<a href="${link.href}"${active ? ' class="active" aria-current="page"' : ''}>${link.label}</a>`;
                }).join('')}
            </nav>
            <div class="nav-actions">
                <a href="https://t.me/LOCKedSPM27" class="nav-telegram" target="_blank" rel="noopener noreferrer">Group LOCKed</a>
                <a href="tutor.html" class="nav-dashboard">Tutor Dashboard</a>
                <a href="admin-login.html" class="nav-admin">Portal Login</a>
            </div>
        </header>`;
})();
