import { useState, useEffect, useRef } from "react";
import "./App.css";
import { formatDate } from "./utils/formatDate";
import SettingsModal from "./components/SettingsModal";
import ChartSection from "./components/ChartSection";
import MonthlyChart from "./components/MonthlyChart";
import DeleteConfirmModal from "./components/DeleteConfirmModal.jsx";
import TransactionList from "./components/TransactionList";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import AddTransactionModal from "./components/AddTransactionModal";
import RecentTransactions from "./components/RecentTransactions";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
 const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [search, setSearch] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
const [selectedId, setSelectedId] = useState(null);
const dashboardRef = useRef(null);
const transactionRef = useRef(null);
const reportsRef = useRef(null);
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("darkMode") === "true";
});
  const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem("transactions");

  if (saved) {
    const oldTransactions = JSON.parse(saved);

  return oldTransactions.map((item) => ({
  ...item,
  id: item.id || Date.now() + Math.random(),
  date: item.date || "",
  category: item.category || "Other",
}));  
  }

  return [];
});
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);
  useEffect(() => {
  localStorage.setItem("darkMode", darkMode);
}, [darkMode]);
  
const deleteTransaction = (id) => {
  setSelectedId(id);
  setShowDeleteModal(true);
};
const addTransaction = (transaction) => {
  setTransactions((prev) => [
    ...prev,
    {
     
  ...transaction,
  id: Date.now(),
  date: transaction.date || "",
  category: transaction.category || "Other",
},
    
  ]);
};
const confirmDelete = () => {
  setTransactions((prev) =>
    prev.filter((item) => item.id !== selectedId)
  );

  setShowDeleteModal(false);
  setSelectedId(null);
};
const exportCSV = () => {
  if (transactions.length === 0) {
    alert("No transactions to export.");
    return;
  }

  const headers = [
  "Title",
  "Amount",
  "Type",
  "Category",
  "Date",
];

  const rows = transactions.map((item) => [
  item.title,
  item.amount,
  item.type,
  item.category,
  formatDate(item.date),
]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "transactions.csv";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
const updateTransaction = (updatedTransaction) => {
  setTransactions((prev) =>
    prev.map((item) =>
      item.id === updatedTransaction.id ? updatedTransaction : item
    )
  );
  setEditingTransaction(null);
};
  const searchResults = transactions.filter((item) => {
  const matchesSearch = item.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || item.type === filter;

  return matchesSearch && matchesFilter;
});
const filteredTransactions = transactions.filter((item) => {
  return filter === "All" || item.type === filter;
});

  

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Sidebar 
      dashboardRef={dashboardRef}
      transactionRef={transactionRef}
      reportsRef={reportsRef}
  openSettings={() => setShowSettings(true)}
  activeMenu={activeMenu}
  setActiveMenu={setActiveMenu}
      />

      <div className="main-content">
       <Header
  openModal={() => setShowModal(true)}
  search={search}
  setSearch={setSearch}
  searchResults={searchResults}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>
   <div ref={dashboardRef}>
  <Dashboard transactions={transactions} />
</div>

<RecentTransactions transactions={transactions} />
<div ref={reportsRef}>
<ChartSection transactions={transactions} />

<MonthlyChart transactions={transactions} /> 
</div>
{showSettings && (
  <SettingsModal
    closeModal={() => setShowSettings(false)}
  />
)} 

<div className="top-actions">

  <button
    className="export-btn"
    onClick={exportCSV}
  >
    Export CSV
  </button>

</div>
<div className="filter-buttons">
  <button
    className={filter === "All" ? "active-filter" : ""}
    onClick={() => setFilter("All")}
  >
    All
  </button>

  <button
    className={filter === "Income" ? "active-filter" : ""}
    onClick={() => setFilter("Income")}
  >
    Income
  </button>

  <button
    className={filter === "Expense" ? "active-filter" : ""}
    onClick={() => setFilter("Expense")}
  >
    Expense
  </button>
</div>
<div ref={transactionRef}>
  <TransactionList
    transactions={filteredTransactions}
    deleteTransaction={deleteTransaction}
    setEditingTransaction={setEditingTransaction}
    openModal={() => setShowModal(true)}
  />
</div>
        {showModal && (
    <AddTransactionModal
  addTransaction={addTransaction}
  updateTransaction={updateTransaction}
  editingTransaction={editingTransaction}
  closeModal={() => {
    setShowModal(false);
    setEditingTransaction(null);
  }}
/>
        )}
{showDeleteModal && (
  <DeleteConfirmModal
    onCancel={() => {
      setShowDeleteModal(false);
      setSelectedId(null);
    }}
    onConfirm={confirmDelete}
  />
)}
  
      </div>
    </div>
  );
}

export default App;
