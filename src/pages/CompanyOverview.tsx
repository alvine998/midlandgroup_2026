import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function CompanyOverview() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center opacity-30"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                        Profil Perusahaan Midland Group
                    </h1>
                    <p className="text-xl md:text-2xl text-emerald-400 font-semibold tracking-wider">
                        KAMI MERANCANG MASA DEPAN ANDA
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
            </section>

            {/* Main Content Section */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Section Header */}
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Midland Group - Kami Merancang Masa Depan Anda
                    </h2>
                    <h3 className="text-2xl font-bold text-emerald-600 uppercase tracking-wide mb-8">
                        Profil Perusahaan
                    </h3>
                </div>

                {/* Company Description */}
                <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                        Midland Group adalah perusahaan pengembang properti terkemuka yang berkomitmen untuk menciptakan
                        ruang residensial dan komersial yang luar biasa yang mendefinisikan ulang kehidupan modern. Dengan
                        fondasi yang kuat yang dibangun atas inovasi, kualitas, dan keberlanjutan, kami telah memantapkan
                        diri sebagai nama terpercaya dalam industri real estat.
                    </p>

                    <p className="text-gray-700 leading-relaxed mb-6">
                        Keahlian kami mencakup berbagai sektor pengembangan properti, termasuk komunitas residensial premium,
                        kompleks komersial, dan township terintegrasi. Kami bangga dengan kemampuan kami untuk mengubah visi
                        menjadi kenyataan, menghadirkan proyek yang melampaui ekspektasi dan bertahan sepanjang waktu.
                    </p>

                    <p className="text-gray-700 leading-relaxed mb-6">
                        Di Midland Group, kami percaya dalam menciptakan lebih dari sekadar bangunan – kami menciptakan
                        komunitas. Pengembangan kami direncanakan dengan cermat untuk menyediakan tidak hanya infrastruktur
                        kelas dunia tetapi juga kualitas hidup yang superior bagi penghuni dan pemangku kepentingan kami.
                        Setiap proyek mencerminkan komitmen kami terhadap keunggulan, perhatian terhadap detail, dan dedikasi
                        terhadap pembangunan berkelanjutan.
                    </p>

                    <p className="text-gray-700 leading-relaxed mb-6">
                        Dengan portofolio yang mencakup proyek-proyek bergengsi seperti Semanan Premiere, Eastwell Avenue,
                        dan Translogi, kami terus menetapkan tolok ukur baru dalam industri. Tim profesional berpengalaman
                        kami bekerja tanpa lelah untuk memastikan bahwa setiap proyek disampaikan dengan standar kualitas
                        tertinggi, tepat waktu, dan sesuai anggaran.
                    </p>

                    <p className="text-gray-700 leading-relaxed mb-12">
                        Saat kami memandang ke masa depan, Midland Group tetap berkomitmen pada nilai-nilai inti kami yaitu
                        integritas, inovasi, dan kepuasan pelanggan. Kami berdedikasi untuk membentuk lanskap kehidupan
                        modern dan menciptakan nilai yang berkelanjutan bagi semua pemangku kepentingan kami.
                    </p>
                </div>

                {/* Video Section */}
                <div className="mb-16">
                    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        <iframe
                            className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-2xl"
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                            title="Profil Perusahaan Midland Group"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                    <p className="text-center text-gray-600 mt-4 italic">
                        Profil Perusahaan - Midland Group
                    </p>
                </div>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    <div className="text-center p-6 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                        <div className="text-4xl font-bold text-emerald-600 mb-2">15+</div>
                        <p className="text-gray-700 font-medium">Tahun Keunggulan</p>
                    </div>
                    <div className="text-center p-6 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                        <div className="text-4xl font-bold text-emerald-600 mb-2">50+</div>
                        <p className="text-gray-700 font-medium">Proyek Selesai</p>
                    </div>
                    <div className="text-center p-6 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                        <div className="text-4xl font-bold text-emerald-600 mb-2">10K+</div>
                        <p className="text-gray-700 font-medium">Pelanggan Puas</p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
