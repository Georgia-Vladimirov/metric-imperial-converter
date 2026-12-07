
'use strict';

const chai = require('chai');
const assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

suite('Unit Tests', function () {
  const convertHandler = new ConvertHandler();

  test('1. Whole number input', function () {
    assert.equal(convertHandler.getNum('10L'), 10);
  });

  test('2. Decimal number input', function () {
    assert.equal(convertHandler.getNum('2.5L'), 2.5);
  });

  test('3. Fractional input', function () {
    assert.equal(convertHandler.getNum('1/2L'), 0.5);
  });

  test('4. Fraction with decimal', function () {
    assert.equal(convertHandler.getNum('2.5/6L'), 2.5 / 6);
  });

  test('5. Double fraction error', function () {
    assert.equal(convertHandler.getNum('3/2/3L'), 'invalid number');
  });

  test('6. Default number is 1', function () {
    assert.equal(convertHandler.getNum('kg'), 1);
  });

  test('7. Read all valid units', function () {
    assert.equal(convertHandler.getUnit('10gal'), 'gal');
    assert.equal(convertHandler.getUnit('10L'), 'L');
    assert.equal(convertHandler.getUnit('10lbs'), 'lbs');
    assert.equal(convertHandler.getUnit('10kg'), 'kg');
    assert.equal(convertHandler.getUnit('10mi'), 'mi');
    assert.equal(convertHandler.getUnit('10km'), 'km');
  });

  test('8. Invalid input unit', function () {
    assert.equal(
      convertHandler.getReturnUnit('g'),
      'invalid unit'
    );
  });

  test('9. Return unit for each valid unit', function () {
    assert.equal(convertHandler.getReturnUnit('gal'), 'L');
    assert.equal(convertHandler.getReturnUnit('L'), 'gal');
    assert.equal(convertHandler.getReturnUnit('lbs'), 'kg');
    assert.equal(convertHandler.getReturnUnit('kg'), 'lbs');
    assert.equal(convertHandler.getReturnUnit('mi'), 'km');
    assert.equal(convertHandler.getReturnUnit('km'), 'mi');
  });

  test('10. Spell out each valid unit', function () {
    assert.equal(convertHandler.spellOutUnit('gal'), 'gallons');
    assert.equal(convertHandler.spellOutUnit('L'), 'liters');
    assert.equal(convertHandler.spellOutUnit('lbs'), 'pounds');
    assert.equal(convertHandler.spellOutUnit('kg'), 'kilograms');
    assert.equal(convertHandler.spellOutUnit('mi'), 'miles');
    assert.equal(convertHandler.spellOutUnit('km'), 'kilometers');
  });

  test('11. Convert gal to L', function () {
    assert.equal(convertHandler.convert(1, 'gal'), 3.78541);
  });

  test('12. Convert L to gal', function () {
    assert.equal(convertHandler.convert(1, 'L'), 0.26417);
  });

  test('13. Convert mi to km', function () {
    assert.equal(convertHandler.convert(1, 'mi'), 1.60934);
  });

  test('14. Convert km to mi', function () {
    assert.equal(convertHandler.convert(1, 'km'), 0.62137);
  });

  test('15. Convert lbs to kg', function () {
    assert.equal(convertHandler.convert(1, 'lbs'), 0.45359);
  });

  test('16. Convert kg to lbs', function () {
    assert.equal(convertHandler.convert(1, 'kg'), 2.20462);
  });
});
