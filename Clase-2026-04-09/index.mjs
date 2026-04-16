//ahora vamos a hacer un import fsp from 'node/fs/promises' y import path from 'node/path'.
//vamos a ver un nuevo metodo de usar map() para traer algunos datos, como el id, nombre, etc.

import fsp from "node:fs/promises"
import path from "node:path"

//armareoms un try catch
//dentro agregaremos el map

try{
    //hacemos una peticion con el FECTH
    const respuesta = await fetch("https://69c5677a8a5b6e2dec2c673a.mockapi.io/api/d1/productos")

    //usaremos ahora el map()
    const users = await respuesta.json()
    //debajo de  const users = await respuesta.json(), hay vamos a agregar el map()

    const datos= users.map(user => (
        {
            id:user.id,
            nombre:user.name,
            creado:user.createdAt

        }
    ))
    //asi se crea un map, una ves terminado agregamos un console.log(datos) para mostrar los datos obtenidos
    console.log(datos)

    //1° ya creamos el map, y ya agregamos el console.log(datos)
    //2° ahora vamos a enviar una copia al note.json
    const ruta = path.join('./note.json')

    //3° para que descargue tenemos que agregar esto
    const contenido = JSON.stringify(datos,null,3)
    
    await fsp.writeFile(ruta,contenido)

}catch(fallo){
console.log(fallo)
}