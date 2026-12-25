
import { type Locator, type Page } from '@playwright/test';

export class LabPage {
  readonly page: Page;
  readonly header: Locator;
  readonly table: Locator;
  readonly counter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('h1');
    this.table = page.locator('table');
    this.counter = page.getByTestId('interactions-selected-count');
  }

  async goto(): Promise<this> {
    await this.page.goto('/laboratory/interactions');
    return this;
  }

  async getTableData(): Promise<Grid> {
    await this.table.waitFor({ state: 'visible' });
    const headers = (await this.table.locator('thead th button').allTextContents())
      .map((header) => header.trim())
      .filter(Boolean);
    const rowCount = await this.table.locator('tr').count();
    const rows = await this.table.locator('tbody tr').all();
    const rowContents: string[][] = [];

    for (const row of rows) {
      rowContents.push(await row.locator('td').allTextContents());
    }

    return new Grid(headers, rowContents, rowCount);
  }

  async getHeaderElementByText(headerText: string): Promise<Locator> {
    const headerLocator = this.table.locator('thead th button', { hasText: headerText });
    await headerLocator.waitFor({ state: 'visible' });
    return headerLocator;
  }

 async getRowCheckboxByTextColumn(rowText: string): Promise<Locator> { 
    const rowLocator = this.table.locator('tbody tr', { hasText: rowText });
    await rowLocator.waitFor({ state: 'visible' });
    const checkboxLocator = rowLocator.locator('input[type="checkbox"]');
    return checkboxLocator;
  }
 async getSelectedCount(): Promise<number> {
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