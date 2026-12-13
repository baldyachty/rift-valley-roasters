import React from "react";
import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "../App";
import { setupFetchMock } from "./setup";

function renderApp(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe("Coffee R Us Storefront", () => {
  test("renders Home page with store info and navigates between routes", async () => {
    setupFetchMock();
    renderApp(["/"]);

    expect(await screen.findByText("Coffee R Us")).toBeInTheDocument();
    expect(
      screen.getByText("The go to store for your coffee needs")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Shop" }));
    expect(await screen.findByText("Vanilla Bean")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Admin Portal" }));
    expect(await screen.findByText("Add New Coffee")).toBeInTheDocument();
  });

  test("filters coffees by search query and origin checkboxes in Shop", async () => {
    setupFetchMock();
    renderApp(["/shop"]);

    const cards = await screen.findAllByTestId("coffee-card");
    expect(cards).toHaveLength(3);

    fireEvent.change(screen.getByPlaceholderText("Search"), {
      target: { value: "vanilla" },
    });
    expect(screen.getAllByTestId("coffee-card")).toHaveLength(1);
    expect(screen.getByText("Vanilla Bean")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Search"), {
      target: { value: "" },
    });
    fireEvent.click(screen.getByLabelText("Kenya"));
    expect(screen.getAllByTestId("coffee-card")).toHaveLength(1);
    expect(screen.getByText("Nyeri Peaberry")).toBeInTheDocument();
  });

  test("navigates to individual coffee detail route", async () => {
    setupFetchMock();
    renderApp(["/shop/2"]);

    expect(await screen.findByText("House Blend")).toBeInTheDocument();
    expect(screen.getByText("Origin: Vietnam")).toBeInTheDocument();
    expect(screen.getByText("Ksh 12.00")).toBeInTheDocument();
  });
});

describe("Admin Portal CRUD", () => {
  test("validates and adds a new coffee via POST", async () => {
    setupFetchMock();
    renderApp(["/admin"]);

    await screen.findByText("Add New Coffee");

    // Submit empty form to trigger validation
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByText("Coffee name is required.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Coffee Name"), {
      target: { value: "Mocha Gold" },
    });
    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Dark Roast, chocolate notes" },
    });
    fireEvent.change(screen.getByLabelText("Origin"), {
      target: { value: "Ethiopia" },
    });
    fireEvent.change(screen.getByLabelText("Price"), {
      target: { value: "13.50" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(screen.getByText("Mocha Gold")).toBeInTheDocument();
    });
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:6001/coffee",
      expect.objectContaining({ method: "POST" })
    );
  });

  test("edits an existing coffee via PATCH and deletes via DELETE", async () => {
    setupFetchMock();
    renderApp(["/admin"]);

    const rows = await screen.findAllByTestId("inventory-row");
    expect(rows).toHaveLength(3);

    // Edit first item
    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    fireEvent.click(editButtons[0]);

    const priceInput = screen.getByLabelText("Edit price for Vanilla Bean");
    fireEvent.change(priceInput, { target: { value: "11.50" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => {
      expect(screen.getByText("Colombia — Ksh 11.50")).toBeInTheDocument();
    });

    // Delete first item
    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(screen.getAllByTestId("inventory-row")).toHaveLength(2);
    });
  });
});
