import {test, expect} from "@playwright/test"

test ("create a Lead - TestLeaf", async ({page, context}) => {

    // Navigate to the URL: http://leaftaps.com/opentaps/control/main

    await page.goto("https://leaftaps.com/opentaps/control/main")

    // Enter the username as Demosalesmanager

    await page.locator('//input[@id="username"]').fill('Demosalesmanager')

    // Enter the password as crmsfa

    await page.locator('//input[@id="password"]').fill('crmsfa')

    // Click the Login button

    await page.getByRole('button', {name:"Login"}).click()

    // Click CRM/SFA

    await page.locator('//div[contains(@class,"crmsfa")]').click()

    // Click Leads

    await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()

    //- Click Merge Leads

    await page.getByText('Merge Leads').click()

    //- Click From Lead widget

    await page.locator('(//img[@src="/images/fieldlookup.gif"])[1]').click()

    let childWindowPromise = context.waitForEvent('page')

    let childPage = await childWindowPromise

    let childPageUrl = childPage.url()

    console.log(childPageUrl);

    //await childPage.waitForTimeout(3000)

    //- Select the first resulting lead id

    await childPage.locator('(//a[contains(text(),"Testleaf")])[1]').click()

    //await childPage.waitForTimeout(3000)

    await page.bringToFront()

    //- Click To Lead widget

    await page.locator('(//img[@src="/images/fieldlookup.gif"])[2]').click()

        let childWindow2Promise = context.waitForEvent('page')

        let childPage2 = await childWindow2Promise

        await childPage2.waitForTimeout(1000)
 
    //- Select the second resulting lead id
    await childPage2.locator('(//a[contains(text(),"Testleaf")])[2]').click()

    await page.bringToFront()

    //- Click Merge button

    await page.locator('//a[@class="buttonDangerous"]').click()

    //- Accept the alert
    page.on('dialog', async (alert) => {

    let alertType=alert.type()
    console.log(alertType)

    let alertMessage=alert.message()
    console.log(alertMessage)
    alert.accept()
    })

    let pageUrl = page.url()
    console.log(pageUrl);

    //- Assert the title of the page

    expect(pageUrl).toContain('https://leaftaps.com/crmsfa/control/')

})