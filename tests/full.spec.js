const{test,expect} = require("@playwright/test")
test('Whole automation',async function ({page}) {
    
    //Access URL
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    
    //Login in portal
    await page.locator("#username").fill("rahulshettyacademy") 
    await page.locator("#password").fill("Learning@830$3mK2")  
    await page.locator("select.form-control").selectOption("teach") 
    await page.locator("#signInBtn").click() 
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop") 
    
    //Add product 
    await page.locator("(//button[@class='btn btn-info'][normalize-space()='Add'])[1]").click() 
    await page.locator("//a[@class='nav-link btn btn-primary']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop")
    await page.locator("//button[normalize-space()='Continue Shopping']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop")
    
    //Form filling
    await page.locator("//a[normalize-space()='Category 1']").click()
    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/")
    await page.locator("//div[@class='form-group']//input[@name='name']").fill("Kartik Sharma")
    await page.locator("//input[@name='email']").fill("Paulshivam58@gmail.com")
    await page.locator("#exampleInputPassword1").fill("Kartik@123")
    await page.selectOption("#exampleFormControlSelect1",'Male')
    await page.locator("#inlineRadio2").click()
    await page.locator("//input[@name='bday']").fill("2001-09-11")
    await page.locator("//input[@value='Submit']").click()

    //Timeout
    await page.waitForTimeout(3000)


})