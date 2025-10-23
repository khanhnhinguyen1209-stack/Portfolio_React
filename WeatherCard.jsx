import { useState } from "react";

export default function WeatherCard() {
  const [loading, setLoading] = useState(false);
  const [card, setCard] = useState(null);

  const getWeather = () => {
    setLoading(true);
    setCard(null);

    if (!navigator.geolocation) {
      alert("Trình duyệt không hỗ trợ định vị.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        const current = data.current_weather;

        // Map weather code to icons/desc (simple)
        const code = current.weathercode;
        let icon = "☀️", desc = "Trời quang";
        if ([1,2,3].includes(code)) { icon="🌤️"; desc="Ít mây"; }
        else if ([45,48].includes(code)) { icon="🌫️"; desc="Sương mù"; }
        else if ([51,61,80].includes(code)) { icon="🌦️"; desc="Mưa nhẹ"; }
        else if ([63,65,81,82].includes(code)) { icon="🌧️"; desc="Mưa to"; }
        else if ([71,73,75].includes(code)) { icon="❄️"; desc="Tuyết"; }
        else if ([95,96,99].includes(code)) { icon="⛈️"; desc="Giông bão"; }

        setCard({
          temp: current.temperature,
          windspeed: current.windspeed,
          winddir: current.winddirection,
          time: current.time,
          icon,
          desc
        });
      } catch (err) {
        console.error(err);
        alert("Không thể lấy dữ liệu thời tiết!");
      } finally {
        setLoading(false);
      }
    }, () => {
      alert("Không thể truy cập vị trí. Hãy bật định vị (GPS).");
      setLoading(false);
    });
  };

  const bgColor = card
    ? (card.temp > 30 ? "bg-red-500" : card.temp > 20 ? "bg-orange-400" : card.temp < 15 ? "bg-cyan-500" : "bg-blue-600")
    : "bg-blue-600";

  return (
    <div className="project-card bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl p-8 shadow-lg">
      <div className="flex items-center mb-6">
        <div className="text-4xl mr-4">🌤️</div>
        <h3 className="text-2xl font-bold text-gray-800">Weather Dashboard</h3>
      </div>

      <p className="text-gray-600 mb-6">
        Ứng dụng thời tiết thông minh hiển thị thông tin hiện tại và dự báo, sử dụng Open-Meteo API.
      </p>

      <div className="bg-white rounded-lg p-6 mb-6 text-center">
        <button onClick={getWeather} className="bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-2 px-4 rounded-full shadow-md">
          📍 Lấy thời tiết hiện tại
        </button>
      </div>

      <div className="text-center">
        {loading && <div id="weather-loading" className="mt-4 text-gray-500">Đang tải dữ liệu thời tiết...</div>}

        {card && (
          <div id="weather-card" className={`hidden md:block rounded-xl p-6 text-white text-center shadow-inner transition-all duration-500 ${bgColor}`}>
            <div id="weather-icon" className="text-6xl mb-4">{card.icon}</div>
            <h4 className="text-2xl font-bold mb-2" id="weather-location">Vị trí của bạn</h4>
            <div className="text-4xl font-bold mb-2">
              <span id="weather-temp">{card.temp}</span>°C
            </div>
            <div className="text-lg mb-4" id="weather-description">{card.desc}</div>

            <div className="grid grid-cols-2 gap-4 text-sm bg-white/10 rounded-lg p-4">
              <div>
                <span className="font-semibold">💨 Tốc độ gió:</span>
                <div id="weather-wind">{card.windspeed} km/h</div>
              </div>
              <div>
                <span className="font-semibold">🧭 Hướng gió:</span>
                <div id="weather-direction">{card.winddir}°</div>
              </div>
            </div>

            <p className="text-sm mt-4 opacity-90" id="weather-time">Cập nhật: {new Date(card.time).toLocaleTimeString("vi-VN")}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">JavaScript</span>
        <span className="bg-cyan-200 text-cyan-800 px-3 py-1 rounded-full text-sm">Open-Meteo API</span>
        <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">Geolocation</span>
      </div>
    </div>
  );
}
