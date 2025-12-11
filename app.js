/*1. Sistema de Gestión de Tareas desde Terminal
Debes desarrollar un programa que solicite al usuario dos números y luego le permita
seleccionar una operación: suma, resta, multiplicación o división.
Cada operación debe ejecutarse mediante Promesas encadenadas, y el resultado final
debe mostrarse usando async/await.
Datos de entrada
• Número 1 (tipo: number)
• Número 2 (tipo: number)
• Tipo de operación (string o número según tu diseño)
Posibles fallos y validaciones
• Ingreso de datos no numéricos → error capturado
• División entre cero → error capturado
• Selección de operación inexistente → error capturado
Cada error debe:
• Ser emitido mediante throw
• Capturarse con try/catch
• Mostrar mensaje claro al usuario
• NO bloquear el programa
Procesos necesarios
• Uso obligatorio de:
o Operadores matemáticos
o Operadores lógicos para validar
o Callbacks para el primer paso
o Promesas encadenadas
o async/await para obtener el resultado
• Justificación de por qué cada estructura es necesaria
• Explicación del tipo de retorno en cada función
Datos de salida
El resultado de la operación debe mostrarse claramente al usuario.
Debe incluir:
• Tipo de operación
• Valores de entrada
• Resultado final */

// let operacion = prompt(`seleccione el tipo de operacion: Suma, Resta, multiplicacion o Divicion`)


// Suma

const suma = (numero1 , numero2)=> numero1 + numero2 ;
const resta = (numero1 , numero2)=> numero1 - numero2 ;
const divicion = (numero1 , numero2)=> numero1 / numero2 ;
const multiplicacion = (numero1 , numero2)=> numero1 * numero2 ;

let resultado = multiplicacion (4,2)

console.log(resultado)

// const resta = (numero1 , numero2) => { numero1 - numero2}

// function multiplicacion ()




// Resta

// function Resta(valor1, valor2) {
    


