import { useEffect, useState } from "react";
import { ethers } from "ethers";
import "./App.css";
import {
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
  STATUS
} from "./contract";

function shortAddress(address) {
  if (!address) return "Not connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatDate(timestamp) {
  if (!timestamp || timestamp === 0) return "—";

  return new Date(Number(timestamp) * 1000).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );
}

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    issued: 248,
    retired: 64,
    tonnesIssued: 12480,
    tonnesRetired: 3180,
    activeListings: 27
  });

  const [credits, setCredits] = useState([
    {
      id: 1,
      project: "Solar Energy Project",
      type: "Renewable Energy",
      location: "Kerala, India",
      vintage: 2026,
      tonnes: 10,
      status: "ACTIVE",
      owner: "0x71C...29A1",
      price: "0.15 ETH"
    },
    {
      id: 2,
      project: "Mangrove Restoration",
      type: "Nature Based",
      location: "Tamil Nadu, India",
      vintage: 2025,
      tonnes: 25,
      status: "LISTED",
      owner: "0x8A2...77F4",
      price: "0.32 ETH"
    },
    {
      id: 3,
      project: "Wind Farm Initiative",
      type: "Renewable Energy",
      location: "Rajasthan, India",
      vintage: 2026,
      tonnes: 40,
      status: "ACTIVE",
      owner: "0x44B...A91C",
      price: "0.58 ETH"
    },
    {
      id: 4,
      project: "Forest Conservation",
      type: "Forestry",
      location: "Karnataka, India",
      vintage: 2024,
      tonnes: 15,
      status: "RETIRED",
      owner: "0x91D...442A",
      price: "—"
    }
  ]);

  const [activity, setActivity] = useState([
    {
      type: "RETIREMENT",
      title: "Credit #104 retired",
      detail: "25 tCO₂e permanently retired",
      time: "2 min ago"
    },
    {
      type: "PURCHASE",
      title: "Credit #208 purchased",
      detail: "Ownership transferred on-chain",
      time: "8 min ago"
    },
    {
      type: "ISSUANCE",
      title: "Credit #248 issued",
      detail: "Solar Energy Project · 50 tCO₂e",
      time: "14 min ago"
    },
    {
      type: "LISTING",
      title: "Credit #217 listed",
      detail: "0.42 ETH asking price",
      time: "21 min ago"
    }
  ]);

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask.");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);

      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const carbonContract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      setAccount(address);
      setContract(carbonContract);

      await loadBlockchainStats(carbonContract);
    } catch (error) {
      console.error(error);
      alert("Wallet connection failed.");
    }
  }

  async function loadBlockchainStats(instance) {
    try {
      const issued = await instance.totalCreditsIssued();
      const retired = await instance.totalCreditsRetired();
      const tonnesIssued = await instance.totalTonnesIssued();
      const tonnesRetired = await instance.totalTonnesRetired();

      setStats((previous) => ({
        ...previous,
        issued: Number(issued),
        retired: Number(retired),
        tonnesIssued: Number(tonnesIssued),
        tonnesRetired: Number(tonnesRetired)
      }));
    } catch (error) {
      console.log(
        "Using dashboard demo statistics until contract is connected."
      );
    }
  }

  async function refreshData() {
    if (contract) {
      await loadBlockchainStats(contract);
    }
  }

  async function simulatePurchase(id) {
    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 800)
    );

    setCredits((previous) =>
      previous.map((credit) =>
        credit.id === id
          ? {
              ...credit,
              status: "ACTIVE",
              owner: account
                ? shortAddress(account)
                : "Connected Wallet"
            }
          : credit
      )
    );

    setActivity((previous) => [
      {
        type: "PURCHASE",
        title: `Credit #${id} purchased`,
        detail: "Ownership transferred to connected wallet",
        time: "Just now"
      },
      ...previous
    ]);

    setLoading(false);
  }

  async function simulateRetirement(id) {
    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 800)
    );

    setCredits((previous) =>
      previous.map((credit) =>
        credit.id === id
          ? {
              ...credit,
              status: "RETIRED",
              price: "—"
            }
          : credit
      )
    );

    setStats((previous) => ({
      ...previous,
      retired: previous.retired + 1
    }));

    setActivity((previous) => [
      {
        type: "RETIREMENT",
        title: `Credit #${id} retired`,
        detail: "Credit permanently removed from circulation",
        time: "Just now"
      },
      ...previous
    ]);

    setLoading(false);
  }

  const listedCredits = credits.filter(
    (credit) => credit.status === "LISTED"
  );

  const ownedCredits = credits.filter(
    (credit) =>
      credit.owner === shortAddress(account) ||
      credit.status === "ACTIVE"
  );

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">◈</div>

          <div>
            <h2>CarbonX</h2>
            <span>Blockchain Marketplace</span>
          </div>
        </div>

        <div className="network-pill">
          <span className="network-dot"></span>
          Local Test Network
        </div>

        <nav>

          <button
            className={activePage === "dashboard" ? "nav-active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            <span>▦</span>
            Dashboard
          </button>

          <button
            className={activePage === "marketplace" ? "nav-active" : ""}
            onClick={() => setActivePage("marketplace")}
          >
            <span>◇</span>
            Marketplace
          </button>

          <button
            className={activePage === "portfolio" ? "nav-active" : ""}
            onClick={() => setActivePage("portfolio")}
          >
            <span>◫</span>
            My Portfolio
          </button>

          <button
            className={activePage === "retirement" ? "nav-active" : ""}
            onClick={() => setActivePage("retirement")}
          >
            <span>✓</span>
            Retirement
          </button>

          <button
            className={activePage === "issuer" ? "nav-active" : ""}
            onClick={() => setActivePage("issuer")}
          >
            <span>＋</span>
            Issue Credit
          </button>

        </nav>

        <div className="sidebar-bottom">

          <div className="security-box">
            <div className="security-icon">✓</div>

            <div>
              <strong>On-chain Verified</strong>
              <span>Immutable audit trail</span>
            </div>
          </div>

          <div className="demo-label">
            EDUCATIONAL SIMULATION
          </div>

        </div>

      </aside>


      {/* MAIN */}

      <main className="main">

        <header className="topbar">

          <div>
            <div className="breadcrumb">
              CarbonX / {activePage}
            </div>

            <h1>
              {activePage === "dashboard" &&
                "Carbon Credit Command Center"}

              {activePage === "marketplace" &&
                "Carbon Credit Marketplace"}

              {activePage === "portfolio" &&
                "My Carbon Portfolio"}

              {activePage === "retirement" &&
                "Retirement Registry"}

              {activePage === "issuer" &&
                "Issue Carbon Credit"}
            </h1>
          </div>

          <div className="top-actions">

            <button
              className="refresh"
              onClick={refreshData}
            >
              ↻
            </button>

            {account ? (
              <div className="wallet-connected">
                <span className="wallet-dot"></span>
                {shortAddress(account)}
              </div>
            ) : (
              <button
                className="connect-btn"
                onClick={connectWallet}
              >
                Connect Wallet
              </button>
            )}

          </div>

        </header>


        {/* DASHBOARD */}

        {activePage === "dashboard" && (

          <>

            <section className="hero">

              <div className="hero-content">

                <div className="hero-tag">
                  BLOCKCHAIN CARBON MARKET
                </div>

                <h2>
                  Transparent carbon markets.
                  <br />
                  <span>Powered by blockchain.</span>
                </h2>

                <p>
                  Issue, trade, transfer and permanently retire
                  simulated carbon credits with an immutable
                  on-chain audit trail.
                </p>

                <div className="hero-buttons">
                  <button
                    onClick={() =>
                      setActivePage("marketplace")
                    }
                    className="primary-btn"
                  >
                    Explore Marketplace →
                  </button>

                  <button
                    onClick={() =>
                      setActivePage("issuer")
                    }
                    className="secondary-btn"
                  >
                    Issue Credit
                  </button>
                </div>

              </div>

              <div className="hero-orb">
                <div className="orb-ring ring-one"></div>
                <div className="orb-ring ring-two"></div>
                <div className="orb-core">
                  <span>CO₂</span>
                  <small>ON CHAIN</small>
                </div>
              </div>

            </section>


            <section className="stats-grid">

              <StatCard
                title="Credits Issued"
                value={stats.issued}
                suffix=""
                icon="◈"
                trend="+12.4%"
              />

              <StatCard
                title="Carbon Volume"
                value={stats.tonnesIssued.toLocaleString()}
                suffix=" tCO₂e"
                icon="◌"
                trend="+8.7%"
              />

              <StatCard
                title="Credits Retired"
                value={stats.retired}
                suffix=""
                icon="✓"
                trend="+18.2%"
              />

              <StatCard
                title="Carbon Retired"
                value={stats.tonnesRetired.toLocaleString()}
                suffix=" tCO₂e"
                icon="◎"
                trend="+14.1%"
              />

            </section>


            <div className="dashboard-grid">

              <section className="panel activity-panel">

                <div className="panel-header">

                  <div>
                    <h3>Live Activity</h3>
                    <span>Recent blockchain events</span>
                  </div>

                  <span className="live">
                    <i></i> LIVE
                  </span>

                </div>

                <div className="activity-list">

                  {activity.map((item, index) => (

                    <div
                      className="activity-item"
                      key={index}
                    >

                      <div className={`activity-icon ${item.type.toLowerCase()}`}>
                        {item.type === "RETIREMENT" && "✓"}
                        {item.type === "PURCHASE" && "↗"}
                        {item.type === "ISSUANCE" && "＋"}
                        {item.type === "LISTING" && "◇"}
                      </div>

                      <div className="activity-text">
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </div>

                      <time>{item.time}</time>

                    </div>

                  ))}

                </div>

              </section>


              <section className="panel supply-panel">

                <div className="panel-header">
                  <div>
                    <h3>Carbon Supply</h3>
                    <span>Platform-wide metrics</span>
                  </div>
                </div>

                <div className="supply-chart">

                  <div
                    className="chart-ring"
                    style={{
                      "--progress":
                        `${Math.min(
                          100,
                          Math.round(
                            (stats.tonnesRetired /
                              stats.tonnesIssued) *
                              100
                          )
                        )}%`
                    }}
                  >
                    <div>
                      <strong>
                        {Math.round(
                          (stats.tonnesRetired /
                            stats.tonnesIssued) *
                            100
                        )}%
                      </strong>
                      <span>retired</span>
                    </div>
                  </div>

                  <div className="supply-details">

                    <div>
                      <span className="legend active"></span>
                      <p>Active Supply</p>
                      <strong>
                        {(
                          stats.tonnesIssued -
                          stats.tonnesRetired
                        ).toLocaleString()}{" "}
                        tCO₂e
                      </strong>
                    </div>

                    <div>
                      <span className="legend retired"></span>
                      <p>Retired</p>
                      <strong>
                        {stats.tonnesRetired.toLocaleString()}{" "}
                        tCO₂e
                      </strong>
                    </div>

                  </div>

                </div>

              </section>

            </div>


            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>Featured Carbon Credits</h3>
                  <span>Simulated assets available on the marketplace</span>
                </div>

                <button
                  className="text-button"
                  onClick={() =>
                    setActivePage("marketplace")
                  }
                >
                  View Marketplace →
                </button>

              </div>

              <CreditTable
                credits={credits.slice(0, 4)}
                onBuy={simulatePurchase}
                onRetire={simulateRetirement}
                loading={loading}
              />

            </section>

          </>
        )}


        {/* MARKETPLACE */}

        {activePage === "marketplace" && (

          <section className="page-section">

            <div className="market-controls">

              <div className="search-box">
                <span>⌕</span>
                <input
                  placeholder="Search projects, locations..."
                />
              </div>

              <button className="filter-btn">
                All Projects ▾
              </button>

              <button className="filter-btn">
                Renewable Energy ▾
              </button>

            </div>

            <div className="market-grid">

              {credits.map((credit) => (

                <div
                  className="credit-card"
                  key={credit.id}
                >

                  <div className="credit-card-top">

                    <div className="project-icon">
                      {credit.type === "Forestry"
                        ? "♧"
                        : credit.type === "Nature Based"
                        ? "♢"
                        : "☼"}
                    </div>

                    <span
                      className={`status ${credit.status.toLowerCase()}`}
                    >
                      {credit.status}
                    </span>

                  </div>

                  <h3>{credit.project}</h3>

                  <p className="project-type">
                    {credit.type}
                  </p>

                  <div className="credit-info">

                    <div>
                      <span>LOCATION</span>
                      <strong>{credit.location}</strong>
                    </div>

                    <div>
                      <span>VINTAGE</span>
                      <strong>{credit.vintage}</strong>
                    </div>

                    <div>
                      <span>QUANTITY</span>
                      <strong>{credit.tonnes} tCO₂e</strong>
                    </div>

                  </div>

                  <div className="card-footer">

                    <div>
                      <span>PRICE</span>
                      <strong>{credit.price}</strong>
                    </div>

                    {credit.status === "LISTED" ? (
                      <button
                        className="buy-button"
                        onClick={() =>
                          simulatePurchase(credit.id)
                        }
                        disabled={loading}
                      >
                        {loading ? "Processing..." : "Buy Credit"}
                      </button>
                    ) : (
                      <button
                        className="details-button"
                      >
                        View Details
                      </button>
                    )}

                  </div>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* PORTFOLIO */}

        {activePage === "portfolio" && (

          <section className="page-section">

            <div className="portfolio-summary">

              <div>
                <span>PORTFOLIO VALUE</span>
                <strong>0.73 ETH</strong>
              </div>

              <div>
                <span>OWNED CREDITS</span>
                <strong>{ownedCredits.length}</strong>
              </div>

              <div>
                <span>CARBON HOLDINGS</span>
                <strong>65 tCO₂e</strong>
              </div>

              <div>
                <span>RETIRED</span>
                <strong>25 tCO₂e</strong>
              </div>

            </div>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>My Carbon Assets</h3>
                  <span>On-chain credit ownership</span>
                </div>

              </div>

              <CreditTable
                credits={ownedCredits}
                onBuy={simulatePurchase}
                onRetire={simulateRetirement}
                loading={loading}
                portfolio
              />

            </section>

          </section>

        )}


        {/* RETIREMENT */}

        {activePage === "retirement" && (

          <section className="page-section">

            <div className="retirement-banner">

              <div className="retirement-symbol">
                ✓
              </div>

              <div>
                <span>IMMUTABLE RETIREMENT REGISTRY</span>
                <h2>
                  Permanently remove credits from circulation.
                </h2>
                <p>
                  Every retirement creates an auditable
                  blockchain event and cannot be reversed.
                </p>
              </div>

            </div>

            <section className="panel">

              <div className="panel-header">
                <div>
                  <h3>Retired Credits</h3>
                  <span>
                    Permanently retired simulated carbon assets
                  </span>
                </div>
              </div>

              {credits
                .filter(
                  (credit) => credit.status === "RETIRED"
                )
                .map((credit) => (

                  <div
                    className="retirement-record"
                    key={credit.id}
                  >

                    <div className="retired-check">
                      ✓
                    </div>

                    <div className="retired-main">
                      <strong>
                        Credit #{credit.id} · {credit.project}
                      </strong>

                      <span>
                        {credit.tonnes} tCO₂e · Vintage{" "}
                        {credit.vintage}
                      </span>
                    </div>

                    <div>
                      <span>RETIRED</span>
                      <strong>21 Aug 2026</strong>
                    </div>

                    <div>
                      <span>STATUS</span>
                      <strong className="green-text">
                        PERMANENT
                      </strong>
                    </div>

                  </div>

                ))}

            </section>

          </section>

        )}


        {/* ISSUER */}

        {activePage === "issuer" && (

          <section className="page-section">

            <div className="form-panel">

              <div className="form-heading">
                <div className="project-icon large">
                  ＋
                </div>

                <div>
                  <h2>Issue Carbon Credit</h2>
                  <p>
                    Create a simulated tokenized carbon asset
                    on-chain.
                  </p>
                </div>
              </div>

              <div className="simulation-warning">
                <strong>Educational Simulation</strong>
                <span>
                  Credits created through this platform are
                  simulated and are not legally recognized
                  carbon credits.
                </span>
              </div>

              <div className="form-grid">

                <label>
                  Project Name
                  <input
                    defaultValue="Solar Energy Project"
                  />
                </label>

                <label>
                  Project Type
                  <select defaultValue="Renewable Energy">
                    <option>Renewable Energy</option>
                    <option>Nature Based</option>
                    <option>Forestry</option>
                    <option>Energy Efficiency</option>
                  </select>
                </label>

                <label>
                  Location
                  <input
                    defaultValue="Kerala, India"
                  />
                </label>

                <label>
                  Vintage Year
                  <input
                    type="number"
                    defaultValue="2026"
                  />
                </label>

                <label>
                  CO₂e Quantity
                  <input
                    type="number"
                    defaultValue="50"
                  />
                </label>

                <label>
                  Owner Wallet
                  <input
                    placeholder="0x..."
                    defaultValue={
                      account || "0x71C...29A1"
                    }
                  />
                </label>

                <label className="full">
                  Metadata Hash
                  <input
                    defaultValue="ipfs://simulated-project-001"
                  />
                </label>

              </div>

              <button
                className="issue-button"
                onClick={() => {
                  alert(
                    "Demo issuance prepared. Connect the authorized issuer wallet to submit the real contract transaction."
                  );
                }}
              >
                Issue Simulated Credit →
              </button>

            </div>

          </section>

        )}

        <footer>
          <span>
            CarbonX · Blockchain Carbon Credit Trading Platform
          </span>

          <span>
            Simulated data · Educational use only
          </span>
        </footer>

      </main>

    </div>
  );
}


function StatCard({
  title,
  value,
  suffix,
  icon,
  trend
}) {
  return (
    <div className="stat-card">

      <div className="stat-top">

        <div className="stat-icon">
          {icon}
        </div>

        <span className="trend">
          ↑ {trend}
        </span>

      </div>

      <span className="stat-title">
        {title}
      </span>

      <strong className="stat-value">
        {value}
        <small>{suffix}</small>
      </strong>

    </div>
  );
}


function CreditTable({
  credits,
  onBuy,
  onRetire,
  loading
}) {
  return (
    <div className="table-wrapper">

      <table>

        <thead>
          <tr>
            <th>PROJECT</th>
            <th>ID</th>
            <th>VINTAGE</th>
            <th>QUANTITY</th>
            <th>STATUS</th>
            <th>OWNER</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>

          {credits.map((credit) => (

            <tr key={credit.id}>

              <td>
                <div className="project-cell">

                  <div className="mini-project-icon">
                    {credit.type === "Forestry"
                      ? "♧"
                      : "☼"}
                  </div>

                  <div>
                    <strong>
                      {credit.project}
                    </strong>

                    <span>
                      {credit.type}
                    </span>
                  </div>

                </div>
              </td>

              <td>
                <span className="credit-id">
                  #CC-{String(credit.id).padStart(4, "0")}
                </span>
              </td>

              <td>{credit.vintage}</td>

              <td>
                <strong>{credit.tonnes}</strong>{" "}
                tCO₂e
              </td>

              <td>
                <span
                  className={`status ${credit.status.toLowerCase()}`}
                >
                  {credit.status}
                </span>
              </td>

              <td>
                <span className="owner">
                  {credit.owner}
                </span>
              </td>

              <td>

                {credit.status === "LISTED" && (
                  <button
                    className="table-action buy"
                    onClick={() =>
                      onBuy(credit.id)
                    }
                    disabled={loading}
                  >
                    Buy
                  </button>
                )}

                {credit.status === "ACTIVE" && (
                  <button
                    className="table-action retire"
                    onClick={() =>
                      onRetire(credit.id)
                    }
                    disabled={loading}
                  >
                    Retire
                  </button>
                )}

                {credit.status === "RETIRED" && (
                  <span className="locked">
                    Locked
                  </span>
                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;