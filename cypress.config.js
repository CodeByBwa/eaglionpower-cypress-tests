const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://eaglionpower.com",
    setupNodeEvents(on, config) {},
    defaultCommandTimeout: 10000,
  },
});
