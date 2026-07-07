const {test,expect} = require('@playwright/test');
const { openLoginPage } = require('../helper/openLoginPage');
//playwright is the browser automation library, 
// while @playwright/test is the complete testing framework built on top of it.
test('EventHub Login',async({page})=>
{
    await openLoginPage(page);
    await expect(
    page.getByPlaceholder('you@email.com')
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Sign In' })
  ).toBeVisible();

});
//Playwright actions usually interact with the browser asynchronously 
//because the browser needs time to load pages, find elements, perform clicks, etc.
//await is a JavaScript keyword used with Promises.
test('Second Case',async({page})=>
{
    await openLoginPage(page);
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
    await expect(
    page.getByRole('heading', { name: 'Sign in to EventHub' })
  ).toBeVisible();


});
//Only this test will run and others will be skipped because of 'Only'

/*test.only('EventHub Login',async({page})=>
{
    await openLoginPage(page);
    await expect(
    page.getByPlaceholder('you@email.com')
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Sign In' })
  ).toBeVisible();

});*/
