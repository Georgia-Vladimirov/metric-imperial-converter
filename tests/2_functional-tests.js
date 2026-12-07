
'use strict';

const chaiHttp = require('chai-http');
const chai = require('chai');

chai.use(chaiHttp);

const assert = chai.assert;
const server = require('../server');

suite('Functional Tests', function () {

  test('1. Convert a valid input such as 10L', function (done) {
    chai.request(server)
      .get('/api/convert?input=10L')
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.initNum, 10);
        assert.equal(res.body.initUnit, 'L');
        assert.equal(res.body.returnNum, 2.64172);
        assert.equal(res.body.returnUnit, 'gal');
        assert.equal(
          res.body.string,
          '10 liters converts to 2.64172 gallons'
        );
        done();
      });
  });

  test('2. Convert an invalid unit such as 32g', function (done) {
    chai.request(server)
      .get('/api/convert?input=32g')
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.error, 'invalid unit');
        done();
      });
  });

  test('3. Convert an invalid number such as 3/7.2/4kg', function (done) {
    chai.request(server)
      .get('/api/convert?input=3/7.2/4kg')
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.error, 'invalid number');
        done();
      });
  });

  test('4. Convert invalid number and unit', function (done) {
    chai.request(server)
      .get('/api/convert?input=3/7.2/4kilomegagram')
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.error, 'invalid number and unit');
        done();
      });
  });

  test('5. Convert with no number such as kg', function (done) {
    chai.request(server)
      .get('/api/convert?input=kg')
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.initNum, 1);
        assert.equal(res.body.initUnit, 'kg');
        assert.equal(res.body.returnNum, 2.20462);
        assert.equal(res.body.returnUnit, 'lbs');
        done();
      });
  });

});
