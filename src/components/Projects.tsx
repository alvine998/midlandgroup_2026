const projects = [
    {
        id: 1,
        name: 'Kingstone Park',
        location: 'Bandung Barat',
        image: '/project_cluster_1_1767768582617.png',
        description: 'Modern minimalist residential cluster with premium facilities and strategic location',
        features: ['Swimming Pool', 'Jogging Track', '24/7 Security'],
    },
    {
        id: 2,
        name: 'Royal Park',
        location: 'Majalengka',
        image: '/project_cluster_2_1767768605964.png',
        description: 'Luxury villa development with tropical landscape and exclusive amenities',
        features: ['Private Garden', 'Club House', 'Smart Home'],
    },
    {
        id: 3,
        name: 'Emeralda Resort',
        location: 'Kabupaten Bandung',
        image: '/project_cluster_3_1767768629881.png',
        description: 'Family-friendly neighborhood with green spaces and modern facilities',
        features: ['Playground', 'Green Park', 'Community Center'],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Featured <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Projects</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover our premium residential developments across strategic locations
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-4 right-4">
                                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                        Available
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-2xl font-bold text-gray-900">{project.name}</h3>
                                </div>
                                <div className="flex items-center text-gray-600 mb-4">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="text-sm">{project.location}</span>
                                </div>
                                <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

                                {/* Features */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.features.map((feature, index) => (
                                        <span
                                            key={index}
                                            className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA Button */}
                                <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <a
                        href="#business"
                        className="inline-block bg-white border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300"
                    >
                        View All Projects
                    </a>
                </div>
            </div>
        </section>
    );
}
