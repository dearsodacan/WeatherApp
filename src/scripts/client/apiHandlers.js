import { fetchDataSafely } from '../core/requestAPI.js';

export const form = document.querySelector('#weather-form-id');
const locationInput = document.querySelector('#location');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const feedbackSpan = document.querySelector('#prompt-feedback');
  const unitGroup = document.querySelector('[name^="unit-group"]:checked');

  if (!locationInput.value) {
    return setCustomReport(locationInput, 'Missing value');
  }

  performance.mark('fetch-start');
  const weatherData = await fetchDataSafely(
    locationInput.value,
    unitGroup.value,
  );

  feedbackSpan.textContent = !weatherData ? 'Location is not found' : '';

  const fetchDurationSpan = document.querySelector('#fetch-duration > span');
  fetchDurationSpan.textContent = performance.measure(
    'fetch-duration',
    'fetch-start',
    'fetch-end',
  ).duration + ' ms';

  const descSpan = document.querySelector('#weather-desc-id > span');
  const { apiDescAsTextContent } =
    await import('./apiDescAsTextContent.js');
  apiDescAsTextContent(descSpan, weatherData);
});

function setCustomReport(element, message) {
  element.setCustomValidity(message);
  element.reportValidity();
}
