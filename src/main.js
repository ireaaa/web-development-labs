import { getEnvironmentInfo, formatInfo, getFeatureSupport } from './modules/environment.js';

const environmentInfo = getEnvironmentInfo();
const featureSupport = getFeatureSupport();

function displayTable(title, data) {
  const section = document.createElement('section');
  const heading = document.createElement('h2');
  const table = document.createElement('table');

  heading.textContent = title;

  Object.entries(data).forEach(([key, value]) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const valueCell = document.createElement('td');

    nameCell.textContent = key;
    valueCell.textContent = value;

    row.append(nameCell, valueCell);
    table.append(row);
  });

  section.append(heading, table);
  document.body.append(section);
}

displayTable('Інформація про середовище', environmentInfo);
displayTable('Підтримка можливостей браузера', featureSupport);

console.table(formatInfo(environmentInfo));
console.table(featureSupport);
