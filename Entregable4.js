let form = document.querySelector(".formulariocontacto form");
form.addEventListener("submit", (Event) => {
  Event.preventDefault();
  let nombre = document.getElementById("Nombre").value;
  let telefono = document.getElementById("Telefono").value;
  let correo = document.getElementById("Correo").value;
  console.log("Nombre: ", nombre);
  console.log("Telefono: ", telefono);
  console.log("Correo: ", Correo);
  alert("Hola " + nombre + "su telefono es: " + telefono + "su correo electronico es: " + correo); 
});
function contenedor() {
  let contenido = document.getElementById("contenido");
  contenido.style.display = (contenido.style.display == "none" || contenido.style.display == "") ? "block" : "none"; 

}

