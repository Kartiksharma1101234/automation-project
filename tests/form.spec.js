const{test,expect} = require("@playwright/test")
test('Form', async function ({page}) {
    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.locator("(//input[@name='name'])[1]").fill("Kartik Sharma")
    await page.locator("//input[@name='email']").fill("paulshivam58@gmail.com")
    await page.locator("#exampleInputPassword1").fill("Kartik@123")
    await page.selectOption("#exampleFormControlSelect1",'Male')
    await page.locator("#inlineRadio2").click()
    await page.locator("//input[@name='bday']").fill("2001-09-11")
    await page.locator("//input[@value='Submit']").click()
    await expect(page.locator("//div[@class='alert alert-success alert-dismissible']")).toContainText(" The Form has been submitted successfully!.")
    await page.waitForTimeout(3000)

    
})