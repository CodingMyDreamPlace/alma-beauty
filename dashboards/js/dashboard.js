// Initialize Chart.js for Revenue Chart
document.addEventListener('DOMContentLoaded', function() {
    const revenueChartElement = document.getElementById('revenueChart');
    
    if (revenueChartElement) {
        const ctx = revenueChartElement.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Faciales', 'Capilares', 'Corporales', 'Make-up', 'Fragancias'],
                datasets: [{
                    data: [44, 22, 17, 11, 6],
                    backgroundColor: [
                        '#667eea',
                        '#10b981',
                        '#f59e0b',
                        '#3b82f6',
                        '#8b5cf6'
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    }

    // Add animation to metrics on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease-out';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe metric cards
    document.querySelectorAll('.metric-card').forEach(card => {
        observer.observe(card);
    });

    // Observe chart cards
    document.querySelectorAll('.chart-card').forEach(card => {
        observer.observe(card);
    });

    // Add progress bar animation
    const progressBars = document.querySelectorAll('.bar-fill, .bar-fill-views, .bar-fill-cvr, .bar-fill-search');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = 'width 1s ease-out';
            bar.style.width = width;
        }, 200);
    });

    // Funnel bars animation
    const funnelBars = document.querySelectorAll('.funnel-bar');
    funnelBars.forEach((bar, index) => {
        bar.style.opacity = '0';
        bar.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            bar.style.transition = 'all 0.5s ease-out';
            bar.style.opacity = '1';
            bar.style.transform = 'translateX(0)';
        }, index * 100);
    });

    // Add hover effect to device cards
    const deviceCards = document.querySelectorAll('.device-card');
    deviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderLeft = '4px solid #667eea';
        });
        card.addEventListener('mouseleave', function() {
            this.style.borderLeft = 'none';
        });
    });

    // Date range selector change handler
    const dateSelector = document.getElementById('dateRange');
    if (dateSelector) {
        dateSelector.addEventListener('change', function() {
            // Simulate data refresh animation
            document.querySelectorAll('.metric-value').forEach(metric => {
                metric.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    metric.style.transition = 'transform 0.3s ease';
                    metric.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    // Add number animation for metrics
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = currentValue.toLocaleString();
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Observe and animate numbers when visible
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                const match = text.match(/[\d,]+/);
                
                if (match) {
                    const endValue = parseInt(match[0].replace(/,/g, ''));
                    animateValue(element, 0, endValue, 1000);
                }
                
                numberObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric-value').forEach(metric => {
        numberObserver.observe(metric);
    });
});
