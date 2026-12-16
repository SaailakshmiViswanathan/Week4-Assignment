import {test} from '@playwright/test'

test('Window Handling', async ({page, context}) => {

    page.goto('https://www.leafground.com/window.xhtml')

    await page.getByText('Open', {exact:true}).click()

    let childWindowPromise = context.waitForEvent('page')

    let childPage = await childWindowPromise

    let childPageUrl= childPage.url()
    console.log(childPageUrl);
    
    let childPageTitle = await childPage.title()
    console.log(childPageTitle);

     let pageTitle = await page.title()
    console.log(pageTitle);
    
    await childPage.getByPlaceholder('E-mail Address').fill('abc@gmail.com')

    await childPage.getByRole('textbox', {name:"Message"}).fill('Playwright window handling')

})