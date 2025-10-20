const projects = [
  {
    id: 1,
    title: "Pont Suspendu de Millau",
    description: "Un chef-d'œuvre d'ingénierie surplombant la vallée du Tarn.",
    image: "/images/millau.jpg",
  },
  {
    id: 2,
    title: "Ligne TGV Sud-Est",
    description:
      "Une infrastructure ferroviaire permettant des trajets à grande vitesse.",
    image: "/images/tgv.jpg",
  },
  {
    id: 3,
    title: "Tunnel sous la Manche",
    description: "Une connexion ferroviaire entre la France et le Royaume-Uni.",
    image: "/images/tunnel.jpg",
  },
  {
    id: 4,
    title: "Stade Olympique",
    description: "Une enceinte sportive de dernière génération.",
    image: "/images/stade.jpg",
  },
];

export default function Realisations() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 md:px-16">
      <h1 className="text-4xl font-bold text-center text-[#172554] mb-10">
        Nos Réalisations
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {project.title}
              </h2>
              <p className="text-gray-600 mt-2">{project.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300">
          Voir plus
        </button>
      </div>
    </div>
  );
}
