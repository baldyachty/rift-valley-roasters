import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

export const mockStoreInfo = [
  {
    id: "1",
    name: "Coffee R Us",
    description: "The go to store for your coffee needs",
    phone_number: "555-5555",
  },
];

export const mockCoffees = [
  {
    id: "1",
    name: "Vanilla Bean",
    description: "Medium Roast, nutty flavor",
    origin: "Colombia",
    price: 10.0,
  },
  {
    id: "2",
    name: "House Blend",
    description: "Dark Roast, rich flavor",
    origin: "Vietnam",
    price: 12.0,
  },
  {
    id: "3",
    name: "Nyeri Peaberry",
    description: "Medium Roast, bright berry finish",
    origin: "Kenya",
    price: 15.0,
  },
];

export function setupFetchMock(coffees = mockCoffees) {
  global.fetch = vi.fn((url, options = {}) => {
    const method = options.method || "GET";

    if (url.endsWith("/store_info") && method === "GET") {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockStoreInfo),
      });
    }

    if (url.endsWith("/coffee") && method === "GET") {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(coffees),
      });
    }

    if (url.endsWith("/coffee") && method === "POST") {
      const body = JSON.parse(options.body);
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: "99", ...body }),
      });
    }

    if (url.includes("/coffee/") && method === "PATCH") {
      const id = url.split("/").pop();
      const body = JSON.parse(options.body);
      const existing = coffees.find((c) => c.id === id) || coffees[0];
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ ...existing, ...body }),
      });
    }

    if (url.includes("/coffee/") && method === "DELETE") {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    }

    return Promise.resolve({
      ok: false,
      json: () => Promise.resolve({}),
    });
  });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
