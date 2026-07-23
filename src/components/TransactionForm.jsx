import { useState } from "react";
function TransactionForm({ addTransaction }) {
    const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("Income");
const [category, setCategory] = useState("Salary");
const [date, setDate] = useState("");
const handleSubmit = () => {

  const newTransaction = {
    title: title,
    amount: Number(amount),
    type: type,
    category: category,
    date: date
  };

  addTransaction(newTransaction);

};
  return (
    <div className="transaction-form">
      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

    <select
    value={type}
    onChange={(e) => setType(e.target.value)}
    >  
        <option>Income</option>
        <option>Expense</option>
      </select>
    <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  {type === "Income" ? (
    <>
      <option>Salary</option>
      <option>Freelancing</option>
      <option>Business</option>
      <option>Investment</option>
      <option>Gift</option>
    </>
  ) : (
    <>
      <option>Food</option>
      <option>Shopping</option>
      <option>Travel</option>
      <option>Medical</option>
      <option>Education</option>
      <option>Entertainment</option>
      <option>Others</option>
    </>
  )}
</select>
<input
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>
      <button onClick={handleSubmit}>
  Add Transaction
</button>
    </div>
  );
}

export default TransactionForm;