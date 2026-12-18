import assert from 'node:assert/strict';
import { textDirection, splitBidiText } from '../lib/bidi.ts';
assert.deepEqual(textDirection('AIS Compute Lab'), {dir:'ltr',lang:'en'});
assert.deepEqual(textDirection('Shared Compute'), {dir:'ltr',lang:'en'});
assert.deepEqual(textDirection('To ensure that artificial general intelligence benefits all people of Iran.'), {dir:'ltr',lang:'en'});
assert.deepEqual(textDirection('AIS یک اکوسیستم فناوری است.'), {dir:'rtl',lang:'fa'});
assert.deepEqual(textDirection('محاسبات مشترک'), {dir:'rtl',lang:'fa'});
assert.deepEqual(textDirection('$60,000'), {dir:'ltr'});
for (const value of ['عامل‌های AIS Core و ابزار MCP برای پژوهش.','مدل RISC-V · FPGA در پژوهش','هزینه GPU-hour در فاز اول','متن فارسی بدون انگلیسی']) {
  assert.equal(splitBidiText(value).map(part=>part.value).join(''), value);
}
assert.deepEqual(splitBidiText('AIS Core و ابزار MCP').filter(part=>part.latin).map(part=>part.value),['AIS Core','MCP']);
console.log('Bidirectional text regression tests passed');
