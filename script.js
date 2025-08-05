const form = document.querySelector('form');
const inputsText = document.querySelectorAll('input[type="text"]');
const inputsRadio = document.querySelectorAll('input[type="radio"]');
const inputEmail = document.querySelector('input[type="email"]');
const inputCheckbox = document.querySelector('input[type="checkbox"]');
const texteArea = document.querySelector('textarea');
const successMessage = document.querySelector('.success-cont');

const checked = (e, element) => {
    if (!element.value.trim()) {
        element.nextElementSibling.style.display = 'block';
        element.classList.add('erreur');
        e.preventDefault();
        return false;
    } else {
        element.nextElementSibling.style.display = 'none';
        element.classList.remove('erreur');
        return true;
    }
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    let selectionner = false;

    inputsText.forEach(input => {
        if (!checked(e, input)) isValid = false;
    });

    if (!checked(e, inputEmail)) isValid = false;
    if (!checked(e, texteArea)) isValid = false;

    if (!inputCheckbox.checked) {
        inputCheckbox.parentElement.nextElementSibling.style.display = 'block';
        isValid = false;
    } else {
        inputCheckbox.parentElement.nextElementSibling.style.display = 'none';
    }

    inputsRadio.forEach(input => {
        if (input.checked) {
            selectionner = true;
        }
    });

    if (!selectionner) {
        document.querySelector('.pep').style.display = 'block';
        isValid = false;
    } else {
        document.querySelector('.pep').style.display = 'none';
    }

    //  Si tout est valide, on affiche le message de succès
    if (isValid && selectionner && inputCheckbox.checked) {
        successMessage.classList.add('message')
        form.reset(); // Optionnel : réinitialiser le formulaire
    } else {
        successMessage.style.display = 'none';
    }
});


