/*import { useEffect, useState } from "react";
const ExpenseForm = (props) => {
    const {addExpense, editItem, updateExpense, setEditItem} = props;
    const [title, setTitle] = useState("")
    const [amount, setAmount]=useState("")
    useEffect(() => {
        setTitle(editItem?.title || "")
        setAmount(editItem?.amount || "")
    }, [editItem])
    const handleTitleChange = (e) => {
        setTitle(e.target.value)
    }
    const handleAmountChange = (e) => {
        setAmount(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(editItem){
            updateExpense(editItem.id, title, amount)
            setEditItem(null)
        }else{
            addExpense(title,amount)
        }
    };
    return (
        <div className="expense-form">
            <h4>Add Transaction</h4>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" name="title" value={title} onChange={handleTitleChange}/>
                </div>
                <div>
                    <label htmlFor="amount">Amount</label>
                    <input type="number" id="amount" name="amount" value={amount} onChange={handleAmountChange} />
                </div>
                <button type="submit">{editItem ? "Edit" : "Add"} Transaction</button>
            </form>
        </div>
    )
}
export default ExpenseForm;*/

import { useEffect, useState } from "react";

const ExpenseForm = (props) => {
  const { addExpense, editItem, updateExpense, setEditItem } = props;
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    setTitle(editItem?.title || "");
    setAmount(editItem?.amount || "");
    setCategory(editItem?.category || "");
    setDate(editItem?.date || "");
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editItem) {
      updateExpense(editItem.id, title, amount, category, date);
      setEditItem(null);
    } else {
      addExpense(title, amount, category, date);
    }
    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="expense-form">
      <h4>{editItem ? "Edit Transaction" : "Add Transaction"}</h4>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Food, Rent, Travel"
          />
        </div>
        <div>
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <button type="submit">
          {editItem ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
