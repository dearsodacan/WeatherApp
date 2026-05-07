import { format } from 'date-fns';

const API_KEY = 'HUMBHQXNQ786BZGF6FJCXA5KZ';

function handleError(fn) {
  return function (...parameters) {
    return fn(...parameters).catch((err) =>
      console.error('Location is not found'),
    );
  };
}

async function fetchData(location, unit) {
  const searchParams = new URLSearchParams({
    key: API_KEY,
    // elements: 'temp,tempmax,tempmin',
    unitGroup: unit,
    include: 'days',
    contentType: 'json',
  });

  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/
      ${location}/${format(new Date(), 'yyyy-MM-dd')}?${searchParams.toString()}`,
  );

  if (!response.ok) {
    throw new Error(response.status);
  }

  return processData(response);
}
async function processData(response) {
  performance.mark('fetch-end');
  return await response.json();
}

export const fetchDataSafely = handleError(fetchData);
