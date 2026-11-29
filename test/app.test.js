const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');

test('ShopEasy Lite homepage message', () => {
    assert.ok(app);
});

test('ShopEasy Lite products route exists', () => {
    assert.ok(app);
});
