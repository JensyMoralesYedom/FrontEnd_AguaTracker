import { guardarInTake } from "./api/waterintake.js"
import { obtenerResumenDiario } from "./api/dailyResume.js"
import { decodificarToken } from "./utils/tokenManagerUtil.js"

let token = localStorage.getItem("token") 
let decodedToken = decodificarToken(token)
let userId = decodedToken ? decodedToken.UserId : null
if(!token || !decodedToken)
{
    window.location.href = "login.html"
}

document.addEventListener("DOMContentLoaded", actualizarEstadisticas)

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


async function actualizarEstadisticas() {

}




