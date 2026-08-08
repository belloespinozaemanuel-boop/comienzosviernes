
document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
    
            event.preventDefault();

        
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            console.log('Intento de sesión:', { email, password });

            
            window.location.href = "inicio.html";
        });
    }
});