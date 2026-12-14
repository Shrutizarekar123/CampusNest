/**
 * CampusNest - Frontend JavaScript
 * Basic interactions only (no backend)
 */

document.addEventListener('DOMContentLoaded', function () {

    // ========== Mobile Navigation Toggle ==========
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navAuth = document.querySelector('.nav-auth');

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            if (navAuth) {
                navAuth.classList.toggle('active');
            }
            // Animate hamburger icon
            menuToggle.classList.toggle('open');
        });
    }

    // ========== Password Show/Hide Toggle ==========
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');

    togglePasswordBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const input = btn.previousElementSibling;
            if (input && input.type === 'password') {
                input.type = 'text';
                btn.textContent = '🙈';
            } else if (input) {
                input.type = 'password';
                btn.textContent = '👁️';
            }
        });
    });

    // ========== Registration Form Validation ==========
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent actual submission (frontend only)

            let isValid = true;

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(function (el) {
                el.classList.remove('show');
            });

            // Full Name
            const fullName = document.getElementById('fullName');
            if (!fullName.value.trim()) {
                showError('fullNameError', 'Full name is required');
                isValid = false;
            }

            // Email
            const email = document.getElementById('email');
            if (!email.value.trim()) {
                showError('emailError', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }

            // Password
            const password = document.getElementById('password');
            if (!password.value) {
                showError('passwordError', 'Password is required');
                isValid = false;
            } else if (password.value.length < 6) {
                showError('passwordError', 'Password must be at least 6 characters');
                isValid = false;
            }

            // College
            const college = document.getElementById('college');
            if (!college.value.trim()) {
                showError('collegeError', 'College name is required');
                isValid = false;
            }

            // Branch
            const branch = document.getElementById('branch');
            if (!branch.value || branch.value === '') {
                showError('branchError', 'Please select a branch');
                isValid = false;
            }

            if (isValid) {
                alert('Registration successful! (This is a demo - no data was sent)');
                registerForm.reset();
            }
        });
    }

    // ========== Login Form Validation ==========
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            document.querySelectorAll('.error-message').forEach(function (el) {
                el.classList.remove('show');
            });

            const email = document.getElementById('loginEmail');
            if (!email.value.trim()) {
                showError('loginEmailError', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError('loginEmailError', 'Please enter a valid email');
                isValid = false;
            }

            const password = document.getElementById('loginPassword');
            if (!password.value) {
                showError('loginPasswordError', 'Password is required');
                isValid = false;
            }

            if (isValid) {
                alert('Login successful! (This is a demo - no data was sent)');
            }
        });
    }

    // ========== Favourite Toggle ==========
    const favButtons = document.querySelectorAll('.fav-btn');

    favButtons.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            btn.classList.toggle('active');
            if (btn.classList.contains('active')) {
                btn.textContent = '❤️';
            } else {
                btn.textContent = '🤍';
            }
        });
    });

    // ========== Helper Functions ==========
    function showError(elementId, message) {
        const errorEl = document.getElementById(elementId);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.add('show');
        }
    }

    function isValidEmail(email) {
        // Simple email validation
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }

});
