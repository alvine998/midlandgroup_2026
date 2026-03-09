import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function VisionMission() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-emerald-900 via-teal-800 to-emerald-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069')] bg-cover bg-center opacity-20"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Visi & Misi
                    </h1>
                    <p className="text-xl md:text-2xl text-emerald-300 font-semibold tracking-wider">
                        MEMANDU MASA DEPAN KAMI
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* Vision Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    {/* Vision Content */}
                    <div>
                        <div className="inline-block mb-4">
                            <span className="text-emerald-600 font-bold text-sm uppercase tracking-wider bg-emerald-50 px-4 py-2 rounded-full">
                                Visi Kami
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Membangun Komunitas Masa Depan Hari Ini
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            Menjadi perusahaan pengembang properti terkemuka yang diakui karena menciptakan komunitas
                            yang luar biasa dan berkelanjutan yang meningkatkan kualitas hidup dan menetapkan standar
                            baru dalam kehidupan modern di seluruh wilayah.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Kami membayangkan masa depan di mana setiap pengembangan yang kami ciptakan menjadi landmark
                            keunggulan, inovasi, dan keberlanjutan, berkontribusi positif terhadap lanskap perkotaan dan
                            kehidupan mereka yang menyebut properti kami sebagai rumah.
                        </p>
                    </div>

                    {/* Vision Image */}
                    <div className="relative">
                        <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070"
                                alt="Visi"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-600 rounded-2xl -z-10"></div>
                    </div>
                </div>

                {/* Mission Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Mission Image */}
                    <div className="relative order-2 lg:order-1">
                        <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073"
                                alt="Misi"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-teal-600 rounded-2xl -z-10"></div>
                    </div>

                    {/* Mission Content */}
                    <div className="order-1 lg:order-2">
                        <div className="inline-block mb-4">
                            <span className="text-teal-600 font-bold text-sm uppercase tracking-wider bg-teal-50 px-4 py-2 rounded-full">
                                Misi Kami
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Keunggulan di Setiap Pengembangan
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <div className="shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-lg text-gray-700">
                                    Menghadirkan properti residensial dan komersial kelas dunia yang melampaui ekspektasi pelanggan
                                </p>
                            </div>
                            <div className="flex items-start">
                                <div className="shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-lg text-gray-700">
                                    Mengintegrasikan praktik berkelanjutan dan desain inovatif di setiap proyek
                                </p>
                            </div>
                            <div className="flex items-start">
                                <div className="shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-lg text-gray-700">
                                    Membangun hubungan jangka panjang dengan pelanggan, mitra, dan komunitas
                                </p>
                            </div>
                            <div className="flex items-start">
                                <div className="shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-lg text-gray-700">
                                    Mempertahankan standar tertinggi integritas, kualitas, dan profesionalisme
                                </p>
                            </div>
                            <div className="flex items-start">
                                <div className="shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-lg text-gray-700">
                                    Menciptakan nilai bagi semua pemangku kepentingan melalui pertumbuhan dan inovasi strategis
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="bg-linear-to-br from-gray-50 to-emerald-50 py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Nilai-Nilai Inti Kami
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Prinsip yang memandu segala yang kami lakukan
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Value 1 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Integritas</h3>
                            <p className="text-gray-600">
                                Kami menjunjung standar etika tertinggi dalam semua urusan bisnis dan hubungan kami.
                            </p>
                        </div>

                        {/* Value 2 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Inovasi</h3>
                            <p className="text-gray-600">
                                Kami merangkul kreativitas dan solusi mutakhir untuk menghadirkan hasil yang luar biasa.
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Keunggulan</h3>
                            <p className="text-gray-600">
                                Kami berusaha untuk kesempurnaan dalam setiap detail, dari desain hingga pengiriman dan seterusnya.
                            </p>
                        </div>

                        {/* Value 4 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Komunitas</h3>
                            <p className="text-gray-600">
                                Kami membangun lebih dari properti; kami menciptakan komunitas yang hidup di mana orang berkembang.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
