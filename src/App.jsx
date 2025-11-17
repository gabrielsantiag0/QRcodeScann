import { useRef, useState, useMemo } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import logo from "./assets/logsup_redondo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// 🔥 Função util para buscar no arquivo
import { findItemInUploadedFile } from "./utils/findInFile";

export default function App() {
  const [scannResult, setScannResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [uploadedData, setUploadedData] = useState([]);
  const [search, setSearch] = useState("");

  // Filtros avançados
  const [filterProduto, setFilterProduto] = useState("");
  const [filterLocalizacao, setFilterLocalizacao] = useState("");
  const [filterFilial, setFilterFilial] = useState("");

  // Paginação
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const scannerRef = useRef(null);

  // ==== SCANNER ====
  const startScanner = () => {
    if (scannerRef.current) return;

    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    });

    scannerRef.current = scanner;
    scanner.render(handleSuccess, (err) => {
      if (!String(err).includes("NotFoundException")) console.warn(err);
    });
  };

  const stopScanner = () => {
    if (!scannerRef.current) {
      const el = document.getElementById("reader");
      if (el) el.innerHTML = "";
      return;
    }

    try {
      scannerRef.current.clear();
    } catch (e) {
      console.warn("erro ao limpar scanner:", e);
    } finally {
      scannerRef.current = null;
      const el = document.getElementById("reader");
      if (el) el.innerHTML = "";
    }
  };

  // ==== Quando o QR é lido ====
  async function handleSuccess(code) {
    const decoded = typeof code === "string" ? code : code?.decodedText ?? "";

    stopScanner();
    setScannResult(decoded || null);
    setLoading(true);

    try {
      const filtrados = findItemInUploadedFile(uploadedData, decoded);
      setProducts(filtrados);
      setCurrentPage(1);
    } catch (error) {
      console.error("Erro ao processar busca:", error);
    } finally {
      setLoading(false);
    }
  }

  // ==== Upload CSV + XLSX ====
  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop().toLowerCase();

    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => setUploadedData(result.data),
      });
    } else if (ext === "xlsx" || ext === "xls") {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wb = XLSX.read(e.target.result, { type: "binary" });
        const sheet = wb.SheetNames[0];
        const excel = XLSX.utils.sheet_to_json(wb.Sheets[sheet]);
        setUploadedData(excel);
      };
      reader.readAsBinaryString(file);
    } else {
      alert("Use arquivos CSV ou XLSX.");
    }
  };

  // ==== Filtro global e filtros avançados ====
  const filteredProducts = useMemo(() => {
    let data = [...products];

    // Filtro global
    if (search.trim()) {
      data = data.filter((row) =>
        Object.values(row).some((val) =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    // Filtro por Produto
    if (filterProduto.trim()) {
      data = data.filter((row) =>
        String(row?.Produto || "").toLowerCase().includes(filterProduto.toLowerCase())
      );
    }

    // Filtro Localização
    if (filterLocalizacao.trim()) {
      data = data.filter((row) =>
        String(row?.Localizacao || "").toLowerCase().includes(filterLocalizacao.toLowerCase())
      );
    }

    // Filtro Filial
    if (filterFilial.trim()) {
      data = data.filter((row) =>
        String(row?.Filial || "").toLowerCase().includes(filterFilial.toLowerCase())
      );
    }

    return data;
  }, [search, products, filterProduto, filterLocalizacao, filterFilial]);

  // ==== Paginação ====
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / rowsPerPage));

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredProducts.slice(start, start + rowsPerPage);
  }, [filteredProducts, currentPage, rowsPerPage]);

  return (
    <div className="app-root d-flex flex-column flex-md-row">
      {/* SIDEBAR */}
      <aside className="sidebar header-sideBar text-white shadow">
        <div className="sidebar-inner p-4 d-flex flex-column">
          <img src={logo} alt="Logo" />

          <h3 className="mb-3 fw-bold text-center text-md-center py-3">Dashboard 📦</h3>

          <div className="mb-3 pt-2">
            <h6 className="text-uppercase opacity-75 small">Scanner</h6>
            <button className="btn btn-warning w-100 my-2" onClick={startScanner}>
              Iniciar Scanner
            </button>
            <button className="btn btn-danger w-100 mt-2" onClick={stopScanner}>
              Parar Scanner
            </button>
          </div>

          <div>
            <h6 className="text-uppercase opacity-75 small">Upload</h6>
            <input
              type="file"
              className="form-control mt-1"
              accept=".csv, .xlsx, .xls"
              onChange={handleUpload}
            />

            {uploadedData.length > 0 && (
              <div className="bg-secondary p-2 rounded mt-2 text-center small">
                {uploadedData.length} linhas carregadas
              </div>
            )}
          </div>

          <div className="mt-auto text-center small opacity-50">Versão 1.0</div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content flex-grow-1 p-4 bgDash">
        <h2 className="mb-4 fw-bold text-center text-md-center pt-1">Scanner & Consulta</h2>

        <div className="d-flex justify-content-center mb-4">
          <div id="reader" className="reader-box" />
        </div>

        {loading && (
          <div className="text-center mt-3">
            <div className="spinner-border text-primary" />
            <p>Carregando informações...</p>
          </div>
        )}

        {scannResult && !loading && (
          <div className="alert alert-info shadow-sm">
            Código Lido: <strong>{scannResult}</strong>
          </div>
        )}

        {/* CARDS */}
        <div className="row g-3 mt-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h6 className="text-muted small">Linhas no Upload</h6>
              <h3 className="fw-bold">{uploadedData.length}</h3>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h6 className="text-muted small">Itens encontrados pelo QR</h6>
              <h3 className="fw-bold">{products.length}</h3>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h6 className="text-muted small">Após filtro</h6>
              <h3 className="fw-bold">{filteredProducts.length}</h3>
            </div>
          </div>
        </div>

        {products.length > 0 && (
          <div className="card shadow p-3 mb-3">
            <h5 className="mb-2 fw-bold">Filtros avançados</h5>

            <div className="row g-2">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por Produto"
                  value={filterProduto}
                  onChange={(e) => setFilterProduto(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por Localização"
                  value={filterLocalizacao}
                  onChange={(e) => setFilterLocalizacao(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por Filial"
                  value={filterFilial}
                  onChange={(e) => setFilterFilial(e.target.value)}
                />
              </div>
            </div>

            {/* FILTRO GLOBAL */}
            <input
              type="text"
              placeholder="Filtrar resultados..."
              className="form-control mt-3"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        )}

        {/* TABELA */}
        {filteredProducts.length > 0 && (
          <div className="card shadow p-3 table-responsive">
            <h4 className="mb-3">Resultados Encontrados</h4>

            <table className="table table-striped table-modern">
              <thead>
                <tr>
                  {Object.keys(filteredProducts[0]).map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>

              </thead>

              <tbody>
                {paginatedData.map((item, i) => (
                  <tr key={i}>
                    {Object.entries(item).map(([col, val], idx) => (
                      <td key={idx} data-label={col}>
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Paginação */}
            <div className="d-flex justify-content-between align-items-center mt-3">
              <button
                className="btn btn-primary"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                ← Página anterior
              </button>

              <span className="fw-bold mx-4 text-info">
                Página {currentPage} de {totalPages}
              </span>

              <button
                className="btn btn-primary"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Próxima página →
              </button>
            </div>

            <div className="mt-3">
              <label className="me-2 fw-bold">Linhas por página:</label>
              <select
                className="form-select w-auto d-inline-block ps-4"
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option>2</option>
                <option>5</option>
                <option>10</option>
                <option>20</option>
                <option>50</option>
              </select>
            </div>
          </div>
        )}

        {products.length === 0 && scannResult && !loading && (
          <p className="text-danger mt-3">Nenhum item encontrado.</p>
        )}
      </main>
    </div>
  );
}