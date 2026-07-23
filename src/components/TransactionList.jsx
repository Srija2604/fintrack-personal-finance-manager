 import { FaEdit, FaTrash } from "react-icons/fa";
 import { formatDate } from "../utils/formatDate";
 function TransactionList({
  transactions,
  deleteTransaction,
  setEditingTransaction,
  openModal,
}){

  return (

    <div className="transaction-table">

      <h2>Transaction History</h2>
      <div className="table-container">
      <table>

        <thead>

          <tr>

            <th>Title</th>

            <th>Amount</th>

            <th>Type</th>
            <th>Category</th>
            <th>Date</th>
<th>Action</th>

          </tr>

        </thead>

        <tbody>

          {transactions.length === 0 ? (

            <tr>

              <td colSpan="6">

                No Transactions

              </td>

            </tr>

          ) : (

            transactions.map((item) => (

              <tr key={item.id}>

                <td>{item.title}</td>

                <td>₹{item.amount}</td>

               <td>{item.type}</td>

<td>{item.category}</td>

<td>{formatDate(item.date)}</td> 

<td>
  <button
  className="icon-btn edit-btn"
  onClick={() => {
    setEditingTransaction(item);
    openModal();
  }}
>
  <FaEdit />
</button>

<button
  className="icon-btn delete-btn"
  onClick={() => deleteTransaction(item.id)}
>
  <FaTrash />
</button>
</td>

              </tr>

            ))

          )}

        </tbody>

      </table>
      </div>

    </div>

  );

}

export default TransactionList;