import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaMoneyBillWave,
  FaMoneyCheckAlt,
  FaTimes,
} from "react-icons/fa";

function Header({
  openModal,
  search,
  setSearch,
  searchResults,
  darkMode,
  setDarkMode,
}) {
  return (
    <div className="header">
      <div className="search-box">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <FaTimes
            className="clear-search"
            onClick={() => setSearch("")}
          />
        )}

        {search.trim() !== "" && (
          <div className="search-dropdown">
            {searchResults.length === 0 ? (
              <div className="no-result">
                No transactions found
              </div>
            ) : (
              searchResults.map((item) => (
                <div
                  className="search-item"
                  key={item.id}
                >
                  <div className="search-left">
                    {item.type === "Income" ? (
                      <FaMoneyBillWave />
                    ) : (
                      <FaMoneyCheckAlt />
                    )}

                    <span>{item.title}</span>
                  </div>

                  <div className="search-middle">
                    {item.type}
                  </div>

                  <div className="search-right">
                    ₹{item.amount}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <div className="header-right">
        <button
          className="add-btn"
          onClick={openModal}
        >
          + Add Transaction
        </button>

        {/* Notification */}
        <FaBell
          className="header-icon"
          style={{ cursor: "pointer" }}
          onClick={() =>
            alert(
              "🔔 Notifications\n\n• No new notifications."
            )
          }
        />

        {/* Profile */}
        <FaUserCircle
          className="profile-icon"
          style={{ cursor: "pointer" }}
          onClick={() =>
            alert(
              "👤 Guest User\n\nWelcome to FinTrack!\n\nVersion: 1.0\nBuilt with React + Vite"
            )
          }
        />

        {/* Dark Mode */}
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}

export default Header;