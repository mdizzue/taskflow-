document.addEventListener('DOMContentLoaded', function() {
    
    // --- Authentication Logic (Simulated) ---
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const usernameInput = document.getElementById('username').value;
            const passwordInput = document.getElementById('password').value;
            const errorAlert = document.getElementById('loginError');
            
            // Hardcoded credentials as per requirements
            if (usernameInput === 'admin' && passwordInput === 'admin123') {
                // Success - Hide error, save session state, redirect
                errorAlert.classList.add('d-none');
                
                // Add a small delay and change button text for a premium feel
                const btn = document.querySelector('.btn-jt');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Authenticating...';
                btn.disabled = true;
                
                // Simulate network request
                setTimeout(() => {
                    sessionStorage.setItem('isLoggedIn', 'true');
                    window.location.href = 'dashboard.html';
                }, 800);
            } else {
                // Failure - Show error message
                errorAlert.classList.remove('d-none');
                // Shake animation
                loginForm.classList.add('animate__animated', 'animate__shakeX');
                setTimeout(() => {
                    loginForm.classList.remove('animate__animated', 'animate__shakeX');
                }, 1000);
            }
        });
    }

    // --- Dashboard Protection ---
    // If not on index.html, check if logged in
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage && currentPage !== 'index.html' && currentPage !== '') {
        if (sessionStorage.getItem('isLoggedIn') !== 'true') {
            // Redirect to login if not authenticated
            window.location.href = 'index.html';
        }
    }

    // --- Logout Logic ---
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        });
    }

    // --- Dashboard Chart.js Initialization ---
    const deliveriesChartCtx = document.getElementById('deliveriesChart');
    if (deliveriesChartCtx) {
        new Chart(deliveriesChartCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Parcels Delivered',
                    data: [120, 190, 150, 220, 280, 210, 180],
                    borderColor: '#E3000F',
                    backgroundColor: 'rgba(227, 0, 15, 0.1)',
                    borderWidth: 3,
                    tension: 0.4, // Smooth curves
                    fill: true,
                    pointBackgroundColor: '#E3000F',
                    pointRadius: 4,
                    pointHoverRadius: 6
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
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(31, 41, 55, 0.9)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            borderDash: [5, 5],
                            color: 'rgba(0,0,0,0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    // --- Dashboard Pie Chart Initialization ---
    const statusPieChartCtx = document.getElementById('statusPieChart');
    if (statusPieChartCtx) {
        new Chart(statusPieChartCtx, {
            type: 'doughnut', // using doughnut for a more premium look
            data: {
                labels: ['Delivered', 'In Transit', 'Pending'],
                datasets: [{
                    data: [890, 342, 52],
                    backgroundColor: [
                        '#198754', // Success green
                        '#0dcaf0', // Info blue
                        '#ffc107'  // Warning yellow
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    }
                },
                cutout: '70%' // Creates the doughnut hole
            }
        });
    }

    // --- Dashboard Bar Chart Initialization ---
    const hubBarChartCtx = document.getElementById('hubBarChart');
    if (hubBarChartCtx) {
        new Chart(hubBarChartCtx, {
            type: 'bar',
            data: {
                labels: ['Kuala Lumpur', 'Shah Alam', 'Petaling Jaya', 'Subang', 'Klang'],
                datasets: [{
                    label: 'Parcels Processed',
                    data: [450, 320, 210, 180, 124],
                    backgroundColor: 'rgba(227, 0, 15, 0.85)',
                    borderRadius: 6,
                    borderSkipped: false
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
                        backgroundColor: 'rgba(31, 41, 55, 0.9)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            borderDash: [5, 5],
                            color: 'rgba(0,0,0,0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

});
