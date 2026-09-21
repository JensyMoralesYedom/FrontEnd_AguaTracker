import {registrarUsuario} from "../api/auth.js"


const usernameInput = document.getElementById("username")

const weightInput = document.getElementById("weight")

const activityInput = document.getElementById("Activity")

const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")
// const confirmPasswordInput = document.getElementById("confirmPassword")
const registerButton = document.getElementById("registerButton")
const alertContainer = document.getElementById("alertContainer")
const form = document.getElementById("registerform")


registerButton.addEventListener("click", async (e) => {
    e.preventDefault()
    await registrar()    
})

form.addEventListener("submit", async (e) => {
    
    await registrar()    
})

async function registrar() {


    let username = usernameInput.value
    let weight = parseInt(weightInput.value)
    let activity = parseInt(activityInput.value)
    let email = emailInput.value
    let password = passwordInput.value

    let data = {
        'Name': username,
        'Weight': weight,
        'Activity': activity,
        'Email': email,
        'Password': password
    }

    let respuesta = await registrarUsuario(data)

    if(!respuesta.success && !alertContainer.hasChildNodes())
    {
        let alerta = document.createElement("h2")
        alerta.textContent = respuesta.error
        alerta.classList.add("alerta")
        alertContainer.appendChild(alerta)
        return 
    }

    window.location.href = '../index.html'
}