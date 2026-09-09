import {registrarUsuario} from "../api/auth.js"


const usernameInput = document.getElementById("username")

const weightInput = document.getElementById("weight")

const activityInput = document.getElementById("Activity")

const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")
// const confirmPasswordInput = document.getElementById("confirmPassword")
const registerButton = document.getElementById("registerButton")
const alertContainer = document.getElementById("alertContainer")


registerButton.addEventListener("click", async (e) => {
    e.preventDefault()
    let username = usernameInput.value
    let weight = parseInt(weightInput.value)
    let activity = parseInt(activityInput.value)
    let email = emailInput.value
    let password = passwordInput.value

    let data = {
        'Username': username,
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
})