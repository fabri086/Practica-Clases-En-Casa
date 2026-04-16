/*ahora vamos a importar los datos de la ruta del api, en un archivo nuevo
llamado api.txt*/
//vamos a usar 2 import, import fsp from 'node:fs/promises'nos permite usar las funciones de fs con promesas
import fsp from 'node:fs/promises'
import path from 'node:path'//<-- esto permite usar la ruta del archivo de manera dinamica
import { json } from 'node:stream/consumers'

try {
    //hacemos una peticion con FETCH
    const respuesta = await fetch('https://69c5677a8a5b6e2dec2c673a.mockapi.io/api/d1/productos')
    //con esto extraemos del cuerpo de la peticion de los datos
    const productos = await respuesta.json() //<-- que hace json()
    //el json(): es una promesa que se resuelve con el resultado de parsear el cuerpo de la respuesta como JSON

    //veremos 2 rutas distintas, una para api.txt y otra para api.json
    //1° la ruta api.txt

    //const ruta = path.join('./api.txt') //envia una copia de los datos a api.txt
    //despues de completar la ruta 1°de los datos vamos a hacer la ruta 2°

    //ruta 2° para api.json
    const ruta = path.join('./api.json') //envia una copia de los datos a api.json
    
    const contenido = JSON.stringify(productos,null,4)
    
    await fsp.writeFile(ruta, contenido)
    //va a leer el contenido del archivo api.json
    //imprime por consola

    //esto abajo es parte del ruta 1° para api.txt
    // await fsp.writeFile(ruta, JSON.stringify(productos,null,4))/*<--esto lo que hace
    // es subir los datos en el archivo api.txt*/

    console.log('Datos subidos')

} catch (e) {
    console.log(e)
}