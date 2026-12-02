// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@contexts/ThemeContext";
import { CostChart } from "@components/CostChart";

afterEach(cleanup);
const wrap = (ui: React.ReactNode) => render(<ThemeProvider>{ui}</ThemeProvider>);

const rows = [
  { key: "a", label: "Chocolate - Aro 25", ingredients: 30, indirect: 10, total: 40 },
  { key: "b", label: "Limão - Aro 15", ingredients: 20, indirect: 0, total: 20 },
];

describe("CostChart", () => {
  it("shows bars with totals, a legend for two series and accessible labels", () => {
    wrap(<CostChart rows={rows} />);
    expect(screen.getByText("Ingredientes")).toBeTruthy();
    expect(screen.getByText("Custos indiretos")).toBeTruthy();
    const list = screen.getByRole("list", { name: "Custo de produção por bolo" });
    const items = within(list).getAllByRole("listitem");
    expect(items[0].getAttribute("aria-label")).toBe("Chocolate - Aro 25: R$ 40,00 (ingredientes R$ 30,00, indiretos R$ 10,00)");
    expect(within(items[1]).getByText("R$ 20,00")).toBeTruthy();
  });

  it("drops the legend when there is a single series and offers a table view", async () => {
    const user = userEvent.setup();
    wrap(<CostChart rows={rows.map(r => ({ ...r, indirect: 0, total: r.ingredients }))} />);
    expect(screen.queryByText("Custos indiretos")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Ver tabela" }));
    const table = screen.getByRole("table", { name: /tabela/ });
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(within(table).queryByText("Indiretos")).toBeNull();
  });

  it("handles no data", () => {
    wrap(<CostChart rows={[]} />);
    expect(screen.getByText("Nenhum bolo com custo calculado.")).toBeTruthy();
  });
});
