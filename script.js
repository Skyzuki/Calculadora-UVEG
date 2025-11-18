
document.addEventListener("DOMContentLoaded", function() {

   
    const display = document.getElementById('display');
    const numeros = document.querySelectorAll('.numero');
    const operadores = document.querySelectorAll('.operador');
    const btnResultado = document.getElementById('resultado');
    const btnLimpiar = document.getElementById('limpiar');

  
    let operandoActual = '0';
    let operandoAnterior = '';
    let operacion = null;

   
    function actualizarDisplay() {
        display.innerText = operandoActual;
    }


    function limpiar() {
        operandoActual = '0';
        operandoAnterior = '';
        operacion = null;
        actualizarDisplay();
    }


function agregarNumero(numero) {
  
    if (numero === '.' && operandoActual.includes('.')) {
        return; 
    }
    
    if (operandoActual === '0' && numero !== '.') {
        operandoActual = numero;
    } else {
        operandoActual += numero;
    }
    actualizarDisplay();
}


    function elegirOperacion(op) {
        if (operandoActual === '') return;
        if (operandoAnterior !== '') {
            calcular();
        }
        operacion = op;
        operandoAnterior = operandoActual;
        operandoActual = '';
    }


    function calcular() {
        let resultado;
        const anterior = parseFloat(operandoAnterior);
        const actual = parseFloat(operandoActual);

        if (isNaN(anterior) || isNaN(actual)) return;

        switch (operacion) {
            case '+':
                resultado = anterior + actual;
                break;
            case '-':
                resultado = anterior - actual;
                break;
            case '*':
                resultado = anterior * actual;
                break;
            case '/':
                resultado = anterior / actual;
                break;
            default:
                return;
        }
        operandoActual = resultado.toString();
        operacion = null;
        operandoAnterior = '';
        actualizarDisplay();
    }


    btnLimpiar.addEventListener('click', limpiar);

    btnResultado.addEventListener('click', calcular);

    numeros.forEach(boton => {
        boton.addEventListener('click', () => {
            agregarNumero(boton.innerText);
        });
    });

    operadores.forEach(boton => {

        if(boton.id !== 'limpiar') {
             boton.addEventListener('click', () => {

                let opSimbolo;
                if (boton.id === 'sumar') opSimbolo = '+';
                else if (boton.id === 'restar') opSimbolo = '-';
                else if (boton.id === 'multiplicar') opSimbolo = '*';
                else if (boton.id === 'dividir') opSimbolo = '/';
                
                elegirOperacion(opSimbolo);
            });
        }
    });


    actualizarDisplay();
});