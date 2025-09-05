var nombre = document.getElementById('nombre')
var apellido = document.getElementById('apellido')
var edad = document.getElementById('edad')
var correo = document.getElementById('correo')
var clave = document.getElementById('clave')

validarNombre()
validarApellido()
validarEdad()
validarCorreo()
validarClave()

function validarDatos(){
    nombre.addEventListener('input', validarNombre)
    apellido.addEventListener('input', validarApellido)
    edad.addEventListener('input', validarEdad)
    correo.addEventListener('input', validarCorreo)
    clave.addEventListener('input', validarClave)
}

function validarNombre() {
    if(nombre.value=='') {
    nombre.style.backgroundColor='#ff9999'
    nombre.setCustomValidity('Este dato personal es obligatorio')
 }else{
    nombre.style.backgroundColor='#bbff99'
    nombre.setCustomValidity('')
 }
}
function validarApellido() {
    if(apellido.value=='') {
    apellido.style.backgroundColor='#ff9999'
    apellido.setCustomValidity('Este dato personal es obligatorio')
 }else{
    apellido.style.backgroundColor='#bbff99'
    apellido.setCustomValidity('')
}
}
function validarEdad() {
    if(edad.value=='') {
    edad.style.backgroundColor='#ff9999'
    edad.setCustomValidity('Este dato es necesario para conocer la edad de nuestra audiencia')
 }else{
    edad.style.backgroundColor='#bbff99'
    edad.setCustomValidity('')
}
}
function validarCorreo() {
    if(correo.value=='') {
    correo.style.backgroundColor='#ff9999'
    correo.setCustomValidity('Es necesario que ingrese un Email valido')
  }else{
    correo.style.backgroundColor='#bbff99'
    correo.setCustomValidity('')
}
}
function validarClave() {
    if(clave.value=='') {
    clave.style.backgroundColor='#ff9999'
    clave.setCustomValidity('Ingrese una clave que pueda recordar')
 }else{
    clave.style.backgroundColor='#bbff99'
    clave.setCustomValidity('')
}
}

window.addEventListener('load', validarDatos)