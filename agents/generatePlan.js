const fs = require('node:fs/promises');
const path = require('node:path');
const { createPlan } = require('./plannerAgent');

async function main() {
    const scenario = process.argv.slice(2).join(' ').trim();
    if (!scenario) {
        throw new Error('Provide a scenario, for example: npm run plan:ai -- "Add a backpack and complete checkout".');
    }

    const plan = await createPlan(scenario);
    const outputDirectory = path.resolve(process.cwd(), 'generated-plans');
    await fs.mkdir(outputDirectory, { recursive: true });

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputPath = path.join(outputDirectory, `plan-${timestamp}.json`);
    const document = {
        scenario,
        generatedAt: new Date().toISOString(),
        plan
    };

    await fs.writeFile(outputPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
    console.log(`Plan created: ${path.relative(process.cwd(), outputPath)}`);
    console.log('Review the plan before execution. Generated plans are not run automatically.');
}

main().catch(error => {
    console.error(`AI planning failed: ${error.message}`);
    process.exitCode = 1;
});
