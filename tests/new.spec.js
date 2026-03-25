const{test,expect} = require("@playwright/test")
test('New page',async function ({page}) {

    await page.goto("https://rahulshettyacademy.com/angularpractice/shop")
    await page.locator("//a[normalize-space()='Category 1']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/")
    await page.waitForTimeout(3000)

    
})