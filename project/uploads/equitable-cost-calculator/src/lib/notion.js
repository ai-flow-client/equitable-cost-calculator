import { Client } from '@notionhq/client';

let notionClient = null;

export function getNotionClient() {
  if (notionClient) return notionClient;
  if (!process.env.NOTION_API_KEY) {
    throw new Error('NOTION_API_KEY is not configured');
  }
  notionClient = new Client({ auth: process.env.NOTION_API_KEY });
  return notionClient;
}

/**
 * Fetch all rows from the Cost of Living Insights Database.
 * Returns flattened, typed records ready to use in the UI.
 */
export async function fetchInsightsData() {
  const notion = getNotionClient();
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!databaseId) throw new Error('NOTION_DATABASE_ID is not configured');

  const allRows = [];
  let cursor = undefined;

  do {
    const response = await notion.databases.query({
      database_id: databaseId,
      start_cursor: cursor,
      page_size: 100,
    });
    allRows.push(...response.results);
    cursor = response.has_more ? response.next_cursor : undefined;
  } while (cursor);

  return allRows.map((row) => {
    const props = row.properties;
    const getTitle = (p) => p?.title?.[0]?.plain_text ?? '';
    const getNumber = (p) => p?.number ?? null;
    const getSelect = (p) => p?.select?.name ?? null;
    const getRich = (p) => p?.rich_text?.[0]?.plain_text ?? '';
    const getDate = (p) => p?.date?.start ?? null;

    return {
      id: row.id,
      location: getTitle(props['Location']),
      state: getSelect(props['State']),
      familyType: getSelect(props['Family Type']),
      annualLivingWage: getNumber(props['Annual Living Wage']),
      annualHousingCost: getNumber(props['Annual Housing Cost']),
      annualFoodCost: getNumber(props['Annual Food Cost']),
      annualChildcareCost: getNumber(props['Annual Childcare Cost']),
      annualHealthcareCost: getNumber(props['Annual Healthcare Cost']),
      annualTransportationCost: getNumber(props['Annual Transportation Cost']),
      annualTaxBurden: getNumber(props['Annual Tax Burden']),
      childcarePctIncome: getNumber(props['Childcare % of Income']),
      adultsWithMedicalDebtPct: getNumber(props['Adults With Medical Debt %']),
      medianHouseholdIncome: getNumber(props['Median Household Income']),
      affordabilityGap: getNumber(props['Affordability Gap']),
      dataSource: getSelect(props['Data Source']),
      dataYear: getNumber(props['Data Year']),
      notes: getRich(props['Notes']),
      lastUpdated: getDate(props['Last Updated']),
    };
  });
}

/**
 * Save a calculation snapshot to Notion. Useful for tracking
 * which configurations users care about most. Optional — only
 * called if NOTION_SNAPSHOT_DATABASE_ID is configured.
 */
export async function saveCalculationSnapshot(payload) {
  const snapshotDbId = process.env.NOTION_SNAPSHOT_DATABASE_ID;
  if (!snapshotDbId) return null;

  const notion = getNotionClient();
  const { stateKey, adults, kidsCount, kidsAges, grossIncomeNeeded, monthlyTotal, audience } = payload;

  try {
    const result = await notion.pages.create({
      parent: { database_id: snapshotDbId },
      properties: {
        'Name': { title: [{ text: { content: `${stateKey} · ${adults}A + ${kidsCount}K · ${audience || 'Anonymous'}` } }] },
        'State': { rich_text: [{ text: { content: stateKey } }] },
        'Adults': { number: adults },
        'Kids Count': { number: kidsCount },
        'Kids Ages': { rich_text: [{ text: { content: kidsAges.join(', ') } }] },
        'Gross Income Needed': { number: grossIncomeNeeded },
        'Monthly Total': { number: monthlyTotal },
        'Audience': { select: { name: audience || 'Anonymous' } },
        'Created': { date: { start: new Date().toISOString() } },
      },
    });
    return result.id;
  } catch (err) {
    console.error('Failed to save snapshot:', err.message);
    return null;
  }
}
