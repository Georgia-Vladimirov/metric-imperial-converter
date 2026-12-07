
function ConvertHandler() {

  this.getNum = function(input) {
    let result;
    const numberString = input.match(/^[\d./]+/);

    if (!numberString) {
      return 1;
    }

    const value = numberString[0];

    if ((value.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    if (value.includes('/')) {
      const parts = value.split('/');
      const numerator = Number(parts[0]);
      const denominator = Number(parts[1]);

      if (
        parts[0] === '' ||
        parts[1] === '' ||
        !Number.isFinite(numerator) ||
        !Number.isFinite(denominator) ||
        denominator === 0
      ) {
        return 'invalid number';
      }

      result = numerator / denominator;
    } else {
      result = Number(value);
    }

    return Number.isFinite(result) ? result : 'invalid number';
  };

  this.getUnit = function(input) {
    const unit = input.replace(/^[\d./]+/, '').toLowerCase();

    if (unit === 'l') return 'L';

    return unit;
  };

  this.getReturnUnit = function(initUnit) {
    const units = {
      gal: 'L',
      L: 'gal',
      lbs: 'kg',
      kg: 'lbs',
      mi: 'km',
      km: 'mi'
    };

    return units[initUnit] || 'invalid unit';
  };

  this.spellOutUnit = function(unit) {
    const units = {
      gal: 'gallons',
      L: 'liters',
      lbs: 'pounds',
      kg: 'kilograms',
      mi: 'miles',
      km: 'kilometers'
    };

    return units[unit] || 'invalid unit';
  };

  this.convert = function(initNum, initUnit) {
    const conversions = {
      gal: 3.78541,
      L: 1 / 3.78541,
      lbs: 0.453592,
      kg: 1 / 0.453592,
      mi: 1.60934,
      km: 1 / 1.60934
    };

    return Number((initNum * conversions[initUnit]).toFixed(5));
  };

  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
}

module.exports = ConvertHandler;
