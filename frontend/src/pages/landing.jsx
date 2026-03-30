import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar1 from "../components/Navbar";
import Footer from "../components/Footer";

const RecyclePage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUrl = "http://127.0.0.1:8000/storage/";

  // Fetch report data from API
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/laporan");
        setReports(response.data.data);
      } catch (err) {
        setError("Failed to load reports");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="font-sans">
      {/* Header */}
      <Navbar1 />

      {/* Hero Section */}
      <section className="bg-white-100 text-center py-12 px-4">
        <h2 className="text-3xl font-bold text-green-800 mb-4">
          Selamatkan Bumi Dengan Cara Membuang Sampah Pada Tempatnya
        </h2>
        <img
          src="assets/24x24.png"
          alt="Hero"
          className="mx-auto w-full max-w-lg mb-6"
        />
      </section>
      {/* Problems Section */}
      <section className="py-12 px-6 bg-white">
        <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Permasalahan Sampah Saat Ini
        </h3>
        <div className="container mx-auto flex justify-center items-center min-h-screen">
          <div className="w-full md:w-1/2 bg-gray-100 p-6 rounded-lg shadow-md max-w-xl">
            <img
              src="assets/sumbersampah.png"
              alt="Problem"
              className="mx-auto w-full mb-6"
            />
            <h4 className="text-xl font-bold mb-2 text-green-700 text-center">
              Bagaimana Cara Mengatasi Masalah Tersebut?
            </h4>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-12 bg-green-50 px-6">
        <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Cara Mengurangi Limbah Sampah
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-white shadow-lg rounded-lg">
            <img
              src="assets/reduce.png"
              alt="Reduce"
              className="w-16 h-16 mx-auto"
            />
            <h4 className="text-green-600 font-bold mb-2">Reduce</h4>
            <p>
              Mengurangi penggunaan bahan yang tidak perlu dan mengurangi jumlah
              sampah yang dihasilkan.
            </p>
          </div>
          <div className="text-center p-4 bg-white shadow-lg rounded-lg">
            <img
              src="assets/reuse.png"
              alt="Reuse"
              className="w-16 h-16 mx-auto"
            />
            <h4 className="text-green-600 font-bold mb-2">Reuse</h4>
            <p>
              Menggunakan kembali bahan yang masih bisa digunakan dan
              meminimalkan jumlah sampah.
            </p>
          </div>
          <div className="text-center p-4 bg-white shadow-lg rounded-lg">
            <img
              src="assets/recycle.png"
              alt="Recycle"
              className="w-16 h-16 mx-auto"
            />
            <h4 className="text-green-600 font-bold mb-2">Recycle</h4>
            <p>
              Mengolah kembali sampah menjadi bahan yang bisa digunakan kembali.
            </p>
          </div>
        </div>
      </section>

      {/* Reports Section - Paling Bawah */}
      <section className="py-12 px-6 bg-gray-50">
        <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Laporan Sampah
        </h3>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <div className="container mx-auto overflow-x-auto">
            <table className="table-auto w-full border-collapse border border-gray-200">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">ID</th>
                  <th className="px-4 py-3 text-left">Nama</th>
                  <th className="px-4 py-3 text-left">Nomor Telepon</th>
                  <th className="px-4 py-3 text-left">Provinsi</th>
                  <th className="px-4 py-3 text-left">Kabupaten</th>
                  <th className="px-4 py-3 text-left">Kecamatan</th>
                  <th className="px-4 py-3 text-left">Kelurahan</th>
                  <th className="px-4 py-3 text-left">Tanggal Kejadian</th>
                  <th className="px-4 py-3 text-left">Deskripsi</th>
                  <th className="px-4 py-3 text-left">Gambar</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reports.length > 0 ? (
                  reports.map((laporan) => (
                    <tr key={laporan.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">{laporan.id}</td>
                      <td className="px-4 py-4">{laporan.nama}</td>
                      <td className="px-4 py-4">{laporan.nomor_telepon}</td>
                      <td className="px-4 py-4">{laporan.provinsi}</td>
                      <td className="px-4 py-4">{laporan.kabupaten}</td>
                      <td className="px-4 py-4">{laporan.kecamatan}</td>
                      <td className="px-4 py-4">{laporan.kelurahan}</td>
                      <td className="px-4 py-4">{laporan.tanggal_kejadian}</td>
                      <td className="px-4 py-4">{laporan.deskripsi}</td>
                      <td className="px-4 py-4">
                        {laporan.file_path ? (
                          <img
                            src={`${baseUrl}${laporan.file_path}`}
                            alt="Laporan Gambar"
                            className="w-16 h-16 object-cover"
                          />
                        ) : (
                          "No Image"
                        )}
                      </td>
                      <td className="px-4 py-4">{laporan.status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="11"
                      className="px-4 py-4 text-center text-gray-500"
                    >
                      No Reports Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RecyclePage;

