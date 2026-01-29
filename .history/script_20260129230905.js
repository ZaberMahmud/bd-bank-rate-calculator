// ===== DOM Elements =====
// Current date
const currentDateElement = document.getElementById('currentDate');
const avgLoanRate = document.getElementById('avgLoanRate');
const avgDepositRate = document.getElementById('avgDepositRate');
const inflationRate = document.getElementById('inflationRate');

// Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Loan Calculator
const loanAmount = document.getElementById('loanAmount');
const loanAmountSlider = document.getElementById('loanAmountSlider');
const loanRate = document.getElementById('loanRate');
const loanRateSlider = document.getElementById('loanRateSlider');
const loanYears = document.getElementById('loanYears');
const loanYearsSlider = document.getElementById('loanYearsSlider');
const loanBank = document.getElementById('loanBank');
const calculateLoanBtn = document.getElementById('calculateLoanBtn');
const resetLoanBtn = document.getElementById('resetLoanBtn');

// Loan Results
const emiAmount = document.getElementById('emiAmount');
const totalInterest = document.getElementById('totalInterest');
const totalPayment = document.getElementById('totalPayment');

// Deposit Calculator
const depAmount = document.getElementById('depAmount');
const depAmountSlider = document.getElementById('depAmountSlider');
const depRate = document.getElementById('depRate');
const depRateSlider = document.getElementById('depRateSlider');
const depYears = document.getElementById('depYears');
const depYearsSlider = document.getElementById('depYearsSlider');
const depBank = document.getElementById('depBank');
const calculateDepositBtn = document.getElementById('calculateDepositBtn');
const resetDepositBtn = document.getElementById('resetDepositBtn');

// Deposit Results
const maturityAmount = document.getElementById('maturityAmount');
const depositInterest = document.getElementById('depositInterest');
const annualReturn = document.getElementById('annualReturn');

// Savings Calculator
const savingsGoal = document.getElementById('savingsGoal');
const savingsGoalSlider = document.getElementById('savingsGoalSlider');
const currentSavings = document.getElementById('currentSavings');
const currentSavingsSlider = document.getElementById('currentSavingsSlider');
const monthlyContribution = document.getElementById('monthlyContribution');
const monthlyContributionSlider = document.getElementById('monthlyContributionSlider');
const savingsInterest = document.getElementById('savingsInterest');
const savingsInterestSlider = document.getElementById('savingsInterestSlider');
const calculateSavingsBtn = document.getElementById('calculateSavingsBtn');
const resetSavingsBtn = document.getElementById('resetSavingsBtn');

// Savings Results
const timeRequired = document.getElementById('timeRequired');
const totalContribution = document.getElementById('totalContribution');
const savingsTotalInterest = document.getElementById('savingsTotalInterest');
const savingsProgressBar = document.getElementById('savingsProgressBar');
const currentProgress = document.getElementById('currentProgress');
const goalAmount = document.getElementById('goalAmount');

// Currency Converter
const convertAmount = document.getElementById('convertAmount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const convertedAmount = document.getElementById('convertedAmount');
const swapCurrenciesBtn = document.getElementById('swapCurrencies');
const conversionText = document.getElementById('conversionText');

// Payment Schedule
const paymentSchedule = document.getElementById('paymentSchedule');

// Modal
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

// Footer Buttons
const exportDataBtn = document.getElementById('exportDataBtn');
const showRatesBtn = document.getElementById('showRatesBtn');
const showFormulaBtn = document.getElementById('showFormulaBtn');
const showTipsBtn = document.getElementById('showTipsBtn');
const contactBtn = document.getElementById('contactBtn');
const tabLinks = document.querySelectorAll('.tab-link');

// ===== Exchange Rates =====
const exchangeRates = {
    BDT: { USD: 0.0091, EUR: 0.0083, GBP: 0.0071, INR: 0.76, BDT: 1 },
    USD: { BDT: 110, EUR: 0.91, GBP: 0.78, INR: 83.5, USD: 1 },
    EUR: { BDT: 120, USD: 1.10, GBP: 0.86, INR: 91.0, EUR: 1 },
    GBP: { BDT: 140, USD: 1.28, EUR: 1.16, INR: 106.0, GBP: 1 },
    INR: { BDT: 1.32, USD: 0.012, EUR: 0.011, GBP: 0.0094, INR: 1 }
};

// ===== Utility Functions =====
function formatCurrency(amount, currency = 'BDT') {
    const symbols = {
        'BDT': '৳',
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'INR': '₹'
    };
    
    const symbol = symbols[currency] || '';
    const formattedAmount = new Intl.NumberFormat('en-IN', {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2
    }).format(amount);
    
    return `${symbol} ${formattedAmount}`;
}

function formatNumber(number) {
    return new Intl.NumberFormat('en-IN').format(number);
}

function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    currentDateElement.textContent = now.toLocaleDateString('en-US', options);
}

function updateStats() {
    // Simulate random rate fluctuations
    const loanRateValue = (12 + Math.random() * 1.5).toFixed(1);
    const depositRateValue = (8 + Math.random() * 0.5).toFixed(1);
    const inflationRateValue = (9 + Math.random() * 0.5).toFixed(1);
    
    avgLoanRate.textContent = `${loanRateValue}%`;
    avgDepositRate.textContent = `${depositRateValue}%`;
    inflationRate.textContent = `${inflationRateValue}%`;
}

// ===== Tab Navigation =====
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.dataset.tab;
        
        // Update active tab button
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Update active tab content
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`${tabId}-tab`).classList.add('active');
        
        // Save to localStorage
        localStorage.setItem('activeTab', tabId);
    });
});

// ===== Loan Calculator Functions =====
function syncLoanSliders() {
    // Amount
    loanAmount.addEventListener('input', () => {
        loanAmountSlider.value = loanAmount.value;
        updateLoanSliderLimits();
    });
    
    loanAmountSlider.addEventListener('input', () => {
        loanAmount.value = loanAmountSlider.value;
    });
    
    // Rate
    loanRate.addEventListener('input', () => {
        loanRateSlider.value = loanRate.value;
    });
    
    loanRateSlider.addEventListener('input', () => {
        loanRate.value = loanRateSlider.value;
    });
    
    // Years
    loanYears.addEventListener('input', () => {
        loanYearsSlider.value = loanYears.value;
    });
    
    loanYearsSlider.addEventListener('input', () => {
        loanYears.value = loanYearsSlider.value;
    });
}

function updateLoanSliderLimits() {
    const amount = parseFloat(loanAmount.value);
    const maxSlider = Math.min(5000000, Math.max(50000, amount * 1.5));
    loanAmountSlider.max = maxSlider;
    
    const labels = loanAmountSlider.parentElement.querySelectorAll('.slider-labels span');
    if (labels.length >= 2) {
        labels[0].textContent = formatNumber(50000);
        labels[1].textContent = formatNumber(maxSlider);
    }
}

function calculateEMI(principal, annualRate, years) {
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;
    
    if (monthlyRate === 0) {
        return principal / months;
    }
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    return emi;
}

function calculateLoan() {
    const principal = parseFloat(loanAmount.value);
    const annualRate = parseFloat(loanRate.value);
    const years = parseFloat(loanYears.value);
    
    if (!principal || !annualRate || !years || principal <= 0 || annualRate <= 0 || years <= 0) {
        alert('Please enter valid values for loan calculation.');
        return;
    }
    
    const monthlyEMI = calculateEMI(principal, annualRate, years);
    const totalMonths = years * 12;
    const totalPaymentAmount = monthlyEMI * totalMonths;
    const totalInterestAmount = totalPaymentAmount - principal;
    
    // Update results
    emiAmount.textContent = formatCurrency(monthlyEMI);
    totalInterest.textContent = formatCurrency(totalInterestAmount);
    totalPayment.textContent = formatCurrency(totalPaymentAmount);
    
    // Update payment schedule
    updatePaymentSchedule(principal, annualRate, years, monthlyEMI);
    
    // Save to localStorage
    const loanData = {
        principal,
        annualRate,
        years,
        monthlyEMI,
        totalInterest: totalInterestAmount,
        totalPayment: totalPaymentAmount,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('loanCalculation', JSON.stringify(loanData));
}

function updatePaymentSchedule(principal, annualRate, years, monthlyEMI) {
    const monthlyRate = annualRate / 12 / 100;
    const totalMonths = years * 12;
    let balance = principal;
    
    paymentSchedule.innerHTML = '';
    
    // Create header row
    const headerRow = document.createElement('div');
    headerRow.className = 'schedule-row header';
    headerRow.innerHTML = `
        <span>Year</span>
        <span>Principal</span>
        <span>Interest</span>
        <span>Balance</span>
    `;
    paymentSchedule.appendChild(headerRow);
    
    for (let year = 1; year <= years; year++) {
        let yearPrincipal = 0;
        let yearInterest = 0;
        
        for (let month = 1; month <= 12; month++) {
            if (balance <= 0) break;
            
            const interest = balance * monthlyRate;
            const principalPaid = monthlyEMI - interest;
            
            yearPrincipal += principalPaid;
            yearInterest += interest;
            balance = Math.max(0, balance - principalPaid);
        }
        
        if (yearPrincipal > 0) {
            const row = document.createElement('div');
            row.className = 'schedule-row';
            row.innerHTML = `
                <span>Year ${year}</span>
                <span>${formatCurrency(yearPrincipal)}</span>
                <span>${formatCurrency(yearInterest)}</span>
                <span>${formatCurrency(balance)}</span>
            `;
            paymentSchedule.appendChild(row);
        }
    }
}

function resetLoanCalculator() {
    loanAmount.value = 1000000;
    loanAmountSlider.value = 1000000;
    loanRate.value = 12.5;
    loanRateSlider.value = 12.5;
    loanYears.value = 5;
    loanYearsSlider.value = 5;
    loanBank.value = '';
    
    emiAmount.textContent = '৳ 0';
    totalInterest.textContent = '৳ 0';
    totalPayment.textContent = '৳ 0';
    
    paymentSchedule.innerHTML = `
        <div class="schedule-placeholder">
            <i class="fas fa-calculator"></i>
            <p>Calculate loan to see payment schedule</p>
        </div>
    `;
    
    localStorage.removeItem('loanCalculation');
}

// ===== Deposit Calculator Functions =====
function syncDepositSliders() {
    // Amount
    depAmount.addEventListener('input', () => {
        depAmountSlider.value = depAmount.value;
        updateDepositSliderLimits();
    });
    
    depAmountSlider.addEventListener('input', () => {
        depAmount.value = depAmountSlider.value;
    });
    
    // Rate
    depRate.addEventListener('input', () => {
        depRateSlider.value = depRate.value;
    });
    
    depRateSlider.addEventListener('input', () => {
        depRate.value = depRateSlider.value;
    });
    
    // Years
    depYears.addEventListener('input', () => {
        depYearsSlider.value = depYears.value;
    });
    
    depYearsSlider.addEventListener('input', () => {
        depYears.value = depYearsSlider.value;
    });
}

function updateDepositSliderLimits() {
    const amount = parseFloat(depAmount.value);
    const maxSlider = Math.min(2000000, Math.max(25000, amount * 1.5));
    depAmountSlider.max = maxSlider;
    
    const labels = depAmountSlider.parentElement.querySelectorAll('.slider-labels span');
    if (labels.length >= 2) {
        labels[0].textContent = formatNumber(25000);
        labels[1].textContent = formatNumber(maxSlider);
    }
}

function calculateDeposit() {
    const principal = parseFloat(depAmount.value);
    const annualRate = parseFloat(depRate.value);
    const years = parseFloat(depYears.value);
    
    if (!principal || !annualRate || !years || principal <= 0 || annualRate <= 0 || years <= 0) {
        alert('Please enter valid values for deposit calculation.');
        return;
    }
    
    // Compound interest calculation
    const maturity = principal * Math.pow(1 + annualRate / 100, years);
    const totalInterestAmount = maturity - principal;
    const annualReturnAmount = totalInterestAmount / years;
    
    // Update results
    maturityAmount.textContent = formatCurrency(maturity);
    depositInterest.textContent = formatCurrency(totalInterestAmount);
    annualReturn.textContent = formatCurrency(annualReturnAmount);
    
    // Save to localStorage
    const depositData = {
        principal,
        annualRate,
        years,
        maturity,
        totalInterest: totalInterestAmount,
        annualReturn: annualReturnAmount,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('depositCalculation', JSON.stringify(depositData));
}

function resetDepositCalculator() {
    depAmount.value = 500000;
    depAmountSlider.value = 500000;
    depRate.value = 9;
    depRateSlider.value = 9;
    depYears.value = 3;
    depYearsSlider.value = 3;
    depBank.value = '';
    
    maturityAmount.textContent = '৳ 0';
    depositInterest.textContent = '৳ 0';
    annualReturn.textContent = '৳ 0';
    
    localStorage.removeItem('depositCalculation');
}

// ===== Savings Calculator Functions =====
function syncSavingsSliders() {
    // Goal
    savingsGoal.addEventListener('input', () => {
        savingsGoalSlider.value = savingsGoal.value;
        updateSavingsSliderLimits();
    });
    
    savingsGoalSlider.addEventListener('input', () => {
        savingsGoal.value = savingsGoalSlider.value;
    });
    
    // Current Savings
    currentSavings.addEventListener('input', () => {
        currentSavingsSlider.value = currentSavings.value;
    });
    
    currentSavingsSlider.addEventListener('input', () => {
        currentSavings.value = currentSavingsSlider.value;
    });
    
    // Monthly Contribution
    monthlyContribution.addEventListener('input', () => {
        monthlyContributionSlider.value = monthlyContribution.value;
    });
    
    monthlyContributionSlider.addEventListener('input', () => {
        monthlyContribution.value = monthlyContributionSlider.value;
    });
    
    // Interest Rate
    savingsInterest.addEventListener('input', () => {
        savingsInterestSlider.value = savingsInterest.value;
    });
    
    savingsInterestSlider.addEventListener('input', () => {
        savingsInterest.value = savingsInterestSlider.value;
    });
}

function updateSavingsSliderLimits() {
    const goal = parseFloat(savingsGoal.value);
    const maxSlider = Math.min(5000000, Math.max(50000, goal * 1.2));
    savingsGoalSlider.max = maxSlider;
    
    const labels = savingsGoalSlider.parentElement.querySelectorAll('.slider-labels span');
    if (labels.length >= 2) {
        labels[0].textContent = formatNumber(50000);
        labels[1].textContent = formatNumber(maxSlider);
    }
}

function calculateSavingsGoal() {
    const goal = parseFloat(savingsGoal.value);
    const current = parseFloat(currentSavings.value);
    const monthly = parseFloat(monthlyContribution.value);
    const annualRate = parseFloat(savingsInterest.value);
    
    if (!goal || !monthly || goal <= 0 || monthly <= 0) {
        alert('Please enter valid values for savings goal calculation.');
        return;
    }
    
    const monthlyRate = annualRate / 12 / 100;
    let balance = current;
    let months = 0;
    let totalContributionAmount = current;
    
    while (balance < goal && months < 600) { // Max 50 years
        months++;
        // Add interest
        if (monthlyRate > 0) {
            balance += balance * monthlyRate;
        }
        // Add monthly contribution
        balance += monthly;
        totalContributionAmount += monthly;
        
        if (balance >= goal) {
            break;
        }
    }
    
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    const totalInterestAmount = balance - totalContributionAmount;
    
    // Update results
    if (months >= 600) {
        timeRequired.textContent = '> 50 Years';
    } else if (years === 0) {
        timeRequired.textContent = `${months} Months`;
    } else if (remainingMonths === 0) {
        timeRequired.textContent = `${years} Years`;
    } else {
        timeRequired.textContent = `${years} Years ${remainingMonths} Months`;
    }
    
    totalContribution.textContent = formatCurrency(totalContributionAmount);
    savingsTotalInterest.textContent = formatCurrency(totalInterestAmount);
    
    // Update progress bar
    const progressPercentage = Math.min(100, (current / goal) * 100);
    savingsProgressBar.style.width = `${progressPercentage}%`;
    currentProgress.textContent = formatCurrency(current);
    goalAmount.textContent = formatCurrency(goal);
    
    // Save to localStorage
    const savingsData = {
        goal,
        current,
        monthly,
        annualRate,
        monthsRequired: months,
        totalContribution: totalContributionAmount,
        totalInterest: totalInterestAmount,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('savingsCalculation', JSON.stringify(savingsData));
}

function resetSavingsCalculator() {
    savingsGoal.value = 500000;
    savingsGoalSlider.value = 500000;
    currentSavings.value = 100000;
    currentSavingsSlider.value = 100000;
    monthlyContribution.value = 10000;
    monthlyContributionSlider.value = 10000;
    savingsInterest.value = 8;
    savingsInterestSlider.value = 8;
    
    timeRequired.textContent = '0 Months';
    totalContribution.textContent = '৳ 0';
    savingsTotalInterest.textContent = '৳ 0';
    savingsProgressBar.style.width = '0%';
    currentProgress.textContent = '৳ 0';
    goalAmount.textContent = '৳ 0';
    
    localStorage.removeItem('savingsCalculation');
}

// ===== Currency Converter Functions =====
function convertCurrency() {
    const amount = parseFloat(convertAmount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;
    
    if (!amount || amount <= 0) {
        convertedAmount.value = '';
        return;
    }
    
    if (from === to) {
        convertedAmount.value = amount;
        conversionText.textContent = `1 ${from} = 1 ${to}`;
        return;
    }
    
    const rate = exchangeRates[from][to];
    const converted = amount * rate;
    
    convertedAmount.value = converted.toFixed(2);
    conversionText.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
}

function swapCurrencies() {
    const fromValue = fromCurrency.value;
    const toValue = toCurrency.value;
    
    fromCurrency.value = toValue;
    toCurrency.value = fromValue;
    
    convertCurrency();
}

// ===== Modal Functions =====
function showModal(title, content) {
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showRatesInfo() {
    const content = `
        <h4>Current Bangladesh Bank Rates</h4>
        <p><strong>Repo Rate:</strong> 6.50%</p>
        <p><strong>Reverse Repo Rate:</strong> 4.75%</p>
        <p><strong>CRR (Cash Reserve Ratio):</strong> 4.50%</p>
        <p><strong>SLR (Statutory Liquidity Ratio):</strong> 13.00%</p>
        
        <h4 style="margin-top: 20px;">Market Rates (December 2024)</h4>
        <p><strong>Call Money Rate:</strong> 6.75% - 7.25%</p>
        <p><strong>Treasury Bill Rate (91 days):</strong> 7.95%</p>
        <p><strong>Inflation Rate:</strong> 9.10%</p>
        
        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <p style="color: #0369a1; margin: 0;">
                <i class="fas fa-info-circle"></i> Rates are subject to change. Verify with your bank for exact rates.
            </p>
        </div>
    `;
    showModal('Current Bank Rates', content);
}

function showFormulaInfo() {
    const content = `
        <h4>EMI Calculation Formula</h4>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <code style="font-family: monospace; font-size: 1.1em;">
                EMI = P × r × (1+r)^n / ((1+r)^n - 1)
            </code>
        </div>
        <p><strong>Where:</strong></p>
        <ul>
            <li><strong>P</strong> = Loan Principal</li>
            <li><strong>r</strong> = Monthly interest rate (annual rate ÷ 12 ÷ 100)</li>
            <li><strong>n</strong> = Loan tenure in months</li>
        </ul>
        
        <h4 style="margin-top: 20px;">Compound Interest Formula (Deposit)</h4>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <code style="font-family: monospace; font-size: 1.1em;">
                A = P × (1 + r)^t
            </code>
        </div>
        <p><strong>Where:</strong></p>
        <ul>
            <li><strong>A</strong> = Maturity Amount</li>
            <li><strong>P</strong> = Principal Amount</li>
            <li><strong>r</strong> = Annual interest rate (in decimal)</li>
            <li><strong>t</strong> = Time in years</li>
        </ul>
    `;
    showModal('Calculation Formulas', content);
}

function showSavingTips() {
    const content = `
        <h4>Smart Saving Tips for 2024</h4>
        
        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-piggy-bank"></i> Bank Deposit Strategies
            </h5>
            <ul>
                <li>Compare FDR rates across different banks before investing</li>
                <li>Consider laddering FDRs for better liquidity</li>
                <li>Look for special deposit schemes during festivals</li>
                <li>Check for government savings certificates with higher returns</li>
            </ul>
        </div>
        
        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-chart-line"></i> Investment Tips
            </h5>
            <ul>
                <li>Diversify investments across different asset classes</li>
                <li>Consider mutual funds for professional management</li>
                <li>Look into government bonds for secure returns</li>
                <li>Explore stock market investments with proper research</li>
            </ul>
        </div>
        
        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-lightbulb"></i> Money Saving Habits
            </h5>
            <ul>
                <li>Automate monthly savings transfers</li>
                <li>Track expenses using budgeting apps</li>
                <li>Avoid impulse purchases with 24-hour rule</li>
                <li>Review and reduce subscription services regularly</li>
            </ul>
        </div>
    `;
    showModal('Saving Tips & Strategies', content);
}

function showContactInfo() {
    const content = `
        <h4>Contact & Support</h4>
        
        <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-info-circle"></i> About This Tool
            </h5>
            <p>Zaber's Bank Calculator is a comprehensive financial tool designed specifically for Bangladesh banking needs. All calculations are performed locally in your browser for privacy.</p>
        </div>
        
        <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-shield-alt"></i> Disclaimer
            </h5>
            <p>This tool provides estimates based on standard financial formulas. Actual rates and calculations may vary based on bank policies, fees, and market conditions. Always verify with your financial institution.</p>
        </div>
        
        <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 15px 0;">
            <h5 style="color: #0369a1; margin-top: 0;">
                <i class="fas fa-code"></i> Technical Information
            </h5>
            <p>This is a frontend-only application built with HTML, CSS, and JavaScript. No data is sent to external servers. All calculations happen in real-time on your device.</p>
        </div>
        
        <p style="text-align: center; margin-top: 20px; color: #64748b;">
            <i class="fas fa-heart" style="color: #ef4444;"></i> Made with care for the Bangladeshi community
        </p>
    `;
    showModal('Contact & Information', content);
}

// ===== Export Data Function =====
function exportData() {
    const data = {
        loan: JSON.parse(localStorage.getItem('loanCalculation') || '{}'),
        deposit: JSON.parse(localStorage.getItem('depositCalculation') || '{}'),
        savings: JSON.parse(localStorage.getItem('savingsCalculation') || '{}'),
        exportDate: new Date().toISOString()
    };
    
    // Check if there's any data to export
    const hasData = Object.values(data).some(item => 
        item && typeof item === 'object' && Object.keys(item).length > 1
    );
    
    if (!hasData) {
        alert('No calculation data found to export. Please perform some calculations first.');
        return;
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zaber-bank-calculator-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('Data exported successfully!');
}

// ===== Bank Selection Handlers =====
function setupBankHandlers() {
    // Loan Bank Selection
    loanBank.addEventListener('change', () => {
        if (loanBank.value) {
            loanRate.value = loanBank.value;
            loanRateSlider.value = loanBank.value;
        }
    });
    
    // Deposit Bank Selection
    depBank.addEventListener('change', () => {
        if (depBank.value) {
            depRate.value = depBank.value;
            depRateSlider.value = depBank.value;
        }
    });
}

// ===== Initialize Application =====
function initializeApp() {
    // Set current date
    updateDate();
    updateStats();
    
    // Load active tab from localStorage
    const savedTab = localStorage.getItem('activeTab') || 'loan';
    const savedTabButton = document.querySelector(`[data-tab="${savedTab}"]`);
    if (savedTabButton) {
        savedTabButton.click();
    }
    
    // Load saved calculations
    try {
        const loanData = JSON.parse(localStorage.getItem('loanCalculation') || '{}');
        if (loanData.principal) {
            loanAmount.value = loanData.principal;
            loanAmountSlider.value = loanData.principal;
            loanRate.value = loanData.annualRate;
            loanRateSlider.value = loanData.annualRate;
            loanYears.value = loanData.years;
            loanYearsSlider.value = loanData.years;
            
            emiAmount.textContent = formatCurrency(loanData.monthlyEMI);
            totalInterest.textContent = formatCurrency(loanData.totalInterest);
            totalPayment.textContent = formatCurrency(loanData.totalPayment);
            
            if (loanData.principal && loanData.annualRate && loanData.years) {
                updatePaymentSchedule(
                    loanData.principal,
                    loanData.annualRate,
                    loanData.years,
                    loanData.monthlyEMI
                );
            }
        }
    } catch (e) {
        console.log('No saved loan data');
    }
    
    // Set up slider sync
    syncLoanSliders();
    syncDepositSliders();
    syncSavingsSliders();
    
    // Set up bank handlers
    setupBankHandlers();
    
    // Initialize currency converter
    convertCurrency();
    
    // Set up event listeners
    // Loan Calculator
    calculateLoanBtn.addEventListener('click', calculateLoan);
    resetLoanBtn.addEventListener('click', resetLoanCalculator);
    
    // Deposit Calculator
    calculateDepositBtn.addEventListener('click', calculateDeposit);
    resetDepositBtn.addEventListener('click', resetDepositCalculator);
    
    // Savings Calculator
    calculateSavingsBtn.addEventListener('click', calculateSavingsGoal);
    resetSavingsBtn.addEventListener('click', resetSavingsCalculator);
    
    // Currency Converter
    convertAmount.addEventListener('input', convertCurrency);
    fromCurrency.addEventListener('change', convertCurrency);
    toCurrency.addEventListener('change', convertCurrency);
    swapCurrenciesBtn.addEventListener('click', swapCurrencies);
    
    // Modal
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Footer buttons
    exportDataBtn.addEventListener('click', exportData);
    showRatesBtn.addEventListener('click', showRatesInfo);
    showFormulaBtn.addEventListener('click', showFormulaInfo);
    showTipsBtn.addEventListener('click', showSavingTips);
    contactBtn.addEventListener('click', showContactInfo);
    
    // Tab links in footer
    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.dataset.tab;
            const tabButton = document.querySelector(`[data-tab="${tabId}"]`);
            if (tabButton) {
                tabButton.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
    
    // Auto-update stats every minute
    setInterval(updateStats, 60000);
    
    // Log initialization
    console.log('Zaber\'s Bank Calculator initialized successfully!');
}

// ===== Start Application =====
document.addEventListener('DOMContentLoaded', initializeApp);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S for savings calculator
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        document.querySelector('[data-tab="savings"]').click();
    }
    
    // Ctrl/Cmd + L for loan calculator
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        document.querySelector('[data-tab="loan"]').click();
    }
    
    // Ctrl/Cmd + D for deposit calculator
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        document.querySelector('[data-tab="deposit"]').click();
    }
    
    // Escape to close modal
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});