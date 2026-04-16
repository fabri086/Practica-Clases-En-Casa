// console.log("Hola anfitrion") //<-- esto lo que hace es imprimir en la consola el mensaje "Hola anfitrion"
import fsp from 'node:fs/promises' //

/*para agregar el contenido en un archivo, se usa appendFile() 
el appendFile(): sirve para escribir contendio antes de leer*/
try{
    await fsp.appendFile('.archivo1.txt', 'como estas?') //el await para espera la respuesta
    const contenido = await fsp.readFile('.archivo1.txt', 'utf-8') 
    //el readFile() sirve para leer el contenido del archivo
    //console.log(contenido.toString())
    console.log(contenido)
}catch(ErrorEncontrar){
console.log(ErrorEncontrar)
}