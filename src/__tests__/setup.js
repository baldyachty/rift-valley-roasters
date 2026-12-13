import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

export const mockStoreInfo = [
  {
    id: "1",
    name: "Rift Valley Roasters",
    description: "Bold, bright Kenyan coffee from farm to cup.",
    phone_number: "0713982010",
  },
];

export const mockCoffees = [
  {
    id: "1",
    name: "Nyeri Peaberry",
    description: "Medium Roast, bright blackcurrant and berry finish",
    origin: "Nyeri",
    price: 1500.0,
  },
  {
    id: "2",
    name: "Kirinyaga AA",
    description: "Light-Medium Roast, sweet citrus and floral notes",
    origin: "Kirinyaga",
    price: 1650.0,
  },
  {
    id: "3",
    name: "Kiambu Estate Reserve",
    description: "Medium Roast, smooth caramel and cocoa body",
    origin: "Kiambu",
    price: 1400.0,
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
