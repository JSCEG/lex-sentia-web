document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.simulation-step button');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const currentStep = button.dataset.step;
            const nextStepNumber = parseInt(currentStep) + 1;
            
            const currentSection = document.getElementById(`step-${currentStep}`);
            const nextSection = document.getElementById(`step-${nextStepNumber}`);

            if (currentSection) {
                currentSection.classList.remove('active');
            }

            if (nextSection) {
                nextSection.classList.add('active');
            }
        });
    });
});
