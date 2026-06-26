import { type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class NavigationPage extends BasePage {

    readonly hamburgerMenu = this.page.locator('#imgMenu');
    readonly raceAdminLink = this.page.locator('a[href="Admin/Race/RaceHome.aspx"]');
    readonly clubAdminLink = this.page.locator('a[href="Admin/Club/ClubHome.aspx"]');;

    constructor(page: Page) {
        super(page);
        this.hamburgerMenu = page.locator('#imgMenu');
        this.raceAdminLink = page.locator('a[href="Admin/Race/RaceHome.aspx"]');
        this.clubAdminLink = page.locator('a[href="Admin/Club/ClubHome.aspx"]');
    }

    async goToRaceAdmin() {
        await this.hamburgerMenu.click();
        await this.raceAdminLink.click();
    }

    async goToClubAdmin() {
        await this.page.waitForLoadState('networkidle'); 
        await this.hamburgerMenu.waitFor({ state: 'visible' });
        await this.hamburgerMenu.scrollIntoViewIfNeeded(); 
        await this.hamburgerMenu.click();
        await this.clubAdminLink.click();
        await this.page.waitForTimeout(500);
    }
}