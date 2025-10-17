exports.config = {
    reporters: ["spec"],  
    runner: "local",
    specs: ["./test/**/*.test.js"],
    maxInstances: 1,
    capabilities: [{
        browserName: "chrome",
        browserVersion: "latest",
        "bstack:options": {
            os: "Windows",
            osVersion: "11",
            local: "false"
        }
    }],
    logLevel: "info",
    framework: "mocha",
    reporters: ["spec"],
    services: ["browserstack"],

    user: process.env.BROWSERSTACK_USER,
    key: process.env.BROWSERSTACK_KEY,

    mochaOpts: {
        ui: "bdd",
        timeout: 60000
    }
};
