import CheckIcon from "@mui/icons-material/CheckCircleOutline";
import {
  Box,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React from "react";
import { Block, Code } from "./ui";

export type Pkg = "loom" | "hyper";

const rows: [string, string, string][] = [
  ["Where the work happens", "In the browser. Grouping, filtering, sorting and totals run on the client.", "In the browser, or on your server through the dataSource option."],
  ["Best for", "Up to a few million records that you can load on the client.", "Data that is too big or too private to send to the browser."],
  ["100,000 records, 5 × 5 levels", "First result in about 33 ms. Later changes take 4–10 ms. About 240 cells in the DOM.", "First result in about 614 ms. Runs again in full on every change. Every cell is in the DOM."],
  ["Dependencies", "React 18 or 19 only.", "React, MUI and Emotion."],
  ["Styling", "CSS variables, class names, slots, or a headless hook.", "MUI theme, colors and sx."],
  ["Large tables", "Windowed scrolling through every row. No pages.", "Pagination."],
  ["Export", "CSV.", "CSV and Excel."],
  ["Use without React", "Yes: pivotloom/core runs in Node or a worker.", "No."],
  ["Install size", "About 19 kB gzipped.", "Plus MUI and Emotion in your bundle."],
  ["Status", "Recommended for new projects.", "Stable, still available."],
];

const Card: React.FC<{
  name: string;
  tag: string;
  accent: string;
  use: string[];
  install: string;
  onOpen: () => void;
}> = ({ name, tag, accent, use, install, onOpen }) => (
  <Paper elevation={0} sx={{ p: 4, flex: 1, borderTop: `3px solid ${accent}` }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
      <Typography variant="h5">{name}</Typography>
      <Chip label={tag} size="small" sx={{ backgroundColor: `${accent}26`, color: accent, fontWeight: 700 }} />
    </Box>
    <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.2 }}>
      Use it when
    </Typography>
    <Box component="ul" sx={{ m: 0, mb: 3, p: 0, listStyle: "none" }}>
      {use.map((u) => (
        <Box component="li" key={u} sx={{ display: "flex", gap: 1, py: 0.5 }}>
          <CheckIcon sx={{ fontSize: 18, mt: "3px", color: accent }} />
          <Typography variant="body2" color="text.secondary">{u}</Typography>
        </Box>
      ))}
    </Box>
    <Code color="#E2E8F0">{install}</Code>
    <Button onClick={onOpen} variant="outlined" sx={{ mt: 3 }}>
      Open the {name} docs
    </Button>
  </Paper>
);

export const Compare: React.FC<{ onOpen: (pkg: Pkg) => void }> = ({ onOpen }) => (
  <Box>
    <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" }, mb: 4, animation: "slideUp 0.5s ease-out 0.15s both" }}>
      <Card
        name="pivotloom"
        tag="New"
        accent="#06B6D4"
        use={[
          "Your records can be loaded in the browser.",
          "You want drag and drop to feel instant at 100,000+ records.",
          "You do not use MUI, or you must match your own design system.",
          "You need the engine without React, in Node or a worker.",
        ]}
        install="npm install pivotloom"
        onOpen={() => onOpen("loom")}
      />
      <Card
        name="hyper-pivot"
        tag="Original"
        accent="#7C3AED"
        use={[
          "The aggregation has to stay on your server.",
          "You already run an MUI app and want it to match.",
          "You need Excel export or pagination as they are today.",
          "You have it in production and it works for you.",
        ]}
        install="npm install hyper-pivot @mui/material @emotion/react @emotion/styled"
        onOpen={() => onOpen("hyper")}
      />
    </Box>

    <Block title="Side by side" delay={0.25}>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              {["", "pivotloom", "hyper-pivot"].map((h, i) => (
                <TableCell key={h || "x"} sx={{ fontWeight: 700, color: i === 1 ? "#06B6D4" : i === 2 ? "#A78BFA" : "text.secondary" }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(([k, a, b]) => (
              <TableRow key={k}>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", verticalAlign: "top" }}>{k}</TableCell>
                <TableCell sx={{ color: "text.secondary", verticalAlign: "top" }}>{a}</TableCell>
                <TableCell sx={{ color: "text.secondary", verticalAlign: "top" }}>{b}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2 }}>
        Timings: Node 24 on an Apple M5, revenue for 100,000 records by five row levels and two column levels, with all subtotals.
      </Typography>
    </Block>

    <Block
      title="Not sure? Ask one question"
      text="Can your users’ browsers hold all of the records?"
      delay={0.35}
    >
      <Box component="ul" sx={{ m: 0, pl: 3, color: "text.secondary", "& li": { mb: 1 } }}>
        <li>
          <b>Yes.</b> Use <b>pivotloom</b>. It is faster, smaller and easier to style.
        </li>
        <li>
          <b>No</b>, because there are millions of rows or users must not see raw records. Use <b>hyper-pivot</b> with <code>dataSource</code>, so your server does the grouping.
        </li>
      </Box>
    </Block>

    <Block
      title="Moving from hyper-pivot to pivotloom"
      text="MUI and Emotion are no longer needed after the move."
      delay={0.45}
    >
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: "#A78BFA" }}>hyper-pivot</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#06B6D4" }}>pivotloom</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[
              ["dataSource", "Load the records yourself and pass them as data"],
              ["initialRows, initialColumns, initialValues, initialFilters", "defaultConfig"],
              ["initialAggregation (one for all values)", "aggregator on each value"],
              ["themeMode, colors", "theme, tokens"],
              ["layout.sidebarPosition", "panel"],
              ["renderCell, renderHeader", "slots.cell, slots.columnHeader"],
              ["features.pagination", "Not needed. The table scrolls through everything"],
            ].map(([a, b]) => (
              <TableRow key={a}>
                <TableCell sx={{ fontFamily: "monospace", fontSize: "0.8rem", verticalAlign: "top" }}>{a}</TableCell>
                <TableCell sx={{ color: "text.secondary", verticalAlign: "top" }}>{b}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Totals can differ if you had pagination on: hyper-pivot added up only the records of the current page.
      </Typography>
    </Block>
  </Box>
);
