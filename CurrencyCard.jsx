import { useEffect, useState } from "react";

export default function CurrencyCard() {
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(false);

  const fetchExchangeRate = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD");
      const data = await res.json();
      const vnd = data?.rates?.VND;
      if (!vnd) throw new Error("Invalid data");
      setRate(vnd);
      setLastUpdated(new Date(data.time_last_update_utc));
      localStorage.setItem("usd-vnd-rate", JSON.stringify({ rate: vnd, timestamp: Date.now() }));
    } catch (err) {
      console.error("❌ Lỗi tải dữ liệu:", err);
      const stored = localStorage.getItem("usd-vnd-rate");
      if (stored) {
        const { rate: r, timestamp } = JSON.parse(stored);
        setRate(r);
        setLastUpdated(new Date(timestamp));
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("usd-vnd-rate");
    if (stored) {
      const { rate: r, timestamp } = JSON.parse(stored);
      setRate(r);
      setLastUpdated(new Date(timestamp));
    }
    fetchExchangeRate();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="project-card bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300">
      <div className="flex items-center mb-6">
        <div className="text-4xl mr-3">💱</div>
        <h3 className="text-2xl font-bold text-gray-800">Currency Exchange</h3>
      </div>

      <p className="text-gray-700 mb-6 leading-relaxed">
        Widget tỷ giá ngoại tệ real-time hiển thị tỷ giá USD sang VND, sử dụng <b>Exchange Rate API</b>.
      </p>

      <div className="bg-white rounded-xl p-6 mb-6 text-center shadow-inner">
        <button onClick={fetchExchangeRate} className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-5 rounded-full transition">
          🔄 Làm mới tỷ giá
        </button>
      </div>

      <div className="text-center mt-4">
        {loading && <div className="mt-4 text-gray-500">Đang tải...</div>}
        {error && <div id="currency-error" className="mt-4 text-red-500 font-semibold">⚠️ Không thể tải dữ liệu!</div>}

        {rate && (
          <div id="currency-display" className="mt-4 text-gray-700">
            <p>1 USD = <span id="exchange-rate" className="font-semibold text-green-700">{Number(rate).toLocaleString("vi-VN")}</span> VND</p>
            <p>10 USD = <span>{Number(rate * 10).toLocaleString("vi-VN")} VND</span></p>
            <p>100 USD = <span>{Number(rate * 100).toLocaleString("vi-VN")} VND</span></p>
            <p id="last-updated" className="text-sm text-gray-500 mt-1">
              Cập nhật lần cuối: {lastUpdated ? lastUpdated.toLocaleString("vi-VN") : "--"}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">JavaScript</span>
        <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-sm">Exchange Rate API</span>
        <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">Real-time Data</span>
      </div>
    </div>
  );
}
