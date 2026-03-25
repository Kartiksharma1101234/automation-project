const{test,expect} = require("@playwright/test")
test('Add to cart',async function ({page}) {
    await page.goto("https://rahulshettyacademy.com/angularpractice/shop")

    await page.locator("(//button[@class='btn btn-info'][normalize-space()='Add'])[1]").click()
    await page.locator("//a[@class='nav-link btn btn-primary']").click()

    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop")

    await page.locator("//button[normalize-space()='Checkout']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop")
    await page.locator("//input[@value='Purchase']").click()

    await page.waitForTimeout(3000)
    
})