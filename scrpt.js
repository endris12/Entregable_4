const form = document.querySelector(".contact-form form");

form.addEventListener("submit", (Event)=>{
    Event.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const gmail = document.getElementById('email').value;
    const descripcion = document.getElementById('descripcion').value;

    console.log("Nombre: ", nombre);
    console.log("Descripcion:", descripcion);
    console.log(" correo:", email);
alert(
    "gracias por contactarnos,"+ nombre +"su correo es" + email +" y su motivo de contacto es:\n"+ descripcion
);
}


);