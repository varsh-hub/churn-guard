
import { useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Target,
  FileBarChart,
  Settings,
  Bell,
  Search,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Menu,
  Upload,
  CircleHelp,
  Activity,
  LogOut,
  X,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Customers", icon: Users },
  { name: "Dataset Management", icon: Database },
  { name: "AI Prediction Center", icon: BrainCircuit },
  { name: "Churn Analytics", icon: ChartNoAxesCombined },
  { name: "Retention Strategies", icon: Target },
  { name: "Reports", icon: FileBarChart },
];

const churnTrend = [
  { month: "Jan", churn: 12, retained: 88 },
  { month: "Feb", churn: 18, retained: 82 },
  { month: "Mar", churn: 15, retained: 85 },
  { month: "Apr", churn: 24, retained: 76 },
  { month: "May", churn: 19, retained: 81 },
  { month: "Jun", churn: 28, retained: 72 },
  { month: "Jul", churn: 22, retained: 78 },
  { month: "Aug", churn: 17, retained: 83 },
  { month: "Sep", churn: 25, retained: 75 },
  { month: "Oct", churn: 20, retained: 80 },
  { month: "Nov", churn: 15, retained: 85 },
  { month: "Dec", churn: 13, retained: 87 },
];

const riskData = [
  { name: "Low Risk", value: 58, color: "#16A34A" },
  { name: "Medium Risk", value: 27, color: "#F59E0B" },
  { name: "High Risk", value: 15, color: "#DC2626" },
];

const customers = [
  { name: "Olivia Martin", email: "olivia@company.com", plan: "Premium", risk: "Low", score: "12%" },
  { name: "Jackson Lee", email: "jackson@company.com", plan: "Basic", risk: "High", score: "89%" },
  { name: "Isabella Chen", email: "isabella@company.com", plan: "Standard", risk: "Medium", score: "64%" },
  { name: "Noah Williams", email: "noah@company.com", plan: "Premium", risk: "Low", score: "18%" },
  { name: "Sophia Patel", email: "sophia@company.com", plan: "Basic", risk: "High", score: "92%" },
];

const styles = `
  * { box-sizing: border-box; }
  .dashboard { min-height: 100vh; background: #f3f6fb; color: #172033; font-family: Inter, "Segoe UI", sans-serif; }
  .sidebar { position: fixed; inset: 0 auto 0 0; width: 258px; background: #171c26; color: #cbd5e1; display: flex; flex-direction: column; padding: 26px 17px; z-index: 10; }
  .brand { display: flex; align-items: center; gap: 12px; padding: 0 9px 32px; }
  .brand-icon { width: 42px; height: 42px; display: grid; place-items: center; border: 1px solid #3b82f6; border-radius: 12px; color: #60a5fa; background: #24334a; }
  .brand-name { color: white; font-size: 16px; font-weight: 800; letter-spacing: 1px; }
  .brand-sub { font-size: 9px; color: #8292aa; letter-spacing: 1.7px; margin-top: 4px; }
  .nav-label { color: #748197; font-size: 10px; letter-spacing: 1.5px; padding: 12px 12px; }
  .nav-list { display: grid; gap: 6px; }
  .nav-item { display: flex; align-items: center; gap: 12px; padding: 12px 13px; width: 100%; border: 0; border-radius: 9px; background: transparent; color: #aebbd0; font-size: 13px; text-align: left; cursor: pointer; transition: .2s; }
  .nav-item:hover { background: #263246; color: white; }
  .nav-item.active { background: #2563eb; color: white; box-shadow: 0 5px 16px #2563eb35; }
  .sidebar-bottom { margin-top: auto; border-top: 1px solid #303b4d; padding-top: 17px; }
  .workspace { margin-left: 258px; min-height: 100vh; }
  .topbar { height: 76px; padding: 0 36px; display: flex; align-items: center; justify-content: space-between; background: white; border-bottom: 1px solid #e5eaf2; }
  .top-title { font-size: 17px; font-weight: 750; color: #172033; }
  .top-subtitle { font-size: 11px; color: #8b98aa; margin-top: 4px; }
  .top-actions { display: flex; align-items: center; gap: 20px; }
  .search-box { display: flex; align-items: center; gap: 8px; background: #f5f7fb; padding: 10px 13px; border-radius: 9px; color: #8b98aa; }
  .search-box input { border: 0; outline: 0; background: transparent; width: 155px; font-size: 12px; color: #172033; }
  .icon-button { border: 0; background: #f4f6fa; color: #536176; width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; cursor: pointer; }
  .profile { display: flex; align-items: center; gap: 10px; }
  .avatar { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 50%; background: #dbeafe; color: #2563eb; font-size: 13px; font-weight: 800; }
  .profile-name { font-size: 12px; font-weight: 700; }
  .profile-role { font-size: 10px; color: #8793a5; margin-top: 3px; }
  .main-content { padding: 32px 36px 45px; max-width: 1700px; margin: auto; }
  .welcome-row { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin-bottom: 27px; }
  .welcome-title { font-size: 25px; font-weight: 800; letter-spacing: -.7px; }
  .welcome-description { font-size: 12px; color: #8491a4; margin-top: 7px; }
  .primary-button { border: 0; background: #2563eb; color: white; padding: 12px 17px; border-radius: 9px; font-weight: 650; font-size: 12px; display: inline-flex; align-items: center; gap: 9px; cursor: pointer; box-shadow: 0 5px 12px #2563eb25; }
  .primary-button:hover { background: #1d4ed8; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-bottom: 22px; }
  .stat-card { background: white; padding: 21px; border: 1px solid #e9edf4; border-radius: 13px; box-shadow: 0 3px 12px #182b4907; }
  .stat-top { display: flex; justify-content: space-between; align-items: center; }
  .stat-label { color: #7d899b; font-size: 12px; font-weight: 550; }
  .stat-icon { width: 39px; height: 39px; border-radius: 10px; display: grid; place-items: center; }
  .stat-value { font-size: 28px; font-weight: 800; letter-spacing: -.8px; margin-top: 17px; }
  .stat-foot { display: flex; gap: 6px; align-items: center; margin-top: 10px; font-size: 10px; color: #8995a7; }
  .positive { color: #16a34a; font-weight: 700; }
  .negative { color: #dc2626; font-weight: 700; }
  .charts-grid { display: grid; grid-template-columns: 1.7fr 1fr; gap: 18px; margin-bottom: 22px; }
  .panel { background: white; border: 1px solid #e9edf4; border-radius: 13px; padding: 22px; box-shadow: 0 3px 12px #182b4907; min-width: 0; }
  .panel-heading { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 22px; gap: 10px; }
  .panel-title { font-size: 14px; font-weight: 750; }
  .panel-subtitle { font-size: 10px; color: #96a1b1; margin-top: 5px; }
  .chart-area { width: 100%; height: 260px; }
  .chart-legend { display: flex; flex-wrap: wrap; gap: 17px; margin-top: 8px; }
  .legend-item { display: flex; align-items: center; gap: 6px; color: #778397; font-size: 10px; }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; }
  .risk-center { text-align: center; }
  .risk-center strong { font-size: 26px; display: block; color: #172033; }
  .risk-center span { color: #8b98aa; font-size: 10px; }
  .risk-legend { display: grid; gap: 14px; margin-top: 8px; }
  .risk-row { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #637086; }
  .risk-label { display: flex; align-items: center; gap: 8px; }
  .table-panel { padding: 22px; }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; text-align: left; white-space: nowrap; }
  th { font-size: 10px; color: #97a2b2; font-weight: 650; padding: 13px 12px; border-bottom: 1px solid #edf0f5; }
  td { font-size: 11px; padding: 15px 12px; border-bottom: 1px solid #f0f2f6; color: #526075; }
  tr:last-child td { border-bottom: 0; }
  .customer-name { color: #263348; font-weight: 700; }
  .customer-email { color: #9aa5b4; font-size: 10px; margin-top: 4px; }
  .risk-badge { display: inline-block; padding: 5px 9px; border-radius: 20px; font-size: 10px; font-weight: 700; }
  .risk-low { color: #15803d; background: #dcfce7; }
  .risk-medium { color: #b45309; background: #fef3c7; }
  .risk-high { color: #b91c1c; background: #fee2e2; }
  .section-placeholder { background: white; border: 1px solid #e9edf4; padding: 45px; border-radius: 13px; text-align: center; }
  .section-placeholder h2 { margin: 12px 0 8px; font-size: 20px; }
  .section-placeholder p { color: #8491a4; font-size: 13px; }
  .mobile-menu { display: none; }
  @media(max-width: 1100px) {
    .sidebar { width: 220px; }
    .workspace { margin-left: 220px; }
    .stats-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
    .main-content { padding: 26px 22px; }
    .topbar { padding: 0 22px; }
  }
  @media(max-width: 760px) {
    .sidebar { transform: translateX(-100%); transition: transform .25s; width: 260px; }
    .sidebar.open { transform: translateX(0); }
    .workspace { margin-left: 0; }
    .topbar { height: 66px; padding: 0 15px; }
    .mobile-menu { display: grid; }
    .top-actions { gap: 8px; }
    .search-box { display: none; }
    .profile-info, .profile > svg { display: none; }
    .main-content { padding: 23px 15px; }
    .welcome-row { align-items: flex-start; flex-direction: column; }
    .welcome-title { font-size: 22px; }
    .stats-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
    .stat-card { padding: 15px; }
    .stat-value { font-size: 23px; }
    .charts-grid { grid-template-columns: 1fr; }
    .panel { padding: 16px; }
    .chart-area { height: 230px; }
  }
  @media(max-width: 390px) {
    .stats-grid { grid-template-columns: 1fr; }
  }
`;

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState("");

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      setActivePage("Dataset Management");
    }
  };

  const renderOverview = () => (
    <>
      <div className="welcome-row">
        <div>
          <h1 className="welcome-title">Dashboard Overview</h1>
          <p className="welcome-description">
            Monitor customer health and understand churn performance.
          </p>
        </div>
        <label className="primary-button">
          <Upload size={16} />
          Upload dataset
          <input
            type="file"
            accept=".csv"
            hidden
            onChange={handleUpload}
          />
        </label>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Total Customers"
          value="12,486"
          change="+12.8%"
          note="compared to last month"
          icon={Users}
          color="#2563eb"
          background="#eff6ff"
          positive
        />
        <StatCard
          label="Churn Rate"
          value="8.42%"
          change="-2.4%"
          note="compared to last month"
          icon={Activity}
          color="#dc2626"
          background="#fef2f2"
          positive
        />
        <StatCard
          label="Revenue at Risk"
          value="$48,290"
          change="+5.6%"
          note="potential monthly revenue"
          icon={Target}
          color="#d97706"
          background="#fffbeb"
          positive={false}
        />
        <StatCard
          label="Retention Rate"
          value="91.58%"
          change="+2.4%"
          note="compared to last month"
          icon={ChartNoAxesCombined}
          color="#16a34a"
          background="#f0fdf4"
          positive
        />
      </div>

      <div className="charts-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3 className="panel-title">Customer Churn Trend</h3>
              <p className="panel-subtitle">Monthly churn percentage overview</p>
            </div>
            <span style={{ fontSize: 11, color: "#718096" }}>2026 ▾</span>
          </div>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={churnTrend}>
                <defs>
                  <linearGradient id="churnGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#edf1f6" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#929eae" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#929eae" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip />
                <Area type="monotone" dataKey="churn" stroke="#3b82f6" strokeWidth={3} fill="url(#churnGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3 className="panel-title">Customer Risk Distribution</h3>
              <p className="panel-subtitle">Customers grouped by predicted risk</p>
            </div>
          </div>
          <div style={{ height: 190, position: "relative" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={57}
                  outerRadius={82}
                  paddingAngle={4}
                  stroke="none"
                >
                  {riskData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
              <div className="risk-center">
                <strong>12.4K</strong>
                <span>Customers</span>
              </div>
            </div>
          </div>
          <div className="risk-legend">
            {riskData.map((item) => (
              <div className="risk-row" key={item.name}>
                <span className="risk-label">
                  <span className="legend-dot" style={{ background: item.color }} />
                  {item.name}
                </span>
                <strong style={{ color: "#273449" }}>{item.value}%</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h3 className="panel-title">Customers Requiring Attention</h3>
            <p className="panel-subtitle">A sample of recent customer risk predictions</p>
          </div>
          <button
            onClick={() => setActivePage("Customers")}
            style={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 11, fontWeight: 700, cursor: "pointer" }}
          >
            View all customers →
          </button>
        </div>
        <CustomerTable />
      </section>
    </>
  );

  const renderPage = () => {
    if (activePage === "Overview") return renderOverview();

    if (activePage === "Customers") {
      return (
        <>
          <PageHeading title="Customer Management" subtitle="Explore customer records and monitor individual churn risk." />
          <section className="panel table-panel">
            <CustomerTable />
          </section>
        </>
      );
    }

    if (activePage === "Dataset Management") {
      return (
        <>
          <PageHeading title="Dataset Management" subtitle="Upload and manage customer datasets for your machine learning pipeline." />
          <section className="panel" style={{ textAlign: "center", padding: "55px 20px" }}>
            <Database size={42} color="#3b82f6" />
            <h3 style={{ marginTop: 17, fontSize: 18 }}>Upload your customer dataset</h3>
            <p style={{ color: "#8793a5", fontSize: 12, margin: "9px 0 22px" }}>Choose a CSV file from your computer to begin.</p>
            <label className="primary-button">
              <Upload size={16} /> Choose CSV file
              <input type="file" accept=".csv" hidden onChange={handleUpload} />
            </label>
            {uploadedFile && (
              <p style={{ marginTop: 20, color: "#16a34a", fontSize: 12 }}>
                Selected file: {uploadedFile}
              </p>
            )}
            <p style={{ color: "#9aa5b4", fontSize: 10, marginTop: 18 }}>CSV upload selection is ready. Data processing will be connected in a later step.</p>
          </section>
        </>
      );
    }

    const descriptions = {
      "AI Prediction Center": "Prepare datasets and run machine learning churn predictions.",
      "Churn Analytics": "Explore churn patterns, trends, and customer behavior.",
      "Retention Strategies": "Plan targeted retention campaigns for at-risk customers.",
      "Reports": "Review and prepare customer retention reports.",
    };

    return (
      <>
        <PageHeading title={activePage} subtitle={descriptions[activePage] || "Manage your workspace preferences."} />
        <section className="section-placeholder">
          <BrainCircuit size={42} color="#3b82f6" />
          <h2>{activePage}</h2>
          <p>This section will be implemented in the next development steps.</p>
        </section>
      </>
    );
  };

  return (
    <div className="dashboard">
      <style>{styles}</style>

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={25} /></div>
          <div>
            <div className="brand-name">CHURN GUARD</div>
            <div className="brand-sub">INTELLIGENCE PLATFORM</div>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="nav-list">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={17} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="nav-label" style={{ marginTop: 20 }}>PREFERENCES</div>
        <button className={`nav-item ${activePage === "Organization Settings" ? "active" : ""}`} onClick={() => setActivePage("Organization Settings")}>
          <Settings size={17} /> Organization Settings
        </button>
        <button className={`nav-item ${activePage === "Help & Support" ? "active" : ""}`} onClick={() => setActivePage("Help & Support")}>
          <CircleHelp size={17} /> Help & Support
        </button>

        <div className="sidebar-bottom">
          <div style={{ padding: "8px 12px", fontSize: 10, color: "#7d8ba1" }}>CHURN GUARD v1.0.0</div>
          <button className="nav-item" onClick={() => setActivePage("Overview")}>
            <LogOut size={17} /> Back to overview
          </button>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
            <div>
              <div className="top-title">{activePage}</div>
              <div className="top-subtitle">Workspace / {activePage}</div>
            </div>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={15} />
              <input placeholder="Search anything..." />
            </div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={17} />
            </button>
            <div className="profile">
              <div className="avatar">CG</div>
              <div className="profile-info">
                <div className="profile-name">Workspace Admin</div>
                <div className="profile-role">Administrator</div>
              </div>
              <ChevronDown size={14} color="#8793a5" />
            </div>
          </div>
        </header>

        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, note, icon: Icon, color, background, positive }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <div className="stat-icon" style={{ background, color }}>
          <Icon size={19} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        {positive ? <ArrowUpRight size={13} className="positive" /> : <ArrowDownRight size={13} className="negative" />}
        <span className={positive ? "positive" : "negative"}>{change}</span>
        <span>{note}</span>
      </div>
    </div>
  );
}

function PageHeading({ title, subtitle }) {
  return (
    <div className="welcome-row">
      <div>
        <h1 className="welcome-title">{title}</h1>
        <p className="welcome-description">{subtitle}</p>
      </div>
    </div>
  );
}

function CustomerTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>CUSTOMER</th>
            <th>PLAN</th>
            <th>CHURN RISK</th>
            <th>CHURN PROBABILITY</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.email}>
              <td>
                <div className="customer-name">{customer.name}</div>
                <div className="customer-email">{customer.email}</div>
              </td>
              <td>{customer.plan}</td>
              <td>
                <span className={`risk-badge risk-${customer.risk.toLowerCase()}`}>
                  {customer.risk} Risk
                </span>
              </td>
              <td style={{ fontWeight: 700, color: "#263348" }}>{customer.score}</td>
              <td><span style={{ color: "#16a34a", fontWeight: 650 }}>Active</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
