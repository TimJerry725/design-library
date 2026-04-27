import "./Table.css";
import { escapeHtml, storyShell } from "../../storybook/helpers.js";

const meta = {
  title: "Components/Table",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A data-table primitive for dense operational views."
      }
    }
  }
};

export default meta;

function renderRows(rows) {
  return rows.map(
    ({ id, type, status, output, tone }) => `
      <tr>
        <td><strong style="color: var(--iris-text);">${escapeHtml(id)}</strong></td>
        <td>${escapeHtml(type)}</td>
        <td style="color: ${escapeHtml(tone)};">${escapeHtml(status)}</td>
        <td>${escapeHtml(output)}</td>
      </tr>
    `
  ).join("");
}

function renderTable(rows) {
  return storyShell({
    content: `
      <div class="component-demo">
        <div class="ant-table-wrapper">
          <table class="ant-table">
            <thead>
              <tr>
                <th>Node ID</th>
                <th>Type</th>
                <th>Status</th>
                <th>Output (MW)</th>
              </tr>
            </thead>
            <tbody>
              ${renderRows(rows)}
            </tbody>
          </table>
        </div>
      </div>
    `
  });
}

export const EnergyNodes = {
  render: () =>
    renderTable([
      { id: "ENG-9021", type: "Solar Hub", status: "Healthy", output: "120.5", tone: "var(--iris-success)" },
      { id: "ENG-9022", type: "Storage Array", status: "Idle", output: "0.0", tone: "var(--iris-warning)" },
      { id: "ENG-9023", type: "Grid Inverter", status: "Faulted", output: "--", tone: "var(--iris-error)" }
    ])
};

export const FleetHealth = {
  render: () =>
    renderTable([
      { id: "FLT-2041", type: "Delivery Van", status: "In Service", output: "74%", tone: "var(--iris-success)" },
      { id: "FLT-2042", type: "Shuttle", status: "Charging", output: "41%", tone: "var(--iris-info)" },
      { id: "FLT-2043", type: "Box Truck", status: "Maintenance", output: "--", tone: "var(--iris-warning)" }
    ])
};
