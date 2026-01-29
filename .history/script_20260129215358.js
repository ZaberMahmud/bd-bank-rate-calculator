// tab switching
const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(btn => {
    btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
    });
});

// loan calculator
function calculateLoan() {
    const amount = parseFloat(document.getElementById('loanAmount').value);
    let rate = parseFloat(document.getElementById('loanRate').value);
    const years = parseFloat(document.getElementById('loanYears').value);
    const bankRate = parseFloat(document.getElementById('loanBank').value);

    if (bankRate) rate = bankRate;
    if (!amount || !rate || !years) {
        document.getElementById('loanResult').innerHTML = "⚠️ please fill all fields.";
        return;
    }

    const monthlyRate = rate / 12 / 100;
    const n = years * 12;
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    const total = emi * n;
    const interest = total - amount;

    document.getElementById('loanResult').innerHTML = `
        💵 Monthly EMI: <b>${emi.toFixed(2)} BDT</b><br>
        🧮 Total Interest: <b>${interest.toFixed(2)} BDT</b><br>
        💰 Total Payment: <b>${total.toFixed(2)} BDT</b>
    `;
}

// deposit calculator
function calculateDeposit() {
    const amount = parseFloat(document.getElementById('depAmount').value);
    let rate = parseFloat(document.getElementById('depRate').value);
    const years = parseFloat(document.getElementById('depYears').value);
    const bankRate = parseFloat(document.getElementById('depBank').value);

    if (bankRate) rate = bankRate;
    if (!amount || !rate || !years) {
        document.getElementById('depResult').innerHTML = "⚠️ please fill all fields.";
        return;
    }

    const n = 12; // monthly compounding
    const maturity = amount * Math.pow(1 + rate / (n * 100), n * years);
    const interest = maturity - amount;

    document.getElementById('depResult').innerHTML = `
        💰 Maturity Amount: <b>${maturity.toFixed(2)} BDT</b><br>
        📈 Total Interest: <b>${interest.toFixed(2)} BDT</b>
    `;
}
