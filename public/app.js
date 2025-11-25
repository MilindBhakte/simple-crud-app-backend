document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('products-container');
    const addProductForm = document.getElementById('addProductForm');
    const editModal = document.getElementById('editModal');
    const editProductForm = document.getElementById('editProductForm');
    const closeModalButton = document.querySelector('.close-button');
    const editIdInput = document.getElementById('edit-id');
    const editNameInput = document.getElementById('edit-name');
    const editQuantityInput = document.getElementById('edit-quantity');
    const editPriceInput = document.getElementById('edit-price');

    const API_URL = '/api/products';

    // Function to fetch and display products
    const fetchProducts = async () => {
        try {
            const response = await fetch(API_URL);
            const products = await response.json();

            productsContainer.innerHTML = ''; // Clear existing products

            if (products.length === 0) {
                productsContainer.innerHTML = '<p>No products found.</p>';
                return;
            }

            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div>
                        <h3>${product.name}</h3>
                        <p>Quantity: ${product.quantity}</p>
                        <p>Price: $${product.price}</p>
                    </div>
                    <div class="product-card-actions">
                        <button class="edit-btn" data-id="${product._id}" data-name="${product.name}" data-quantity="${product.quantity}" data-price="${product.price}">Edit</button>
                        <button class="delete-btn" data-id="${product._id}">Delete</button>
                    </div>
                `;
                productsContainer.appendChild(productCard);
            });
        } catch (error) {
            console.error('Error fetching products:', error);
            productsContainer.innerHTML = '<p>Failed to load products.</p>';
        }
    };

    // Open the edit modal and populate it with product data
    const openEditModal = (product) => {
        editIdInput.value = product.id;
        editNameInput.value = product.name;
        editQuantityInput.value = product.quantity;
        editPriceInput.value = product.price;
        editModal.style.display = 'block';
    };

    // Close the edit modal
    const closeEditModal = () => {
        editModal.style.display = 'none';
    };

    // Handle clicks inside the products container (for edit and delete)
    productsContainer.addEventListener('click', async (event) => {
        const target = event.target;

        // Handle Delete
        if (target.classList.contains('delete-btn')) {
            const productId = target.dataset.id;
            if (confirm('Are you sure you want to delete this product?')) {
                try {
                    await fetch(`${API_URL}/${productId}`, { method: 'DELETE' });
                    fetchProducts(); // Refresh list
                } catch (error) {
                    console.error('Error deleting product:', error);
                }
            }
        }

        // Handle Edit
        if (target.classList.contains('edit-btn')) {
            const product = {
                id: target.dataset.id,
                name: target.dataset.name,
                quantity: target.dataset.quantity,
                price: target.dataset.price
            };
            openEditModal(product);
        }
    });

    // Function to handle form submission for adding a new product
    addProductForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

        const formData = new FormData(addProductForm);
        const productData = Object.fromEntries(formData.entries());

        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData),
            });
            addProductForm.reset(); // Clear the form
            fetchProducts(); // Refresh the product list
        } catch (error) {
            console.error('Error adding product:', error);
        }
    });

    // Handle form submission for editing a product
    editProductForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const productId = editIdInput.value;
        const updatedData = {
            name: editNameInput.value,
            quantity: editQuantityInput.value,
            price: editPriceInput.value,
        };

        try {
            await fetch(`${API_URL}/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });
            closeEditModal();
            fetchProducts(); // Refresh the product list
        } catch (error) {
            console.error('Error updating product:', error);
        }
    });

    closeModalButton.addEventListener('click', closeEditModal);

    // Initial fetch of products when the page loads
    fetchProducts();
});