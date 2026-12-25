require('dotenv').config();

const Anthropic = require('@anthropic-ai/sdk');
const { PlanSchema, planToolSchema } = require('./planSchema');

const supportedActions = [
    'login(target=username)',
    'sortProducts(target=az|za|lohi|hilo)',
    'addProduct(target=product name)',
    'removeFromInventory(target=product name)',
    'removeFromCart(target=product name)',
    'openProduct(target=product name)',
    'openCart',
    'continueShopping',
    'startCheckout',
    'fillCheckout',
    'continueCheckout',
    'finishOrder',
    'logout',
    'resetApp',
    'assertPage(target=productsPage|cartPage|checkoutInformation|checkoutOverview|orderConfirmation|loginPage)',
    'assertProductVisible(target=product name)',
    'assertCartCount(count=0..6)'
].join('\n');

async function createPlan(scenario) {
    if (typeof scenario !== 'string' || scenario.trim().length < 10 || scenario.length > 2000) {
        throw new Error('Scenario must contain between 10 and 2000 characters.');
    }

    if (!process.env.ANTHROPIC_API_KEY) {
        throw new Error('Set ANTHROPIC_API_KEY before requesting an AI plan.');
    }

    if (!process.env.ANTHROPIC_MODEL) {
        throw new Error('Set ANTHROPIC_MODEL to a Claude model available to your API account.');
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({
        model: process.env.ANTHROPIC_MODEL,
        max_tokens: 3000,
        system: [
            'You are a test planner for the public SauceDemo training application.',
            'Return only a structured test plan using the create_playwright_plan tool.',
            'Use only the supported actions and exact targets listed below. Never invent selectors, code, credentials, URLs, or browser commands.',
            'A plan must start by logging in. Use standard_user for normal shopping flows. Use only the fixed demo accounts and products in the action schema.',
            'Do not claim a test passed. Include assertions after important transitions.',
            'The test runner will validate the plan and execute only allowlisted actions. This tool cannot browse or execute code.',
            '',
            'Supported actions:',
            supportedActions
        ].join('\n'),
        messages: [{ role: 'user', content: scenario.trim() }],
        tools: [{
            name: 'create_playwright_plan',
            description: 'Create a bounded, structured SauceDemo test plan from the requested scenario.',
            input_schema: planToolSchema
        }],
        tool_choice: { type: 'tool', name: 'create_playwright_plan' }
    });

    const planCall = response.content.find(block =>
        block.type === 'tool_use' && block.name === 'create_playwright_plan'
    );
    if (!planCall) {
        throw new Error('Claude did not return a structured test plan.');
    }

    return PlanSchema.parse(planCall.input);
}

module.exports = { createPlan };
