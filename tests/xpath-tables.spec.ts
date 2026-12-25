import {test,expect} from '@playwright/test';
import {LabPage} from '../pages/lab.page';

test.describe('XPath Table Tests', () => {
    // labPage.page.getByRole('checkbox', { name: 'Вибрати Авторизація' }).click();


    test('table has five total rows and three labeled columns', async ({ page }) => {
    const labPage = await new LabPage(page).goto();
    const table = await labPage.getTableData();
    const [rows, columns] = table.getRowColumnCount();
    expect(rows).toBe(5);
    expect(columns).toBe(3);
    });

    test('table has correct headers and data', async ({ page }) => {
    const labPage = await new LabPage(page).goto();
    const table = await labPage.getTableData();
    expect(table.headers).toEqual(['Тест↑', 'Статус↕', 'Тривалість↕']);
    expect(table.rows).toEqual([
        ['','Авторизація', 'Passed', '8.4 s'],
        ['','Завантаження файлу', 'Skipped', '0.0 s'],
        ['','Пошук за тегом', 'Passed', '5.7 s'],
        ['','Створення статті', 'Failed', '12.1 s'],
    ]);
    await (await labPage.getHeaderElementByText('Тест↑')).click();

    const sortedTable = await labPage.getTableData();
    expect(sortedTable.headers).toEqual(['Тест↓', 'Статус↕', 'Тривалість↕']);
    expect(sortedTable.rows).toEqual([
        ['','Створення статті', 'Failed', '12.1 s'],
        ['','Пошук за тегом', 'Passed', '5.7 s'],
        ['','Завантаження файлу', 'Skipped', '0.0 s'],
        ['','Авторизація', 'Passed', '8.4 s'],
    ]);

    await (await labPage.getHeaderElementByText('Тест↓')).click();
    const resetTable = await labPage.getTableData();
    expect(resetTable.headers).toEqual(['Тест↑', 'Статус↕', 'Тривалість↕']);
    expect(resetTable.rows).toEqual([
        ['','Авторизація', 'Passed', '8.4 s'],
        ['','Завантаження файлу', 'Skipped', '0.0 s'],
        ['','Пошук за тегом', 'Passed', '5.7 s'],
        ['','Створення статті', 'Failed', '12.1 s'],
    ]);
   });


   test('table checkboxes works', async ({ page }) => {
    const labPage = await new LabPage(page).goto();
    await (await labPage.getRowChecstringTextColumn('Авторизація')).check();
    await (await labPage.getRowCheckboxByTextColumn('Пошук за тегом')).check();
    await (await labPage.getRowCheckboxByTextColumn('Створення статті')).check();
    await (await labPage.getRowCheckboxByTextColumn('Завантаження файлу')).check();
    let counter = await labPage.getSelectedCount();
    expect(counter).toBe('Вибрано: 4');
    await (await labPage.getRowCheckboxByTextColumn('Авторизація')).uncheck();
    await (await labPage.getRowCheckboxByTextColumn('Пошук за тегом')).uncheck();
    await (await labPage.getRowCheckboxByTextColumn('Створення статті')).uncheck();
    await (await labPage.getRowCheckboxByTextColumn('Завантаження файлу')).uncheck();
    counter = await labPage.getSelectedCount();
    expect(counter).toBe('Вибрано: 0');
   });
});
