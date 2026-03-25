const{test, expect} = require("@playwright/test")
test('url',async function ({page}) {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    
    
})