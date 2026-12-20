import { useState, useRef } from "react";
import Header from "./components/Header";
import Statistik from "./components/Statistik";
import DaftarAset from "./components/DaftarAset";
import "./App.css";

function App() {
  const dataAset = [
    {
      kode: "KMP-001",
      nama: "Laptop ASUS Vivobook 14",
      kategori: "Komputer",
      jumlah: 4,
      hargaSatuan: 8500000,
    },
    {
      kode: "KMP-002",
      nama: "Monitor LG 27 Inch IPS",
      kategori: "Komputer",
      jumlah: 5,
      hargaSatuan: 2800000,
    },
    {
      kode: "KMP-003",
      nama: "Keyboard Mekanikal Logitech",
      kategori: "Komputer",
      jumlah: 8,
      hargaSatuan: 650000,
    },
    {
      kode: "KMP-004",
      nama: "Scanner Dokumen Epson",
      kategori: "Komputer",
      jumlah: 2,
      hargaSatuan: 3900000,
    },
    {
      kode: "ATK-001",
      nama: "Tinta Printer Epson 003 (Set)",
      kategori: "ATK",
      jumlah: 15,
      hargaSatuan: 320000,
    },
    {
      kode: "ATK-002",
      nama: "Pulpen Gel Pilot (Pack)",
      kategori: "ATK",
      jumlah: 20,
      hargaSatuan: 85000,
    },
    {
      kode: "ATK-003",
      nama: "Map Ordner Folio (Lusin)",
      kategori: "ATK",
      jumlah: 10,
      hargaSatuan: 180000,
    },
    {
      kode: "FNT-001",
      nama: "Lemari Arsip Besi 2 Pintu",
      kategori: "Furniture",
      jumlah: 3,
      hargaSatuan: 2750000,
    },
    {
      kode: "FNT-002",
      nama: "Meja Rapat Kayu 8 Kursi",
      kategori: "Furniture",
      jumlah: 2,
      hargaSatuan: 5400000,
    },
    {
      kode: "FNT-003",
      nama: "Rak Buku Minimalis",
      kategori: "Furniture",
      jumlah: 6,
      hargaSatuan: 1150000,
    },
  ];

  const [keywordKode, setKeywordKode] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [tampilkanDetail, setTampilkanDetail] = useState(true);
  const kodeRef = useRef(null);

  const asetFiltered = dataAset.filter((item) => {
    const q = keywordKode.trim().toLowerCase();
    const cocokKode =
      q === "" ||
      item.kode.toLowerCase().includes(q) ||
      item.nama.toLowerCase().includes(q);
    const cocokKategori = kategori === "Semua" || item.kategori === kategori;

    return cocokKode && cocokKategori;
  });

  const totalUnit = asetFiltered.reduce((sum, item) => sum + item.jumlah, 0);
  const nilaiBarang = asetFiltered.reduce(
    (sum, item) => sum + item.jumlah * item.hargaSatuan,
    0
  );

  const handleReset = () => {
    setKeywordKode("");
    setKategori("Semua");
    kodeRef.current?.focus();
  };

  return (
    <div className="container">
      <Header />
      <Statistik
        totalItem={asetFiltered.length}
        totalUnit={totalUnit}
        nilaiBarang={nilaiBarang}
      />
      <div className="content">
        <div className="content-header">
          <h2>Daftar Barang</h2>
          <button
            className="btn-toggle"
            onClick={() => setTampilkanDetail(!tampilkanDetail)}
          >
            {tampilkanDetail
              ? "Sembunyikan Harga & Nilai"
              : "Tampilkan Harga & Nilai"}
          </button>
        </div>

        <div className="filter-container">
          <button className="btn-primary" onClick={handleReset}>
            Semua Barang
          </button>
          <input
            ref={kodeRef}
            type="text"
            placeholder="Filter kode atau nama barang (ex: KMP-001)..."
            value={keywordKode}
            onChange={(e) => setKeywordKode(e.target.value)}
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Komputer">Komputer</option>
            <option value="ATK">ATK</option>
            <option value="Furniture">Furniture</option>
          </select>
          <button className="btn-reset" onClick={handleReset}>
            Reset Filter
          </button>
        </div>

        <DaftarAset
          aset={asetFiltered}
          tampilkanDetail={tampilkanDetail}
        />

        <p className="footer-count">
          Data ditemukan: <strong>{asetFiltered.length}</strong> barang
        </p>
      </div>
    </div>
  );
}

export default App;
