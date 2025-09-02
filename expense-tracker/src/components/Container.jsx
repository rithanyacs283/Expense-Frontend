import { useEffect, useState } from "react";
import History from "./History";
import ExpenseForm from "./ExpenseForm";
import { toast } from "react-toastify";
import BalanceContainer from "./BalanceContainer";

const INITIAL_EXPENSE = [
  { id: 1, title: "Salary", amount: 1000 },
  { id: 2, title: "Rent", amount: -200 },
];

const Container = () => {
  const [transactions, setTransactions] = useState(INITIAL_EXPENSE);
  const [editItem, setEditItem] = useState(null);

  const addExpense = async (title, amount) => {
    try {
      await fetch("https://expense-backend-1zqd.onrender.com/addExpense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount }),
      });
      toast.success("Transaction added successfully");
      getExpenses();
    } catch (err) {
      toast.error("Failed to add expense");
      console.error(err);
    }
  };

  const getExpenses = async () => {
    try {
      const response = await fetch("https://expense-backend-1zqd.onrender.com/getExpenses");
      const data = await response.json();
      setTransactions(data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await fetch("https://expense-backend-1zqd.onrender.com/deleteExpense", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      toast.info("Transaction deleted");
      getExpenses();
    } catch (err) {
      toast.error("Failed to delete expense");
      console.error(err);
    }
  };

  // ✅ Update expense (local state only – you might want to hook it to backend later)
  const updateExpense = (id, title, amount) => {
    const res = transactions.map((txn) =>
      txn.id === id ? { id, title, amount } : txn
    );
    setTransactions(res);
    toast.success("Transaction updated");
  };

  const editExpense = (item) => setEditItem(item);

  useEffect(() => {
    getExpenses();
  }, []);

  return (
    <div className="container">
      <h2>Expense Tracker</h2>
      <BalanceContainer transactions={transactions} />
      <History
        transactions={transactions}
        deleteExpense={deleteExpense}
        editExpense={editExpense}
      />
      <ExpenseForm
        addExpense={addExpense}
        editItem={editItem}
        updateExpense={updateExpense}
        setEditItem={setEditItem}
      />
    </div>
  );
};

export default Container;
