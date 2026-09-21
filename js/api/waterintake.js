const rute = "https://localhost:7044/api/WaterIntake"

export async function guardarInTake(waterIntake,userId) {
    
    let date = new Date().toISOString().split('T')[0];

    let respuesta = await fetch(rute + "/user/" + userId.toString() + "/date/" + date.toString() , 
    {
        method: 'POST',
        headers : {
            'Content-Type': 'application/json', 
            'Authorization': 'Bearer ' + localStorage.getItem("token") 
        },
        body : JSON.stringify({
            'Amount': waterIntake
        })
    })

    let datos = await respuesta.json()

    if(!respuesta.ok)
    {
        return {
            'success': false,
            'error': "no se pudo guardar el agua tomada",
            'value': datos
        }
    }

    return {
            'success': true,
            'error': null,
            'value': datos
        }
}