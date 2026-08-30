const rute = "https://localhost:7044/api/Auth/"

export async function iniciarSesion(data) {
    let respuesta = await fetch(rute + 'login',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })

    if(!respuesta.ok)
    {
        return {
            'success': false,
            'error': "email o contraseña incorrectos",
            'value': data
        }
    }
    let datos = await respuesta.json()
    
    let token = datos.Token
    localStorage.setItem("token", JSON.stringify(token))
    return {
        'success': true,
        'error': null,
        'value': datos
    }
} 