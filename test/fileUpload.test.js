const assert = require('assert');
const path = require('path');

describe('File Upload Test', () => {
    it('seleniun using webdriverio', async () => {
        // Navigate to main website
        await browser.url('https://the-internet.herokuapp.com/');

        // Click on "File Upload"
        const fileUploadLink = await $('=File Upload');
        await fileUploadLink.click();

        // Upload a test file
        const filePath = path.join(__dirname, 'testfile.txt');
        const remoteFilePath = await browser.uploadFile(filePath);
        const fileInput = await $('#file-upload');
        await fileInput.setValue(remoteFilePath);

        const uploadButton = await $('#file-submit');
        await uploadButton.click();

        // Go back to main page
        await browser.back();

        // Verify URL
        const currentUrl = await browser.getUrl();
        assert.strictEqual(currentUrl, 'https://the-internet.herokuapp.com/upload');
    });
});
