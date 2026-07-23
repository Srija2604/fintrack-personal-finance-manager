import { formatDate } from "../utils/formatDate";
function RecentTransactions({ transactions }) {

  const recent = transactions.slice(-5).reverse();

  return (
    <div className="recent-transactions">

      <h2>Recent Transactions</h2>

      {recent.length === 0 ? (
        <p>No Transactions Yet</p>
      ) : (
        recent.map((item, index) => (

          <div className="recent-card" key={index}>

            <div>

              <h4>{item.title}</h4>

              <div>
  <small>{item.type}</small>
  <br />
  <small>{formatDate(item.date)}</small>
</div>

            </div>

            <h3
              className={
                item.type === "Income"
                  ? "income-text"
                  : "expense-text"
              }
            >
              {item.type === "Income" ? "+" : "-"}₹{item.amount}
            </h3>

          </div>

        ))
      )}

    </div>
  );
}

export default RecentTransactions;