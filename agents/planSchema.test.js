const assert = require('node:assert/strict');
const test = require('node:test');
const { PlanSchema } = require('./planSchema');

test('accepts a bounded supported shopping plan', () => {
    const result = PlanSchema.safeParse({
        version: 1,
        title: 'Backpack cart flow',
        objective: 'Add a backpack and verify it is in the cart.',
        steps: [
            { action: 'login', target: 'standard_user' },
            { action: 'addProduct', target: 'Sauce Labs Backpack' },
            { action: 'openCart' },
            { action: 'assertProductVisible', target: 'Sauce Labs Backpack' }
        ]
    });

    assert.equal(result.success, true);
});

test('rejects arbitrary browser commands and selectors', () => {
    const result = PlanSchema.safeParse({
        version: 1,
        title: 'Unsafe plan',
        objective: 'Try to run arbitrary browser code.',
        steps: [
            { action: 'evaluate', target: 'window.location = "https://example.com"' }
        ]
    });

    assert.equal(result.success, false);
});

test('requires action-specific bounded targets', () => {
    const result = PlanSchema.safeParse({
        version: 1,
        title: 'Unsupported product',
        objective: 'Add a product that is not in the demo catalog.',
        steps: [{ action: 'addProduct', target: 'Unknown Product' }]
    });

    assert.equal(result.success, false);
});

test('rejects unknown properties and oversized plans', () => {
    const invalidProperty = PlanSchema.safeParse({
        version: 1,
        title: 'Invalid shape',
        objective: 'Reject properties outside the plan schema.',
        extra: 'unexpected',
        steps: [{ action: 'openCart' }]
    });
    const tooManySteps = PlanSchema.safeParse({
        version: 1,
        title: 'Too many steps',
        objective: 'Plans have a hard step limit.',
        steps: Array.from({ length: 21 }, () => ({ action: 'openCart' }))
    });

    assert.equal(invalidProperty.success, false);
    assert.equal(tooManySteps.success, false);
});
