import { useEffect, useState } from "react";

export default function CategoryManagement() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    setCategories(JSON.parse(localStorage.getItem("categories")) || []);
  };

  const add = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return alert("Category name cannot be empty");

    const exists = categories.some(
      c => c.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) return alert("Category already exists");

    const newCat = {
      id: Date.now(),
      name: trimmedName
    };

    const updated = [...categories, newCat];
    localStorage.setItem("categories", JSON.stringify(updated));
    window.dispatchEvent(new Event("categoriesUpdated"));
    setName("");
    load();
  };

  const startEdit = (cat) => {
    setEditId(cat.id);
    setEditName(cat.name);
  };

  const saveEdit = (id) => {
    const trimmedName = editName.trim();
    if (!trimmedName) return alert("Category name cannot be empty");

    const exists = categories.some(
      c => c.name.toLowerCase() === trimmedName.toLowerCase() && c.id !== id
    );
    if (exists) return alert("Category already exists");

    const updated = categories.map(c =>
      c.id === id ? { ...c, name: trimmedName } : c
    );

    localStorage.setItem("categories", JSON.stringify(updated));
    window.dispatchEvent(new Event("categoriesUpdated"));
    setEditId(null);
    setEditName("");
    load();
  };

  const deleteCategory = (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    const updated = categories.filter(c => c.id !== id);
    localStorage.setItem("categories", JSON.stringify(updated));
    window.dispatchEvent(new Event("categoriesUpdated"));
    load();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        Category Management
      </h2>

      {/* Add New Category */}
      <div className="flex gap-2 mb-6">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="flex-1 border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
          placeholder="New category name"
        />
        <button
          onClick={add}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg font-semibold transition"
        >
          Add
        </button>
      </div>

      {/* Category List */}
      <ul className="space-y-4">
        {categories.map(cat => (
          <li
            key={cat.id}
            className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition"
          >
            {editId === cat.id ? (
              <input
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className="flex-1 border border-gray-300 dark:border-gray-600 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
              />
            ) : (
              <span className="text-gray-800 dark:text-white font-medium">{cat.name}</span>
            )}

            <div className="flex gap-2">
              {editId === cat.id ? (
                <>
                  <button
                    onClick={() => saveEdit(cat.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEdit(cat)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
