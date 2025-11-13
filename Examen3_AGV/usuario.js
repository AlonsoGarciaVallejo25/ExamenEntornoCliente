// Clase Usuario para mostrar todo lo que contiene el usuario
class Usuario {
  constructor(nombre, edad, email, activo, fechaCreacion) {
    this.nombre = nombre;
    this.edad = edad;
    this.email = email;
    this.activo = activo;
    this.fechaCreacion = fechaCreacion;
  }
// Metodo para mostrar los apartados del usuario
  presentar() {
    return `
      <h2>${this.nombre}</h2>
      <p><strong>Edad:</strong> ${this.edad}</p>
      <p><strong>Email:</strong> ${this.email}</p>
      <p><strong>Activo:</strong> ${this.activo ? "Sí" : "No"}</p>
      <p><strong>Creado el:</strong> ${this.fechaCreacion}</p>
    `;
  }
}

// Datos de ejemplo para generar usuarios random
const nombres = ["Pepe", "Anastasia", "Paula", "Pedro", "Jorge", "Pablo", "Marijose"];
const apellidos = ["García", "López", "Martín", "Santos", "Ruiz", "Hernández"];
// Funcion para generar un numero aleatorio
function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// Funcion para generar un email
function generarEmail(nombre, apellido) {
  const dominios = ["gmail.com", "hotmail.com", "outlook.com"];
  const dominio = dominios[numeroAleatorio(0, dominios.length - 1)];
  return `${nombre.toLowerCase()}.${apellido.toLowerCase()}@${dominio}`;
}
// Funcion para mostrar en un card todo los apartados del usuario
function generarUsuarios() {
  const contenedor = document.getElementById("contenedor-tarjetas");
  contenedor.innerHTML = "";

  const cantidad = numeroAleatorio(3, 6); // entre 3 y 6 usuarios
    // Bucle para que sea random
  for (let i = 0; i < cantidad; i++) {
    const nombre = nombres[numeroAleatorio(0, nombres.length - 1)];
    const apellido = apellidos[numeroAleatorio(0, apellidos.length - 1)];
    // Mostrar los datos del usuario 
    const usuario = new Usuario(
      `${nombre} ${apellido}`,
      numeroAleatorio(18, 65),
      generarEmail(nombre, apellido),
      Math.random() > 0.5,
      // Para mostrar la fecha de hoy
      new Date().toLocaleDateString()
    );
    // Constante para la targeta
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    tarjeta.innerHTML = usuario.presentar();

    contenedor.appendChild(tarjeta);
  }
}
// Para el boton
document.getElementById("generar-btn").addEventListener("click", generarUsuarios);
