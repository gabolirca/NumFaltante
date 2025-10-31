/**
 * Dado un arreglo con números del 1 al N (falta uno),
 * esta función encuentra el número faltante.
 *
 * Ejemplo:
 * Input: [3, 7, 1, 2, 8, 4, 5]
 * Output: 6
 */
function findMissingNumber(nums) {
    // La longitud del arreglo es N-1, por lo tanto N = nums.length + 1
    var n = nums.length + 1;
    // La suma esperada de todos los números del 1 al N se calcula con la fórmula:
    // (N * (N + 1)) / 2
    var expectedSum = (n * (n + 1)) / 2;
    // Calculamos la suma real del arreglo recibido
    var actualSum = nums.reduce(function (acc, num) { return acc + num; }, 0);
    // La diferencia es el número que falta
    return expectedSum - actualSum;
}
// Ejemplo de prueba
var arr = [3, 7, 1, 2, 8, 4, 5];
console.log("El número faltante es:", findMissingNumber(arr));
