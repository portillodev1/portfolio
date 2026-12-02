import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Toda seção nova da Home entra aqui automaticamente (a página inteira é analisada).
for (const colorScheme of ['light', 'dark'] as const) {
  test(`zero violações axe WCAG A/AA no tema ${colorScheme} (BOOT-14)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    const violations = results.violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
    );
    expect(violations).toEqual([]);
  });
}
