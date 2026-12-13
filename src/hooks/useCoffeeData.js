import { useEffect, useState } from "react";
import seedData from "../../db.json";

const BASE_URL = "http://localhost:6001";
const STORAGE_KEY = "rift_valley_roasters_data";

function getLocalCoffees() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Ignore storage errors and fall back to seed data
  }
  return seedData.coffee;
}

function saveLocalCoffees(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

// Custom hook to handle fetching store info and full CRUD for coffee items
export function useCoffeeData() {
  const [coffees, setCoffees] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [useLocalFallback, setUseLocalFallback] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadInitialData() {
      try {
        setLoading(true);
        const [storeRes, coffeeRes] = await Promise.all([
          fetch(`${BASE_URL}/store_info`),
          fetch(`${BASE_URL}/coffee`),
        ]);

        if (!storeRes.ok || !coffeeRes.ok) {
          throw new Error("Failed to load store data");
        }

        const storeData = await storeRes.json();
        const coffeeData = await coffeeRes.json();

        if (!ignore) {
          setStoreInfo(storeData[0] || null);
          setCoffees(coffeeData);
          setUseLocalFallback(false);
          setError("");
        }
      } catch {
        // Fall back to seeded local data when json-server is not running (e.g. hosted static deploy)
        if (!ignore) {
          setStoreInfo(seedData.store_info[0] || null);
          setCoffees(getLocalCoffees());
          setUseLocalFallback(true);
          setError("");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadInitialData();
    return () => {
      ignore = true;
    };
  }, []);

  // Create a new coffee item
  async function addCoffee(newCoffee) {
    if (useLocalFallback) {
      const created = { id: String(Date.now()), ...newCoffee };
      setCoffees((prev) => {
        const next = [...prev, created];
        saveLocalCoffees(next);
        return next;
      });
      return created;
    }

    const res = await fetch(`${BASE_URL}/coffee`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCoffee),
    });
    if (!res.ok) throw new Error("Could not add coffee");
    const created = await res.json();
    setCoffees((prev) => [...prev, created]);
    return created;
  }

  // Update an existing coffee item by id
  async function updateCoffee(id, updates) {
    if (useLocalFallback) {
      let updatedItem = null;
      setCoffees((prev) => {
        const next = prev.map((item) => {
          if (item.id === id) {
            updatedItem = { ...item, ...updates };
            return updatedItem;
          }
          return item;
        });
        saveLocalCoffees(next);
        return next;
      });
      return updatedItem;
    }

    const res = await fetch(`${BASE_URL}/coffee/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Could not update coffee");
    const updated = await res.json();
    setCoffees((prev) =>
      prev.map((item) => (item.id === id ? updated : item))
    );
    return updated;
  }

  // Remove a coffee item by id
  async function deleteCoffee(id) {
    if (useLocalFallback) {
      setCoffees((prev) => {
        const next = prev.filter((item) => item.id !== id);
        saveLocalCoffees(next);
        return next;
      });
      return;
    }

    const res = await fetch(`${BASE_URL}/coffee/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Could not delete coffee");
    setCoffees((prev) => prev.filter((item) => item.id !== id));
  }

  return {
    coffees,
    storeInfo,
    loading,
    error,
    addCoffee,
    updateCoffee,
    deleteCoffee,
  };
}
