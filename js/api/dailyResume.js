const ruta = "https://localhost:7044/api/DailyResume"

export async function obtenerResumenDiario(userId) {

    //declaramos la fecha actual en formato ISO y la separamos para obtener solo la fecha sin la hora
    let date = new Date().toISOString().split('T')[0];

    //Hacemos la peticion a la API para obtener el resumen diario del usuario
    let rest = await fetch(ruta + "/user/" + userId.toString() + "/date/" + date.toString() , {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })



    
    if (rest.status === 404) {
        return {
            'success': false,
            'error': 404,
            'value': null
        }
    }

    if(!rest.ok){
        return {
            'success': false,
            'error': "no se pudo obtener el resumen diario",
            'value': null
        }
    }
    let datos = await rest.json()
    return {
            'success': true,
            'error': null,
            'value': datos
        }
}

export async function crearResumenDiario(userId) {
    
    //declaramos la fecha actual en formato ISO y la separamos para obtener solo la fecha sin la hora
    let dateb = new Date().toISOString();
    let date = new Date().toISOString().split('T')[0];

    //Hacemos la peticion a la API para crear el resumen diario del usuario
    let rest = await fetch(ruta, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
            'UserId': userId,
            'Date': date,
            'TotalIntake': 0,
        })
    })

    let datos = await rest.json()
    if(!rest.ok){
        return {
            'success': false,
            'error': "no se pudo crear el resumen diario",
            'value': datos
        }
    }

    return {
        'success': true,
        'error': null,
        'value': datos
    }
}

export async function actualizarResumenDiario(resumen) {

    let resp = await fetch(ruta + "/" + resumen.id.toString(), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(resumen)
    })

}