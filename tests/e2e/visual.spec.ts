/** Capturas para revisar el diseño → test-results/capturas. Uso: npm run test:visual */
import { test } from '@playwright/test';

for (const [width, height] of [[1920, 1080], [1366, 768], [1024, 768], [768, 1024], [390, 844], [360, 740]] as const) {
  test(`capturas ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('', { waitUntil: 'networkidle' });
    await page.screenshot({ path: `test-results/capturas/${width}-portada.jpg`, type: 'jpeg', quality: 80 });
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: `test-results/capturas/${width}-completa.jpg`, type: 'jpeg', quality: 75, fullPage: true });
    if (width !== 1366) return;
    for (const [name, path] of [['en', 'en/'], ['legal', 'legal/'], ['404', 'no-existe/']] as const) {
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.screenshot({ path: `test-results/capturas/${name}.jpg`, type: 'jpeg', quality: 75 });
    }
  });
}
