import {test as base, expect} from '@playwright/test';

export const test = base.extend({

    context: async ({browser}, use) => {
        const context = await browser.newContext({viewport:null});
        await use(context);
    },

    page: async ({context}, use) => {
        const page = await context.newPage();
        await page.addInitScript(() => { document.body.style.zoom = '0.75'; });
        await use(page);
    }
});

export {expect};