const API = "https://expense-tracker-final-f9z6.onrender.com/api/expenses";

document.getElementById("addBtn").addEventListener("click", addExpense);

// Load expenses
async function loadExpenses() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(exp => {
      const div = document.createElement("div");
      div.className = "expense";

      div.innerHTML = `
        <b>${exp.category}</b> - ₱${exp.amount} <br>
        ${exp.date}
        <div class="actions">
          <button onclick="updateExpense(${exp.id})">Edit</button>
          <button class="delete" onclick="deleteExpense(${exp.id})">Delete</button>
        </div>
      `;

      list.appendChild(div);
    });

  } catch (err) {
    console.error("Error loading:", err);
  }
}

// Add expense
async function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  if (!amount || !category || !date) {
    alert("Fill all fields!");
    return;
  }

  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: Number(amount),
        category,
        date
      })
    });

    const data = await res.json();
    console.log("Added:", data);

    // clear inputs
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";

    loadExpenses();

  } catch (err) {
    console.error("Error adding:", err);
  }
}

// Delete
async function deleteExpense(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    loadExpenses();

  } catch (err) {
    console.error("Error deleting:", err);
  }
}

// Update
async function updateExpense(id) {
  const newAmount = prompt("Enter new amount:");

  if (!newAmount) return;

  try {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: Number(newAmount)
      })
    });

    loadExpenses();

  } catch (err) {
    console.error("Error updating:", err);
  }
}

// Start
loadExpenses();