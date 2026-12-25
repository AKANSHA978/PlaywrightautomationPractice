const password = process.env.SAUCEDEMO_PASSWORD || 'secret_sauce';

const demoUsers = Object.freeze({
    standard: { username: 'standard_user', password },
    lockedOut: { username: 'locked_out_user', password },
    problem: { username: 'problem_user', password },
    performance: { username: 'performance_glitch_user', password },
    error: { username: 'error_user', password },
    visual: { username: 'visual_user', password }
});

module.exports = { demoUsers };
