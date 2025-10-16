const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    experimentalStudio:true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env:
  {
    url:"http://www.rahulshettyacademy.com/client"
  }
});
