/* =====================================================
   FUMIGATION TECHNOLOGIES INDIA
   MAIN WEBSITE JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", async function () {

    /* =====================================================
       1. LOAD NAVBAR COMPONENT
    ===================================================== */

    const navbarContainer = document.getElementById("navbar-container");

    if (navbarContainer) {

        try {

            const response = await fetch("components/Navbar.html");

            if (!response.ok) {
                throw new Error(
                    `Navbar loading failed: ${response.status}`
                );
            }

            const navbarHTML = await response.text();

            navbarContainer.innerHTML = navbarHTML;

            console.log("FTI Navbar loaded successfully.");


            /* =====================================================
               2. GET NAVBAR ELEMENTS
            ===================================================== */

            const header = document.getElementById("ftiHeader");

            const navbarCollapse = document.getElementById("ftiNavbar");

            const menuToggle = document.getElementById("ftiMenuToggle");

            const mobileClose = document.getElementById("ftiMobileClose");

            const menuOverlay = document.getElementById("ftiMenuOverlay");


            /* =====================================================
               3. HIGHLIGHT CURRENT PAGE
            ===================================================== */

            function highlightCurrentPage() {

                const currentPage =
                    window.location.pathname.split("/").pop() || "index.html";

                const navLinks = navbarContainer.querySelectorAll(
                    ".fti-nav-links .nav-link"
                );

                navLinks.forEach(function (link) {

                    const href = link.getAttribute("href");

                    if (!href) return;

                    const linkURL = new URL(href, window.location.href);

                    const linkPage = linkURL.pathname.split("/").pop();

                    if (
                        linkPage.toLowerCase() ===
                        currentPage.toLowerCase()
                    ) {

                        link.classList.add("active");

                        link.setAttribute("aria-current", "page");

                    } else {

                        link.classList.remove("active");

                        link.removeAttribute("aria-current");

                    }

                });

            }

            highlightCurrentPage();


          
            /* =====================================================
               5. TOPBAR SCROLL HIDE FUNCTION

               Scroll down:
               - Topbar hides.
               - Main navbar remains visible.

               Scroll to top:
               - Topbar becomes visible again.
            ===================================================== */

            function handleNavbarScroll() {

                if (!header) return;

                const scrollPosition =
                    window.scrollY ||
                    document.documentElement.scrollTop ||
                    0;

                if (scrollPosition > 30) {

                    header.classList.add("is-scrolled");

                } else {

                    header.classList.remove("is-scrolled");

                }

            }


            // Initialize scroll state.

            handleNavbarScroll();


            // Listen for scrolling.

            let scrollTicking = false;

            window.addEventListener("scroll", function () {

                if (!scrollTicking) {

                    window.requestAnimationFrame(function () {

                        handleNavbarScroll();

                        scrollTicking = false;

                    });

                    scrollTicking = true;

                }

            }, { passive: true });


            // Check on window resize.

            window.addEventListener("resize", handleNavbarScroll);


            /* =====================================================
               6. MOBILE MENU OPEN FUNCTION
            ===================================================== */

            function openMobileMenu() {

                if (
                    !navbarCollapse ||
                    !menuOverlay ||
                    !header ||
                    window.innerWidth >= 992
                ) {
                    return;
                }

                navbarCollapse.classList.add("is-open");

                menuOverlay.classList.add("active");

                header.classList.add("menu-open");

                document.body.classList.add("fti-menu-open");

                if (menuToggle) {

                    menuToggle.classList.add("active");

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                    menuToggle.setAttribute(
                        "aria-label",
                        "Close navigation"
                    );

                }

                menuOverlay.setAttribute("aria-hidden", "false");

            }


            /* =====================================================
               7. MOBILE MENU CLOSE FUNCTION
            ===================================================== */

            function closeMobileMenu() {

                if (!navbarCollapse || !menuOverlay || !header) {
                    return;
                }

                navbarCollapse.classList.remove("is-open");

                menuOverlay.classList.remove("active");

                header.classList.remove("menu-open");

                document.body.classList.remove("fti-menu-open");

                if (menuToggle) {

                    menuToggle.classList.remove("active");

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation"
                    );

                }

                menuOverlay.setAttribute("aria-hidden", "true");

            }


            /* =====================================================
               8. MOBILE MENU TOGGLE BUTTON
            ===================================================== */

            if (menuToggle && navbarCollapse) {

                menuToggle.addEventListener("click", function (event) {

                    event.preventDefault();

                    if (navbarCollapse.classList.contains("is-open")) {

                        closeMobileMenu();

                    } else {

                        openMobileMenu();

                    }

                });

            }


            /* =====================================================
               9. MOBILE CLOSE BUTTON
            ===================================================== */

            if (mobileClose) {

                mobileClose.addEventListener("click", function (event) {

                    event.preventDefault();

                    closeMobileMenu();

                });

            }


            /* =====================================================
               10. CLOSE MENU WHEN CLICKING OVERLAY
            ===================================================== */

            if (menuOverlay) {

                menuOverlay.addEventListener("click", function () {

                    closeMobileMenu();

                });

            }


            /* =====================================================
               11. CLOSE MENU AFTER CLICKING NAVIGATION LINKS
            ===================================================== */

            if (navbarCollapse) {

                const mobileNavLinks = navbarCollapse.querySelectorAll(
                    ".fti-nav-links .nav-link"
                );

                mobileNavLinks.forEach(function (link) {

                    link.addEventListener("click", function () {

                        if (window.innerWidth < 992) {

                            closeMobileMenu();

                        }

                    });

                });

            }


            /* =====================================================
               12. ESCAPE KEY
            ===================================================== */

            document.addEventListener("keydown", function (event) {

                if (
                    event.key === "Escape" &&
                    navbarCollapse &&
                    navbarCollapse.classList.contains("is-open")
                ) {

                    closeMobileMenu();

                }

            });


            /* =====================================================
               13. RESET WHEN RESIZING TO DESKTOP
            ===================================================== */

            window.addEventListener("resize", function () {

                if (window.innerWidth >= 992) {

                    closeMobileMenu();

                }

            });


            /* =====================================================
               14. INITIAL NAVBAR STATE
            ===================================================== */

            closeMobileMenu();

            handleNavbarScroll();

            console.log(
                "FTI Navbar functions initialized successfully."
            );


        } catch (error) {

            console.error("FTI Navbar Error:", error);

        }

    }


    /* =====================================================
       15. LOAD FOOTER COMPONENT
    ===================================================== */

    const footerContainer = document.getElementById("footer-container");

    if (footerContainer) {

        try {

            const response = await fetch("components/footer.html");

            if (!response.ok) {

                throw new Error(
                    `Footer loading failed: ${response.status}`
                );

            }

            const footerHTML = await response.text();

            footerContainer.innerHTML = footerHTML;

            console.log("FTI Footer loaded successfully.");


            /* UPDATE COPYRIGHT YEAR */

            const yearElement = document.getElementById("fti-current-year");

            if (yearElement) {

                yearElement.textContent = new Date().getFullYear();

            }

        } catch (error) {

            console.error("FTI Footer Error:", error);

        }

    }


    /* =====================================================
       16. WHY CHOOSE FTI - GREEN HOVER ANIMATION
    ===================================================== */

    const whyCards = document.querySelectorAll(".fti-why-card");

    if (whyCards.length > 0) {

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


        whyCards.forEach(function (card) {


            /* MOUSE ENTER */

            card.addEventListener("mouseenter", function () {

                if (prefersReducedMotion) {

                    card.classList.add("is-green");

                    return;

                }

                card.classList.remove("is-leaving");

                card.classList.remove("is-entering");

                void card.offsetWidth;

                card.classList.add("is-entering");

                card.classList.add("is-green");

            });


            /* MOUSE LEAVE */

            card.addEventListener("mouseleave", function () {

                if (prefersReducedMotion) {

                    card.classList.remove("is-green");

                    return;

                }

                card.classList.remove("is-entering");

                card.classList.remove("is-leaving");

                void card.offsetWidth;

                card.classList.add("is-leaving");

                card.classList.remove("is-green");

            });


            /* ANIMATION COMPLETION */

            card.addEventListener("animationend", function (event) {

                if (event.animationName === "ftiWhyGreenEnter") {

                    card.classList.remove("is-entering");

                }

                if (event.animationName === "ftiWhyGreenExit") {

                    card.classList.remove("is-leaving");

                }

            });

        });


        console.log(
            "FTI Why Choose section animation initialized."
        );

    }


    /* =====================================================
       17. WEBSITE INITIALIZATION COMPLETE
    ===================================================== */

    console.log(
        "FTI Website JavaScript initialized successfully."
    );

});