document.addEventListener('DOMContentLoaded', function() {
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    const switchToLogin = document.getElementById('switchToLogin');
    const switchToSignup = document.getElementById('switchToSignup');

    function showSignup() {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        signupBtn.classList.add('active');
        loginBtn.classList.remove('active');
    }

    function showLogin() {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        loginBtn.classList.add('active');
        signupBtn.classList.remove('active');
    }

    signupBtn.addEventListener('click', showSignup);
    loginBtn.addEventListener('click', showLogin);
    switchToLogin.addEventListener('click', function(e) {
        e.preventDefault();
        showLogin();
    });
    switchToSignup.addEventListener('click', function(e) {
        e.preventDefault();
        showSignup();
    });

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        
        console.log('Sign Up:', { username, email, password });
        alert('Sign up form submitted! Check console for details.');
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        console.log('Login:', { email, password });
        alert('Login form submitted! Check console for details.');
    });
});
