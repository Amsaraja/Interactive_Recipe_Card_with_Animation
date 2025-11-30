document.querySelectorAll('.recipe-card').forEach(card => {
    const toggleIngredients = card.querySelector('.toggleIngredients');
    const ingredientsList = card.querySelector('.ingredients');

    const toggleSteps = card.querySelector('.toggleSteps');
    const stepsList = card.querySelector('.steps');

    const startCookingBtn = card.querySelector('.startCooking');
    const nextStepBtn = card.querySelector('.nextStep');
    const progressBar = card.querySelector('.progress-bar');
    const timerDisplay = card.querySelector('.timer');
    const steps = card.querySelectorAll('.steps li');

    let currentStep = 0;
    let timerInterval;
    let totalTime = 45 * 60; // default
    let timeRemaining = totalTime;

    // Set totalTime from timerDisplay if possible
    if (timerDisplay) {
        const timeText = timerDisplay.textContent;
        const [min, sec] = timeText.split(':').map(Number);
        totalTime = min * 60 + (sec || 0);
        timeRemaining = totalTime;
    }

    function updateTimer() {
        if (!timerDisplay) return;
        let minutes = Math.floor(timeRemaining / 60);
        let seconds = timeRemaining % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;

        if (timeRemaining > 0) {
            timeRemaining--;
        } else {
            clearInterval(timerInterval);
            alert('Time is up!');
        }
    }

    if (toggleIngredients && ingredientsList) {
        toggleIngredients.addEventListener('click', () => {
            ingredientsList.classList.toggle('hidden');
            toggleIngredients.textContent = ingredientsList.classList.contains('hidden') 
                ? 'Show Ingredients' : 'Hide Ingredients';
        });
    }

    if (toggleSteps && stepsList) {
        toggleSteps.addEventListener('click', () => {
            stepsList.classList.toggle('hidden');
            toggleSteps.textContent = stepsList.classList.contains('hidden') 
                ? 'Show Steps' : 'Hide Steps';
        });
    }

    if (startCookingBtn && nextStepBtn && progressBar && steps.length > 0) {
        startCookingBtn.addEventListener('click', () => {
            currentStep = 0;
            timeRemaining = totalTime;
            steps.forEach(step => step.style.background = '');
            steps[currentStep].style.background = '#ffe4ec';
            progressBar.style.width = `${Math.round(100 / steps.length)}%`;
            nextStepBtn.classList.remove('hidden');

            clearInterval(timerInterval);
            updateTimer();
            timerInterval = setInterval(updateTimer, 1000);
        });

        nextStepBtn.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                steps[currentStep].style.background = '';
                currentStep++;
                steps[currentStep].style.background = '#ffe4ec';
                progressBar.style.width = `${Math.round((currentStep + 1) / steps.length * 100)}%`;
            } else {
                alert('You have completed the recipe! 🎉');
                nextStepBtn.classList.add('hidden');
                clearInterval(timerInterval);
            }
        });
    }

    // Print Recipe button
    const printBtn = card.querySelector('.printRecipe');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            const cardClone = card.cloneNode(true);

            // Remove unwanted buttons
            cardClone.querySelectorAll(
                '.toggleIngredients, .toggleSteps, .startCooking, .nextStep, .printRecipe'
            ).forEach(btn => btn.remove());

            // Insert "Ingredients" heading before ingredients list
            const ingredientsList = cardClone.querySelector('.ingredients');
            if (ingredientsList && ingredientsList.children.length > 0) {
                const ingredientsHeading = document.createElement('h2');
                ingredientsHeading.textContent = 'Ingredients';
                ingredientsList.parentNode.insertBefore(ingredientsHeading, ingredientsList);
                ingredientsList.classList.remove('hidden');
            }

            // Insert "Steps" heading before steps list
            const stepsList = cardClone.querySelector('.steps');
            if (stepsList && stepsList.children.length > 0) {
                const stepsHeading = document.createElement('h2');
                stepsHeading.textContent = 'Steps';
                stepsList.parentNode.insertBefore(stepsHeading, stepsList);
                stepsList.classList.remove('hidden');
            }

            // Ensure image uses absolute path (optional, for local files)
            const img = cardClone.querySelector('img');
            if (img && img.src && !img.src.startsWith('http') && !img.src.startsWith('file')) {
                img.src = location.origin + '/' + img.getAttribute('src');
            }

            const printWindow = window.open('', '', 'width=800,height=600');
            printWindow.document.write(`
                <html>
                <head>
                    <title>Print Recipe</title>
                    <link rel="stylesheet" href="style.css">
                </head>
                <body>
                    ${cardClone.outerHTML}
                </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        });
    }
});