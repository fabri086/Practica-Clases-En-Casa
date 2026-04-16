// En este archivo vamos a leer un Api, de una ruta
//usamos un try catch para manejar los errorres

try{
// hacemos un fetch a la ruta del api, para obtener los datos
const respuesta = await fetch('https://69c5677a8a5b6e2dec2c673a.mockapi.io/api/d1/productos') /*<--asegurate
en poner bien la ruta, sino no mostrara los datos */
// Extraemos el contenido de los datos obtenidos
//usaremos un json()
//el json(): es una promesa 
const Productos = await respuesta.json()
console.log(Productos)
}catch(e){
console.log(e)
}