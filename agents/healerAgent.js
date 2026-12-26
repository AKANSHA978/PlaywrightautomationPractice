class HealerAgent {
    constructor(page, testInfo, logger = message => console.warn(message)) {
        this.testInfo = testInfo;
        this.logger = logger;
        this.healCount = 0;
    }

    async perform(actionName, primary, fallbacks, action) {
        if (fallbacks.length === 0) {
            return action(primary);
        }

        try {
            await primary.waitFor({ state: 'attached', timeout: 1000 });
        } catch (error) {
            if (!error || error.name !== 'TimeoutError') {
                throw error;
            }

            const matches = [];
            for (const fallback of fallbacks) {
                if (await fallback.locator.count() === 1 &&
                    await fallback.locator.isVisible()) {
                    matches.push(fallback);
                }
            }

            if (matches.length === 1) {
                const match = matches[0];
                const result = await action(match.locator);
                const healing = {
                    action: actionName,
                    strategy: match.strategy
                };
                this.healCount += 1;
                this.logger(
                    `[HealerAgent] Healed "${actionName}" using ${match.strategy}; source was not modified.`
                );
                if (this.testInfo) {
                    await this.testInfo.attach(`locator-healing-${this.healCount}`, {
                        body: Buffer.from(JSON.stringify(healing, null, 2)),
                        contentType: 'application/json'
                    });
                }
                return result;
            }
        }

        return action(primary);
    }
}

module.exports = { HealerAgent };
