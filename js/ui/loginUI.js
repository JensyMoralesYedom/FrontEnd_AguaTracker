import {iniciarSesion} from '../api/auth.js'
//Declaracion de elementos del html
const inputEmail = document.getElementById("inputemail")
const inputPassword = document.getElementById("inputpassword")
const contenedorAlertas = document.getElementById("contenedoralerta")

const btnIngresar = document.getElementById("btningresar")

btnIngresar.addEventListener("click", async (e) =>{
    e.preventDefault()
    let email = inputEmail.value
    let pass = inputPassword.value
    let data = {
        'Email': email,
        'Password': pass
    }
    let respuesta = await iniciarSesion(data)

    if(!respuesta.success)
    {
        let alerta = document.createElement("h2")
        alerta.textContent = "XD"
        document.body.appendChild(alerta)
        return 
    }

    window.location.href = '../index.html'
})