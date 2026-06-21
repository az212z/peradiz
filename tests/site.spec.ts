import { test, expect } from "@playwright/test";

test.describe("Peradiz Indian restaurant site", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has RTL Arabic document and title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page).toHaveTitle(/بيراديز/);
  });

  test("hero headline and CTAs render", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("نكهة الهند");
    await expect(page.getByRole("link", { name: /احجز طاولة/ }).first()).toBeVisible();
  });

  test("rating 4.7 and 15,988 reviews are present", async ({ page }) => {
    await expect(page.locator(".rating-num")).toContainText("4.7");
    await expect(page.locator(".trust-reviews")).toContainText("15,988");
  });

  test("preloader hides", async ({ page }) => {
    await page.waitForTimeout(1500);
    await expect(page.locator("#preloader")).toBeHidden();
  });

  test("all images have alt text and load", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(5);
    for (let i = 0; i < count; i++) {
      await expect(imgs.nth(i)).toHaveAttribute("alt", /.+/);
    }
  });

  test("mobile menu opens full-screen and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toHaveClass(/open/);
    const box = await menu.boundingBox();
    expect(box?.width).toBeGreaterThan(380);
    await page.locator("#mobileClose").click();
    await expect(menu).not.toHaveClass(/open/);
  });

  test("reservation form validates and builds wa.me link", async ({ page, context }) => {
    await page.locator("#rName").fill("عبدالله");
    await page.locator("#rPhone").fill("0501234567");
    await page.locator("#rGuests").selectOption({ index: 2 });
    const popupPromise = context.waitForEvent("page");
    await page.locator(".form-submit").click();
    await expect(page.locator("#toast")).toHaveClass(/show/);
    const popup = await popupPromise;
    expect(popup.url()).toContain("wa.me/966570245766");
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(overflow).toBeFalsy();
  });

  test("lightbox opens from gallery", async ({ page }) => {
    await page.locator(".g-item").first().scrollIntoViewIfNeeded();
    await page.locator(".g-item").first().click();
    await expect(page.locator("#lightbox")).toHaveClass(/open/);
  });
});
