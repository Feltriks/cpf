function gerarCPF() {
    let digits = [];
    do {
        digits = Array.from({length: 9}, () => Math.floor(Math.random() * 10));
    } while (digits.every(d => d === digits[0])); // evita todos iguais
    
    // 1º dígito verificador
    let sum1 = digits.reduce((acc, d, i) => acc + d * (10 - i), 0);
    let rem1 = sum1 % 11;
    let dv1 = rem1 < 2 ? 0 : 11 - rem1;
    
    // 2º dígito verificador
    let sum2 = digits.reduce((acc, d, i) => acc + d * (11 - i), 0) + dv1 * 2;
    let rem2 = sum2 % 11;
    let dv2 = rem2 < 2 ? 0 : 11 - rem2;
    
    const fullDigits = [...digits, dv1, dv2];
    const cpfFormatado = `${fullDigits[0]}${fullDigits[1]}${fullDigits[2]}.${fullDigits[3]}${fullDigits[4]}${fullDigits[5]}.${fullDigits[6]}${fullDigits[7]}${fullDigits[8]}-${fullDigits[9]}${fullDigits[10]}`;
    
    document.getElementById('cpfDisplay').textContent = cpfFormatado;
    return cpfFormatado;
}

function copiarCPF() {
    const cpf = document.getElementById('cpfDisplay').textContent;
    if (cpf.includes('.')) {
        navigator.clipboard.writeText(cpf).then(() => {
            alert('✅ CPF copiado para a área de transferência!');
        }).catch(() => {
            alert('Não foi possível copiar o CPF.');
        });
    }
}

function validarCPF() {
    let cpf = document.getElementById('cpfInput').value.replace(/\D/g, '');
    const resultDiv = document.getElementById('validResult');
    
    resultDiv.className = 'result'; // limpa classe anterior
    
    if (cpf.length !== 11) {
        resultDiv.innerHTML = '❌ CPF deve ter exatamente 11 dígitos';
        resultDiv.classList.add('invalid');
        return;
    }
    
    // todos iguais?
    if (/^(\d)\1{10}$/.test(cpf)) {
        resultDiv.innerHTML = '❌ CPF inválido (todos dígitos iguais)';
        resultDiv.classList.add('invalid');
        return;
    }
    
    const digits = cpf.split('').map(Number);
    
    // Cálculo 1º DV
    let sum1 = digits.slice(0,9).reduce((acc, d, i) => acc + d * (10 - i), 0);
    let rem1 = sum1 % 11;
    let dv1Calc = rem1 < 2 ? 0 : 11 - rem1;
    
    // Cálculo 2º DV
    let sum2 = digits.slice(0,9).reduce((acc, d, i) => acc + d * (11 - i), 0) + dv1Calc * 2;
    let rem2 = sum2 % 11;
    let dv2Calc = rem2 < 2 ? 0 : 11 - rem2;
    
    if (digits[9] === dv1Calc && digits[10] === dv2Calc) {
        resultDiv.innerHTML = '✅ CPF VÁLIDO!';
        resultDiv.classList.add('valid');
    } else {
        resultDiv.innerHTML = '❌ CPF inválido';
        resultDiv.classList.add('invalid');
    }
}

// Gera um CPF ao carregar a página
window.onload = () => {
    gerarCPF();
};