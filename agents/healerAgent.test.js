const assert = require('node:assert/strict');
const { test } = require('node:test');
const { HealerAgent } = require('./healerAgent');

function createLocator({
    waitError,
    count = 1,
    visible = true,
    onClick = () => {}
} = {}) {
    return {
        async waitFor() {
            if (waitError) {
                throw waitError;
            }
        },
        async count() {
            return count;
        },
        async isVisible() {
            return visible;
        },
        async click() {
            return onClick();
        }
    };
}

test('uses and reports one unique visible fallback when the primary selector is missing', async () => {
    const attachments = [];
    const messages = [];
    let fallbackClicks = 0;
    const agent = new HealerAgent(
        {},
        { attach: async (name, attachment) => attachments.push({ name, attachment }) },
        message => messages.push(message)
    );
    const primary = createLocator({
        waitError: Object.assign(new Error('missing primary'), { name: 'TimeoutError' })
    });
    const fallback = createLocator({ onClick: () => { fallbackClicks += 1; } });

    await agent.perform(
        'Login button',
        primary,
        [{ locator: fallback, strategy: 'button role and accessible name' }],
        locator => locator.click()
    );

    assert.equal(fallbackClicks, 1);
    assert.equal(attachments.length, 1);
    assert.equal(attachments[0].attachment.contentType, 'application/json');
    assert.match(attachments[0].attachment.body.toString(), /button role and accessible name/);
    assert.match(messages[0], /Healed "Login button"/);
});

test('does not use fallbacks when more than one candidate matches', async () => {
    const agent = new HealerAgent({}, null, () => {});
    const primary = createLocator({
        waitError: Object.assign(new Error('missing primary'), { name: 'TimeoutError' }),
        onClick: () => { throw new Error('original locator action'); }
    });
    let fallbackClicks = 0;
    const fallback = () => createLocator({ onClick: () => { fallbackClicks += 1; } });

    await assert.rejects(
        agent.perform(
            'Checkout button',
            primary,
            [
                { locator: fallback(), strategy: 'button role' },
                { locator: fallback(), strategy: 'button text' }
            ],
            locator => locator.click()
        ),
        /original locator action/
    );
    assert.equal(fallbackClicks, 0);
});

test('does not treat non-timeout failures as locator failures', async () => {
    const agent = new HealerAgent({}, null, () => {});
    const primary = createLocator({ waitError: new Error('page was closed') });
    let fallbackChecks = 0;
    const fallback = {
        async count() {
            fallbackChecks += 1;
            return 1;
        },
        async isVisible() {
            return true;
        }
    };

    await assert.rejects(
        agent.perform('Submit form', primary, [{ locator: fallback, strategy: 'role' }], async () => {}),
        /page was closed/
    );
    assert.equal(fallbackChecks, 0);
});
