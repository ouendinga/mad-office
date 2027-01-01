// Humo de la portada en móvil (360 px) y en escritorio: carga, sin errores de consola, sin scroll horizontal
// y se puede llegar al formulario. No registra a nadie.
const { test, expect } = require('@playwright/test');

const TAMANOS = { movil: { width: 360, height: 740 }, escritorio: { width: 1280, height: 800 } };

for (const [nombre, viewport] of Object.entries(TAMANOS)) {
  test(`la portada se puede usar en ${nombre}`, async ({ page }) => {
    const errores = [];
    page.on('pageerror', e => errores.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    await page.setViewportSize(viewport);
    await page.goto('/');
    await expect(page.getByText('La oficina donde tu personaje vive solo')).toBeVisible();
    await page.getByRole('button', { name: 'Crear cuenta' }).first().click();
    await expect(page.getByPlaceholder('tu@email.com')).toBeVisible();
    await expect(page.getByPlaceholder('Tu nombre')).toBeVisible();
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(sobra, 'scroll horizontal').toBeLessThanOrEqual(0);
    expect(errores).toEqual([]);
  });
}
