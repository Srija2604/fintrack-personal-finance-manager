import {
  FaHome,
  FaWallet,
  FaChartPie,
  FaCog,
} from "react-icons/fa";

function Sidebar({
  dashboardRef,
  transactionRef,
  reportsRef,
  openSettings,
  activeMenu,
  setActiveMenu,
}) {
  return (
    <div className="sidebar">
      <div className="logo">
        💰 FinTrack
      </div>

      <ul>
        {/* Dashboard */}
        <li
          className={activeMenu === "Dashboard" ? "active" : ""}
          onClick={() => {
            setActiveMenu("Dashboard");
            dashboardRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          <FaHome />
          <span>Dashboard</span>
        </li>

        {/* Transactions */}
        <li
          className={activeMenu === "Transactions" ? "active" : ""}
          onClick={() => {
            setActiveMenu("Transactions");
            transactionRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          <FaWallet />
          <span>Transactions</span>
        </li>

        {/* Reports */}
        <li
          className={activeMenu === "Reports" ? "active" : ""}
          onClick={() => {
            setActiveMenu("Reports");
            reportsRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          <FaChartPie />
          <span>Reports</span>
        </li>

        {/* Settings */}
        <li
          className={activeMenu === "Settings" ? "active" : ""}
          onClick={() => {
            setActiveMenu("Settings");
            openSettings();
          }}
        >
          <FaCog />
          <span>Settings</span>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;