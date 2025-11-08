document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const authSection = document.getElementById('auth-section');
    const authForm = document.getElementById('authForm');
    const authUsernameInput = document.getElementById('authUsername');
    const authPasswordInput = document.getElementById('authPassword');
    const submitAuthBtn = document.getElementById('submitAuth');

    const dashboardSection = document.getElementById('dashboard');
    const offersSection = document.getElementById('offers');
    const leaderboardSection = document.getElementById('leaderboard');
    const inviteSection = document.getElementById('invite');

    const usernameDisplay = document.getElementById('usernameDisplay');
    const balanceDisplay = document.getElementById('balanceDisplay');
    const dashboardUsername = document.getElementById('dashboardUsername');
    const currentBalance = document.getElementById('currentBalance');
    const authButtons = document.querySelector('.auth-buttons');
    const userInfo = document.querySelector('.user-info');

    const completeBtns = document.querySelectorAll('.complete-btn');
    const leaderboardList = document.querySelector('.leaderboard-list');
    const copyInviteCodeBtn = document.getElementById('copyInviteCodeBtn');

    let currentUser = null; // Objeto para el usuario actualmente logueado
    let users = JSON.parse(localStorage.getItem('users')) || {};

    // --- Funciones de Utilidad ---
    function saveUsers() {
        localStorage.setItem('users', JSON.stringify(users));
    }

    function updateUI() {
        if (currentUser) {
            authSection.style.display = 'none';
            authButtons.style.display = 'none';
            userInfo.style.display = 'flex';

            usernameDisplay.textContent = currentUser.username;
            balanceDisplay.textContent = currentUser.balance;
            dashboardUsername.textContent = currentUser.username;
            currentBalance.textContent = currentUser.balance;

            dashboardSection.style.display = 'block';
            offersSection.style.display = 'block';
            leaderboardSection.style.display = 'block';
            inviteSection.style.display = 'block';

            renderLeaderboard();
        } else {
            authSection.style.display = 'block';
            authButtons.style.display = 'flex';
            userInfo.style.display = 'none';

            dashboardSection.style.display = 'none';
            offersSection.style.display = 'none';
            leaderboardSection.style.display = 'none';
            inviteSection.style.display = 'none';
            
            // Restablecer el formulario de autenticación
            authForm.style.display = 'none';
            authUsernameInput.value = '';
            authPasswordInput.value = '';
            document.querySelector('.card h2').textContent = 'Bienvenido';
            document.querySelector('#auth-section p').textContent = 'Por favor, inicia sesión o regístrate para continuar.';
        }
    }

    function login(username, password) {
        if (users[username] && users[username].password === password) {
            currentUser = users[username];
            alert(`¡Bienvenido de nuevo, ${username}!`);
            updateUI();
            return true;
        } else {
            alert('Usuario o contraseña incorrectos.');
            return false;
        }
    }

    function register(username, password) {
        if (users[username]) {
            alert('Ese nombre de usuario ya existe. Por favor, elige otro.');
            return false;
        } else {
            users[username] = { username, password, balance: 0 };
            saveUsers();
            currentUser = users[username];
            alert(`¡Registro exitoso! Bienvenido, ${username}.`);
            updateUI();
            return true;
        }
    }

    function addPoints(amount) {
        if (currentUser) {
            currentUser.balance += amount;
            saveUsers();
            updateUI();
            alert(`¡Has ganado ${amount} puntos! Tu nuevo saldo es ${currentUser.balance}.`);
        }
    }

    function renderLeaderboard() {
        leaderboardList.innerHTML = '';
        const sortedUsers = Object.values(users).sort((a, b) => b.balance - a.balance);

        sortedUsers.forEach((user, index) => {
            const leaderboardItem = document.createElement('div');
            leaderboardItem.classList.add('leaderboard-item');
            leaderboardItem.innerHTML = `
                <span>${index + 1}. ${user.username}</span>
                <span>${user.balance} Puntos</span>
            `;
            leaderboardList.appendChild(leaderboardItem);
        });
    }

    // --- Event Listeners ---
    loginBtn.addEventListener('click', () => {
        authForm.style.display = 'flex';
        submitAuthBtn.textContent = 'Iniciar Sesión';
        document.querySelector('.card h2').textContent = 'Iniciar Sesión';
        document.querySelector('#auth-section p').textContent = 'Ingresa tus credenciales.';
        authForm.dataset.mode = 'login';
    });

    registerBtn.addEventListener('click', () => {
        authForm.style.display = 'flex';
        submitAuthBtn.textContent = 'Registrarse';
        document.querySelector('.card h2').textContent = 'Registrarse';
        document.querySelector('#auth-section p').textContent = 'Crea una nueva cuenta.';
        authForm.dataset.mode = 'register';
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = authUsernameInput.value.trim();
        const password = authPasswordInput.value.trim();

        if (username === '' || password === '') {
            alert('Por favor, ingresa un usuario y una contraseña.');
            return;
        }

        if (authForm.dataset.mode === 'login') {
            login(username, password);
        } else if (authForm.dataset.mode === 'register') {
            register(username, password);
        }
    });

    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        updateUI();
        alert('Has cerrado sesión.');
    });

    completeBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            if (currentUser) {
                const points = parseInt(e.target.dataset.points);
                addPoints(points);
                e.target.disabled = true; // Simula que la tarea se completó
                e.target.textContent = 'Completado';
            } else {
                alert('Debes iniciar sesión para completar tareas.');
            }
        });
    });

    copyInviteCodeBtn.addEventListener('click', () => {
        const inviteCode = document.getElementById('inviteCodeDisplay').textContent;
        navigator.clipboard.writeText(inviteCode).then(() => {
            alert(`¡Código de invitación "${inviteCode}" copiado al portapapeles!`);
        }).catch(err => {
            console.error('Error al copiar el texto: ', err);
            alert('No se pudo copiar el código. Por favor, cópialo manualmente.');
        });
    });

    // --- Inicialización ---
    updateUI(); // Cargar el estado inicial de la UI
});