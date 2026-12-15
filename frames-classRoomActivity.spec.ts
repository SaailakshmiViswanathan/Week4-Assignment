import {expect, test} from '@playwright/test'

test ('Frames', async ({page}) => {

    //Navigate to the URL- https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm

    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')

    //Handle the Confirm Alert by clicking either "OK" or "Cancel"
    page.on('dialog', async (alert) => {
        await alert.accept()
    })

    //Switch to the iFrame containing the "Try it" button
    let frame = page.frameLocator('#iframeResult')

    await frame.locator('//button[text()="Try it"]').click()

    //Verify that the appropriate message is displayed on the webpage "You pressed OK!"

    let text= await frame.locator('#demo').innerText()
    console.log(text)

})