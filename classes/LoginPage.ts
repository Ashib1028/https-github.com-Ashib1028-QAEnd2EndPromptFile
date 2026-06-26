import { type Page} from '@playwright/test';
import { BasePage } from './BasePage.js';    

export class LoginPage extends BasePage {

    readonly usernameInput = this.page.locator('#txtARDUserId');
    readonly passwordInput = this.page.locator('#txtARDPSW');
    readonly loginButton = this.page.locator('#cmdLogin');      
    readonly errorMessage = this.page.locator('#tdLoginMsg');

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('#txtARDUserId');
        this.passwordInput = page.locator('#txtARDPSW');
        this.loginButton = page.locator('#cmdLogin');   
        this.errorMessage = page.locator('#tdLoginMsg');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
