import { analyzeType } from './modules/type-analyzer.js';
import {
  areFloatsEqual,
  roundTo,
  toMinorUnits,
  fromMinorUnits,
  isSafeInteger,
  safeSum,
} from './modules/numeric.js';
import { deepEqual } from './modules/deep-equal.js';
import { safeGet, safeGetWithoutOptional } from './modules/safe-get.js';
import { coerceToArray } from './modules/variant.js';
import { coercionTests } from './modules/implicit-coercion.js';

// Завдання 2. Аналіз типів даних

const testValues = [
  42,
  'Hello',
  true,
  123n,
  Symbol('test'),
  null,
  undefined,
  NaN,
  Infinity,
  '',
  [],
  {},
  [1, 2, 3],
  { name: 'Ira' },
  function test() {},
];

const typeTable = document.getElementById('type-table');

typeTable.innerHTML = `
  <table>
    <thead>
      <tr>
        <th>Значення</th>
        <th>typeof</th>
        <th>Точний тип</th>
        <th>Примітив</th>
        <th>Falsy</th>
        <th>String</th>
        <th>Number</th>
        <th>Boolean</th>
      </tr>
    </thead>
    <tbody>
      ${testValues
        .map((value) => {
          const result = analyzeType(value);

          return `
          <tr>
            <td>${String(value)}</td>
            <td>${result.typeofResult}</td>
            <td>${result.preciseType}</td>
            <td>${result.isPrimitive}</td>
            <td>${result.isFalsy}</td>
            <td>${result.stringConversion}</td>
            <td>${result.numberConversion}</td>
            <td>${result.booleanConversion}</td>
          </tr>
        `;
        })
        .join('')}
    </tbody>
  </table>
`;

// Завдання 3. Неявне приведення типів

const coercionTable = document.getElementById('coercion-table');

coercionTable.innerHTML = `
  <table>
    <thead>
      <tr>
        <th>№</th>
        <th>Вираз</th>
        <th>Результат</th>
        <th>Тип результату</th>
      </tr>
    </thead>
    <tbody>
      ${coercionTests
        .map(
          (test, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${test.expression}</td>
          <td>${String(test.result)}</td>
          <td>${typeof test.result}</td>
        </tr>
      `,
        )
        .join('')}
    </tbody>
  </table>
`;

// Завдання 4. Числові обчислення

const numericResults = document.getElementById('numeric-results');

numericResults.innerHTML = `
  <div class="result">
    <strong>0.1 + 0.2 =</strong> ${0.1 + 0.2}
  </div>

  <div class="result">
    <strong>Порівняння 0.1 + 0.2 === 0.3:</strong>
    ${0.1 + 0.2 === 0.3}
  </div>

  <div class="result">
    <strong>Порівняння з epsilon:</strong>
    ${areFloatsEqual(0.1 + 0.2, 0.3, 0.000001)}
  </div>

  <div class="result">
    <strong>Округлення 3.14159 до 2 знаків:</strong>
    ${roundTo(3.14159, 2)}
  </div>

  <div class="result">
    <strong>100.50 грн у копійках:</strong>
    ${toMinorUnits(100.5)}
  </div>

  <div class="result">
    <strong>10050 копійок у гривнях:</strong>
    ${fromMinorUnits(10050)}
  </div>

  <div class="result">
    <strong>Безпечне ціле число 100:</strong>
    ${isSafeInteger(100)}
  </div>

  <div class="result">
    <strong>Number.MAX_SAFE_INTEGER:</strong>
    ${Number.MAX_SAFE_INTEGER}
  </div>

  <div class="result">
    <strong>Число за межами безпечного діапазону:</strong>
    ${isSafeInteger(Number.MAX_SAFE_INTEGER + 1)}
  </div>

  <div class="result">
    <strong>Сума [10.25, 20.50, 5.25]:</strong>
    ${safeSum([10.25, 20.5, 5.25])} грн
  </div>
`;

// Завдання 5. Глибоке порівняння

const comparisonResults = document.getElementById('comparison-results');

const comparisonTests = [
  {
    name: 'Однакові числа',
    a: 5,
    b: 5,
  },
  {
    name: 'NaN і NaN',
    a: NaN,
    b: NaN,
  },
  {
    name: 'Однакові масиви',
    a: [1, 2, 3],
    b: [1, 2, 3],
  },
  {
    name: 'Різні масиви',
    a: [1, 2],
    b: [1, 3],
  },
  {
    name: 'Вкладені об’єкти',
    a: { user: { name: 'Ira' } },
    b: { user: { name: 'Ira' } },
  },
  {
    name: 'Однакові дати',
    a: new Date('2026-01-01'),
    b: new Date('2026-01-01'),
  },
  {
    name: 'Null',
    a: null,
    b: null,
  },
];

comparisonResults.innerHTML = `
  <table>
    <thead>
      <tr>
        <th>Перевірка</th>
        <th>deepEqual</th>
        <th>==</th>
        <th>===</th>
        <th>Object.is()</th>
      </tr>
    </thead>
    <tbody>
      ${comparisonTests
        .map(
          (test) => `
        <tr>
          <td>${test.name}</td>
          <td>${deepEqual(test.a, test.b)}</td>
          <td>${test.a == test.b /* eslint-disable-line eqeqeq */}</td>
          <td>${test.a === test.b}</td>
          <td>${Object.is(test.a, test.b)}</td>
        </tr>
      `,
        )
        .join('')}
    </tbody>
  </table>
`;

// Завдання 6. Безпечний доступ до властивостей

const safeGetResults = document.getElementById('safe-get-results');

const userData = {
  name: 'Ira',
  address: {
    city: 'Rivne',
    street: 'Centralna',
  },
};

safeGetResults.innerHTML = `
  <div class="result">
    <strong>Місто через safeGet:</strong>
    ${safeGet(userData, 'address.city', 'Немає даних')}
  </div>

  <div class="result">
    <strong>Місто без оператора ?.:</strong>
    ${safeGetWithoutOptional(userData, 'address.city', 'Немає даних')}
  </div>

  <div class="result">
    <strong>Відсутня властивість:</strong>
    ${safeGet(userData, 'address.country', 'Немає даних')}
  </div>
`;

// Індивідуальне завдання №2

const variantResults = document.getElementById('variant-results');

const variantTests = [
  null,
  undefined,
  [1, 2, 3],
  'JavaScript',
  123,
  { name: 'Ira' },
  new Set([10, 20, 30]),
];

variantResults.innerHTML = `
  <table>
    <thead>
      <tr>
        <th>Вхідне значення</th>
        <th>Результат coerceToArray()</th>
      </tr>
    </thead>
    <tbody>
      ${variantTests
        .map(
          (value) => `
        <tr>
          <td>${String(value)}</td>
          <td>${JSON.stringify(coerceToArray(value))}</td>
        </tr>
      `,
        )
        .join('')}
    </tbody>
  </table>
`;
