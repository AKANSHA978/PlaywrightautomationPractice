const fs = require('node:fs/promises');
const path = require('node:path');
const { test } = require('../fixtures/Pages.fixture');
const { executePlan } = require('./planExecutor');
const { PlanSchema } = require('./planSchema');

test('executes a reviewed, schema-validated Claude plan', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage
}) => {
    const planPath = process.env.AI_PLAN_PATH;
    if (!planPath) {
        throw new Error('Set AI_PLAN_PATH to a reviewed generated plan before running this test.');
    }

    const absolutePath = path.resolve(process.cwd(), planPath);
    const document = JSON.parse(await fs.readFile(absolutePath, 'utf8'));
    const plan = PlanSchema.parse(document.plan || document);

    await executePlan(
        { page, loginPage, inventoryPage, cartPage, checkoutPage },
        plan
    );
});
