function Statistik({ totalItem, totalUnit, nilaiBarang }) {
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <div className="statistik">
      <div className="card">
        <h3>Total Barang</h3>
        <h1>{totalUnit} Unit</h1>
        <p className="card-sub">{totalItem} jenis item</p>
      </div>

      <div className="card">
        <h3>Nilai Barang</h3>
        <h1>{formatRupiah(nilaiBarang)}</h1>
        <p className="card-sub">Akumulasi seluruh aset</p>
      </div>
    </div>
  );
}

export default Statistik;
