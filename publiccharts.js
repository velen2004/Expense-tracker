document.addEventListener('DOMContentLoaded', () => {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    
    // Group by Category
    const categoryTotals = transactions.reduce((acc, t) => {
        if (t.amount < 0) {
            acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        }
        return acc;
    }, {});

    const ctx = document.getElementById('categoryChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{
                label: 'Expenses by Category',
                data: Object.values(categoryTotals),
                backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff']
            }]
        },
        options: { responsive: true }
    });
});