export function decodificarToken(token) {
    try {
        // 1. Cortamos el token por los puntos y tomamos la segunda parte (el payload)
        const payloadBase64 = token.split('.')[1];
        
        // 2. atob() es una función nativa del navegador que decodifica Base64 a texto plano
        const textoPlano = atob(payloadBase64);
        
        // 3. Convertimos ese texto plano de vuelta a un objeto JavaScript
        return JSON.parse(textoPlano);
    } catch (error) {
        console.error("Error al decodificar el token", error);
        return null;
    }
}