
// Definimos una lista (Array) de usuarios para poder usar el bucle FOR
const usuariosRegistrados = [
    { usuario: "erica@gruporoldan.com.co", clave: "2146" },
    { usuario: "profesor@cesde.edu.co", clave: "1234" }
];

let intentosRealizados = 0;
const maximoIntentos = 3;

function validarAcceso() {
    const userIn = document.getElementById('email').value;
    const passIn = document.getElementById('password').value;
    const status = document.getElementById('mensaje-estado');

    
    let accesoConcedido = false;

    
    for (let i = 0; i < usuariosRegistrados.length; i++) {
        if (userIn === usuariosRegistrados[i].usuario && passIn === usuariosRegistrados[i].clave) {
            accesoConcedido = true;
            break; 
        }
    }

    if (accesoConcedido) {
        status.style.color = "#2dd4bf";
        status.innerText = "¡ACCESO CONCEDIDO! Redirigiendo...";
        
        setTimeout(() => {
            window.location.href = "bienvenido.html";
        }, 1500);

    } else {
        intentosRealizados++;
        let restantes = maximoIntentos - intentosRealizados;

        if (restantes > 0) {
            status.style.color = "#ffb84d";
            status.innerText = `Datos incorrectos. Intento ${intentosRealizados} de ${maximoIntentos}.`;
        } else {
            status.style.color = "#ff4d4d";
            status.innerText = "USUARIO BLOQUEADO: Contacte a soporte técnico.";
            document.getElementById('btn-login').disabled = true;
            document.getElementById('btn-login').style.opacity = "0.5";
        }
    }
}

// Escuchador de evento para el botón
document.getElementById('btn-login').addEventListener('click', function(event) {
    event.preventDefault(); 
    validarAcceso();
});