// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { ThemeProvider } from "@contexts/ThemeContext";
import { Modal } from "@components/Modal";
import { TableHeader } from "@components/table/TableHeader";
import { Actions } from "@components/Actions";
import { ToastProvider } from "@contexts/ToastContext";
import { useToastContext } from "@hooks/useToastContext";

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

  it("closes on a backdrop click, but not when a drag starts inside the dialog", async () => {
    const user = userEvent.setup();
    wrap(<ModalHarness />);
    await user.click(screen.getByRole("button", { name: "Abrir" }));
    const overlay = screen.getByRole("dialog").parentElement!;

    // Selecting text in a field and releasing over the backdrop keeps the form open
    await user.pointer([
      { keys: "[MouseLeft>]", target: screen.getByLabelText("Nome") },
      { target: overlay },
      { keys: "[/MouseLeft]", target: overlay },
    ]);
    expect(screen.getByRole("dialog")).toBeTruthy();

    // ...and so does a press on the backdrop released inside the dialog
    await user.pointer([
      { keys: "[MouseLeft>]", target: overlay },
      { target: screen.getByLabelText("Nome") },
      { keys: "[/MouseLeft]", target: screen.getByLabelText("Nome") },
    ]);
    expect(screen.getByRole("dialog")).toBeTruthy();

    await user.click(overlay);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

function NestedModals() {
  const [outer, setOuter] = useState(true);
  const [inner, setInner] = useState(true);
  return (
    <Modal isOpen={outer} onClose={() => setOuter(false)} title="Pedido">
      <input aria-label="Cliente" />
      <Modal isOpen={inner} onClose={() => setInner(false)} title="Confirmar">
        <button>Sim</button>
      </Modal>
    </Modal>
  );
}

describe("Nested modals", () => {
  it("ESC closes only the top modal and the page scrolls again after the last one", async () => {
    const user = userEvent.setup();
    wrap(<NestedModals />);
    expect(document.body.style.overflow).toBe("hidden");
    // The inner modal is on top and keeps the focus
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Sim" }));

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Confirmar" })).toBeNull();
    expect(screen.getByRole("dialog", { name: "Pedido" })).toBeTruthy();
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });
});

describe("Toasts", () => {
  it("are announced: errors as alerts, inside a named region that is not a live region", async () => {
    const user = userEvent.setup();
    function Trigger() {
      const toast = useToastContext();
      return <button onClick={() => toast.error("Falhou")}>Erro</button>;
    }
    wrap(<ToastProvider><Trigger /></ToastProvider>);
    expect(screen.getByRole("region", { name: "Notificações" }).getAttribute("aria-live")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Erro" }));
    expect(screen.getByRole("alert").textContent).toContain("Falhou");
  });
});

describe("ThemeProvider", () => {
  afterEach(() => vi.restoreAllMocks());

  it("renders when the browser blocks storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    wrap(<p>Conteúdo</p>);
    expect(screen.getByText("Conteúdo")).toBeTruthy();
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
