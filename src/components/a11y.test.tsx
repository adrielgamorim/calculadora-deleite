// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { ThemeProvider } from "@contexts/ThemeContext";
import { Modal } from "@components/Modal";
import { TableHeader } from "@components/table/TableHeader";
import { Actions } from "@components/Actions";

const wrap = (ui: ReactNode) => render(<ThemeProvider>{ui}</ThemeProvider>);
afterEach(cleanup);

function ModalHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Abrir</button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Editar">
        <input aria-label="Nome" />
        <button>Salvar</button>
      </Modal>
    </>
  );
}

describe("Modal", () => {
  it("is a labelled dialog that traps focus and restores it on close", async () => {
    const user = userEvent.setup();
    wrap(<ModalHarness />);
    const opener = screen.getByRole("button", { name: "Abrir" });
    await user.click(opener);

    expect(screen.getByRole("dialog", { name: "Editar" })).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText("Nome"));

    await user.tab(); // Salvar
    await user.tab(); // wraps to the first focusable (close button)
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar" }));
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Salvar" }));

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});

describe("TableHeader", () => {
  it("sorts with the keyboard and exposes aria-sort", async () => {
    const onSort = vi.fn();
    const user = userEvent.setup();
    wrap(
      <table>
        <thead>
          <tr>
            <TableHeader column={{ key: "name", label: "Nome" }} sortColumn={"name"} sortDirection="ascending" onSort={onSort} />
            <TableHeader column={{ key: "price", label: "Preço" }} sortColumn={"name"} sortDirection="ascending" onSort={onSort} />
            <TableHeader column={{ key: "x", label: "Ações", sortable: false }} sortColumn={"name"} sortDirection="ascending" onSort={onSort} />
          </tr>
        </thead>
      </table>
    );

    const headers = screen.getAllByRole("columnheader");
    expect(headers.map(h => h.getAttribute("aria-sort"))).toEqual(["ascending", "none", null]);
    expect(screen.queryByRole("button", { name: "Ações" })).toBeNull();

    screen.getByRole("button", { name: "Preço" }).focus();
    await user.keyboard("{Enter}");
    expect(onSort).toHaveBeenCalledWith("price");
  });
});

function ActionsHarness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Actions itemName="Chocolate" handleEdit={() => setOpen(true)} />
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Editar Bolo">
        <input aria-label="Nome" />
      </Modal>
    </>
  );
}

describe("Actions + Modal", () => {
  it("returns focus to the row's actions button after closing the modal", async () => {
    const user = userEvent.setup();
    wrap(<ActionsHarness />);
    await user.click(screen.getByRole("button", { name: "Ações de Chocolate" }));
    await user.click(await screen.findByRole("button", { name: /Editar/ }));
    expect(screen.getByRole("dialog", { name: "Editar Bolo" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ações de Chocolate" }));
  });
});
