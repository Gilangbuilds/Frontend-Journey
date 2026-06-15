// Hide blue box when button is clicked
const button = document.getElementById('hideBlueBtn');
const blueBox = document.querySelector('.blue');

button.addEventListener('click', function() {
    blueBox.style.display = 'none';
});