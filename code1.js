/*'use strict'

//tabla de multiplicar de un numero introducido

var numero = parseInt(prompt('introduce un numero'));

for(var i = 1; i <= 10; i++){
document.write('i'+'x'+ numero +' = ' + (i*numero)+</br>)
}

//todas las tablas de multiplicar
for(var c = 1; c <= 10; c++){
document.write('<h1>Tabla del: '+c+'<br>')
for(var i = 1; i <= 10; i++){
    document.write(i+'x'+c+'='+(i*c)+'<br>')
}
}
*/

'use strict'

//hacer una calculadora 
/*pida dos numeros por pantalla
si metemos uno mal, que nos lo vuelva a pedir
y luego en el cuerpo de la pagina mostrar en una alerta y en consoloa
resultado de sumar, restar, multiplicar y deividir. 
*/

/*var numero1 = parseInt(prompt('intruzca numero'))
var numero2 = parseInt(prompt('introduzca segundo numero'))
while(numero1 < 0 || numero2 < 0 || isNaN(numero1) || isnan(numero2)){
    numero1 = parseInt(prompt('introduzca un numero'))
    numero2 = parseInt(prompt('introduzca segundo numero'))
}

var numero1 = parseInt(prompt('introduzca el primer numero', 0))
var numero2 = parseInt(prompt('introduzca el segundo numero'))

while(numero1 < 0 || numero2 <= 0 || isNaN(numero1) || isNaN(numero2))
numero1 = parseInt(prompt('Introduzca un numero valido'))
numero2 = parseInt(prompt('introduzca el segundo numero que sea valido'))



var resultado = 'La suma es :'+(numero+numero2)+'<br>'+
                'la resta es: '+(numero-numero2)+'<br>'+
                'la multiplicacion es: '+(numero*numero2)+'<br>'+
                'la division es: '+(numero/numero2)+'<br>'

var resultadoCMD =  'La suma es :'+(numero+numero2)+'\n'+
                'la resta es: '+(numero-numero2)+'\n'+
                'la multiplicacion es: '+(numero*numero2)+'\n'+
                'la division es: '+(numero/numero2)+'\n'


document.write(resultado)
alert(resultadoCMD)
console.log(resultadoCMD)



var resultado = 'la suma es: '+(numero1+numero2)+'<br>'+
                'la resta es: '+(numero1-numero2)+'<br>'+
                'la multiplicacion es: '+(numero1*numero2)+'<br>'+
                'la division es: '+(numero1/numero2)+'<br>'

var resultadoCMD = 'La suma es: '+(numero1+numero2)+'\n'+
                    'La resta es: '+(numero1-numero2)+'\n'+
                    'La multiplicacion es: '+(numero1*numero2)+'n'+
                    'La division es: '+(numero1/numero2)+'\n'
document.write(resultado)
alert(resultadoCMD)
console.log(resultadoCMD)


var resultado = 'la suma es: '+(numero1+numero2)+'<br>'+
'La resta es: '+(numero1-numero2)+'<br>'+
'La multiplicacion es: '+(numero1*numero2)+'<br>'+
'La division es: '+(numero1/numero2)+'<br>'

document.write(resultado)
*/

//funciones:Una funcion es una agrupacion reutilizable de un conjunto de iustrucciones

function calculadora(){
    console.log('hola soy la calculadora');
    console.log('soy yo');
}
console.log(calculadora(), calculadora(), calculadora()),

//invocar a la funcion
calculadora()
calculadora()
calculadora()
calculadora()

var resultado = calculadora()
console.log(resultado)


function calculadora(numero1, numero2){
    console.log('Suma: '+(numero1+numero2))
    console.log('Resta: '+(numero1-numero2))
    console.log('Multiplicacion: '+(numero1*numero2))
    console.log('Division: ' + (numero1/numero2))
    console.log('****************************')

    return 'soy la calculadora'
}


calculadora(12, 8)
calculadora(98, 2)


for(var i = 1; i <=10; i++){
    calculadora(i, 8)
    console.log(i, 8)
}

for(var i = 1; i <= 10; i++){
    calculadora(i, 8)
    console.log(i, 8)
}

for(var i = 1; i <= 10; i++){

}

for(var i = 1; i <= 10; i++){
    calculadora(i, 8)
    console.log(i, 8)
}

for(var i = 1; i <= 10; i++){
    calculadora(i, 8);
    console.log(i, 8)
}

for(var i = 1; i <= 10; i++){
calculadora(i, 8)
console.log(i, 8)
}