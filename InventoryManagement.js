const readline = require('readline-sync');

const inventory = [];

const addProduct = () => {
    console.log("           ");
    let id = readline.question('Enter Product ID: ');
    let name = readline.question("Product Name: ");

    let quantity = Number(readline.question('Quantity: '));
    if (quantity < 0 || isNaN(quantity)) {
        console.log("Enter valid quantity");
        return;
    }

    let price = Number(readline.question("Price: "));
    if (price < 0 || isNaN(price)) {
        console.log("Price should not be negative.");
        return;
    }

    let category = readline.question('Category: ');

    let product = {
        id,
        name,
        quantity,
        price,
        category,
        is_available: quantity > 0
    };

    for (let product of inventory) {
        if (product.id === id) {
            console.log("This product already exists in the inventory.");
            return;
        }
    }

    inventory.push(product);

    console.log(`${name} is added to the inventory.`);
    return;
}

const displayProducts = () => {
    if (inventory.length === 0) {
        console.log("Inventory is empty");
        return;
    }

    for (let product of inventory) {
        console.log('___________________________________')
        console.log(`Product Name: ${product.name}`);
        console.log(`Price: ${product.price}`);
        console.log(`Category: ${product.category}`);
        console.log(`Quantity: ${product.quantity}`);

        if (product.is_available === true) {
            console.log(`Product is available in your Inventory.`)
        } else {
            console.log(`Product is out of stock.`)
        }

        console.log('____________________________________')
    }

    return;
}

const searchProductDetails = (product) => {
    console.log('Product Details: --------');
    console.log("              ");
    console.log(`Product Name: ${product.name}`);
    console.log(`Category: ${product.category}`);
    console.log(`Price: ₹${product.price}`);
    console.log(`Quantity: ${product.quantity}`);
}

const searchProducts = (id, name) => {
    let found = false;

    for (let product of inventory) {
        if (product.id === id || product.name === name) {
            searchProductDetails(product);
            found = true;
            break;
        }
    }

    if (!found) {
        console.log("         ");
        console.log('Product not found.')
    }
}

const updateProduct = (id) => {
    let itemFound = false;

    for (let product of inventory) {
        if (product.id === id) {
            itemFound = true;

            let updatedName = readline.question('Name: ');
            let updatedPrice = Number(readline.question("Price: "));
            let updatedQuantity = Number(readline.question("Quantity: "));

            if ((isNaN(updatedPrice) || updatedPrice < 0) || (isNaN(updatedQuantity) || updatedQuantity < 0)) {
                console.log("Invalid Input");
                return;
            }

            product.name = updatedName;
            product.price = updatedPrice;
            product.quantity = updatedQuantity;
            product.is_available = product.quantity > 0;

            console.log("Product updated successfully.");
            break;
        }
    }

    if (!itemFound) {
        console.log('Product not found.');
    }
}

const deleteProduct = (id) => {
    let deletingProduct = false;

    for (let x = 0; x < inventory.length; x++) {
        if (inventory[x].id === id) {
            deletingProduct = true;
            inventory.splice(x, 1);
            console.log("Product removed successfully.");
            break;
        }
    }

    if (!deletingProduct) {
        console.log("Product not found");
    }
}

const sellProduct = (id, quantity) => {
    let sellingProduct = false;

    for (let product of inventory) {
        if (product.id === id) {
            sellingProduct = true;

            if (product.quantity >= quantity) {
                product.quantity = product.quantity - quantity;

                if (product.quantity === 0) {
                    product.is_available = false;
                }

                console.log('Successfully purchased.')
                console.log(`Remaining quantity: ${product.quantity}`);
            } else {
                console.log('Insufficient Stock.');
            }

            break;
        }
    }

    if (!sellingProduct) {
        console.log('Product not found');
    }
}

const restockProduct = (id, quantity) => {
    let restockingProduct = false;

    for (let product of inventory) {
        if (product.id === id) {
            restockingProduct = true;
            product.quantity = product.quantity + quantity;
            product.is_available = product.quantity > 0;
            console.log("Stock added successfully.");
            break;
        }
    }

    if (!restockingProduct) {
        console.log("Product not found");
    }
}

while (true) {

    console.log('\n');
    console.log('   XXXXX   Menu   XXXXX  ');
    console.log('1. Add Product.');
    console.log('2. Display All Products');
    console.log('3. Search products');
    console.log('4. Update product');
    console.log('5. Delete Product');
    console.log('6. Sell a product');
    console.log('7. Restock a product');
    console.log('0. Exit');

    let choice = readline.question("Enter your choice: ");

    switch (choice) {

        case '1':
            addProduct();
            break;

        case '2':
            displayProducts();
            break;

case '3':

    console.log("1. Search by Product ID");
    console.log("2. Search by Product Name");

    let searchChoice = readline.question("Enter choice: ");

    if (searchChoice === '1') {

        let searchId = readline.question("Enter Product ID: ");
        searchProducts(searchId);

    } else if (searchChoice === '2') {

        let searchName = readline.question("Enter Product Name: ");
        searchProducts(undefined, searchName);

    } else {

        console.log("Invalid choice.");

    }

    break;

        case '4':
            let updatingProduct = readline.question("Enter product ID: ");
            updateProduct(updatingProduct);
            break;

        case '5':
            let deletingProduct = readline.question("Enter Product ID for Deletion: ");
            deleteProduct(deletingProduct);
            break;

        case '6':
            let sp = readline.question("Enter Product ID you want: ");
            let spq = Number(readline.question("Enter quantity: "));

            if (spq <= 0 || isNaN(spq)) {
                console.log("Enter a valid quantity");
                break;
            }

            sellProduct(sp, spq);
            break;

        case '7':
            let rsp = readline.question("Enter Product ID: ");
            let rspq = Number(readline.question("Quantity: "));

            if (rspq <= 0 || isNaN(rspq)) {
                console.log("Quantity must be greater than zero");
                break;
            }

            restockProduct(rsp, rspq);
            break;

        case '0':
            console.log("Exiting Inventory Management System...");
            process.exit(0);

        default:
            console.log("Invalid choice. Please try again.");
    }
}