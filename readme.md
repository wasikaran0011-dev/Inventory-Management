# Inventory Management System

## About the Project

This is a simple **console-based Inventory Management System** built using **JavaScript (Node.js)**. I created this project to improve my JavaScript fundamentals and strengthen my logic-building skills.

The main goal of this project was not just to complete a task, but to understand how to break a problem into smaller functions and build a working application using core JavaScript concepts.

---

## Features

* Add a new product
* Display all products
* Search a product by ID or Name
* Update product details
* Delete a product
* Sell a product (reduces stock)
* Restock a product
* Input validation for quantity and price
* Prevents duplicate Product IDs
* Automatically updates product availability based on stock

---

## Technologies Used

* JavaScript (ES6)
* Node.js
* readline-sync

---

## Project Structure

The application is built using separate functions for each operation:

* `addProduct()`
* `displayProducts()`
* `searchProducts()`
* `updateProduct()`
* `deleteProduct()`
* `sellProduct()`
* `restockProduct()`

A menu-driven interface allows the user to perform different operations until they choose to exit the program.

---

## Concepts Practiced

While building this project, I practiced the following JavaScript concepts:

* Variables
* Arrays
* Objects
* Functions
* Loops
* Conditional Statements
* Switch Case
* Input Validation
* Object Manipulation
* CRUD Operations
* Menu-driven Programming

---

## Installation

Clone this repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd Inventory-Management-System
```

Install the required package:

```bash
npm install readline-sync
```

Run the project:

```bash
node index.js
```

> Replace `index.js` with your file name if it is different.

---

## Sample Menu

```text
1. Add Product
2. Display All Products
3. Search Products
4. Update Product
5. Delete Product
6. Sell a Product
7. Restock a Product
0. Exit
```

---

## What I Learned

This project helped me understand how to organize code into small reusable functions instead of writing everything in one place. It also improved my confidence in working with arrays of objects, implementing CRUD operations, validating user input, and building a menu-driven application.

While developing this project, I focused on writing the logic myself and improving my problem-solving skills. It was a good exercise in understanding how different parts of a program work together.

---

## Future Improvements

Some features that can be added in future versions:

* Save inventory data to a file or database
* Sort products by name or price
* Display low-stock alerts
* Generate sales reports
* Add login authentication
* Improve the console interface with better formatting

---

## Author

**WASIKARAN**

This project was created as part of my JavaScript learning journey to strengthen my programming fundamentals and logic-building skills.
