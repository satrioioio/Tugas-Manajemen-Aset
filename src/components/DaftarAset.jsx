function DaftarAset({ aset, tampilkanDetail }) {
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Kode Barang</th>
            <th>Nama Barang</th>
            <th>Kategori</th>
            <th className="num">Jumlah Barang</th>
            {tampilkanDetail && (
              <>
                <th className="num">Harga Satuan</th>
                <th className="num">Total Nilai</th>
              </>
            )}
          </tr>
        </thead>

        <tbody>
          {aset.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={tampilkanDetail ? 7 : 5} className="empty">
                Data barang tidak ditemukan
              </td>
            </tr>
          ) : (
            aset.map((item, index) => (
              <tr key={item.kode}>
                <td data-label="No">{index + 1}</td>
                <td data-label="Kode Barang">
                  <span className="kode-badge">{item.kode}</span>
                </td>
                <td data-label="Nama Barang">{item.nama}</td>
                <td data-label="Kategori">
                  <span className="kategori-badge">{item.kategori}</span>
                </td>
                <td data-label="Jumlah Barang" className="num">
                  {item.jumlah}
                </td>
                {tampilkanDetail && (
                  <>
                    <td data-label="Harga Satuan" className="num">
                      {formatRupiah(item.hargaSatuan)}
                    </td>
                    <td data-label="Total Nilai" className="num total-val">
                      {formatRupiah(item.jumlah * item.hargaSatuan)}
                    </td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DaftarAset;
