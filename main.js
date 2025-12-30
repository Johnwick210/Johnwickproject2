
document.addEventListener('DOMContentLoaded', function () {

    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    function revealOnScroll() {
        scrollRevealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    }

    revealOnScroll();

    window.addEventListener('scroll', revealOnScroll);

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const email = document.getElementById('loginEmail');
            const password = document.getElementById('loginPassword');

            let isValid = true;

            // Reset validation
            email.classList.remove('is-invalid');
            password.classList.remove('is-invalid');

            // Validate
            if (!email.value || !validateEmail(email.value)) {
                email.classList.add('is-invalid');
                isValid = false;
            }

            // Validate Password
            if (!password.value) {
                password.classList.add('is-invalid');
                isValid = false;
            }

            // If valid, redirect to dashboard
            if (isValid) {
                // Store user name in localStorage for dashboard
                const userName = email.value.split('@')[0];
                localStorage.setItem('userName', userName);

                // Show success message
                showAlert('success', 'Login successful! Redirecting...');

                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }
        });
    }


    // FORM VALIDATION - SIGNUP PAGE
    const signupForm = document.getElementById('signupForm');

    if (signupForm) {
        signupForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const name = document.getElementById('signupName');
            const email = document.getElementById('signupEmail');
            const password = document.getElementById('signupPassword');
            const confirmPassword = document.getElementById('confirmPassword');
            const termsCheck = document.getElementById('termsCheck');

            let isValid = true;

            // Reset validation
            name.classList.remove('is-invalid');
            email.classList.remove('is-invalid');
            password.classList.remove('is-invalid');
            confirmPassword.classList.remove('is-invalid');
            termsCheck.classList.remove('is-invalid');

            // Validate Name
            if (!name.value || name.value.trim().length < 2) {
                name.classList.add('is-invalid');
                isValid = false;
            }

            // Validate Email
            if (!email.value || !validateEmail(email.value)) {
                email.classList.add('is-invalid');
                isValid = false;
            }

            // Validate Password
            if (!password.value || password.value.length < 6) {
                password.classList.add('is-invalid');
                isValid = false;
            }

            // Validate Confirm Password
            if (!confirmPassword.value || password.value !== confirmPassword.value) {
                confirmPassword.classList.add('is-invalid');
                isValid = false;
            }

            // Validate Terms
            if (!termsCheck.checked) {
                termsCheck.classList.add('is-invalid');
                isValid = false;
            }

            // If valid, redirect to login
            if (isValid) {
                // Store user name in localStorage
                localStorage.setItem('userName', name.value);

                // Show success message
                showAlert('success', 'Account created successfully! Redirecting to login...');

                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
    }


    // DASHBOARD FUNCTIONALITY

    // Sidebar Toggle for Mobile
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function () {
            sidebar.classList.toggle('active');
            sidebarOverlay.classList.toggle('active');
        });

        sidebarOverlay.addEventListener('click', function () {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }


    // Load User Name in Dashboard
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        const storedName = localStorage.getItem('userName');
        if (storedName) {
            userNameElement.textContent = capitalizeFirstLetter(storedName);
        }
    }


    // SAMPLE TRANSACTION DATA
    const sampleTransactions = [
        {
            date: '2025-12-10',
            description: 'Salary Deposit',
            type: 'Income',
            amount: 5500.00,
            status: 'Completed'
        },
        {
            date: '2025-12-09',
            description: 'Amazon Purchase',
            type: 'Expense',
            amount: -127.50,
            status: 'Completed'
        },
        {
            date: '2025-12-09',
            description: 'Electricity Bill',
            type: 'Expense',
            amount: -85.00,
            status: 'Completed'
        },
        {
            date: '2025-12-08',
            description: 'Transfer from Sarah',
            type: 'Income',
            amount: 200.00,
            status: 'Completed'
        },
        {
            date: '2025-12-07',
            description: 'Grocery Store',
            type: 'Expense',
            amount: -156.75,
            status: 'Completed'
        },
        {
            date: '2025-12-06',
            description: 'Freelance Payment',
            type: 'Income',
            amount: 850.00,
            status: 'Completed'
        },
        {
            date: '2025-12-05',
            description: 'Netflix Subscription',
            type: 'Expense',
            amount: -15.99,
            status: 'Completed'
        },
        {
            date: '2025-12-04',
            description: 'Refund from Store',
            type: 'Income',
            amount: 45.00,
            status: 'Pending'
        }
    ];


    // POPULATE DASHBOARD DATA
    const transactionsTable = document.getElementById('transactionsTable');

    if (transactionsTable) {
        const tbody = transactionsTable.querySelector('tbody');

        // Calculate totals
        let totalIncome = 0;
        let totalExpenses = 0;

        sampleTransactions.forEach(transaction => {
            if (transaction.amount > 0) {
                totalIncome += transaction.amount;
            } else {
                totalExpenses += Math.abs(transaction.amount);
            }
        });

        const totalBalance = totalIncome - totalExpenses;

        // Update stats cards with animation
        updateStatCard('totalBalance', totalBalance);
        updateStatCard('totalIncome', totalIncome);
        updateStatCard('totalExpenses', totalExpenses);

        // Populate transactions table
        sampleTransactions.forEach((transaction, index) => {
            const row = document.createElement('tr');

            // Format date
            const date = new Date(transaction.date);
            const formattedDate = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });

            // Format amount
            const amountFormatted = formatCurrency(transaction.amount);
            const amountClass = transaction.amount > 0 ? 'text-success' : 'text-danger';

            // Status badge
            const statusClass = transaction.status === 'Completed' ? 'bg-success' : 'bg-warning';

            // Type badge
            const typeClass = transaction.type === 'Income' ? 'bg-success' : 'bg-primary';

            row.innerHTML = `
                <td class="text-muted">${formattedDate}</td>
                <td class="fw-semibold">${transaction.description}</td>
                <td><span class="badge ${typeClass}">${transaction.type}</span></td>
                <td class="${amountClass} fw-bold">${amountFormatted}</td>
                <td><span class="badge ${statusClass}">${transaction.status}</span></td>
            `;

            // Add fade-in animation with delay
            row.style.opacity = '0';
            row.style.animation = `fadeIn 0.5s ease-out ${index * 0.05}s forwards`;

            tbody.appendChild(row);
        });
    }


    // CONTACT FORM
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            showAlert('success', 'Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }

});


// HELPER FUNCTIONS

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Capitalize First Letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Format Currency
function formatCurrency(amount) {
    const absAmount = Math.abs(amount);
    const formatted = absAmount.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
    });

    return amount < 0 ? `-${formatted}` : `+${formatted}`;
}

// Update Stat Card with Animation
function updateStatCard(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        const startTime = Date.now();
        const startValue = 0;

        function animate() {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (value - startValue) * easeOut;

            element.textContent = currentValue.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        animate();
    }
}

// Show Alert Message
function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);';
    alertDiv.setAttribute('role', 'alert');

    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 3 seconds
    setTimeout(() => {
        alertDiv.classList.remove('show');
        setTimeout(() => alertDiv.remove(), 150);
    }, 3000);
}


// SMOOTH SCROLL FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
