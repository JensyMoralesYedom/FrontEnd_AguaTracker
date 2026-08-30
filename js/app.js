import { guardarInTake } from "./api/waterintake.js"
let token = localStorage.getItem("token") 
if(!token)
{
    window.location.href = "login.html"
}
const inputActivity = document.getElementById("activity")
const inputAguaMl = document.getElementById("inputaguaml")
const bloqueAgua = document.getElementById("inputAgua")
const btnGuardar = document.getElementById("btnguardaragua")
const statAguatomada = document.getElementById("stataguatomada")
const statmetadiaria = document.getElementById("statmetadiaria")

btnGuardar.addEventListener("click", async (e) => {
    e.preventDefault()

    let cantidadAgua = parseInt(inputAguaMl.value)
    let respuesta = await guardarInTake(cantidadAgua)

    if(!respuesta.success)
    {
        let alerta = document.createElement("h1")
        alerta.textContent = "Algo salio mal :C"
        bloqueAgua.appendChild(alerta)
    }
})





