let products = [
  { id: "1", name: "iPhone 15", price: "999", category: "Electronics" },
  { id: "2", name: "Wireless Mouse", price: "25", category: "Accessories" }
];

let editIndex = -1;

function renderTable() {
  const tableBody = document.getElementById("productTableBody");
  tableBody.innerHTML = "";

  products.forEach((product, index) => {
    const row = `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>$${product.price}</td>
        <td>${product.category}</td>
        <td>
          <button class="action-btn" title="Edit" onclick="editProduct(${index})">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="action-btn" title="Delete" onclick="deleteProduct(${index})">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/>
              <path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

function saveProduct() {
  const id = document.getElementById("productId").value.trim();
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const category = document.getElementById("productCategory").value;

  if (!id || !name || !price || !category) {
    alert("Please fill in all fields!");
    return;
  }

  const productData = { id, name, price, category };

  if (editIndex === -1) {
    products.push(productData);
  } else {
    products[editIndex] = productData;
    editIndex = -1;
    document.getElementById("submitBtn").textContent = "Add Product";
  }

  clearForm();
  renderTable();
}

function editProduct(index) {
  const product = products[index];

  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productCategory").value = product.category;

  editIndex = index;
  document.getElementById("submitBtn").textContent = "Update Product";
}

function deleteProduct(index) {
  const confirmDelete = confirm("Are you sure you want to delete this product?");
  if (!confirmDelete) return;

  products.splice(index, 1);

  if (editIndex === index) {
    clearForm();
    editIndex = -1;
    document.getElementById("submitBtn").textContent = "Add Product";
  } else if (editIndex > index) {
    editIndex--;
  }

  renderTable();
}

function clearForm() {
  document.getElementById("productId").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productCategory").value = "";
}

renderTable();
