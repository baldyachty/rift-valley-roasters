import React, { useId, useState } from "react";
import { useStore } from "../context/StoreContext";

function AdminPortal() {
  const { coffees, addCoffee, updateCoffee, deleteCoffee } = useStore();

  const formId = useId();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [origin, setOrigin] = useState("");
  const [price, setPrice] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState("");

  // Track which coffee is currently being edited inline
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");

  function validateForm() {
    const errors = {};
    if (!name.trim()) errors.name = "Coffee name is required.";
    if (!description.trim()) errors.description = "Description is required.";
    if (!origin.trim()) errors.origin = "Origin is required.";
    if (!price || Number(price) <= 0) {
      errors.price = "Enter a valid price greater than 0.";
    }
    return errors;
  }

  async function handleAddSubmit(e) {
    e.preventDefault();
    setSubmitMessage("");
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      await addCoffee({
        name: name.trim(),
        description: description.trim(),
        origin: origin.trim(),
        price: Number(price),
      });
      setName("");
      setDescription("");
      setOrigin("");
      setPrice("");
      setFormErrors({});
      setSubmitMessage("Coffee added to the catalog.");
    } catch (err) {
      setFormErrors({ submit: err.message });
    }
  }

  function startEditing(coffee) {
    setEditingId(coffee.id);
    setEditPrice(String(coffee.price));
    setEditDescription(coffee.description);
  }

  async function handleSaveEdit(id) {
    if (!editPrice || Number(editPrice) <= 0 || !editDescription.trim()) {
      return;
    }
    await updateCoffee(id, {
      price: Number(editPrice),
      description: editDescription.trim(),
    });
    setEditingId(null);
  }

  async function handleDelete(id) {
    await deleteCoffee(id);
  }

  return (
    <section className="admin-page">
      <div className="admin-form-card">
        <h2>Add New Coffee</h2>
        <form onSubmit={handleAddSubmit} noValidate>
          <div className="form-group">
            <label htmlFor={`${formId}-name`}>Coffee Name</label>
            <input
              id={`${formId}-name`}
              type="text"
              placeholder="Type here"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {formErrors.name && (
              <span className="field-error">{formErrors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={`${formId}-description`}>Description</label>
            <input
              id={`${formId}-description`}
              type="text"
              placeholder="Medium Roast, nutty flavor"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {formErrors.description && (
              <span className="field-error">{formErrors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={`${formId}-origin`}>Origin</label>
            <input
              id={`${formId}-origin`}
              type="text"
              placeholder="Colombia"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
            {formErrors.origin && (
              <span className="field-error">{formErrors.origin}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={`${formId}-price`}>Price</label>
            <input
              id={`${formId}-price`}
              type="number"
              step="0.01"
              placeholder="1200"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            {formErrors.price && (
              <span className="field-error">{formErrors.price}</span>
            )}
          </div>

          {formErrors.submit && (
            <p className="field-error">{formErrors.submit}</p>
          )}
          {submitMessage && <p className="success-text">{submitMessage}</p>}

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>

      <div className="admin-inventory">
        <h2>Manage Inventory</h2>
        <div className="inventory-list">
          {coffees.map((coffee) => (
            <div key={coffee.id} className="inventory-row" data-testid="inventory-row">
              {editingId === coffee.id ? (
                <div className="edit-fields">
                  <strong>{coffee.name}</strong>
                  <input
                    type="text"
                    aria-label={`Edit description for ${coffee.name}`}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                  <input
                    type="number"
                    step="0.01"
                    aria-label={`Edit price for ${coffee.name}`}
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                  />
                  <div className="row-actions">
                    <button
                      type="button"
                      className="save-btn"
                      onClick={() => handleSaveEdit(coffee.id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="inventory-info">
                    <strong>{coffee.name}</strong>
                    <span>
                      {coffee.origin} — Ksh {Number(coffee.price).toFixed(2)}
                    </span>
                    <small>{coffee.description}</small>
                  </div>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => startEditing(coffee)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(coffee.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AdminPortal;
