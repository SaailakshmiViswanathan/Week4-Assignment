import {expect, test} from '@playwright/test'
import { log } from 'node:console'

test('Handling Frames', async ({page}) => {

    //- Navigate to https://leafground.com/frame.xhtml

    await page.goto('https://leafground.com/frame.xhtml')

    //- Interact with the Click Me button inside frame

    let innerFrame = page.frameLocator('//iframe[@src="default.xhtml"]')

    //- Assert the text changed after clicking the button

    await innerFrame.locator('#Click').click()

    let afterClick = await innerFrame.locator('#Click').innerText()

    await expect(innerFrame.locator('#Click')).toHaveText('Hurray! You Clicked Me.')

    console.log(afterClick);

    //- Get the total count of frames present in the page

    let allFrames = page.frames()
    let frameCount = allFrames.length
    console.log(frameCount);

    //- Interact with the Click Me button present inside the nested frames

    await page.frameLocator('//iframe[@src="page.xhtml"]').frameLocator('#frame2').locator('#Click').click()
    
    let nestedFrameAfterClick = await page.frameLocator('//iframe[@src="page.xhtml"]').frameLocator('#frame2').locator('#Click').innerText()

    //- Assert the text changed after clicking the button
    await expect(page.frameLocator('//iframe[@src="page.xhtml"]').frameLocator('#frame2').locator('#Click')).toContainText('Hurray! You Clicked Me.')

    console.log(nestedFrameAfterClick);


})