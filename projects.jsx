import PokemonCard from "./projects/PokemonCard";
import WeatherCard from "./projects/WeatherCard";
import CurrencyCard from "./projects/CurrencyCard";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">✨ Dự án nổi bật ✨</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4">Khám phá những dự án thú vị tôi đã tạo ra</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <PokemonCard />
          <WeatherCard />
          <CurrencyCard />
        </div>
      </div>
    </section>
  );
}
