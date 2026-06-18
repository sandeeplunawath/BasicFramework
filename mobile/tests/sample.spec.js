describe('Basic sample', function() {
  it('placeholder test', async function() {
    // If this is executed inside the WebdriverIO testrunner, the `browser` object is available.
    if (typeof browser !== 'undefined') {
      await browser.url('https://example.com');
      const title = await browser.getTitle();
      console.log('Title:', title);
    } else {
      // Standalone fallback when the testrunner isn't used
      console.log('No WebdriverIO runner detected. Replace this with your test logic.');
    }
  });
});
