/* eslint eqeqeq: "off", no-constant-binary-expression: "off", use-isnan: "off" */
export const coercionTests = [
  { expression: "'5' + 3", result: '5' + 3 },
  { expression: "'5' - 3", result: '5' - 3 },
  { expression: '[] + []', result: [] + [] },
  { expression: '[] + {}', result: [] + {} },
  { expression: '[1,2] + [3]', result: [1, 2] + [3] },
  { expression: "1 + '1' - 1", result: 1 + '1' - 1 },
  { expression: '[] == false', result: [] == false },
  { expression: 'NaN === NaN', result: NaN === NaN },
  { expression: 'null + 1', result: null + 1 },
  { expression: 'undefined + 1', result: undefined + 1 },
  { expression: 'true + true', result: true + true },
  { expression: "'' == 0", result: '' == 0 },
  { expression: "'0' == 0", result: '0' == 0 },
  { expression: "'' == '0'", result: '' == '0' },
  { expression: 'null == undefined', result: null == undefined },
  { expression: 'null === undefined', result: null === undefined },
];
