const { z } = require('zod');

const productNames = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)'
];

const userNames = [
    'standard_user',
    'locked_out_user',
    'problem_user',
    'performance_glitch_user',
    'error_user',
    'visual_user'
];

const sortOptions = ['az', 'za', 'lohi', 'hilo'];
const pageAssertions = [
    'productsPage',
    'cartPage',
    'checkoutInformation',
    'checkoutOverview',
    'orderConfirmation',
    'loginPage'
];

const planActions = [
    'login',
    'sortProducts',
    'addProduct',
    'removeFromInventory',
    'removeFromCart',
    'openProduct',
    'openCart',
    'continueShopping',
    'startCheckout',
    'fillCheckout',
    'continueCheckout',
    'finishOrder',
    'logout',
    'resetApp',
    'assertPage',
    'assertProductVisible',
    'assertCartCount'
];

const actionTargets = {
    login: userNames,
    sortProducts: sortOptions,
    addProduct: productNames,
    removeFromInventory: productNames,
    removeFromCart: productNames,
    openProduct: productNames,
    assertPage: pageAssertions,
    assertProductVisible: productNames
};

const PlanStepSchema = z.object({
    action: z.enum(planActions),
    target: z.string().optional(),
    count: z.number().int().min(0).max(6).optional()
}).strict().superRefine((step, context) => {
    const allowedTargets = actionTargets[step.action];
    if (allowedTargets && !allowedTargets.includes(step.target)) {
        context.addIssue({
            code: 'custom',
            path: ['target'],
            message: `Action "${step.action}" requires an allowed target`
        });
    } else if (!allowedTargets && step.target !== undefined) {
        context.addIssue({
            code: 'custom',
            path: ['target'],
            message: `Action "${step.action}" does not accept a target`
        });
    }

    if (step.action === 'assertCartCount') {
        if (step.count === undefined) {
            context.addIssue({
                code: 'custom',
                path: ['count'],
                message: 'assertCartCount requires a count'
            });
        }
    } else if (step.count !== undefined) {
        context.addIssue({
            code: 'custom',
            path: ['count'],
            message: `Action "${step.action}" does not accept a count`
        });
    }
});

const PlanSchema = z.object({
    version: z.literal(1),
    title: z.string().min(3).max(120),
    objective: z.string().min(5).max(500),
    steps: z.array(PlanStepSchema).min(1).max(20)
}).strict();

const planToolSchema = {
    type: 'object',
    properties: {
        version: { type: 'integer', enum: [1] },
        title: { type: 'string', minLength: 3, maxLength: 120 },
        objective: { type: 'string', minLength: 5, maxLength: 500 },
        steps: {
            type: 'array',
            minItems: 1,
            maxItems: 20,
            items: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: planActions },
                    target: { type: 'string', enum: [...new Set(Object.values(actionTargets).flat())] },
                    count: { type: 'integer', minimum: 0, maximum: 6 }
                },
                required: ['action'],
                additionalProperties: false
            }
        }
    },
    required: ['version', 'title', 'objective', 'steps'],
    additionalProperties: false
};

module.exports = {
    PlanSchema,
    planActions,
    planToolSchema
};
