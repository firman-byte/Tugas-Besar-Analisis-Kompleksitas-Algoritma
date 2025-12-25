function fibonacciRekusif(n) {
  if (n <= 1) {
    return n;
  } else {
    return fibonacciRekusif(n - 1) + fibonacciRekusif(n - 2);
  }
}

function fibonacciIteratif(n) {
  if (n <= 1) {
    return n;
  }

  let hasil = 0;
  let a = 0;
  let b = 1;

  for (let i = 2; i <= n; i++) {
    hasil = a + b;
    a = b;
    b = hasil;
  }
  return hasil;
}

function proccessIteratif() {
  const input = document.getElementById("inputNilai").value;
  const n = parseInt(input);
  const t0 = performance.now();
  const hasil = fibonacciIteratif(n);
  const t1 = performance.now();
  const timeMs = (t1 - t0).toFixed(3);
  displayResult(hasil, "Iteratif");
  displayExecutionTime(timeMs, "Iteratif");
}
function proccessRecursive() {
  const input = document.getElementById("inputNilai").value;
  const n = parseInt(input);
  const t0 = performance.now();
  const hasil = fibonacciRekusif(n);
  const t1 = performance.now();
  const timeMs = (t1 - t0).toFixed(3);
  displayResult(hasil, "Rekursif");
  displayExecutionTime(timeMs, "Rekursif");
}

function displayResult(result, method) {
  const resultElement = document.getElementById("resultOutput");
  resultElement.innerText = `Hasil Perhitungan (${method}): ${result}`;
  resultElement.style.fontWeight = "bold";
}

function displayExecutionTime(timeMs, method) {
  const timeElement = document.getElementById("executionTime");
  if (timeElement) {
    timeElement.innerText = `Waktu Eksekusi (${method}): ${timeMs} ms`;
    timeElement.style.fontWeight = "bold";
  }
}
