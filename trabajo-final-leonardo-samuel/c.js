const pantalla = document.getElementById('screen');
let ultimoFueOperador = false;

function appendValue(valor) {
    const ops = ['+', '-', '*', '/', '%'];
    if (pantalla.value === 'Error') pantalla.value = '';
    if (ops.includes(valor) && pantalla.value === '' && valor !== '-') return;
    if (ops.includes(valor)) {
        if (ultimoFueOperador) {
            pantalla.value = pantalla.value.slice(0, -1) + valor;
            return;
        }
        ultimoFueOperador = true;
    } else {
        ultimoFueOperador = false;
    }
    pantalla.value += valor;
}

function clearScreen() {
    pantalla.value = '';
    ultimoFueOperador = false;
}

function deleteLast() {
    if (pantalla.value === 'Error') return clearScreen();
    pantalla.value = pantalla.value.slice(0, -1);
    ultimoFueOperador = ['+', '-', '*', '/', '%'].includes(pantalla.value.slice(-1));
}

function toggleSign() {
    if (pantalla.value && pantalla.value !== 'Error') {
        pantalla.value = pantalla.value.startsWith('-') ? pantalla.value.slice(1) : '-' + pantalla.value;
    }
}

function calculate() {
    try {
        let expr = pantalla.value;
        if (!expr.trim()) return;
        expr = expr.replace(/%/g, '/100');
        let res = eval(expr);
        if (res === Infinity || isNaN(res)) {
            pantalla.value = 'Error';
        } else {
            pantalla.value = Number(res.toFixed(8)).toString();
        }
        ultimoFueOperador = false;
    } catch {
        pantalla.value = 'Error';
    }
}