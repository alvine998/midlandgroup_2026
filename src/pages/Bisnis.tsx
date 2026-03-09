import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function Bisnis() {
    const businessLines = [
        {
            title: 'Pengembangan Residensial',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
            description: 'Mengembangkan hunian premium dengan desain modern dan fasilitas lengkap untuk memenuhi kebutuhan gaya hidup masa kini.',
            features: ['Rumah Tapak', 'Townhouse', 'Cluster Premium', 'Landed House'],
        },
        {
            title: 'Pengembangan Komersial',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            description: 'Membangun ruang komersial strategis yang mendukung pertumbuhan bisnis dengan lokasi prime dan infrastruktur modern.',
            features: ['Perkantoran', 'Ruko', 'Mixed-Use', 'Retail Space'],
        },
        {
            title: 'Properti Vertikal',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
            ),
            description: 'Menghadirkan hunian vertikal dengan konsep smart living dan pemandangan kota yang menakjubkan.',
            features: ['Apartemen', 'Condotel', 'Serviced Apartment', 'Sky Villa'],
        },
        {
            title: 'Township Terintegrasi',
            icon: (
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            description: 'Menciptakan kawasan hunian terpadu dengan konsep kota mandiri yang dilengkapi berbagai fasilitas pendukung.',
            features: ['Residential Area', 'Commercial Hub', 'Recreational Facilities', 'Green Spaces'],
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-gray-900 via-emerald-900 to-gray-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center opacity-30"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Lini Bisnis Kami
                    </h1>
                    <p className="text-xl md:text-2xl text-emerald-300 font-semibold tracking-wider">
                        SOLUSI PROPERTI TERPADU
                    </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* Introduction */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Portofolio Bisnis yang Beragam
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                    Midland Group menghadirkan berbagai solusi properti yang komprehensif, dari hunian residensial
                    hingga komersial, dirancang untuk memenuhi kebutuhan pasar yang terus berkembang.
                </p>
            </section>

            {/* Business Lines */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {businessLines.map((business, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                            <div className="w-20 h-20 bg-linear-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white mb-6">
                                {business.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                {business.title}
                            </h3>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                {business.description}
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {business.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center text-sm text-gray-600">
                                        <svg className="w-4 h-4 text-emerald-600 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-linear-to-br from-emerald-600 to-teal-600 py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Tertarik Bekerja Sama?
                    </h2>
                    <p className="text-xl text-emerald-100 mb-8">
                        Mari berdiskusi tentang bagaimana kami dapat membantu mewujudkan proyek properti Anda
                    </p>
                    <a href="#contact" className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
                        Hubungi Kami
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}
