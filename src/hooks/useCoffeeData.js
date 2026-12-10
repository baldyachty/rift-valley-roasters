import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:6001";

// Custom hook to handle fetching store info and full CRUD for coffee items
export function useCoffeeData() {
  const [coffees, setCoffees] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong");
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
