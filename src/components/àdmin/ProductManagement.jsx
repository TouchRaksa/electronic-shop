import { useEffect, useState } from "react";

export default function ProductManagement() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    categoryId: "",
    description: "",
    image: ""
  });
  const [editId, setEditId] = useState(null); // track which product is being edited
  const [editForm, setEditForm] = useState({}); // edit form state

  /* ---------- LOAD ---------- */
  useEffect(() => {
    setCategories(JSON.parse(localStorage.getItem("categories")) || []);
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
  }, []);

  /* ---------- ADD PRODUCT ---------- */
  const addProduct = () => {
    if (!form.name || !form.price || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    const category = categories.find(c => c.id === Number(form.categoryId));
    if (!category) return alert("Category not found");

    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: Number(form.price),
      description: form.description,
      image: form.image || "",
      categoryId: Number(form.categoryId),
      categoryName: category.name
    };

    const updated = [...products, newProduct];
    localStorage.setItem("products", JSON.stringify(updated));
    window.dispatchEvent(new Event("productsUpdated"));
    setProducts(updated);
    setForm({ name: "", price: "", categoryId: "", description: "", image: "" });
    alert("Product added");
  };

  /* ---------- DELETE PRODUCT ---------- */
  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const updated = products.filter(p => p.id !== id);
    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);
    window.dispatchEvent(new Event("productsUpdated"));
    alert("Product deleted 🗑️");
  };

  /* ---------- START EDIT ---------- */
  const startEdit = (product) => {
    setEditId(product.id);
    setEditForm({
      name: product.name,
      price: product.price,
      description: product.description,
      categoryId: product.categoryId,
    });
  };

  /* ---------- SAVE EDIT ---------- */
  const saveEdit = () => {
    if (!editForm.name || !editForm.price || !editForm.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    const category = categories.find(c => c.id === Number(editForm.categoryId));
    if (!category) return alert("Category not found");

    const updated = products.map(p => 
      p.id === editId ? {
        ...p,
        name: editForm.name,
        price: Number(editForm.price),
        description: editForm.description,
        categoryId: Number(editForm.categoryId),
        categoryName: category.name
      } : p
    );

    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);
    setEditId(null);
    window.dispatchEvent(new Event("productsUpdated"));
    alert("Product updated ✏️");
  };

  /* ---------- IMAGE ---------- */
  const handleImage = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        Manage Products
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* ---------- ADD PRODUCT FORM ---------- */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Add New Product</h3>
          <div className="space-y-4">
            <input
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
              placeholder="Product Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
              placeholder="Price"
              type="number"
              value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })}
            />
            <textarea
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
              placeholder="Description"
              rows={4}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
            <select
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:bg-gray-700 dark:text-white"
              value={form.categoryId}
              onChange={e => setForm({ ...form, categoryId: e.target.value })}
            >
              <option value="">Select Category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <input
              type="file"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 cursor-pointer"
              onChange={handleImage}
            />
            <button
              onClick={addProduct}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
            >
              Add Product
            </button>
          </div>
        </div>

        {/* ---------- PRODUCTS LIST ---------- */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 max-h-[700px] overflow-y-auto">
          <h3 className="text-xl font-semibold mb-4">Products List</h3>
          {products.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No products added yet
            </p>
          ) : (
            <div className="space-y-4">
              {products.map(product => (
                <div
                  key={product.id}
                  className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition"
                >
                  {/* IMAGE */}
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                  )}

                  {/* EDIT OR DISPLAY SECTION */}
                  <div className="flex-1 w-full flex flex-col sm:flex-row sm:items-center gap-4">
                    {editId === product.id ? (
                      <div className="flex-1 flex flex-col gap-2">
                        <input
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-700 dark:text-white"
                          value={editForm.name}
                          onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                        />
                        <input
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-700 dark:text-white"
                          value={editForm.price}
                          type="number"
                          onChange={e => setEditForm({ ...editForm, price: e.target.value })}
                        />
                        <textarea
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-700 dark:text-white"
                          rows={2}
                          value={editForm.description}
                          onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                        />
                        <select
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-700 dark:text-white"
                          value={editForm.categoryId}
                          onChange={e => setEditForm({ ...editForm, categoryId: e.target.value })}
                        >
                          {categories.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={saveEdit}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditId(null)}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col sm:flex-row sm:justify-between sm:items-center w-full gap-4">
                        <div>
                          <h4 className="font-bold text-lg">{product.name}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Category: {product.categoryName}
                          </p>
                          <p className="text-green-600 font-semibold">${product.price}</p>
                          {product.description && (
                            <p className="text-gray-600 dark:text-gray-300 mt-1">{product.description}</p>
                          )}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 mt-2 sm:mt-0">
                          <button
                            onClick={() => startEdit(product)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
