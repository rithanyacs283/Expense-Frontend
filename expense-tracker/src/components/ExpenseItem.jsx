/*const ExpenseItem = (props) => {
    const {item,deleteExpense,editExpense} = props;
    const {title,amount,id} = item;
    const type = amount < 0 ? "negative" : "positive";
    const handleDelete = () => {
        deleteExpense(id)
    }
    const handleEdit =() => {
        editExpense(item)
    }
    return(
        <div className={`expense-item ${type}`}>
            <span className="title">{title}</span>
            <span className="amount">${amount}</span>
            <div className="btn-container">
                <button className="edit-btn" onClick={handleEdit}>Edit</button>
                <button className="delete-btn" onClick={handleDelete}>Delete</button>
            </div>
        </div>
    )
}
export default ExpenseItem;*/

const ExpenseItem = (props) => {
  const { item, deleteExpense, editExpense } = props;
  const { title, amount, id, category, date } = item;
  const type = amount < 0 ? "negative" : "positive";

  return (
    <div className={`expense-item ${type}`}>
      <div>
        <span className="title">{title}</span>
        <span className="category">({category})</span>
        <br />
        <small>{date}</small>
      </div>
      <span className="amount">${amount}</span>
      <div className="btn-container">
        <button className="edit-btn" onClick={() => editExpense(item)}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => deleteExpense(id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
