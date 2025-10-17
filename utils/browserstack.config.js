exports.bsConfig = {
    user: process.env.BROWSERSTACK_USER,
    key: process.env.BROWSERSTACK_KEY,
    capabilities: [{
        browserName: "chrome",
        browserVersion: "latest",
        "bstack:options": {
            os: "Windows",
            osVersion: "11",
            local: "false"
        }
    }],
    services: [["browserstack"]]
};