const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('loginButton');
const welcomeMessage = document.getElementById('welcomeMessage');

// Eksempel på gyldig brukernavn og passord
const correctUsername = "admin";
const correctPassword = "1234";

loginButton.addEventListener('click', () => {
    const username = usernameInput.value;
    const password = passwordInput.value;

    if(username === correctUsername && password === correctPassword) {
        // Endre overskrift til navnet ditt
        welcomeMessage.textContent = `Velkommen, ${username}!`;

        // Vis popup
        alert(`Innlogging vellykket! Velkommen, ${username}!`);

        // Tøm feltene
        usernameInput.value = "";
        passwordInput.value = "";
    } else {
        alert("Feil brukernavn eller passord");
        passwordInput.value = "";
    }
});
