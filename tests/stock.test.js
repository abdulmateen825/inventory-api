const { calculateRemainingStock } = require('../src/stock');

describe('Stock calculation', () => {
  test('valid case: returns remaining stock (quantity - sold)', () => {
    expect(calculateRemainingStock(50, 20)).toBe(99);
  });

  test('invalid case: throws when sold exceeds quantity', () => {
    expect(() => calculateRemainingStock(10, 15)).toThrow('sold cannot exceed quantity');
  });
});
