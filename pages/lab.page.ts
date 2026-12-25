
import { type Locator, type Page } from '@playwright/test';

export class LabPage {
  readonly page: Page;
  readonly header: Locator;
  readonly table: Locator;
  readonly counter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('xpath=//h1');
    this.table = page.locator('xpath=//table');
    this.counter = page.locator("xpath=//*[@data-testid='interactions-selected-count']");
  }

  async goto(): Promise<this> {
    await this.page.goto('/laboratory/interactions');
    return this;
  }

  async getTableData(): Promise<Grid> {
    await this.table.waitFor({ state: 'visible' });
    const headers = (await this.table.locator('xpath=./thead/tr/th/button').allTextContents())
      .map((header) => header.trim())
      .filter(Boolean);
    const rowCount = await this.table.locator('xpath=.//tr').count();
    const rows = await this.table.locator('xpath=./tbody/tr').all();
    const rowContents: string[][] = [];

    for (const row of rows) {
      rowContents.push(await row.locator('xpath=./td').allTextContents());
    }

    return new Grid(headers, rowContents, rowCount);
  }

  async getHeaderElementByText(headerText: string): Promise<Locator> {
    const headerLocator = this.table.locator(
      `xpath=./thead/tr/th/button[contains(normalize-space(.), "${headerText}")]`,
    );
    await headerLocator.waitFor({ state: 'visible' });
    return headerLocator;
  }

  async getRowCheckboxByTextColumn(rowText: string): Promise<Locator> {
    const rowLocator = this.table.locator(
      `xpath=./tbody/tr[contains(normalize-space(.), "${rowText}")]`,
    );
    await rowLocator.waitFor({ state: 'visible' });
    return rowLocator.locator("xpath=.//input[@type='checkbox']");
  }

  async getSelectedCount(): Promise<string> {
    return await this.counter.textContent();
  }
}

export class Grid {
  constructor(
    readonly headers: string[],
    readonly rows: string[][],
    readonly rowCount: number,
  ) {}

  getRowColumnCount(): [number, number] {
    return [this.rowCount, this.headers.length];
  }
}