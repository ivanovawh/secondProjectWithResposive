//'use sctrict'
//operadores 

/*
var numero1 = 7;
var numero2 = 12;
var operacion = numero1+numero2;
alert('el numero es el: '+operacion)

//tipo de datos
var numeroEntero = 44;
var cadenaTexto = 'Hola, que tal?'
var verdadero_o_falso = true;
var numero_falso = '33.5'
var numero_falso2 = '32.3';

console.log(Number(numero_falso2));
console.log(parseInt(numero_falso2));
*/

/*var pais = 'Argentina'
var continente = 'Sudamerica'
var antiguedad = 2019
var paisYContinente = pais+' '+continente


pais = 'Mexico'
continente = 'Norteamerica'
console.log(pais, continente, antiguedad)
alert(paisYContinente)

//pruebas con let y var
*///prueba con var
/*var numero = 40
console.log(numero)

if(true){
var numero = 50
console.log(numero)
}

console.log(numero)

//prueba con let

var texto = 'curso de JS'
console.log(texto)

if(true){
    let texto = 'laravel 5'
    console.log(texto)
}
console.log(texto) */

//constantes

/*var web = 'www.google.com'
const ip = '192.88.0.12'

web = 'www.fb.com'
console.log(web, ip)
*/
//Operadores y tipos de datos

/*var numero1 = 7 
var numero2 = 12
var operacion = numero1+numero2
alert('el resultado de la operacion es: '+operacion)


var numeroEntero = 44
var cadenaTexto = 'hola que tal?'
var verdadero_o_falso = true
console.log(verdadero_o_falso)

var numeroFalso = '32'
console.log(Number(numeroFalso))
console.log(parseInt(numeroFalso)+7)

alert(parseInt(numeroFalso)+5)

alert(String(numeroEntero)+5)

console.log(typeof numeroEntero)
console.log(typeof cadenaTexto)
*/


//Condicional IF si A es igual a B, haz algo,sino.. 
/* var edad1 = 30
 var edad2 = 12

 if(edad1>edad2){
     console.log('edad uno es mayor que edad dos')
 }else{
     console.log('edad uno es inferior')
 }

 var edad = 18
 var nombre = 'David Suarez'

 if(edad>=18){
     console.log('Es mayor de edadd')

    if(edad<=33){
        console.log('eres millenial')
    }else if(edad>70){
        console.log('ya no eres millenial')
    }

 }else{
 console.log('es menor')
}

console.log(nombre+'tiene '+edad+'años, es mayor')
alert(nombre+' tiene '+edad+' años de edad')

/* AND = &&
OR = ||
NEGACION = !
*/

/*var year = 2018
if(year != 2016){
    console.log('el año no es el 2016')
}
 
if(year >= 2000 && <= 2020){
    console.log('estamos en la era actual')
}else{
    console.log('estamos  en la era post moderna')
}

if(year == 2008 || (year >=2018 == 2028){
    console.log('el año acaba en 8')
}else{
    console.log('AÑO NO REGISTRADO')
}*/

//switch 

/*var edad = 18
var imprime = ''
switch(edad){
case 18
imprime = 'acabas de cumplir mayoria de edad'
break;
case 25 
imprime = 'adulto'
break;
case 75
imprime = 'eres ya un anciano'
break;
default;
imprime = 'tu edad es neutral'
break;
}

console.log(imprime)*/

//bucle: Estructura de control que se repite varias veces

/*var numero = 100

for( var i = 0; i =< numero; i++){
console.log(i)
debugger
}
*/
//Bucles while

/*var year = 2018

while(year <= 2051){
console.log('estamos en el año: '+year)
year++;
}*/

//DO WHILE

/*if(year == 2000){
break;
}
var years = 20
do{
    alert('solo cuando sea diferente a 20')
    years++;
}while(years > 25)
*/
//alert('esta es mi alerta');
//alert('mi segunda alerta');


 /*var miResultado = confirm('estas seguro de querer continuar?');

console.log(miResultado);

var elResultado = prompt('que edad tiene?', 18);
console.log(typeof elResultado);

// Pedir dos numeros y mostrar cual es mas grande, o si son iguales.*/

/*var numero1 = parseInt(prompt('ingrese el primer numero', 0));
var numero2 = parseInt(prompt('ingrese el segundo numero', 0));

while(numero1 <= 0 || numero2 <= 0 || isNan(numero1) || isNaN(numero2)){


var numero1 = parseInt(prompt('ingrese el primer numero', 0))
var numero2 = parseInt(prompt('ingrese el segundo numero', 0))
}

//console.log(numero1, numero2);

if(numero1 == numero2){
    alert('Los numeros son exactamente iguales')
} else if(numero1 > numero2){
    alert('el numero mayor es ' + numero1)
    alert('el numero menor es ' + numero2)
}else if(numero2 > numero1){
    alert('el numero mayor es el ' + numero2)
    alert('el numero menor es el ' + numero1)
}else{
    alert('Los datos ingresados son invalidos')
}
*/
//media y suma

/*var suma = 0;
var contador = 0;

do{
    var numero = parseInt(prompt('introduce un numero hasta que metas negativo'))
    if(isNaN(numero)){
        numero = 0;

    }else if(numero >= 0){
        suma+= numero //suma = numero + suma
        contador++;
    }
}while(numero >= 0)

console.log('La suma total de los numeros es: ' + suma);
console.log('La media de los numeros ingresados es igual a: ' + suma/contador);

alert('la suma total de numeros es: ' + suma);
alert('la media de los numeros es: ' + suma/contador)
*/

//'use strict'

//hacer un programa que muestre todos los numeros entre dos numeros

/*var numero1 = parseInt(prompt('introduce el primer numero', 0))
var numero2 = parseInt(prompt('introduce el segundo numero', 0))

for( var i = numero1; i<= numero2; i++){
     
}
*/

/*var numero1 = parseInt(prompt('introduce primer numero'))
var numero2 = parseInt(prompt('introduce segundo numero'))

document.write('<h1>')

for(var i = numero1; i <= numero2; i++){

}
*/

//Hacer un programa que muestre todos los numeros entre dos numeros introducidos

/*var numero1 = parseInt(prompt('introduce el numero uno'))
var numero2 = parseInt(prompt('introduce el numero dos'))

document.write('<h1>De'+numero1+' a '+numero2+'estan estos numeros</h1>')

for(var i = numero1; i <= numero2){
    document.write(i+'<br>')
}


var numero3 = parseInt(prompt('ingrese numero tres'));
var numero4 = parseInt(prompt('ingrese numero cuatro'))

document.write('<h1>De '+numero3+' a '+numero4+' son estos numeros')

for(var i = numero3; i <= numero4){
    document.write(i+'<br>')

}

var numero1 = parseInt(prompt('introduce primer numero', 0))
var numero2 = parseInt(prompt('introduce segundo numero', 0))

while(numero1 < numero2){
    numero1++

if(numero1/2 != 0){
    console.log('el'+numero1+' es impar')
}

}
*/


//Mostrar todos los numeros divisores de un numero introducido 

/*var numero = parseInt(prompt('mete un numero', 0))

for(var i = 1; i <=      


      var
      ){

}
*/



'use strict'








































