const inputElement = document.querySelector('.js-input');
const fromElement = document.querySelector('.js-from');
const toElement = document.querySelector('.js-to');
const buttonElement = document.querySelector('.js-convert');
const displayElement = document.querySelector('.js-display')

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    convert();
  }
})

buttonElement.addEventListener('click', () => {
  convert();
});

function convert() {
  if (inputElement.value === '') {
    displayElement.textContent = 'Please enter a valid number';
    return;
  }

  if (isNaN(inputElement.value)){
    displayElement.textContent = 'Invalid number';
    return;
  }

  const value = Number(inputElement.value);
  const from = fromElement.value;
  const to = toElement.value;

  displayElement.textContent = convertTemperature(value, from, to);
}

function convertTemperature(value, from, to) {
  if (from === 'kelvin' && value < 0) {
    return 'Invalid temperature';
  }

  if (to === from) {
    if (to === 'celsius') return `${value}°C > ${formatResult(value)}°C`;
    if (to === 'fahrenheit') return `${value}°F > ${formatResult(value)}°F`;
    return `${value}K > ${formatResult(value)}K`;
  }

  const { value: intermediateUnitValue, unit } = convertUnit(from, value);
  let result;

  if (to === 'celsius') {
    result = intermediateUnitValue;
    return `${value}${unit} > ${formatResult(result)}°C`;
  }

  if (to === 'fahrenheit') {
    result = intermediateUnitValue * 1.8 + 32;
    return `${value}${unit} > ${formatResult(result)}°F`;
  }

  if (to === 'kelvin') {
    result = intermediateUnitValue + 273.15;
    
    if (result < 0) {
      return 'Invalid temperature'
    }

    return `${value}${unit} > ${formatResult(result)}K`;
  }
}

function convertUnit(from, value) {
  if (from === 'celsius') return { value, unit: '°C' };
  if (from === 'fahrenheit') return { value: (value - 32) * 5/9, unit: '°F' };
  return { value: value - 273.15, unit: 'K' };
}

function formatResult(value) {
  return value.toFixed(2).replace(".", ",");
}