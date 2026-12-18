import {
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { PivotGrid } from "pivotloom";
import "pivotloom/styles.css";
import React, { useMemo, useState } from "react";
import { fields, makeSales } from "./loomData";
import { Block, Code } from "./ui";

const SIZES = [1_000, 100_000, 500_000];

const Demo: React.FC<{ mode: "dark" | "light" }> = ({ mode }) => {
  const [size, setSize] = useState(100_000);
  const data = useMemo(() => makeSales(size), [size]);
  return (
    <Paper
      elevation={0}
      sx={{ height: 700, overflow: "hidden", display: "flex", flexDirection: "column", animation: "slideUp 0.5s ease-out 0.2s both" }}
    >
      <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider", display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
        <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: "monospace" }}>
          pivotloom · {size.toLocaleString()} records · all in your browser
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <ToggleButtonGroup size="small" exclusive value={size} onChange={(_, v) => v && setSize(v)}>
          {SIZES.map((s) => (
            <ToggleButton key={s} value={s} sx={{ px: 1.5, py: 0.25 }}>
              {s.toLocaleString()}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
      <Box sx={{ flexGrow: 1, minHeight: 0, p: 1 }}>
        <PivotGrid
          key={size}
          data={data}
          fields={fields}
          theme={mode}
          height="100%"
          defaultConfig={{ rows: ["region", "country", "city"], columns: ["category"], values: ["revenue"] }}
          defaultExpansion={{ rows: { depth: 1 } }}
        />
      </Box>
    </Paper>
  );
};

const props: [string, string, string][] = [
  ["data", "", "The records"],
  ["fields", "from the data", "Names, types, order and formats"],
  ["defaultConfig / config + onConfigChange", "empty", "Rows, columns, values, filters and sorting"],
  ["defaultExpansion / expansion + onExpansionChange", "all closed", "Open groups. { rows: { depth: 1 } } opens the first level"],
  ["totals", "{ row: 'bottom', column: 'end', columnGroups: true }", "Where totals go. false hides one"],
  ["aggregators", "", "Extra aggregators made with defineAggregator"],
  ["panel", "'right'", "'left', 'top' or false"],
  ["zones", "all four", "Which drop zones to show"],
  ["rowLayout", "'tree'", "'columns' gives each row level its own column"],
  ["stickyGroups", "true", "Keeps the groups you are inside of in view"],
  ["density, rowHeight", "'standard'", "Also 'compact' and 'comfortable'"],
  ["columnWidth, rowHeaderWidth", "124, 260", "Start widths. Users can drag the edges"],
  ["height", "600", "Any CSS height"],
  ["locale", "the browser's", "For numbers"],
  ["csvFileName", "'pivot.csv'", "false hides the export button"],
  ["theme", "'light'", "'light', 'dark' or 'auto'"],
  ["tokens", "", "Colours, type and corners, as CSS variables (--pl-accent, …)"],
  ["classNames", "", "Your class on any part"],
  ["slots", "", "cell, rowHeader, columnHeader, empty, toolbar, toolbarActions"],
  ["icons, labels, renderChip", "", "Replace icons, translate text, redraw chips"],
  ["getCellProps", "", "Per-cell props, for conditional formatting"],
  ["onCellClick", "", "Receives the cell, with rowPath and getRecords()"],
];

export const LoomDocs: React.FC<{ section: string; mode: "dark" | "light" }> = ({ section, mode }) => (
  <>
    {section === "demo" && <Demo mode={mode} />}

    {section === "installation" && (
      <Box>
        <Block title="1 · Install">
          <Code>npm install pivotloom</Code>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Needs React 18 or 19. No MUI, no Emotion.
          </Typography>
        </Block>
        <Block title="2 · Quick start" delay={0.3}>
          <Code color="#E2E8F0">{`import { PivotGrid } from 'pivotloom';
import 'pivotloom/styles.css';

const sales = [
  { region: 'Asia', country: 'India', year: 2024, revenue: 4500 },
  { region: 'Asia', country: 'Japan', year: 2025, revenue: 6700 },
  { region: 'Europe', country: 'France', year: 2024, revenue: 3100 },
];

export function Report() {
  return (
    <PivotGrid
      data={sales}
      defaultConfig={{
        rows: ['region', 'country'],
        columns: ['year'],
        values: ['revenue'],
      }}
      height={600}
    />
  );
}`}</Code>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Define <code>data</code> and <code>fields</code> outside the component, or wrap them in <code>useMemo</code>. A new array counts as new data.
          </Typography>
        </Block>
        <Block title="3 · Without React" text="pivotloom/core is the engine alone. It also runs in Node, in a worker or with another framework." delay={0.45}>
          <Code color="#E2E8F0">{`import { createConfig, PivotEngine } from 'pivotloom/core';

const engine = new PivotEngine({ data: sales });
const result = engine.query(createConfig({ rows: ['region'], values: ['revenue'] }));
result.getValue(result.rows.find(['Asia']), 0, 0); // 11200`}</Code>
        </Block>
      </Box>
    )}

    {section === "customize" && (
      <Box>
        <Block title="🎨 Tokens" text="Colours, type and corners. They are CSS variables, so --pl-accent in a stylesheet works too.">
          <Code color="#E2E8F0">{`<PivotGrid
  data={sales}
  theme="dark"               // 'light' | 'dark' | 'auto'
  tokens={{ accent: '#f5d90a', radius: '12px' }}
  density="compact"          // 'compact' | 'standard' | 'comfortable'
/>`}</Code>
        </Block>
        <Block title="🏷️ Class names" text="Go on any part. Every built-in rule has the weight of one class, so yours wins if it loads later." delay={0.3}>
          <Code color="#E2E8F0">{`<PivotGrid data={sales} classNames={{ cell: 'my-cell', headerCell: 'my-header' }} />

/* Tailwind v4: import the styles into a layer so that utilities win */
@import 'pivotloom/styles.css' layer(components);`}</Code>
        </Block>
        <Block title="🎯 Conditional formatting" text="Per cell, with getCellProps." delay={0.45}>
          <Code color="#E2E8F0">{`<PivotGrid
  data={sales}
  getCellProps={(cell) =>
    cell.value !== null && cell.value < 1000 ? { className: 'low' } : undefined
  }
/>`}</Code>
        </Block>
        <Block title="🧩 Slots" text="Replace what is drawn. children is the default content, so you can also wrap it." delay={0.6}>
          <Code color="#E2E8F0">{`<PivotGrid
  data={sales}
  slots={{
    cell: (cell) => <strong>{cell.formatted}</strong>,
    rowHeader: ({ label, level, children }) =>
      level === 1 ? <Flag region={label}>{children}</Flag> : children,
    toolbarActions: (pivot) => (
      <button onClick={() => save(pivot.config)}>Save view</button>
    ),
  }}
/>`}</Code>
        </Block>
        <Block title="📐 Your own layout" text="Put the parts wherever you want them. PivotTable fills its parent, so the parent needs a height." delay={0.75}>
          <Code color="#E2E8F0">{`import { PivotFieldList, PivotProvider, PivotTable, PivotZone, usePivot } from 'pivotloom';

function Report() {
  const pivot = usePivot({ data: sales, defaultConfig: { rows: ['region'], values: ['revenue'] } });
  return (
    <PivotProvider pivot={pivot}>
      <PivotZone zone="columns" direction="row" />
      <PivotZone zone="rows" />
      <div style={{ display: 'flex', height: 500 }}><PivotTable /></div>
      <PivotFieldList />
    </PivotProvider>
  );
}`}</Code>
        </Block>
        <Block title="💾 Save and restore a view" text="The layout is plain JSON." delay={0.9}>
          <Code color="#E2E8F0">{`const [config, setConfig] = useState(() => createConfig(JSON.parse(localStorage.view ?? '{}')));

<PivotGrid
  data={sales}
  config={config}
  onConfigChange={(next) => {
    setConfig(next);
    localStorage.view = JSON.stringify(next);
  }}
/>`}</Code>
        </Block>
      </Box>
    )}

    {section === "api" && (
      <Paper elevation={0} sx={{ overflow: "hidden", animation: "slideUp 0.5s ease-out 0.1s both" }}>
        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6">PivotGrid props</Typography>
            <Typography variant="body2" color="text.secondary">
              Built-in aggregators: sum, avg, count, countDistinct, min, max, median. Add your own with defineAggregator.
            </Typography>
          </Box>
          <Chip label={props.length} size="small" sx={{ backgroundColor: "rgba(6,182,212,0.15)", color: "#06B6D4", fontWeight: 700 }} />
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead sx={{ backgroundColor: "rgba(0,0,0,0.2)" }}>
              <TableRow>
                {["Prop", "Default", "What it does"].map((h) => (
                  <TableCell key={h} sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: 1 }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {props.map(([name, def, text]) => (
                <TableRow key={name} sx={{ "&:hover": { backgroundColor: "rgba(6,182,212,0.04)" } }}>
                  <TableCell sx={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#06B6D4", verticalAlign: "top" }}>{name}</TableCell>
                  <TableCell sx={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#34D399", verticalAlign: "top" }}>{def || "—"}</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontSize: "0.85rem", verticalAlign: "top" }}>{text}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    )}
  </>
);
