alert("Enhorabuena! Usted es el visitante numero 1000")

var nombre = prompt("Por favor, ingrese su nombre")
var curso = prompt("Por favor, ingrese el nombre del curso que esta corrigiendo")

var titulo = document.getElementById('titulo')

titulo.innerHTML = '<h1>Bienvenid@ '+nombre+' a '+curso+'</h1>'

var encabezado = document.getElementById('colorheader')

var color = prompt("Elija para nuestro header uno de los colores de la bandera de Irlanda: Verde - Blanco - Naranja")

color=color.toLowerCase()

if(color=='verde'){
    encabezado.style.backgroundColor='#009933'
}
if(color=='blanco'){
    encabezado.style.backgroundColor='#ffffff'
}
if(color=='naranja'){
    encabezado.style.backgroundColor='#ff6600'
}

var parrafo = document.getElementsByTagName('p')
parrafo[0].style.color = '#ffffff'
parrafo[1].style.fontWeight = 'bold'
parrafo[2].style.fontWeight = 'bold'


var final = confirm("desea finalizar con la correcion del integrador?")

if(final){
    alert("¡Ha finalizado la correcion del integrador con gran exito!")
}else{
     alert("El integrador aun se seguira evaluando")
}



