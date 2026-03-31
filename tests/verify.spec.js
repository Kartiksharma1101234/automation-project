const{test,expect} = require("@playwright/test")
test('Verify title', async function ({page}) {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("#password").fill("Learning@830$3mK2")
    await page.locator("//select[@class='form-control']").selectOption("stud")
    await page.locator("#terms").click()
    await page.locator("//input[@id='signInBtn']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop")
    console.log(await page.locator(".card-body a").nth(0).textContent())
    
})