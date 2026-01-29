// BanglaFin - Bangladesh Banking Calculator

class BanglaFinCalculator {
    constructor() {
        this.charts = {};
        this.banksData = this.getBanksData();
        this.newsData = this.getNewsData();
        this.ratesData = this.getRatesData();
        this.trendData = this.getTrendData();
        
        this.initApp();
        this.initCharts();
        this.loadData();
    }

    // Initialize the application
    initApp() {
        this.setCurrentDate();
        this.initEventListeners();
        this.populateBanksTable();
        this.populateRatesTable();
        this.populateNews();
        this.calculateAverages();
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
        document.getElementById('lastUpdated').textContent = now.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        });
    }

    // Initialize event listeners
    initEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Bank filter buttons
        document.querySelectorAll('.rate-filter').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterBanks(e.target.dataset.filter));
        });

        // Comparison filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterComparison(e.target.dataset.type));
        });

        // Slider synchronization
        this.initSliders();

        // Bank select change events
        document.getElementById('loanBank').addEventListener('change', (e) => {
            if (e.target.value) {
                document.getElementById('loanRate').value = e.target.value;
                document.getElementById('loanRateSlider').value = e.target.value;
            }
        });

        document.getElementById('depBank').addEventListener('change', (e) => {
            if (e.target.value) {
                document.getElementById('depRate').value = e.target.value;
                document.getElementById('depRateSlider').value = e.target.value;
            }
        });

        // Tool buttons
        document.querySelectorAll('.tool-card').forEach(card => {
            card.addEventListener('click', () => {
                const tool = card.querySelector('h4').textContent.toLowerCase();
                this.openTool(tool);
            });
        });

        // Footer links
        document.getElementById('downloadBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.downloadReport();
        });

        ['privacyBtn', 'termsBtn', 'aboutBtn', 'contactBtn'].forEach(id => {
            document.getElementById(id)?.addEventListener('click', (e) => {
                e.preventDefault();
                this.showInfoModal(id.replace('Btn', ''));
            });
        });

        // Refresh news
        document.getElementById('refreshNews')?.addEventListener('click', () => {
            this.populateNews();
        });

        // Trend period change
        document.getElementById('trendPeriod')?.addEventListener('change', (e) => {
            this.updateTrendChart(e.target.value);
        });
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
        });

        // Loan rate slider
        const loanRateInput = document.getElementById('loanRate');
        const loanRateSlider = document.getElementById('loanRateSlider');
        
        loanRateInput.addEventListener('input', () => {
            loanRateSlider.value = loanRateInput.value;
        });
        
        loanRateSlider.addEventListener('input', () => {
            loanRateInput.value = loanRateSlider.value;
        });

        // Loan years slider
        const loanYearsInput = document.getElementById('loanYears');
        const loanYearsSlider = document.getElementById('loanYearsSlider');
        
        loanYearsInput.addEventListener('input', () => {
            loanYearsSlider.value = loanYearsInput.value;
        });
        
        loanYearsSlider.addEventListener('input', () => {
            loanYearsInput.value = loanYearsSlider.value;
        });

        // Deposit amount slider
        const depAmountInput = document.getElementById('depAmount');
        const depAmountSlider = document.getElementById('depAmountSlider');
        
        depAmountInput.addEventListener('input', () => {
            depAmountSlider.value = depAmountInput.value;
        });
        
        depAmountSlider.addEventListener('input', () => {
            depAmountInput.value = depAmountSlider.value;
        });

        // Deposit rate slider
        const depRateInput = document.getElementById('depRate');
        const depRateSlider = document.getElementById('depRateSlider');
        
        depRateInput.addEventListener('input', () => {
            depRateSlider.value = depRateInput.value;
        });
        
        depRateSlider.addEventListener('input', () => {
            depRateInput.value = depRateSlider.value;
        });

        // Deposit years slider
        const depYearsInput = document.getElementById('depYears');
        const depYearsSlider = document.getElementById('depYearsSlider');
        
        depYearsInput.addEventListener('input', () => {
            depYearsSlider.value = depYearsInput.value;
        });
        
        depYearsSlider.addEventListener('input', () => {
            depYearsInput.value = depYearsSlider.value;
        });
    }

    // Switch between tabs
    switchTab(tabName) {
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

        // Update charts based on active tab
        if (tabName === 'loan') {
            this.updateEMIChart();
            this.updatePaymentSchedule();
        }
    }

    // Bank data
    getBanksData() {
        return [
            { name: 'Sonali Bank', type: 'government', deposit: '6.5-10.0', loan: '11.0-12.5', rating: 'excellent', service: '0.5%' },
            { name: 'AB Bank', type: 'private', deposit: '11.0-11.5', loan: '12.5-14.0', rating: 'good', service: '1.0%' },
            { name: 'EXIM Bank', type: 'private', deposit: '8.5-9.5', loan: '12.0-13.5', rating: 'good', service: '0.8%' },
            { name: 'Trust Bank', type: 'private', deposit: '0-2.5', loan: '13.5-14.5', rating: 'average', service: '1.2%' },
            { name: 'ONE Bank', type: 'private', deposit: '3.0-5.0', loan: '11.5-13.0', rating: 'good', service: '0.9%' },
            { name: 'Bank Asia', type: 'private', deposit: '7.0-8.5', loan: '10.5-14.5', rating: 'excellent', service: '0.7%' },
            { name: 'Prime Bank', type: 'private', deposit: '8.0-9.0', loan: '10.5-12.5', rating: 'excellent', service: '0.6%' },
            { name: 'Islami Bank', type: 'islamic', deposit: '9.0-10.5', loan: '11.5-13.5', rating: 'excellent', service: '0.8%' },
            { name: 'Dhaka Bank', type: 'private', deposit: '7.5-9.0', loan: '12.0-13.5', rating: 'good', service: '1.0%' },
            { name: 'Dutch-Bangla Bank', type: 'private', deposit: '8.0-9.5', loan: '11.0-12.5', rating: 'excellent', service: '0.5%' }
        ];
    }

    // News data
    getNewsData() {
        return [
            {
                date: 'Dec 15, 2024',
                title: 'Bangladesh Bank reduces repo rate by 25 basis points',
                excerpt: 'Central bank announces monetary policy changes to boost economic growth.',
                tag: 'Policy'
            },
            {
                date: 'Dec 10, 2024',
                title: 'New digital banking guidelines announced',
                excerpt: 'BB introduces comprehensive framework for digital banking operations.',
                tag: 'Digital'
            },
            {
                date: 'Dec 5, 2024',
                title: 'Foreign remittance hits record high in November',
                excerpt: 'Remittance inflow reaches $2.5 billion, highest in 2024.',
                tag: 'Remittance'
            },
            {
                date: 'Nov 28, 2024',
                title: 'Private banks see 15% credit growth',
                excerpt: 'Loan disbursement increases significantly in Q3 2024.',
                tag: 'Banking'
            }
        ];
    }

    // Rates data
    getRatesData() {
        return this.getBanksData(); // Using same data for now
    }

    // Trend data for charts
    getTrendData() {
        return {
            '1y': {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                deposit: [8.2, 8.3, 8.5, 8.4, 8.6, 8.7, 8.5, 8.4, 8.6, 8.8, 9.0, 8.9],
                loan: [12.5, 12.6, 12.8, 13.0, 13.1, 13.2, 13.0, 12.9, 13.1, 13.2, 13.0, 12.8]
            },
            '6m': {
                labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                deposit: [8.5, 8.4, 8.6, 8.8, 9.0, 8.9],
                loan: [13.0, 12.9, 13.1, 13.2, 13.0, 12.8]
            },
            '3m': {
                labels: ['Oct', 'Nov', 'Dec'],
                deposit: [8.8, 9.0, 8.9],
                loan: [13.2, 13.0, 12.8]
            }
        };
    }

    // Initialize charts
    initCharts() {
        // EMI Breakdown Pie Chart
        const emiCtx = document.getElementById('emiChart').getContext('2d');
        this.charts.emi = new Chart(emiCtx, {
            type: 'doughnut',
            data: {
                labels: ['Principal', 'Interest'],
                datasets: [{
                    data: [60, 40],
                    backgroundColor: ['#4361EE', '#E74C3C'],
                    borderWidth: 2,
                    borderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                },
                cutout: '65%',
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        });

        // Trend Line Chart
        const trendCtx = document.getElementById('trendChart').getContext('2d');
        this.charts.trend = new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: this.trendData['1y'].labels,
                datasets: [
                    {
                        label: 'Deposit Rate',
                        data: this.trendData['1y'].deposit,
                        borderColor: '#2ECC71',
                        backgroundColor: 'rgba(46, 204, 113, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Loan Rate',
                        data: this.trendData['1y'].loan,
                        borderColor: '#4361EE',
                        backgroundColor: 'rgba(67, 97, 238, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Rate (%)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    // Load data from localStorage
    loadData() {
        const savedData = localStorage.getItem('banglaFinData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                if (data.loanAmount) {
                    document.getElementById('loanAmount').value = data.loanAmount;
                    document.getElementById('loanAmountSlider').value = data.loanAmount;
                }
                if (data.depAmount) {
                    document.getElementById('depAmount').value = data.depAmount;
                    document.getElementById('depAmountSlider').value = data.depAmount;
                }
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    }

    // Save data to localStorage
    saveData() {
        const data = {
            loanAmount: document.getElementById('loanAmount').value,
            depAmount: document.getElementById('depAmount').value,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('banglaFinData', JSON.stringify(data));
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

        // Update results
        document.getElementById('emiAmount').textContent = `৳ ${emi.toFixed(2)}`;
        document.getElementById('totalInterest').textContent = `৳ ${totalInterest.toFixed(2)}`;
        document.getElementById('totalPayment').textContent = `৳ ${totalPayment.toFixed(2)}`;

        // Update charts
        this.updateEMIChart(amount, totalInterest);
        this.updatePaymentSchedule(amount, rate, years, emi);

        // Save data
        this.saveData();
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

        // Update results
        document.getElementById('maturityAmount').textContent = `৳ ${maturity.toFixed(2)}`;
        document.getElementById('depositInterest').textContent = `৳ ${totalInterest.toFixed(2)}`;
        document.getElementById('annualReturn').textContent = `৳ ${annualReturn.toFixed(2)}`;

        // Save data
        this.saveData();
    }

    // Update EMI Chart
    updateEMIChart(principal = 1000000, interest = 400000) {
        if (this.charts.emi) {
            const total = principal + interest;
            const principalPercent = (principal / total * 100).toFixed(1);
            const interestPercent = (interest / total * 100).toFixed(1);
            
            this.charts.emi.data.datasets[0].data = [principalPercent, interestPercent];
            this.charts.emi.update();
        }
    }

    // Update Payment Schedule
    updatePaymentSchedule(principal = 1000000, rate = 12.5, years = 5, emi = 22492) {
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
            }
            
            const row = document.createElement('div');
            row.className = 'schedule-row';
            row.innerHTML = `
                <span>Year ${year}</span>
                <span>৳ ${yearPrincipal.toFixed(2)}</span>
                <span>৳ ${yearInterest.toFixed(2)}</span>
                <span>৳ ${balance.toFixed(2)}</span>
            `;
            scheduleBody.appendChild(row);
        }
    }

    // Update Trend Chart
    updateTrendChart(period) {
        if (this.charts.trend && this.trendData[period]) {
            const data = this.trendData[period];
            this.charts.trend.data.labels = data.labels;
            this.charts.trend.data.datasets[0].data = data.deposit;
            this.charts.trend.data.datasets[1].data = data.loan;
            this.charts.trend.update();
        }
    }

    // Populate Banks Table
    populateBanksTable() {
        const tableBody = document.getElementById('banksTable');
        tableBody.innerHTML = '';
        
        this.banksData.forEach(bank => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${bank.name}</strong></td>
                <td><span class="bank-type ${bank.type}">${bank.type.charAt(0).toUpperCase() + bank.type.slice(1)}</span></td>
                <td>${bank.deposit}%</td>
                <td>${bank.loan}%</td>
                <td><span class="bank-rating rating-${bank.rating}">${bank.rating.toUpperCase()}</span></td>
                <td><button class="btn btn-sm" onclick="calculator.selectBank('${bank.name}', '${bank.loan.split('-')[0]}')">Select</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Populate Rates Table
    populateRatesTable() {
        const tableBody = document.getElementById('ratesTable');
        tableBody.innerHTML = '';
        
        this.ratesData.forEach(bank => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${bank.name}</strong></td>
                <td><span class="bank-type ${bank.type}">${bank.type.charAt(0).toUpperCase() + bank.type.slice(1)}</span></td>
                <td>${bank.deposit}%</td>
                <td>${bank.loan}%</td>
                <td>${bank.service}</td>
                <td><span class="bank-rating rating-${bank.rating}">${bank.rating.toUpperCase()}</span></td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Populate News
    populateNews() {
        const newsGrid = document.getElementById('newsGrid');
        newsGrid.innerHTML = '';
        
        this.newsData.forEach(news => {
            const card = document.createElement('div');
            card.className = 'news-card';
            card.innerHTML = `
                <div class="news-date">
                    <i class="far fa-calendar"></i> ${news.date}
                </div>
                <h4 class="news-title">${news.title}</h4>
                <p class="news-excerpt">${news.excerpt}</p>
                <span class="news-tag">${news.tag}</span>
            `;
            newsGrid.appendChild(card);
        });
    }

    // Calculate average rates
    calculateAverages() {
        const depositRates = this.banksData
            .map(bank => parseFloat(bank.deposit.split('-')[0]))
            .filter(rate => !isNaN(rate));
        
        const loanRates = this.banksData
            .map(bank => parseFloat(bank.loan.split('-')[0]))
            .filter(rate => !isNaN(rate));
        
        const avgDeposit = depositRates.reduce((a, b) => a + b, 0) / depositRates.length;
        const avgLoan = loanRates.reduce((a, b) => a + b, 0) / loanRates.length;
        
        document.getElementById('avgDepositRate').textContent = avgDeposit.toFixed(1) + '%';
        document.getElementById('avgLoanRate').textContent = avgLoan.toFixed(1) + '%';
    }

    // Filter banks by type
    filterBanks(type) {
        // Update filter buttons
        document.querySelectorAll('.rate-filter').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === type) {
                btn.classList.add('active');
            }
        });

        // Filter banks data
        let filteredBanks;
        if (type === 'all') {
            filteredBanks = this.ratesData;
        } else {
            filteredBanks = this.ratesData.filter(bank => {
                if (type === 'govt') return bank.type === 'government';
                if (type === 'private') return bank.type === 'private';
                if (type === 'islamic') return bank.type === 'islamic';
                return true;
            });
        }

        // Update rates table
        const tableBody = document.getElementById('ratesTable');
        tableBody.innerHTML = '';
        
        filteredBanks.forEach(bank => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${bank.name}</strong></td>
                <td><span class="bank-type ${bank.type}">${bank.type.charAt(0).toUpperCase() + bank.type.slice(1)}</span></td>
                <td>${bank.deposit}%</td>
                <td>${bank.loan}%</td>
                <td>${bank.service}</td>
                <td><span class="bank-rating rating-${bank.rating}">${bank.rating.toUpperCase()}</span></td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Filter comparison by type
    filterComparison(type) {
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.type === type) {
                btn.classList.add('active');
            }
        });

        // Filter banks data for comparison
        let filteredBanks;
        if (type === 'all') {
            filteredBanks = this.banksData;
        } else {
            filteredBanks = this.banksData.filter(bank => bank.type === type);
        }

        // Update comparison table
        const tableBody = document.getElementById('banksTable');
        tableBody.innerHTML = '';
        
        filteredBanks.forEach(bank => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${bank.name}</strong></td>
                <td><span class="bank-type ${bank.type}">${bank.type.charAt(0).toUpperCase() + bank.type.slice(1)}</span></td>
                <td>${bank.deposit}%</td>
                <td>${bank.loan}%</td>
                <td><span class="bank-rating rating-${bank.rating}">${bank.rating.toUpperCase()}</span></td>
                <td><button class="btn btn-sm" onclick="calculator.selectBank('${bank.name}', '${bank.loan.split('-')[0]}')">Select</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Select bank for loan
    selectBank(name, rate) {
        document.getElementById('loanBank').value = rate;
        document.getElementById('loanRate').value = rate;
        document.getElementById('loanRateSlider').value = rate;
        this.showNotification(`Selected ${name} with ${rate}% rate`);
    }

    // Open tool
    openTool(tool) {
        switch(tool) {
            case 'currency converter':
                this.openCurrencyConverter();
                break;
            case 'inflation calculator':
                this.openInflationCalc();
                break;
            case 'tax calculator':
                this.openTaxCalc();
                break;
            case 'saving goal planner':
                this.openSavingGoal();
                break;
            case 'remittance compare':
                this.openRemittance();
                break;
            case 'loan comparison':
                this.openLoanCompare();
                break;
        }
    }

    // Open currency converter modal
    openCurrencyConverter() {
        document.getElementById('modalTitle').textContent = 'Currency Converter';
        document.getElementById('modalBody').innerHTML = `
            <div class="currency-converter">
                <div class="form-group">
                    <label>From Currency</label>
                    <select id="fromCurrency">
                        <option value="BDT" selected>Bangladeshi Taka (BDT)</option>
                        <option value="USD">US Dollar (USD)</option>
                        <option value="EUR">Euro (EUR)</option>
                        <option value="GBP">British Pound (GBP)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Amount</label>
                    <input type="number" id="convertAmount" value="1000">
                </div>
                <div class="form-group">
                    <label>To Currency</label>
                    <select id="toCurrency">
                        <option value="USD">US Dollar (USD)</option>
                        <option value="BDT" selected>Bangladeshi Taka (BDT)</option>
                        <option value="EUR">Euro (EUR)</option>
                        <option value="GBP">British Pound (GBP)</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="calculator.convertCurrency()">Convert</button>
                <div class="result-box" id="conversionResult"></div>
            </div>
        `;
        this.showModal('infoModal');
    }

    // Convert currency
    convertCurrency() {
        const rates = {
            'BDT': 1,
            'USD': 110, // 1 USD = 110 BDT
            'EUR': 120, // 1 EUR = 120 BDT
            'GBP': 140  // 1 GBP = 140 BDT
        };

        const amount = parseFloat(document.getElementById('convertAmount').value);
        const from = document.getElementById('fromCurrency').value;
        const to = document.getElementById('toCurrency').value;

        const amountInBDT = amount * rates[from];
        const converted = amountInBDT / rates[to];

        document.getElementById('conversionResult').innerHTML = `
            <h3>${amount} ${from} = ${converted.toFixed(2)} ${to}</h3>
            <p>Exchange Rate: 1 ${from} = ${(rates[to]/rates[from]).toFixed(4)} ${to}</p>
        `;
    }

    // Show info modal
    showInfoModal(type) {
        const titles = {
            'privacy': 'Privacy Policy',
            'terms': 'Terms of Service',
            'about': 'About BanglaFin',
            'contact': 'Contact Us'
        };

        const contents = {
            'privacy': '<p>Your data is stored locally in your browser. We do not collect any personal information.</p>',
            'terms': '<p>This calculator is for informational purposes only. Always verify with your financial institution.</p>',
            'about': '<p>BanglaFin is a comprehensive Bangladesh banking calculator designed to help users make informed financial decisions.</p>',
            'contact': '<p>Email: info@banglafin.com<br>Phone: +880 1234 567890</p>'
        };

        document.getElementById('modalTitle').textContent = titles[type];
        document.getElementById('modalBody').innerHTML = contents[type];
        this.showModal('infoModal');
    }

    // Download report
    downloadReport() {
        const data = {
            loanAmount: document.getElementById('loanAmount').value,
            loanRate: document.getElementById('loanRate').value,
            loanYears: document.getElementById('loanYears').value,
            depositAmount: document.getElementById('depAmount').value,
            depositRate: document.getElementById('depRate').value,
            depositYears: document.getElementById('depYears').value,
            timestamp: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `banglaFin-report-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Report downloaded successfully!');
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
        
        this.updateEMIChart(1000000, 400000);
        this.updatePaymentSchedule();
        
        this.showNotification('Loan calculator reset');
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
        
        this.showNotification('Deposit calculator reset');
    }

    // Show modal
    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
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
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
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
        error.className = 'error-notification';
        error.textContent = message;
        
        error.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #E74C3C 0%, #C0392B 100%);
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
}

// Initialize calculator when page loads
let calculator;
document.addEventListener('DOMContentLoaded', () => {
    calculator = new BanglaFinCalculator();
});

// Global functions for onclick handlers
function showTab(tabName) {
    calculator.switchTab(tabName);
}

function calculateLoan() {
    calculator.calculateLoan();
}

function calculateDeposit() {
    calculator.calculateDeposit();
}

function resetLoan() {
    calculator.resetLoan();
}

function resetDeposit() {
    calculator.resetDeposit();
}

function openCurrencyConverter() {
    calculator.openCurrencyConverter();
}

function openInflationCalc() {
    calculator.showInfoModal('about'); // Placeholder
}

function openTaxCalc() {
    calculator.showInfoModal('about'); // Placeholder
}

function openSavingGoal() {
    calculator.showInfoModal('about'); // Placeholder
}

function openRemittance() {
    calculator.showInfoModal('about'); // Placeholder
}

function openLoanCompare() {
    calculator.switchTab('comparison');
}

function closeModal(modalId) {
    calculator.closeModal(modalId);
}