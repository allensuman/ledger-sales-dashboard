# Ledger sales dashboard

Explore monthly consumer goods sales across 2022, 2023 and 2024. Select a year, filter by minimum units sold and switch between bar and line views. The monthly table provides exact values. Summary cards recalculate for matching months only.

## Run locally

Use Node.js 22 or 24 with npm. Run `npm install`, then `npm run dev`. Open http://localhost:3000/dashboard or the root page. For production run `npm run build` followed by `npm start`. No keys or environment variables are needed.

## Design

Next.js 15 App Router with TypeScript and Tailwind CSS. The dashboard composes small button groups, metric cards and a reusable Recharts chart. The root route shares the dashboard page. Filtering happens locally on 36 monthly records.

## Data

[Beata Faron, FMCG Daily Sales Data (2022–2024), Kaggle](https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024), CC0. The included sample aggregates sum units_sold across all rows by calendar month in FMCG_2022_2024.csv. To regenerate app/months.json run `python aggregate.py path/to/download.zip` from the project root.

## Checks

In 2024 a minimum of 152000 leaves July with 152,320 units. Above 200000 the chart should show an empty state. Reset the threshold to restore all months.
