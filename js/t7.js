const numbers = [1, 5, 10, 2];
const sum = numbers.reduce((acc, cur) => acc + cur, 0);
document.getElementById("sum-output").textContent = sum;
