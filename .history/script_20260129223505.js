// Zaber's Bank Calculator
class ZaberBankCalculator {
    constructor() {
        this.currentTab = 'loan';
        this.exchangeRates = {
            'USD': 110, // 1 USD = 110 BDT
            'EUR': 120, // 1 EUR = 120 BDT
            'GBP': 140, // 1 GBP = 140 BDT
            'INR': 1.32, // 1 INR = 1.32 BDT
            'BDT': 1
        };
        
        this.initApp();
    }

    // Initialize the application
    initApp() {
        this.setCurrentDate();
        this.initEventListeners();
        this.initSliders();
        this.calculateAverages();
        this.loadSavedData();
        this.calculateCurrency(); // Initialize currency converter
    }

    // Set current date
    setCurrentDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
    }

    // Initialize event listeners
    initEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.currentTarget.dataset.tab);
            });
        });

        // Loan calculator
        document.getElementById('calculateLoanBtn').addEventListener('click', () => this.calculateLoan());
        document.getElementById('resetLoanBtn').addEventListener('click', () => this.resetLoan());

        // Deposit calculator
        document.getElementById('calculateDepositBtn').addEventListener('click', () => this.calculateDeposit());
        document.getElementById('resetDepositBtn').addEventListener('click', () => this.resetDeposit());

        // Savings calculator
        document.getElementById('calculateSavingsBtn').addEventListener('click', () => this.calculateSavings());
        document.getElementById('resetSavingsBtn').addEventListener('click', () => this.resetSavings());

        // Currency converter
        document.getElementById('convertCurrencyBtn').addEventListener('click', () => this.calculateCurrency());

        // Bank select change events
        document.getElementById('loanBank').addEventListener('change', (e) => {
            if (e.target.value) {
                document.getElementById('loanRate').value = e.target.value;
                document.getElementById('loanRateSlider').value = e.target.value;
                this.calculateLoan();
            }
        });

        document.getElementById('depBank').addEventListener('change', (e) => {
            if (e.target.value) {
                document.getElementById('depRate').value = e.target.value;
                document.getElementById('depRateSlider').value = e.target.value;
                this.calculateDeposit();
            }
        });

        // Footer links
        document.querySelectorAll('.footer-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const text = e.target.textContent.toLowerCase();
                
                if (text.includes('loan')) {
                    this.switchTab('loan');
                } else if (text.includes('deposit')) {
                    this.switchTab('deposit');
                } else if (text.includes('savings') || text.includes('planner')) {
                    this.switchTab('savings');
                } else if (text.includes('export')) {
                    this.exportData();
                } else if (text.includes('rates')) {
                    this.showRatesInfo();
                } else if (text.includes('formula')) {
                    this.showFormulaInfo();
                } else if (text.includes('tips')) {
                    this.showTipsInfo();
                } else if (text.includes('contact')) {
                    this.showContactInfo();
                }
            });
        });

        // Currency input change
        document.getElementById('convertAmount').addEventListener('input', () => this.calculateCurrency());
        document.getElementById('fromCurrency').addEventListener('change', () => this.calculateCurrency());
        document.getElementById('toCurrency').addEventListener('change', () => this.calculateCurrency());

        // Modal close
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
    }

    // Initialize sliders
    initSliders() {
        // Loan amount slider
        const loanAmountInput = document.getElementById('loanAmount');
        const loanAmountSlider = document.getElementById('loanAmountSlider');
        
        loanAmountInput.addEventListener('input', () => {
            loanAmountSlider.value = loanAmountInput.value;
        });
        
        loanAmountSlider.addEventListener('input', () => {
            loanAmountInput.value = loanAmountSlider.value;
            this.calculateLoan();
        });

        // Loan rate slider
        const loanRateInput = document.getElementById('loanRate');
        const loanRateSlider = document.getElementById('loanRateSlider');
        
        loanRateInput.addEventListener('input', () => {
            loanRateSlider.value = loanRateInput.value;
        });
        
        loanRateSlider.addEventListener('input', () => {
            loanRateInput.value = loanRateSlider.value;
            this.calculateLoan();
        });

        // Loan years slider
        const loanYearsInput = document.getElementById('loanYears');
        const loanYearsSlider = document.getElementById('loanYearsSlider');
        
        loanYearsInput.addEventListener('input', () => {
            loanYearsSlider.value = loanYearsInput.value;
        });
        
        loanYearsSlider.addEventListener('input', () => {
            loanYearsInput.value = loanYearsSlider.value;
            this.calculateLoan();
        });

        // Deposit amount slider
        const depAmountInput = document.getElementById('depAmount');
        const depAmountSlider = document.getElementById('depAmountSlider');
        
        depAmountInput.addEventListener('input', () => {
            depAmountSlider.value = depAmountInput.value;
        });
        
        depAmountSlider.addEventListener('input', () => {
            depAmountInput.value = depAmountSlider.value;
            this.calculateDeposit();
        });

        // Deposit rate slider
        const depRateInput = document.getElementById('depRate');
        const depRateSlider = document.getElementById('depRateSlider');
        
        depRateInput.addEventListener('input', () => {
            depRateSlider.value = depRateInput.value;
        });
        
        depRateSlider.addEventListener('input', () => {
            depRateInput.value = depRateSlider.value;
            this.calculateDeposit();
        });

        // Deposit years slider
        const depYearsInput = document.getElementById('depYears');
        const depYearsSlider = document.getElementById('depYearsSlider');
        
        depYearsInput.addEventListener('input', () => {
            depYearsSlider.value = depYearsInput.value;
        });
        
        depYearsSlider.addEventListener('input', () => {
            depYearsInput.value = depYearsSlider.value;
            this.calculateDeposit();
        });

        // Savings goal slider
        const savingsGoalInput = document.getElementById('savingsGoal');
        const savingsGoalSlider = document.getElementById('savingsGoalSlider');
        
        savingsGoalInput.addEventListener('input', () => {
            savingsGoalSlider.value = savingsGoalInput.value;
        });
        
        savingsGoalSlider.addEventListener('input', () => {
            savingsGoalInput.value = savingsGoalSlider.value;
            this.updateSavingsProgress();
        });

        // Current savings slider
        const currentSavingsInput = document.getElementById('currentSavings');
        const currentSavingsSlider = document.getElementById('currentSavingsSlider');
        
        currentSavingsInput.addEventListener('input', () => {
            currentSavingsSlider.value = currentSavingsInput.value;
        });
        
        currentSavingsSlider.addEventListener('input', () => {
            currentSavingsInput.value = currentSavingsSlider.value;
            this.updateSavingsProgress();
        });

        // Monthly contribution slider
        const monthlyContributionInput = document.getElementById('monthlyContribution');
        const monthlyContributionSlider = document.getElementById('monthlyContributionSlider');
        
        monthlyContributionInput.addEventListener('input', () => {
            monthlyContributionSlider.value = monthlyContributionInput.value;
        });
        
        monthlyContributionSlider.addEventListener('input', () => {
            monthlyContributionInput.value = monthlyContributionSlider.value;
        });

        // Savings interest slider
        const savingsInterestInput = document.getElementById('savingsInterest');
        const savingsInterestSlider = document.getElementById('savingsInterestSlider');
        
        savingsInterestInput.addEventListener('input', () => {
            savingsInterestSlider.value = savingsInterestInput.value;
        });
        
        savingsInterestSlider.addEventListener('input', () => {
            savingsInterestInput.value = savingsInterestSlider.value;
        });
    }

    // Switch between tabs
    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            if (content.id === `${tabName}-tab`) {
                content.classList.add('active');
            }
        });

        // Save current tab
        this.saveData();
    }

    // Calculate Loan EMI
    calculateLoan() {
        const amount = parseFloat(document.getElementById('loanAmount').value);
        const rate = parseFloat(document.getElementById('loanRate').value);
        const years = parseFloat(document.getElementById('loanYears').value);

        if (!amount || !rate || !years || amount <= 0 || rate <= 0 || years <= 0) {
            this.showError('Please enter valid loan details');
            return;
        }

        const monthlyRate = rate / 12 / 100;
        const months = years * 12;
        
        // EMI formula: [P x R x (1+R)^N]/[(1+R)^N-1]
        const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                    (Math.pow(1 + monthlyRate, months) - 1);
        
        const totalPayment = emi * months;
        const totalInterest = totalPayment - amount;

        // Update results with animation
        this.updateResultWithAnimation('emiAmount', emi, '৳ ');
        this.updateResultWithAnimation('totalInterest', totalInterest, '৳ ');
        this.updateResultWithAnimation('totalPayment', totalPayment, '৳ ');

        // Update payment schedule
        this.updatePaymentSchedule(amount, rate, years, emi);

        // Save data
        this.saveData();
        
        // Show success notification
        this.showNotification('Loan calculation completed!');
    }

    // Calculate Deposit Returns
    calculateDeposit() {
        const amount = parseFloat(document.getElementById('depAmount').value);
        const rate = parseFloat(document.getElementById('depRate').value);
        const years = parseFloat(document.getElementById('depYears').value);

        if (!amount || !rate || !years || amount <= 0 || rate <= 0 || years <= 0) {
            this.showError('Please enter valid deposit details');
            return;
        }

        // Quarterly compounding formula: A = P(1 + r/n)^(nt)
        const n = 4; // Quarterly compounding
        const maturity = amount * Math.pow(1 + rate / (n * 100), n * years);
        const totalInterest = maturity - amount;
        const annualReturn = totalInterest / years;

        // Update results with animation
        this.updateResultWithAnimation('maturityAmount', maturity, '৳ ');
        this.updateResultWithAnimation('depositInterest', totalInterest, '৳ ');
        this.updateResultWithAnimation('annualReturn', annualReturn, '৳ ');

        // Save data
        this.saveData();
        
        // Show success notification
        this.showNotification('Deposit calculation completed!');
    }

    // Calculate Savings Goal
    calculateSavings() {
        const goal = parseFloat(document.getElementById('savingsGoal').value);
        const current = parseFloat(document.getElementById('currentSavings').value);
        const monthly = parseFloat(document.getElementById('monthlyContribution').value);
        const rate = parseFloat(document.getElementById('savingsInterest').value);

        if (!goal || goal <= 0 || monthly <= 0) {
            this.showError('Please enter valid savings details');
            return;
        }

        // Calculate time needed to reach goal
        const monthlyRate = rate / 12 / 100;
        let months = 0;
        let balance = current;
        let totalContribution = current;
        
        if (monthlyRate > 0) {
            // With compound interest
            while (balance < goal && months < 600) { // Max 50 years
                const interest = balance * monthlyRate;
                balance += interest + monthly;
                totalContribution += monthly;
                months++;
            }
        } else {
            // Without interest (simple calculation)
            months = Math.ceil((goal - current) / monthly);
            balance = goal;
            totalContribution = current + (months * monthly);
        }
        
        if (months >= 600) {
            this.showError('Goal may not be achievable with current parameters');
            return;
        }

        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;
        const totalInterest = balance - totalContribution;

        // Update results
        let timeText = '';
        if (years > 0) {
            timeText = `${years} Year${years > 1 ? 's' : ''}`;
            if (remainingMonths > 0) {
                timeText += ` ${remainingMonths} Month${remainingMonths > 1 ? 's' : ''}`;
            }
        } else {
            timeText = `${months} Month${months > 1 ? 's' : ''}`;
        }
        
        document.getElementById('timeRequired').textContent = timeText;
        this.updateResultWithAnimation('totalContribution', totalContribution, '৳ ');
        this.updateResultWithAnimation('savingsTotalInterest', totalInterest, '৳ ');

        // Update progress bar
        this.updateSavingsProgress();

        // Save data
        this.saveData();
        
        // Show success notification
        this.showNotification('Savings plan calculated!');
    }

    // Update result with animation
    updateResultWithAnimation(elementId, value, prefix = '') {
        const element = document.getElementById(elementId);
        const formattedValue = prefix + this.formatNumber(value.toFixed(2));
        
        element.classList.remove('highlight');
        void element.offsetWidth; // Trigger reflow
        element.textContent = formattedValue;
        element.classList.add('highlight');
    }

    // Format number with commas
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // Update payment schedule
    updatePaymentSchedule(principal, rate, years, emi) {
        const scheduleBody = document.getElementById('paymentSchedule');
        scheduleBody.innerHTML = '';
        
        const monthlyRate = rate / 12 / 100;
        let balance = principal;
        
        for (let year = 1; year <= years; year++) {
            let yearPrincipal = 0;
            let yearInterest = 0;
            
            for (let month = 1; month <= 12; month++) {
                const interestPayment = balance * monthlyRate;
                const principalPayment = emi - interestPayment;
                
                yearPrincipal += principalPayment;
                yearInterest += interestPayment;
                balance -= principalPayment;
                
                if (balance < 0) balance = 0;
            }
            
            const row = document.createElement('div');
            row.className = 'schedule-row';
            row.innerHTML = `
                <span>Year ${year}</span>
                <span>৳ ${this.formatNumber(yearPrincipal.toFixed(2))}</span>
                <span>৳ ${this.formatNumber(yearInterest.toFixed(2))}</span>
                <span>৳ ${this.formatNumber(balance.toFixed(2))}</span>
            `;
            scheduleBody.appendChild(row);
        }
    }

    // Update savings progress
    updateSavingsProgress() {
        const goal = parseFloat(document.getElementById('savingsGoal').value);
        const current = parseFloat(document.getElementById('currentSavings').value);
        
        document.getElementById('currentProgress').textContent = '৳ ' + this.formatNumber(current.toFixed(2));
        document.getElementById('goalAmount').textContent = '৳ ' + this.formatNumber(goal.toFixed(2));
        
        const progressPercent = Math.min((current / goal) * 100, 100);
        document.getElementById('savingsProgressBar').style.width = `${progressPercent}%`;
    }

    // Calculate currency conversion
    calculateCurrency() {
        const amount = parseFloat(document.getElementById('convertAmount').value) || 0;
        const from = document.getElementById('fromCurrency').value;
        const to = document.getElementById('toCurrency').value;
        
        if (amount <= 0) {
            document.getElementById('convertedAmount').value = '0';
            return;
        }

        // Convert amount to BDT first, then to target currency
        const amountInBDT = amount * this.exchangeRates[from];
        const converted = amountInBDT / this.exchangeRates[to];
        
        document.getElementById('convertedAmount').value = converted.toFixed(2);
    }

    // Calculate average rates
    calculateAverages() {
        const banks = [
            { deposit: 8.25, loan: 12.75 }, // Sonali
            { deposit: 11.25, loan: 13.25 }, // AB Bank
            { deposit: 9.0, loan: 12.75 }, // EXIM
            { deposit: 1.25, loan: 14.0 }, // Trust
            { deposit: 4.0, loan: 12.25 }, // ONE
            { deposit: 7.75, loan: 12.5 }, // Bank Asia
            { deposit: 9.75, loan: 12.5 }, // Islami
        ];

        const avgDeposit = banks.reduce((sum, bank) => sum + bank.deposit, 0) / banks.length;
        const avgLoan = banks.reduce((sum, bank) => sum + bank.loan, 0) / banks.length;

        document.getElementById('avgDepositRate').textContent = avgDeposit.toFixed(1) + '%';
        document.getElementById('avgLoanRate').textContent = avgLoan.toFixed(1) + '%';
        document.getElementById('inflationRate').textContent = '9.1%'; // Static value
    }

    // Reset loan calculator
    resetLoan() {
        document.getElementById('loanAmount').value = 1000000;
        document.getElementById('loanAmountSlider').value = 1000000;
        document.getElementById('loanRate').value = 12.5;
        document.getElementById('loanRateSlider').value = 12.5;
        document.getElementById('loanYears').value = 5;
        document.getElementById('loanYearsSlider').value = 5;
        document.getElementById('loanBank').value = '';
        
        document.getElementById('emiAmount').textContent = '৳ 0';
        document.getElementById('totalInterest').textContent = '৳ 0';
        document.getElementById('totalPayment').textContent = '৳ 0';
        
        document.getElementById('paymentSchedule').innerHTML = `
            <div class="schedule-placeholder">
                <i class="fas fa-calculator"></i>
                <p>Calculate loan to see payment schedule</p>
            </div>
        `;
        
        this.showNotification('Loan calculator reset');
        this.saveData();
    }

    // Reset deposit calculator
    resetDeposit() {
        document.getElementById('depAmount').value = 500000;
        document.getElementById('depAmountSlider').value = 500000;
        document.getElementById('depRate').value = 9;
        document.getElementById('depRateSlider').value = 9;
        document.getElementById('depYears').value = 3;
        document.getElementById('depYearsSlider').value = 3;
        document.getElementById('depBank').value = '';
        
        document.getElementById('maturityAmount').textContent = '৳ 0';
        document.getElementById('depositInterest').textContent = '৳ 0';
        document.getElementById('annualReturn').textContent = '৳ 0';
        
        this.showNotification('Deposit calculator reset');
        this.saveData();
    }

    // Reset savings calculator
    resetSavings() {
        document.getElementById('savingsGoal').value = 500000;
        document.getElementById('savingsGoalSlider').value = 500000;
        document.getElementById('currentSavings').value = 100000;
        document.getElementById('currentSavingsSlider').value = 100000;
        document.getElementById('monthlyContribution').value = 10000;
        document.getElementById('monthlyContributionSlider').value = 10000;
        document.getElementById('savingsInterest').value = 8;
        document.getElementById('savingsInterestSlider').value = 8;
        
        document.getElementById('timeRequired').textContent = '0 Months';
        document.getElementById('totalContribution').textContent = '৳ 0';
        document.getElementById('savingsTotalInterest').textContent = '৳ 0';
        
        document.getElementById('currentProgress').textContent = '৳ 0';
        document.getElementById('goalAmount').textContent = '৳ 0';
        document.getElementById('savingsProgressBar').style.width = '0%';
        
        this.showNotification('Savings calculator reset');
        this.saveData();
    }

    // Export data
    exportData() {
        const data = {
            loan: {
                amount: document.getElementById('loanAmount').value,
                rate: document.getElementById('loanRate').value,
                years: document.getElementById('loanYears').value,
                emi: document.getElementById('emiAmount').textContent,
                interest: document.getElementById('totalInterest').textContent,
                total: document.getElementById('totalPayment').textContent
            },
            deposit: {
                amount: document.getElementById('depAmount').value,
                rate: document.getElementById('depRate').value,
                years: document.getElementById('depYears').value,
                maturity: document.getElementById('maturityAmount').textContent,
                interest: document.getElementById('depositInterest').textContent,
                annual: document.getElementById('annualReturn').textContent
            },
            savings: {
                goal: document.getElementById('savingsGoal').value,
                current: document.getElementById('currentSavings').value,
                monthly: document.getElementById('monthlyContribution').value,
                rate: document.getElementById('savingsInterest').value,
                time: document.getElementById('timeRequired').textContent,
                contribution: document.getElementById('totalContribution').textContent
            },
            timestamp: new Date().toISOString(),
            calculator: "Zaber's Bank Calculator"
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `zaber-bank-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Data exported successfully!');
    }

    // Show info modals
    showRatesInfo() {
        this.showModal('Current Bank Rates', `
            <h4>Latest Bangladesh Bank Rates (Dec 2024)</h4>
            <p>These rates are indicative and may vary by bank:</p>
            <ul>
                <li><strong>Government Banks:</strong> 6.5% - 12.5%</li>
                <li><strong>Private Banks:</strong> 8% - 14.5%</li>
                <li><strong>Islamic Banks:</strong> 9% - 13.5%</li>
            </ul>
            <p><em>Rates are subject to change. Verify with your bank.</em></p>
        `);
    }

    showFormulaInfo() {
        this.showModal('Calculation Formulas', `
            <h4>Loan EMI Formula</h4>
            <p><strong>EMI = [P × R × (1+R)^N] / [(1+R)^N-1]</strong></p>
            <p>Where:</p>
            <ul>
                <li>P = Principal Loan Amount</li>
                <li>R = Monthly Interest Rate (Annual Rate ÷ 12 ÷ 100)</li>
                <li>N = Loan Tenure in Months</li>
            </ul>
            
            <h4>Deposit Formula</h4>
            <p><strong>A = P(1 + r/n)^(nt)</strong></p>
            <p>Where:</p>
            <ul>
                <li>A = Maturity Amount</li>
                <li>P = Principal Amount</li>
                <li>r = Annual Interest Rate (in decimal)</li>
                <li>n = Number of times interest compounded per year</li>
                <li>t = Number of years</li>
            </ul>
        `);
    }

    showTipsInfo() {
        this.showModal('Savings Tips', `
            <h4>Smart Saving Strategies</h4>
            <div class="tips-list">
                <div class="tip-item">
                    <i class="fas fa-percentage"></i>
                    <div>
                        <h5>Choose High-Interest Accounts</h5>
                        <p>Compare bank rates before opening FDR accounts.</p>
                    </div>
                </div>
                <div class="tip-item">
                    <i class="fas fa-calendar"></i>
                    <div>
                        <h5>Regular Contributions</h5>
                        <p>Set up automatic monthly transfers to savings.</p>
                    </div>
                </div>
                <div class="tip-item">
                    <i class="fas fa-chart-line"></i>
                    <div>
                        <h5>Track Progress</h5>
                        <p>Use this calculator to monitor your savings growth.</p>
                    </div>
                </div>
                <div class="tip-item">
                    <i class="fas fa-piggy-bank"></i>
                    <div>
                        <h5>Emergency Fund</h5>
                        <p>Keep 3-6 months expenses in liquid savings.</p>
                    </div>
                </div>
            </div>
        `);
    }

    showContactInfo() {
        this.showModal('Contact Information', `
            <h4>Zaber's Bank Calculator</h4>
            <p>This is a standalone frontend banking calculator application.</p>
            
            <div class="contact-info">
                <p><i class="fas fa-info-circle"></i> <strong>Purpose:</strong> Educational tool for banking calculations</p>
                <p><i class="fas fa-laptop-code"></i> <strong>Technology:</strong> HTML, CSS, JavaScript (Frontend Only)</p>
                <p><i class="fas fa-database"></i> <strong>Data:</strong> All calculations done locally in your browser</p>
                <p><i class="fas fa-shield-alt"></i> <strong>Privacy:</strong> No data is sent to any server</p>
            </div>
            
            <p class="mt-2"><em>For suggestions or feedback, please create an issue on GitHub.</em></p>
        `);
    }

    // Show modal
    showModal(title, content) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = content;
        document.getElementById('infoModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    closeModal() {
        document.getElementById('infoModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
            color: white;
            padding: 15px 25px;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
            font-weight: 500;
            max-width: 300px;
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    // Show error message
    showError(message) {
        const error = document.createElement('div');
        error.className = 'notification error';
        error.textContent = message;
        
        error.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            color: white;
            padding: 15px 25px;
            border-radius: var(--radius-sm);
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
            font-weight: 500;
            max-width: 300px;
        `;
        
        document.body.appendChild(error);
        
        setTimeout(() => {
            if (error.parentNode) {
                document.body.removeChild(error);
            }
        }, 3000);
    }

    // Load saved data from localStorage
    loadSavedData() {
        try {
            const savedData = localStorage.getItem('zaberBankData');
            if (savedData) {
                const data = JSON.parse(savedData);
                
                // Load loan data
                if (data.loanAmount) {
                    document.getElementById('loanAmount').value = data.loanAmount;
                    document.getElementById('loanAmountSlider').value = data.loanAmount;
                }
                if (data.loanRate) {
                    document.getElementById('loanRate').value = data.loanRate;
                    document.getElementById('loanRateSlider').value = data.loanRate;
                }
                if (data.loanYears) {
                    document.getElementById('loanYears').value = data.loanYears;
                    document.getElementById('loanYearsSlider').value = data.loanYears;
                }
                
                // Load deposit data
                if (data.depAmount) {
                    document.getElementById('depAmount').value = data.depAmount;
                    document.getElementById('depAmountSlider').value = data.depAmount;
                }
                if (data.depRate) {
                    document.getElementById('depRate').value = data.depRate;
                    document.getElementById('depRateSlider').value = data.depRate;
                }
                if (data.depYears) {
                    document.getElementById('depYears').value = data.depYears;
                    document.getElementById('depYearsSlider').value = data.depYears;
                }
                
                // Load savings data
                if (data.savingsGoal) {
                    document.getElementById('savingsGoal').value = data.savingsGoal;
                    document.getElementById('savingsGoalSlider').value = data.savingsGoal;
                }
                if (data.currentSavings) {
                    document.getElementById('currentSavings').value = data.currentSavings;
                    document.getElementById('currentSavingsSlider').value = data.currentSavings;
                }
                if (data.monthlyContribution) {
                    document.getElementById('monthlyContribution').value = data.monthlyContribution;
                    document.getElementById('monthlyContributionSlider').value = data.monthlyContribution;
                }
                if (data.savingsInterest) {
                    document.getElementById('savingsInterest').value = data.savingsInterest;
                    document.getElementById('savingsInterestSlider').value = data.savingsInterest;
                }
                
                // Load current tab
                if (data.currentTab) {
                    this.switchTab(data.currentTab);
                }
                
                // Recalculate if there's data
                if (data.loanAmount && data.loanRate && data.loanYears) {
                    this.calculateLoan();
                }
                if (data.depAmount && data.depRate && data.depYears) {
                    this.calculateDeposit();
                }
                if (data.savingsGoal && data.monthlyContribution) {
                    this.calculateSavings();
                }
            }
        } catch (error) {
            console.log('No saved data found or error loading data');
        }
    }

    // Save data to localStorage
    saveData() {
        const data = {
            loanAmount: document.getElementById('loanAmount').value,
            loanRate: document.getElementById('loanRate').value,
            loanYears: document.getElementById('loanYears').value,
            depAmount: document.getElementById('depAmount').value,
            depRate: document.getElementById('depRate').value,
            depYears: document.getElementById('depYears').value,
            savingsGoal: document.getElementById('savingsGoal').value,
            currentSavings: document.getElementById('currentSavings').value,
            monthlyContribution: document.getElementById('monthlyContribution').value,
            savingsInterest: document.getElementById('savingsInterest').value,
            currentTab: this.currentTab,
            lastUpdated: new Date().toISOString()
        };
        
        localStorage.setItem('zaberBankData', JSON.stringify(data));
    }
}

// Initialize calculator when page loads
let calculator;
document.addEventListener('DOMContentLoaded', () => {
    calculator = new ZaberBankCalculator();
});

// Global functions for onclick handlers
function switchTab(tabName) {
    calculator.switchTab(tabName);
}

function closeModal() {
    calculator.closeModal();
}