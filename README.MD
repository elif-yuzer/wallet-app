# 💰 Expense Tracker App

A dynamic and user-friendly web application to track income and expenses. Built with **Vanilla JavaScript**, this project focuses on **DOM manipulation**, **state management**, and **LocalStorage** persistence.

![Project Demo](demo.gif)
*(The application in action)*

## 🚀 Features

* **Add Income & Expenses:** Easily input transaction details.
* **Real-time Calculation:** Automatically updates total income, total expense, and remaining balance.
* **Data Persistence:** Uses `LocalStorage` so data is never lost on page refresh.
* **Delete Items:** Remove specific expense items; the balance updates instantly.
* **Reset All:** A "Clear Data" feature to wipe all records from memory and storage.

## 🛠️ Technologies Used

* **HTML5** (Semantic structure)
* **CSS3 / Bootstrap** (Responsive design and styling)
* **JavaScript (ES6+)** (Logic, DOM Manipulation, Array Methods)

---

## 🧠 The Learning Process: Challenges & Solutions

This project was a significant milestone in understanding how **State** and **UI** interact. Here are some specific challenges I faced and how I solved them:

| Challenge / Mistake | The Solution & Action Taken |
| :--- | :--- |
| **Selecting the Wrong Elements** <br> Initially, I tried to get `.value` from `<button>` or `<form>` elements, which returned `undefined`. | **Precise DOM Selection:** I learned the importance of targeting the specific `<input>` elements to retrieve user data correctly. |
| **UI vs. Data Sync** <br> I was updating the screen (`innerHTML`) but forgetting to update the Array or LocalStorage. The data would disappear on refresh. | **State-Driven Development:** I adopted a pattern where **Data is the Single Source of Truth**. I update the array first, save it to Storage, and *then* render the UI based on that array. |
| **Calculations Not Updating** <br> When deleting an item, the "Total Expense" wouldn't update automatically. | **Centralized Functions:** I created a `calculate()` function and triggered it on every event (Add, Delete, Load) to ensure the math is always correct. |
| **Complex Array Math** <br> It was hard to sum up values inside an array of objects. | **Array.reduce():** I mastered the `.reduce()` method to sum up specific properties (`amount`) of objects within the array efficiently. |

---

## 💻 Code Highlights

Here is a snippet showing how I handled the deletion logic while keeping the State and UI in sync:

```javascript
// Example: Removing an item securely
harcamaBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("fa-trash-can")) {
    const id = Number(e.target.dataset.id);
    
    // 1. Remove from Array (State)
    harcamalarDizisi = harcamalarDizisi.filter((item) => item.id !== id);
    
    // 2. Update Storage
    harcamayiKaydet();
    
    // 3. Update UI & Calculations
    e.target.closest("tr").remove();
    gelirgiderHesapla();
  }
});


Key Takeaways
Through this project, I strengthened my understanding of:

CRUD Operations: Create, Read, Update, Delete flow in JavaScript.

Event Delegation: Using a single event listener on the parent (tbody) to manage dynamic child elements.

LocalStorage: How to store and retrieve JSON data.

Clean Code: separating concerns into distinct functions (save, render, calculate).

🏁 How to Run
Clone this repository.

Open index.html in your browser.

Start tracking your budget!

<div align="center">

  Developed with ❤️ by **[Elif Yüzer](https://github.com/elif-yuzer/wallet-app)**
  
  *Life is more enjoyable with coding 😎*

</div>