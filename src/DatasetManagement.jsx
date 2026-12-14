import { useMemo, useState } from "react";
import Papa from "papaparse";
import {
  Database,
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Rows3,
  Columns3,
  Search,
  X,
  RefreshCw,
  Trash2,
} from "lucide-react";

export default function DatasetManagement() {
  const [dataset, setDataset] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setDataset(null);
    setFileName(file.name);

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please select a CSV file (.csv).");
      event.target.value = "";
      return;
    }

    setLoading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (header) => header.trim(),
      complete: (results) => {
        setLoading(false);

        const headers = (results.meta.fields || []).filter(Boolean);
        const rows = results.data || [];

        if (results.errors?.length) {
          setError(`CSV parsing issue: ${results.errors[0].message}`);
          return;
        }
        if (headers.length === 0) {
          setError("No column headings were found. Check the first row of your CSV.");
          return;
        }
        if (rows.length === 0) {
          setError("The CSV file contains no customer records.");
          return;
        }

        const missingCells = rows.reduce((total, row) => {
          return total + headers.filter((header) => {
            const value = row[header];
            return value === undefined || String(value).trim() === "";
          }).length;
        }, 0);

        const emptyRows = rows.filter((row) =>
          headers.every((header) => {
            const value = row[header];
            return value === undefined || String(value).trim() === "";
          })
        ).length;

        const cleanRows = rows.filter((row) =>
          headers.some((header) => {
            const value = row[header];
            return value !== undefined && String(value).trim() !== "";
          })
        );

        if (cleanRows.length === 0) {
          setError("No usable customer records were found in this CSV.");
          return;
        }

        setDataset({
          headers,
          rows: cleanRows,
          missingCells,
          emptyRows,
        });
      },
      error: (parseError) => {
        setLoading(false);
        setError(parseError.message || "Unable to read this CSV file.");
      },
    });

    // Allow selecting the same file again after clearing or correcting it.
    event.target.value = "";
  }

  function resetDataset() {
    setDataset(null);
    setFileName("");
    setError("");
    setSearchTerm("");
  }

  const filteredRows = useMemo(() => {
    if (!dataset) return [];
    const query = searchTerm.trim().toLowerCase();
    if (!query) return dataset.rows;

    return dataset.rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [dataset, searchTerm]);

  return (
    <div>
      <div className="welcome-row">
        <div>
          <h1 className="welcome-title">Dataset Management</h1>
          <p className="welcome-description">
            Upload, validate and preview customer datasets for churn analysis.
          </p>
        </div>
      </div>

      <section className="panel" style={{ marginBottom: 22 }}>
        <div className="panel-heading">
          <div>
            <h3 className="panel-title">Upload Customer Dataset</h3>
            <p className="panel-subtitle">Select a CSV file from your computer.</p>
          </div>
          <Database size={23} color="#3b82f6" />
        </div>

        <label
          htmlFor="customer-csv-upload"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: "35px 15px",
            border: "2px dashed #cbd5e1",
            borderRadius: 12,
            background: "#f8fafc",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#dbeafe",
              color: "#2563eb",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Upload size={25} />
          </div>
          <strong style={{ fontSize: 14, color: "#263348" }}>
            Click to upload your CSV file
          </strong>
          <span style={{ fontSize: 11, color: "#8793a5" }}>CSV files only</span>
          <input
            id="customer-csv-upload"
            type="file"
            accept=".csv,text/csv"
            hidden
            onChange={handleFileUpload}
          />
        </label>

        {loading && (
          <p style={{ marginTop: 17, color: "#2563eb", fontSize: 12 }}>
            <RefreshCw size={15} style={{ verticalAlign: "middle", marginRight: 6 }} />
            Processing your CSV file...
          </p>
        )}

        {error && (
          <div
            role="alert"
            style={{
              marginTop: 17,
              padding: 13,
              background: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: 9,
              color: "#b91c1c",
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 12,
            }}
          >
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        {fileName && !error && !loading && (
          <div
            style={{
              marginTop: 17,
              padding: 13,
              background: "#eff6ff",
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#1d4ed8",
              fontSize: 12,
            }}
          >
            <FileSpreadsheet size={19} />
            <span style={{ flex: 1 }}>{fileName}</span>
            {dataset && <CheckCircle2 size={18} color="#16a34a" />}
          </div>
        )}
      </section>

      {dataset && (
        <>
          <div className="stats-grid">
            <DatasetStat label="Total Records" value={dataset.rows.length} icon={Rows3} color="#2563eb" background="#eff6ff" />
            <DatasetStat label="Total Columns" value={dataset.headers.length} icon={Columns3} color="#7c3aed" background="#f5f3ff" />
            <DatasetStat
              label="Missing Values"
              value={dataset.missingCells}
              icon={AlertCircle}
              color={dataset.missingCells > 0 ? "#d97706" : "#16a34a"}
              background={dataset.missingCells > 0 ? "#fffbeb" : "#f0fdf4"}
            />
            <DatasetStat label="Dataset Status" value="Loaded" icon={CheckCircle2} color="#16a34a" background="#f0fdf4" />
          </div>

          <section className="panel" style={{ marginBottom: 22 }}>
            <div className="panel-heading">
              <div>
                <h3 className="panel-title">Dataset Validation</h3>
                <p className="panel-subtitle">Basic checks performed on the uploaded CSV file.</p>
              </div>
              <CheckCircle2 size={22} color="#16a34a" />
            </div>
            <div style={{ display: "grid", gap: 13 }}>
              <ValidationRow label="CSV file successfully parsed" passed />
              <ValidationRow label="Column headings found" passed />
              <ValidationRow label="Customer records found" passed />
              <ValidationRow label="No missing cell values" passed={dataset.missingCells === 0} />
              <ValidationRow label="No completely empty rows" passed={dataset.emptyRows === 0} />
            </div>
            <p style={{ fontSize: 10, color: "#8793a5", marginTop: 16, lineHeight: 1.6 }}>
              These are basic structural checks. Missing values are reported, not automatically corrected. Advanced data cleaning will be added later.
            </p>
          </section>

          <section className="panel table-panel">
            <div className="panel-heading">
              <div>
                <h3 className="panel-title">Dataset Preview</h3>
                <p className="panel-subtitle">Preview your uploaded customer records.</p>
              </div>
              <button className="view-customer" onClick={resetDataset} type="button">
                <Trash2 size={14} /> Clear dataset
              </button>
            </div>

            <div className="customer-toolbar">
              <div className="customer-search">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search uploaded records..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
                {searchTerm && (
                  <button type="button" onClick={() => setSearchTerm("")} aria-label="Clear search">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="customer-count">
              Showing {Math.min(filteredRows.length, 10)} of {filteredRows.length} matching records
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {dataset.headers.map((header, index) => (
                      <th key={`${header}-${index}`}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.slice(0, 10).map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {dataset.headers.map((header, index) => {
                        const value = row[header];
                        return (
                          <td key={`${header}-${index}`}>
                            {value === undefined || String(value).trim() === "" ? (
                              <span style={{ color: "#dc2626" }}>Missing</span>
                            ) : (
                              String(value)
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {filteredRows.length === 0 && (
                    <tr>
                      <td colSpan={dataset.headers.length}>
                        <div className="empty-state">No matching records found.</div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {filteredRows.length > 10 && (
              <p style={{ fontSize: 10, color: "#8793a5", marginTop: 15 }}>
                Only the first 10 matching records are shown in this preview. All {dataset.rows.length} records are loaded in the browser.
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function DatasetStat({ label, value, icon: Icon, color, background }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <div className="stat-icon" style={{ color, background }}>
          <Icon size={19} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

function ValidationRow({ label, passed }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 12, color: "#526075" }}>
      {passed ? <CheckCircle2 size={16} color="#16a34a" /> : <AlertCircle size={16} color="#d97706" />}
      {label}
      <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 700, color: passed ? "#16a34a" : "#d97706" }}>
        {passed ? "Passed" : "Needs attention"}
      </span>
    </div>
  );
}
