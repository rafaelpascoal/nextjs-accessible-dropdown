import { test, expect } from "@playwright/test"

// Test the accessible dropdown menu
test.describe("Accessible Dropdown", () => {

    // Profile page
    test("should navigate to Profile page", async ({ page }) => {
        await page.goto("/")
        await page.getByRole("button", { name: "Menu" }).click()
        await page.getByRole("menuitem", { name: "Profile" }).click()
        await expect(page).toHaveURL(/\/profile$/)
        await page.getByRole("button", { name: "Back" }).click()
        await expect(page).toHaveURL(/\/$/)
    })

    // Security page
    test("should navigate to Security page", async ({ page }) => {
        await page.goto("/")
        await page.getByRole("button", { name: "Menu" }).click()
        await page.getByRole("menuitem", { name: "Settings" }).click()
        await page.getByRole("menuitem", { name: "Security" }).click()
        await expect(page).toHaveURL(/\/settings\/security$/)
        await page.getByRole("button", { name: "Back" }).click()
        await expect(page).toHaveURL(/\/$/)
    })

    // Notifications page
    test("should navigate to Notifications page", async ({ page }) => {
        await page.goto("/")
        await page.getByRole("button", { name: "Menu" }).click()
        await page.getByRole("menuitem", { name: "Settings" }).click()
        await page.getByRole("menuitem", { name: "Notifications" }).click()
        await expect(page).toHaveURL(/\/settings\/notifications$/)
        await page.getByRole("button", { name: "Back" }).click()
        await expect(page).toHaveURL(/\/$/)
    })

    // Logout page
    test("should navigate to Logout page", async ({ page }) => {
        await page.goto("/")
        await page.getByRole("button", { name: "Menu" }).click()
        await page.getByRole("menuitem", { name: "Logout" }).click()
        await expect(page).toHaveURL(/\/logout$/)
        await page.getByRole("button", { name: "Back" }).click()
        await expect(page).toHaveURL(/\/$/)
    })
})