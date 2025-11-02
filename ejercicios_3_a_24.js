// Laboratorio 12 - Ejercicios 3 a 24
// Autor: Rodrigo Enrique Neyra Chambilla
// Descripción: Implementación en JavaScript de los ejercicios 3 al 24.

// 3. esPar(num) -> devuelve true si el número es par
function esPar(num) {
  if (typeof num !== 'number') throw new TypeError('esPar: se espera un número');
  return num % 2 === 0;
}

// 4. areaRectangulo(base, altura) -> retorna el área
function areaRectangulo(base, altura) {
  if (typeof base !== 'number' || typeof altura !== 'number') throw new TypeError('areaRectangulo: se esperan números');
  return base * altura;
}

// 5. esMultiplo(a, b) -> indica si a es múltiplo de b
function esMultiplo(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') throw new TypeError('esMultiplo: se esperan números');
  if (b === 0) return false; // por convención, no consideramos múltiplo de 0
  return a % b === 0;
}

// 6. mayorDeTres(a, b, c) -> devuelve el mayor número
function mayorDeTres(a, b, c) {
  return Math.max(a, b, c);
}

// 7. promedio (función expresada) que reciba 3 notas y retorne su promedio
const promedio = function(n1, n2, n3) {
  if ([n1, n2, n3].some(n => typeof n !== 'number')) throw new TypeError('promedio: se esperan 3 números');
  return (n1 + n2 + n3) / 3;
};

// 8. convertirAMayusculas (función expresada)
const convertirAMayusculas = function(texto) {
  if (typeof texto !== 'string') throw new TypeError('convertirAMayusculas: se espera un texto');
  return texto.toUpperCase();
};

// 9. calcularDescuento(precio, porcentaje)
const calcularDescuento = function(precio, porcentaje) {
  if (typeof precio !== 'number' || typeof porcentaje !== 'number') throw new TypeError('calcularDescuento: se esperan números');
  if (porcentaje < 0) throw new RangeError('calcularDescuento: porcentaje no puede ser negativo');
  const descuento = (precio * porcentaje) / 100;
  return precio - descuento;
};

// 10. saludo (función flecha) que reciba un nombre y devuelva un mensaje
const saludo = nombre => `¡Hola, ${nombre}!`;

// 11. esPositivo (función flecha) que indique si un número es mayor a 0
const esPositivo = n => typeof n === 'number' && n > 0;

// 12. componerTransformaciones que reciba dos funciones flecha de texto
// y devuelva una nueva función flecha que aplique ambas en secuencia
const componerTransformaciones = (f1, f2) => {
  if (typeof f1 !== 'function' || typeof f2 !== 'function') throw new TypeError('componerTransformaciones: se esperan funciones');
  return texto => f2(f1(texto));
};

// 13. procesarTexto con función interna limpiarEspacios y contarPalabras
function procesarTexto(texto) {
  if (typeof texto !== 'string') throw new TypeError('procesarTexto: se espera un texto');

  function limpiarEspacios(s) {
    return s.trim().replace(/\s+/g, ' ');
  }

  function contarPalabras(s) {
    const limpio = limpiarEspacios(s);
    if (limpio === '') return 0;
    return limpio.split(' ').length;
  }

  const textoLimpio = limpiarEspacios(texto);
  return {
    original: texto,
    limpio: textoLimpio,
    palabras: contarPalabras(textoLimpio)
  };
}

// 14. operacionesMatematicas() -> define sumar, restar, multiplicar y dividir, usando closures y funciones flecha
const operacionesMatematicas = () => {
  const sumar = (a, b) => a + b;
  const restar = (a, b) => a - b;
  const multiplicar = (a, b) => a * b;
  const dividir = (a, b) => {
    if (b === 0) throw new Error('dividir: división por cero');
    return a / b;
  };

  return { sumar, restar, multiplicar, dividir };
};

// 15. crearContador() que guarde un valor inicial y devuelva funciones incrementar() y resetear()
function crearContador(valorInicial = 0) {
  if (typeof valorInicial !== 'number') throw new TypeError('crearContador: valor inicial debe ser número');
  let valor = valorInicial;

  const incrementar = (cantidad = 1) => {
    if (typeof cantidad !== 'number') throw new TypeError('incrementar: cantidad debe ser número');
    valor += cantidad;
    return valor;
  };

  const resetear = () => {
    valor = valorInicial;
    return valor;
  };

  const obtener = () => valor;

  return { incrementar, resetear, obtener };
}

// 16. acumulador(valorInicial) devuelve una función para sumar nuevos valores
function acumulador(valorInicial = 0) {
  if (typeof valorInicial !== 'number') throw new TypeError('acumulador: valor inicial debe ser número');
  let total = valorInicial;
  return function (suma) {
    if (typeof suma !== 'number') throw new TypeError('acumulador: se espera número');
    total += suma;
    return total;
  };
}

// 17. saludo(nombre = "Amigo") que devuelva un mensaje
function saludoDefault(nombre = 'Amigo') {
  return `¡Hola, ${nombre}!`;
}

// 18. media(...numeros) que calcule el promedio usando el operador rest
function media(...numeros) {
  if (numeros.length === 0) return 0;
  if (numeros.some(n => typeof n !== 'number')) throw new TypeError('media: todos los argumentos deben ser números');
  const suma = numeros.reduce((acc, n) => acc + n, 0);
  return suma / numeros.length;
}

// 19. mostrarDatos(nombre, edad, ...hobbies) que muestre todos los datos
function mostrarDatos(nombre, edad, ...hobbies) {
  return {
    nombre,
    edad,
    hobbies
  };
}

// 20. ejecutarOperacion(fn, x, y) donde fn sea una función aritmética
function ejecutarOperacion(fn, x, y) {
  if (typeof fn !== 'function') throw new TypeError('ejecutarOperacion: fn debe ser función');
  return fn(x, y);
}

// 21. filtrarArreglo(arr, callback) que devuelva los elementos que cumplan la condición
function filtrarArreglo(arr, callback) {
  if (!Array.isArray(arr)) throw new TypeError('filtrarArreglo: se espera un arreglo');
  if (typeof callback !== 'function') throw new TypeError('filtrarArreglo: callback debe ser función');
  const resultado = [];
  for (const item of arr) {
    if (callback(item)) resultado.push(item);
  }
  return resultado;
}

// 22. simular descargarArchivo(url, callback)
function descargarArchivo(url, callback) {
  if (typeof url !== 'string') throw new TypeError('descargarArchivo: url debe ser string');
  if (typeof callback !== 'function') throw new TypeError('descargarArchivo: callback debe ser función');
  console.log('Descargando...');
  // simulamos asincronía con setTimeout
  setTimeout(() => {
    const mensaje = `Descarga completa de ${url}`;
    callback(mensaje);
  }, 1000);
}

// 23. potencia(base, exponente) recursiva usando sólo multiplicaciones y recursión
function potencia(base, exponente) {
  if (typeof base !== 'number' || typeof exponente !== 'number') throw new TypeError('potencia: base y exponente deben ser números');
  if (exponente < 0) throw new RangeError('potencia: exponente no puede ser negativo en esta implementación');
  if (exponente === 0) return 1;
  return base * potencia(base, exponente - 1);
}

// 24. crearSecuencia(inicio, paso) -> devuelve una función que cada vez retorna siguiente número
function crearSecuencia(inicio = 0, paso = 1) {
  if (typeof inicio !== 'number' || typeof paso !== 'number') throw new TypeError('crearSecuencia: inicio y paso deben ser números');
  let actual = inicio - paso; // para que la primera invocación aumente a inicio
  return function () {
    actual += paso;
    return actual;
  };
}
