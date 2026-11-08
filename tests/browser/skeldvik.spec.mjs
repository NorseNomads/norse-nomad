import { test, expect } from '@playwright/test';

// Explicit UI contracts: do not import the engine or seed storage. These journeys
// must earn every objective and choice through the deployed interface.
const chapters = [
  ['A Place at the Hearth', 'Great Hall', 'Speak to the elder', 'Put food on the common table', 'Sigrid gives you the nearest seat'],
  ['The Roof That Leaks', 'Pinewood', 'Collect timber', 'Give Torsten timber for the roof', 'A dry roof before dusk'],
  ['The Empty Nets', 'North Shore', 'Cast the nets', 'Send fish to the hungry families', 'The children eat'],
  ['What the Storm Exposed', 'Stone Ridge', 'Work the quarry', 'Repair the harbor wall', 'The wall stands again'],
  ['Three Strokes in Stone', 'The Standing Stone', 'Inspect the carved stone', 'Tell the village about the mark', 'People gather around the carving'],
  ['The Unmarked Chart', 'North Shore', 'Study a weathered sea chart', 'Post a watch along the shoreline', 'Two villagers take the first watch'],
];

for (const ending of [
  ['welcome', 'Bring the stranger into the hall', 'Then I must tell you what is under the mound'],
  ['guard', 'Let her stay at the harbor under watch', 'a second set of footprints'],
]) {
  test(`seven days, reload persistence, and ${ending[0]} harbor ending`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/viking-world');
    await page.getByLabel('What will they call you?').fill('Week Test');
    await page.getByRole('button', { name: /Begin your story/ }).click();
    const story = page.getByRole('region', { name: 'The first seven days story', exact: true });
    const actions = page.getByRole('complementary', { name: 'Village actions' });
    for (let i = 0; i < 7; i++) {
      const day = i + 1;
      const [title, site, action, choice, result] = chapters[i] || [
        'The Ship Without a Banner', 'Great Hall', 'Speak to the elder', ending[1], ending[2],
      ];
      await expect(story.getByRole('heading', { name: title, exact: true })).toBeVisible();
      if (day === 4) {
        await expect(page.getByRole('region', { name: 'Village event' })).toContainText('A gale over the fjord');
        await page.getByRole('button', { name: /Save the nets/ }).click();
      }
      await story.getByRole('button', { name: `Go to ${site} ↓`, exact: true }).click();
      await actions.getByRole('button', { name: action, exact: true }).click();
      // Completed objectives must not be silently skipped when ending the day.
      await actions.getByRole('button', { name: /End the day/ }).click();
      await expect(story.getByRole('heading', { name: title, exact: true })).toBeVisible();
      await story.getByRole('button', { name: choice, exact: false }).click();
      await expect(story).toContainText(`${day} of 7 choices made`);
      await expect(story.getByRole('status')).toContainText(result);
      await expect(page.locator('.vw-journal')).toContainText(result);
      if (day === 3 || day === 7) {
        const resources = await page.locator('.vw-resources').innerText();
        await page.reload();
        await expect(story).toContainText(`${day} of 7 choices made`);
        await expect(story.getByRole('status')).toContainText(result);
        await expect(page.locator('.vw-journal')).toContainText(result);
        await expect.poll(() => page.locator('.vw-resources').innerText()).toBe(resources);
      }
      await actions.getByRole('button', { name: /End the day/ }).click();
    }
    const epilogue = page.getByRole('region', { name: 'First seven days epilogue' });
    await expect(epilogue).toContainText('7 of 7 choices made');
    await expect(epilogue).toContainText(ending[2]);
    await expect(page.locator('.vw-day')).toContainText('Day 8');
    await expect(page.locator('.vw-honours')).toContainText('Seven Stories Told');
    await page.reload();
    await expect(epilogue).toContainText(ending[2]);
    expect(errors).toEqual([]);
  });
}
