export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Kỹ năng chuyên môn</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center fade-in-up">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Frontend</h3>
            <div className="space-y-2">
              <span className="skill-badge inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium m-1">HTML/CSS</span>
              <span className="skill-badge inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium m-1">JavaScript</span>
              <span className="skill-badge inline-block bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm font-medium m-1">React</span>
              <span className="skill-badge inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium m-1">Vue.js</span>
              <span className="skill-badge inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium m-1">Tailwind CSS</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg text-center fade-in-up">
            <div className="text-6xl mb-4">⚙️</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Backend</h3>
            <div className="space-y-2">
              <span className="skill-badge inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium m-1">Node.js</span>
              <span className="skill-badge inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium m-1">Python</span>
              <span className="skill-badge inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium m-1">PHP</span>
              <span className="skill-badge inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium m-1">MySQL</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg text-center fade-in-up">
            <div className="text-6xl mb-4">🛠️</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Tools</h3>
            <div className="space-y-2">
              <span className="skill-badge inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium m-1">Git</span>
              <span className="skill-badge inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium m-1">Docker</span>
              <span className="skill-badge inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium m-1">Canvas</span>
              <span className="skill-badge inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium m-1">PowerPoint</span>
              <span className="skill-badge inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium m-1">VS Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
