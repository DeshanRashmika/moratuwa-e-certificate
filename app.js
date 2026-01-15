 function calculateMonthlyCost() {
            const cupsPerDay = parseFloat(document.getElementById('cupsPerDay').value);
            const pricePerCup = parseFloat(document.getElementById('pricePerCup').value);
            const resultDiv = document.getElementById('result');

            if (isNaN(cupsPerDay) || isNaN(pricePerCup) || cupsPerDay < 0 || pricePerCup < 0) {
                resultDiv.textContent = 'Please enter valid positive numbers';
                resultDiv.style.background = '#ffcccc';
                return;
            }

            const dailyCost = cupsPerDay * pricePerCup;
            const monthlyCost = dailyCost * 30;
            const yearlyCost = dailyCost * 365;

            resultDiv.style.background = '#F5F5DC';
            resultDiv.innerHTML = `
                Daily Cost: $${dailyCost.toFixed(2)}<br>
                Monthly Cost: $${monthlyCost.toFixed(2)}<br>
                Yearly Cost: $${yearlyCost.toFixed(2)}
            `;
        }