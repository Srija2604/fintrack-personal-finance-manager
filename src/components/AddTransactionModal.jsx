import { useState, useEffect } from "react";

function AddTransactionModal({
  addTransaction,
  closeModal,
  editingTransaction,
  updateTransaction,
}) {
const [category, setCategory] = useState("Salary");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("Income");
  const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Gift",
  "Other",
];

const expenseCategories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Healthcare",
  "Other",
];
  useEffect(() => {
  if (editingTransaction) {
    setTitle(editingTransaction.title);
    setAmount(editingTransaction.amount);
    setType(editingTransaction.type);
    setDate(editingTransaction.date || "");
    setCategory(editingTransaction.category || "Food");
  } else {
    setTitle("");
    setAmount("");
    setType("Income");
    setDate("");
    setCategory("Salary");
  }
}, [editingTransaction]);
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount || !date || !category) {
      alert("Please fill all fields");
      return;
    }

    if (editingTransaction) {
  updateTransaction({
  ...editingTransaction,
  title,
  amount: Number(amount),
  type,
  date,
  category,
});
} else {
  addTransaction({
  title,
  amount: Number(amount),
  type,
  date,
  category,
});
}

    setTitle("");
setAmount("");
setType("Income");
setDate("");
setCategory("Food");

    closeModal();
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>
  {editingTransaction ? "Edit Transaction" : "Add Transaction"}
</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Transaction Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
  value={type}
  onChange={(e) => {
    const newType = e.target.value;
    setType(newType);

    if (newType === "Income") {
      setCategory("Salary");
    } else {
      setCategory("Food");
    }
  }}
>
            <option>Income</option>
            <option>Expense</option>
          </select>
           <input
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  {(type === "Income"
    ? incomeCategories
    : expenseCategories
  ).map((cat) => (
    <option key={cat} value={cat}>
      {cat}
    </option>
  ))}
</select>

          <div className="modal-buttons">

            <button type="submit">
  {editingTransaction ? "Update" : "Add"}
</button>

            <button
              type="button"
              onClick={closeModal}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddTransactionModal;