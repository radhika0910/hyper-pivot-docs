# pivotloom & hyper-pivot docs

Documentation site for two React pivot table packages by code_radds, with a live demo of each:

| Package | What it is | npm |
| --- | --- | --- |
| **pivotloom** | Pivot table that runs entirely in the browser. 100,000+ records, drag and drop, no MUI, fully themeable. | [`pivotloom`](https://www.npmjs.com/package/pivotloom) |
| **hyper-pivot** | The original MUI-based pivot grid, with an optional server-side `dataSource`. | [`hyper-pivot`](https://www.npmjs.com/package/hyper-pivot) |

The site opens on **Which package?**, a side-by-side comparison with a short guide on when to use which. A switch in the sidebar moves between the two packages. Each has its own Interactive Demo, Installation, Customization and API Reference.

Live site: https://hyper-pivot-docs.vercel.app

## Which one should I use?

- **pivotloom**: the records can be loaded in the browser, you want it instant, or you do not use MUI.
- **hyper-pivot**: the aggregation has to stay on your server, or you need Excel export or pagination in an MUI app.

## Links

The page address follows the sidebar, so you can link straight to a page:

- `/#/compare`
- `/#/pivotloom/demo`, `/#/pivotloom/installation`, `/#/pivotloom/customize`, `/#/pivotloom/api`
- `/#/hyper-pivot/demo`, `/#/hyper-pivot/installation`, `/#/hyper-pivot/customize`, `/#/hyper-pivot/api`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds to dist/
npm run preview
```

## Layout

```
src/
├── App.tsx         Shell: sidebar, package switch, hyper-pivot pages
├── Compare.tsx     "Which package?" page
├── LoomDocs.tsx    pivotloom pages: demo, install, customize, API
├── loomData.ts     Seeded sample data for the pivotloom demo (up to 500,000 records)
├── ui.tsx          Shared code block and card
├── propData.ts     hyper-pivot props table
└── main.tsx        Theme and entry point
```

## Stack

React 18, TypeScript, Vite, Material-UI (for this site only; pivotloom itself does not need it).

## License

MIT
