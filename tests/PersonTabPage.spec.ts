import { test, expect } from '@playwright/test';
import { NavigationPage } from '../classes/NavigationPage';
import { ClubAdminPage } from '../classes/ClubAdminPage';
import { normalizeText } from '../utils/helpers';
test.describe.configure({ mode: 'parallel' }); 


const Master_FIRST_NAME = 'Ashibur';
const Master_LAST_NAME = 'Rahman';
const MERGE_FIRST_NAME = 'Tashia';
const MERGE_LAST_NAME = 'Huberty';

test.afterEach(async ({ page }) => {
    await page.goto('', {timeout:60*1000});
});

async function navigateToPersonTab(page: any) {
    const nav = new NavigationPage(page);
    const clubAdmin = new ClubAdminPage(page);

    await page.goto('');

    const frameNavPromise = page.waitForEvent('framenavigated', (frame: any) =>
        frame.url().includes('ClubHome.aspx')
    );
    await nav.goToClubAdmin();
    await frameNavPromise;

    await clubAdmin.goToPeople();
    await clubAdmin.searchInput.waitFor({ state: 'visible' });

    return clubAdmin;
}

// ── TC01 ──────────────────────────────────────────────────────────────────────
test('TC01 - Typing in search name shows autocomplete suggestions', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchPerson(Master_FIRST_NAME);

    await expect(clubAdmin.searchSuggestions).toBeVisible();
    await expect(
        clubAdmin.searchSuggestions.locator('.ui-menu-item')
            .filter({ hasText: Master_FIRST_NAME + ' ' + Master_LAST_NAME })
            .first()
    ).toBeVisible({timeout:60*1000});
});

// ── TC02 ──────────────────────────────────────────────────────────────────────
test('TC02 - Selecting suggestion and clicking Show loads person details', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchAndShow(Master_FIRST_NAME + ' ' + Master_LAST_NAME);

    // Related Names table is visible
    await expect(clubAdmin.relatedNamesTable).toBeVisible();

    // Master record is highlighted green
    await expect(clubAdmin.masterRecord).toBeVisible();

    // Master record contains searched person's name
    const masterText = await clubAdmin.masterRecord.innerText();
    expect(masterText).toContain('Rahman');

    // Merge Person Id input is visible
    await expect(clubAdmin.mergePersonIdInput).toBeVisible();
});

// ── TC03 ──────────────────────────────────────────────────────────────────────
test('TC03 - Merge flow shows confirmation dialog with both names', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    // Load master record first
    await clubAdmin.searchAndShow(Master_FIRST_NAME + ' ' + Master_LAST_NAME);

    // Search for person to merge
    await clubAdmin.searchMergePerson(MERGE_FIRST_NAME);
    await clubAdmin.selectMergeSuggestion(MERGE_FIRST_NAME + ' ' + MERGE_LAST_NAME); 

    

    // Click Merge
    await clubAdmin.clickMerge();
    await clubAdmin.mergePersonDetails.waitFor({ state: 'visible' });
    await clubAdmin.masterRecordDetails.waitFor({ state: 'visible' });

    // Confirmation header visible
    await expect(clubAdmin.confirmMergeHeader).toBeVisible();
    await expect(clubAdmin.confirmMergeHeader).toContainText('Confirm Merge Request');
    await page.waitForTimeout(3000); 
    // Both names appear in confirmation
    const mergePersonText = normalizeText(await clubAdmin.mergePersonDetails.textContent({timeout:3000}));
    expect(mergePersonText).toContain(MERGE_FIRST_NAME);
    const masterRecordText = normalizeText(await clubAdmin.masterRecordDetails.textContent());

    expect(mergePersonText).toContain(MERGE_FIRST_NAME);
    expect(masterRecordText).toContain(Master_LAST_NAME);

    await clubAdmin.cancelMerge();
});

// ── TC04 ──────────────────────────────────────────────────────────────────────
test('TC04 - Confirming merge and undoing it restores original state', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    // Load master record
    await clubAdmin.searchAndShow(Master_FIRST_NAME + ' ' + Master_LAST_NAME);

    // Search for person to merge
    await clubAdmin.searchMergePerson(MERGE_FIRST_NAME);
    await clubAdmin.selectMergeSuggestion(MERGE_FIRST_NAME + ' ' + MERGE_LAST_NAME);

    // Confirm merge
    await clubAdmin.clickMerge();
    await clubAdmin.mergePersonDetails.waitFor({ state: 'visible' });
    await clubAdmin.masterRecordDetails.waitFor({ state: 'visible' });
    await clubAdmin.confirmMerge();

    await page.waitForEvent('framenavigated', frame =>
        frame.url().includes('PersonDetail.aspx')
    );

    // ── Verify merge succeeded ──
    await clubAdmin.relatedNamesTable.waitFor({ state: 'visible' });
    const afterMergeText = await clubAdmin.relatedNamesTable.innerText();
    expect(afterMergeText).toContain(MERGE_FIRST_NAME);

    await expect(clubAdmin.masterRecord).toBeVisible();
    const masterText = await clubAdmin.masterRecord.innerText();
    expect(masterText).toContain(Master_FIRST_NAME);
    expect(masterText).toContain(Master_LAST_NAME);

    // ── Undo merge ──
    await clubAdmin.checkUndoForPerson(MERGE_FIRST_NAME);
    await clubAdmin.clickUndoMerge();
    await clubAdmin.confirmUndoHeader.waitFor({ state: 'visible' });
    await clubAdmin.confirmUndo();

    await page.waitForEvent('framenavigated', frame =>
        frame.url().includes('PersonDetail.aspx')
    );

    // ── Verify undo succeeded ──
    await clubAdmin.relatedNamesTable.waitFor({ state: 'visible' });
    const afterUndoText = await clubAdmin.relatedNamesTable.innerText();
    expect(afterUndoText).not.toContain(MERGE_FIRST_NAME);
});


// ── TC06 ──────────────────────────────────────────────────────────────────────
test('TC06 - Merging person into themselves shows validation error', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchAndShow(Master_FIRST_NAME + ' ' + Master_LAST_NAME);

    // Get the master person ID
    const masterPersonId = await clubAdmin.masterPersonIdInput.inputValue();

    // Enter the same ID in the merge field
    await clubAdmin.mergePersonIdInput.click();
    await clubAdmin.mergePersonIdInput.fill(masterPersonId);
    await clubAdmin.mergeButton.click();

    // Validation error should appear with self-merge message
    await expect(clubAdmin.validationError).toContainText('You cannot merge a person into themselves');
    const errorText = normalizeText(await clubAdmin.validationError.textContent());
    expect(errorText).toContain('You cannot merge a person into themselves.');
    expect(errorText).toContain('Please select a different person to merge.');
    await clubAdmin.closeValidationError();
    await expect(clubAdmin.validationErrorDiv).toHaveCSS('top', '-9995px');
});

// ── TC07 ──────────────────────────────────────────────────────────────────────
test('TC07 - Invalid input in Merge Person Id shows validation error', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchAndShow(Master_FIRST_NAME + ' ' + Master_LAST_NAME);

    // Test empty input
    await clubAdmin.mergePersonIdInput.click();
    await clubAdmin.mergePersonIdInput.fill('');
    await clubAdmin.mergeButton.click();


    // Wait until the actual error message appears (not the placeholder)
    await expect(clubAdmin.validationError).toContainText('Invalid input');
    let errorText = normalizeText(await clubAdmin.validationError.textContent());
    expect(errorText).toContain('Invalid input. Please select a valid person from the dropdown or enter a numeric Person Id.');
    await clubAdmin.closeValidationError();
    await expect(clubAdmin.validationErrorDiv).toHaveCSS('top', '-9995px');

    // Test alphanumeric input
    await clubAdmin.mergePersonIdInput.fill('abc123');
    await clubAdmin.mergeButton.click();


    errorText = normalizeText(await clubAdmin.validationError.textContent());
    console.log('Actual error text:', JSON.stringify(errorText)); // Debug log to see the actual error text
    expect(errorText).toContain('Invalid input. Please select a valid person from the dropdown or enter a numeric Person Id.');
    await clubAdmin.closeValidationError();
    await expect(clubAdmin.validationErrorDiv).toHaveCSS('top', '-9995px');

    // Test non-existent ID
    await clubAdmin.mergePersonIdInput.fill('12312');
    await clubAdmin.mergeButton.click();


    await expect(clubAdmin.validationError).toContainText('does not exist');
    errorText = normalizeText(await clubAdmin.validationError.textContent());
    expect(errorText).toContain('does not exist.');
    expect(errorText).toContain('Please enter a valid Person Id.');
    await clubAdmin.closeValidationError();
    await expect(clubAdmin.validationErrorDiv).toHaveCSS('top', '-9995px');
});



// ── TC08 - TC12: Search Name Validation 

test('TC08 - Suggestion dropdown disappears when typing continues (Bug 14A)', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    // Type partial name — suggestions should appear
    await clubAdmin.searchPerson(Master_FIRST_NAME);
    await expect(clubAdmin.searchSuggestions).toBeVisible();

    // Continue typing — suggestions should stay visible (BUG: they disappear)
    await clubAdmin.searchInput.type(' r');
    await expect(clubAdmin.searchSuggestions).toBeVisible();

    await clubAdmin.searchInput.type('ahman');
    await expect(clubAdmin.searchSuggestions).toBeVisible();
});

test('TC09 - Suggestion dropdown does not appear for pasted input (Bug 14B)', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchInput.click();

    // Paste directly instead of typing
    await clubAdmin.searchInput.fill(Master_FIRST_NAME + ' ' + Master_LAST_NAME);
    await page.keyboard.press('Control+a');
    await page.keyboard.press('Control+c');
    await clubAdmin.searchInput.fill('');
    await page.keyboard.press('Control+v');

    // Suggestions should appear (BUG: they don't)
    await expect(clubAdmin.searchSuggestions).toBeVisible();
});

test('TC10 - Suggestion dropdown does not appear for input with leading space (Bug 14C)', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchInput.click();

    // Type with leading space
    await clubAdmin.searchInput.fill(' ' + Master_FIRST_NAME);

    // Suggestions should appear after trimming (BUG: they don't)
    await expect(clubAdmin.searchSuggestions).toBeVisible();
});

test('TC11 - Valid ID typed without selecting from dropdown shows no results (Bug 14D)', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    // Type a valid ID but do NOT select from suggestions
    await clubAdmin.searchInput.click();
    await clubAdmin.searchInput.fill('103108');

    // Wait for suggestions to appear then ignore them
    await clubAdmin.searchSuggestions.waitFor({ state: 'visible' });

    // Click Show without selecting from dropdown
    await clubAdmin.showButton.click();

    // Should show results (BUG: shows nothing)
    await expect(clubAdmin.relatedNamesTable).toBeVisible();
    const tableText = normalizeText(await clubAdmin.relatedNamesTable.innerText());
    expect(tableText).toContain('DeGrotte');
});

test('TC12 - Non-existent ID shows no feedback message (Bug 14E)', async ({ page }) => {
    const clubAdmin = await navigateToPersonTab(page);

    await clubAdmin.searchInput.click();
    await clubAdmin.searchInput.fill('999999');
    await clubAdmin.showButton.click();

    // Should show a clear error message (BUG: page just refreshes silently)
    // Check that some feedback is given to the user
    const pageContent = await clubAdmin.getPageText();
    // console.log('Page content:', JSON.stringify(pageContent));
    expect(pageContent).toContain('Error Message Here');
});


async function navigateToClubPeople(page: any) {
    const nav = new NavigationPage(page);
    const clubAdmin = new ClubAdminPage(page);

    await page.goto('');

    const frameNavPromise = page.waitForEvent('framenavigated', (frame: any) =>
        frame.url().includes('ClubHome.aspx')
    );
    await nav.goToClubAdmin();
    await frameNavPromise;

    await clubAdmin.goToPeople();

    return clubAdmin;
}

test('TC13 - Duplicate is functional', async ({ page }) => {
    const clubAdmin = await navigateToClubPeople(page); // ← different helper
    await clubAdmin.goToDuplicatesTab();
    await page.waitForTimeout(30000); 
    // add assertion
});

test('debug - print all frames', async ({ page }) => {
    const nav = new NavigationPage(page);
    await page.goto('');
    
    const frameNavPromise = page.waitForEvent('framenavigated', (frame: any) =>
        frame.url().includes('ClubHome.aspx')
    );
    await nav.goToClubAdmin();
    await frameNavPromise;

    // Print all frames and their URLs
    page.frames().forEach(frame => {
        console.log('Frame name:', frame.name(), '| URL:', frame.url());
    });
});