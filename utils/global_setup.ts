import {chromium} from 'playwright';
import * as fs from 'fs'


async function globalSetup(){
    const browser = await chromium.launch(); 
    const baseURL = process.env.BASE_URL || 'https://admin-test.alpineraceday.com/Default.aspx'; 
    if(!fs.existsSync('auth')) fs.mkdirSync('auth');

    const primaryPage = await browser.newPage();
    await primaryPage.goto(`${baseURL}`);
    await primaryPage.locator('#txtARDUserId').fill('ashibur.rahman@enosisbd.com');
    await primaryPage.locator('#txtARDPSW').fill('ashibur.rahman@enosisbd.com');
    await primaryPage.locator('#cmdLogin').click();

    await primaryPage.waitForURL(`${baseURL}`, {waitUntil: 'domcontentloaded'}); 
    await primaryPage.context().storageState({path: 'auth/ashibur.json'});
    await primaryPage.close();


    const secondaryPage = await browser.newPage();  
    await secondaryPage.goto(`${baseURL}`); 
    await secondaryPage.locator('#txtARDUserId').fill('ariful.alam@enosisbd.com');
    await secondaryPage.locator('#txtARDPSW').fill('ariful.alam@enosisbd.com');
    await secondaryPage.locator('#cmdLogin').click();
    await secondaryPage.waitForURL(`${baseURL}`, {waitUntil: 'domcontentloaded'});
    await secondaryPage.context().storageState({path: 'auth/ariful.json'});
    await secondaryPage.close();
}

export default globalSetup; 


