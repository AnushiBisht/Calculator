let calculation = '';
const paragraphElement = document.querySelector('.js-calculate');
paragraphElement.innerHTML = (JSON.parse(localStorage.getItem('calculation')) || '');
function updateCalculation(press) {
    if (press === '=') {
        calculation = eval(calculation);
    } else if (press === '') {
        calculation = '';
    } else {
        calculation += press;
        //console.log(calculation);
    }
    paragraphElement.innerHTML = `${calculation}`;
    localStorage.setItem('calculation', JSON.stringify(calculation));
}