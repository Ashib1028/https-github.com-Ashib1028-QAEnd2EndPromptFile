import { type Page, type FrameLocator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { normalizeText } from '../utils/helpers.js';

export class ClubAdminPage extends BasePage {

    private frameLocator: FrameLocator;

    constructor(page: Page) {
        super(page);
        this.frameLocator = page
            .frameLocator('#frameBody')
            .frameLocator('#frameAdminBody')
    }
    private adminFrame = this.page
    .frameLocator('#frameBody')
    .frameLocator('#frameAdminBody');

// Duplicates tab lives in adminFrame (2 levels)
    get duplicatesTab() { return this.adminFrame.locator('#tabid2'); }
    private outerFrame = this.page.frameLocator('#frameBody');
    // ───────────────────────── Locators ─────────────────────────

    get peopleTab() { return this.outerFrame.locator('#tabid3'); }
    get personTab() { return this.outerFrame.locator('#tabid1'); }
    // get duplicatesTab() { return this.frameLocator.locator('#tabid2'); }
    get searchInput() { return this.frameLocator.locator('#tags'); }
    get searchSuggestions() { return this.frameLocator.locator('#ui-id-1'); }
    get showButton() { return this.frameLocator.locator('#cmdGo'); }
    get relatedNamesTable() { return this.frameLocator.locator('#tblRelatedNames'); }
    get masterRecord() { return this.frameLocator.locator('#tblRelatedNames tr[style*="#7BBF7C"]'); }
    get mergePersonIdInput() { return this.frameLocator.locator('#txtMergePersonId'); }
    get mergeButton() { return this.frameLocator.locator('#cmdConfirmMerge'); }
    get confirmMergeHeader() { return this.frameLocator.locator('#tdConfirmMergeHeader'); }
    get mergePersonDetails() { return this.frameLocator.locator('#tdMergePerson'); }
    get masterRecordDetails() { return this.frameLocator.locator('#tdMasterRecord'); }
    get confirmYesButton() { return this.frameLocator.locator('#cmdMerge'); }
    get confirmNoButton() { return this.frameLocator.locator('#cmdNoMerge'); }
    get mergeSuggestions() { return this.frameLocator.locator('.ui-autocomplete').last(); }

    // Undo
    get undoCheckbox() { return this.frameLocator.locator('input[name="chkUndo"]').last(); }
    get undoMergeButton() { return this.frameLocator.locator('#cmdUndoMerge'); }
    get confirmUndoHeader() { return this.frameLocator.locator('td:has-text("Confirm Undo Request")'); }
    get confirmUndoYesButton() { return this.frameLocator.locator('#cmdYesUndo'); }

    //MergeID validation
    get validationError() { return this.frameLocator.locator('#tdValidationMsg'); }
    get validationCloseButton() { return this.frameLocator.locator('#cmdCloseError'); }
    get validationErrorDiv() { return this.frameLocator.locator('#divValidationError'); }
    get masterPersonIdInput() { return this.frameLocator.locator('#txtMasterPersonId'); }

    // ───────────────────────── Navigation ─────────────────────────
    
    async goToPeople() {
        await this.peopleTab.click();
    }

    async goToPersonTab() {
        await this.peopleTab.click();
        await this.personTab.waitFor({ state: 'visible' });
        await this.personTab.click();
    }

    async goToDuplicatesTab() {
    await this.duplicatesTab.waitFor({ state: 'visible' });
    await this.duplicatesTab.click();
}

    // ───────────────────────── Search ─────────────────────────

    async searchPerson(name: string) {
        await this.searchInput.click();
        await this.searchInput.fill(name);
        await this.searchSuggestions.waitFor({ state: 'visible' });
    }

    async selectSuggestion(name: string) {
        await this.frameLocator.locator('#ui-id-1 .ui-menu-item')
            .filter({ hasText: name })
            .first()
            .click();
    }

    async clickShow() {
        await this.showButton.click();
        await this.relatedNamesTable.waitFor({ state: 'visible' });
    }

    async searchAndShow(name: string) {
        await this.searchPerson(name);
        await this.selectSuggestion(name);
        await this.clickShow();
    }

    // ───────────────────────── Merge ─────────────────────────

    async searchMergePerson(nameOrId: string) {
        await this.mergePersonIdInput.click();
        await this.mergePersonIdInput.fill(nameOrId);
        await this.mergeSuggestions.waitFor({ state: 'visible' });
    }

    async selectMergeSuggestion(name: string) {
        const suggestion = this.frameLocator.locator('#ui-id-2 .ui-menu-item')
            .filter({ hasText: name })
            .first();
        await suggestion.waitFor({ state: 'visible' });
        await suggestion.click();
    }

    async clickMerge() {
        await this.mergeButton.click();
        await this.confirmMergeHeader.waitFor({ state: 'visible' });
    }

    async confirmMerge() {
        await this.confirmYesButton.click();
    }

    async cancelMerge() {
        await this.confirmNoButton.click();
    }


    // ───────────────────────── Undo ─────────────────────────

    async clickUndoMerge() {
        await this.undoMergeButton.click();
        await this.confirmUndoHeader.waitFor({ state: 'visible' });
    }

    async confirmUndo() {
        await this.confirmUndoYesButton.click();
    }

    async checkUndoForPerson(name: string) {
        const row = this.frameLocator.locator('#tblRelatedNames tr')
            .filter({ hasText: name });
        await row.locator('input[name="chkUndo"]').check();
    }



    // ───────────────────────── MergedID validation ─────────────────────────
    async closeValidationError() {
    await this.validationCloseButton.click();
    await this.page.waitForTimeout(500);
}

async getPageText(): Promise<string> {
    return normalizeText(await this.frameLocator.locator('body').textContent() ?? '');
}


}