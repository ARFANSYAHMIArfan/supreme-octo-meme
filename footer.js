
/* ========================================
   LOCKedInSPM27 — SHARED FOOTER
======================================== */

(function () {
    const footerContainer = document.getElementById("site-footer");

    if (!footerContainer) {
        console.warn("Footer container #site-footer tidak dijumpai.");
        return;
    }

    const currentYear = new Date().getFullYear();

    footerContainer.innerHTML = `
        <footer class="footer">
            <a href="index.html" class="logo">
                LOCK<span>ed</span>InSPM27
            </a>

            <p>
                Your study space for SPM 2027.
                Belajar, faham dan berkembang bersama.
            </p>

            <div class="footer-links">
                <a href="index.html">Home</a>
                <a href="pendidikan-islam.html">Subjek</a>
                <a href="tingkatan-4.html">Tingkatan 4</a>
                <a href="tingkatan-5.html">Tingkatan 5</a>
                <a href="study-room.html">Study Room</a>
                <a href="tutor.html">Tutor Dashboard</a>
                <a href="admin-login.html">Portal Login</a>
                <a
                    href="https://t.me/LOCKedSPM27"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Telegram
                </a>
            </div>

            <p class="footer-credit">
                Created with care by Auni &amp; Rish
            </p>

            <p class="copyright">
                © ${currentYear} LOCKedInSPM27. All rights reserved.
            </p>
        </footer>
    `;
})();
