import { guardarInTake } from "./api/waterintake.js"
import { obtenerResumenDiario, crearResumenDiario, actualizarResumenDiario } from "./api/dailyResume.js"
import { decodificarToken } from "./utils/tokenManagerUtil.js"

let token = localStorage.getItem("token") 
let decodedToken = decodificarToken(token)
let userId = decodedToken ? decodedToken.UserId : null
if(!token || !decodedToken)
{
    window.location.href = "login.html"
}

document.addEventListener("DOMContentLoaded", actualizarEstadisticas)

const inputActivity = document.getElementById("inputactivity")
const inputAguaMl = document.getElementById("inputaguaml")
const bloqueAgua = document.getElementById("inputAgua")
const btnGuardar = document.getElementById("btnguardaragua")
const statAguatomada = document.getElementById("stataguatomada")
const statmetadiaria = document.getElementById("statmetadiaria")

btnGuardar.addEventListener("click", async (e) => {
    e.preventDefault()

    let cantidadAgua = parseInt(inputAguaMl.value)
    let respuesta = await guardarInTake(cantidadAgua, userId)

    

    if(!respuesta.success)
    {
        let alerta = document.createElement("h1")
        alerta.textContent = "Algo salio mal :C"
        bloqueAgua.appendChild(alerta)
    }

    let actualizar = await actualizarEstadisticas()
    if(!actualizar.success)
    {
        let alerta = document.createElement("h1")
        alerta.textContent = "Algo salio mal :C"
        bloqueAgua.appendChild(alerta)
    }
})

inputActivity.addEventListener("change", async(e) => {
    
    let actividad = parseInt(inputActivity.value,10); 

    let resumen = await obtenerResumenDiario(userId);

    let newResumen = resumen.value
    newResumen.ActivityLevel = actividad

    let actualizar = await actualizarResumenDiario(newResumen)

    await actualizarEstadisticas(); 
})

async function actualizarEstadisticas() {
    let resumen = await obtenerResumenDiario(userId);

    if(resumen.error === 404) 
    {
        let nuevoResumen = await crearResumenDiario(userId);

        if(!nuevoResumen.success) {
            return {
                'success': false,
                'error': "no se pudo crear el resumen diario",
                'value': nuevoResumen.value
            }
        }

        statAguatomada.textContent = resumen.value.totalIntake + " ml"
        statmetadiaria.textContent = resumen.value.intakeGoal + " ml"

        return {
            'success': true,
            'error': null,
            'value': nuevoResumen.value
        }
    }

    if(!resumen.success) {
        return {
            'success': false,
            'error': "no se pudo obtener el resumen diario",
            'value': resumen.value
        }
    }

    statAguatomada.textContent = resumen.value.totalIntake + " ml"
    statmetadiaria.textContent = resumen.value.intakeGoal + " ml"

    return {
        'success': true,
        'error': null,
        'value': resumen.value
    }
}
