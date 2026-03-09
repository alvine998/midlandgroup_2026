import { useParams, Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function BeritaDetail() {
    const { slug } = useParams();

    // Sample news data - in a real app, this would come from an API or database
    const newsData: { [key: string]: any } = {
        'midland-group-meluncurkan-semanan-premiere': {
            category: 'Peluncuran Proyek',
            title: 'Midland Group Meluncurkan Semanan Premiere',
            date: '15 Desember 2025',
            author: 'Tim Marketing Midland Group',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
            content: `
                <p>Jakarta, 15 Desember 2025 - Midland Group dengan bangga mengumumkan peluncuran proyek residensial premium terbaru kami, Semanan Premiere. Berlokasi strategis di Jakarta Barat, proyek ini menawarkan konsep hunian modern yang dirancang untuk memenuhi kebutuhan gaya hidup masa kini.</p>

                <h2>Lokasi Strategis</h2>
                <p>Semanan Premiere terletak di kawasan yang berkembang pesat dengan akses mudah ke berbagai fasilitas penting seperti pusat perbelanjaan, sekolah, rumah sakit, dan area bisnis. Lokasi strategis ini menjadikan Semanan Premiere pilihan ideal bagi keluarga modern yang menginginkan kemudahan akses dan kenyamanan.</p>

                <h2>Desain Modern dan Fungsional</h2>
                <p>Setiap unit di Semanan Premiere dirancang dengan mempertimbangkan aspek estetika dan fungsionalitas. Dengan luas tanah yang optimal dan tata ruang yang efisien, hunian ini memberikan kenyamanan maksimal bagi penghuninya. Desain arsitektur modern dengan sentuhan kontemporer menciptakan tampilan yang elegan dan timeless.</p>

                <h2>Fasilitas Lengkap</h2>
                <p>Semanan Premiere dilengkapi dengan berbagai fasilitas premium untuk mendukung gaya hidup aktif dan sehat:</p>
                <ul>
                    <li>Clubhouse dengan fasilitas lengkap</li>
                    <li>Kolam renang</li>
                    <li>Taman bermain anak</li>
                    <li>Jogging track</li>
                    <li>Area komersial</li>
                    <li>Keamanan 24 jam dengan sistem CCTV</li>
                </ul>

                <h2>Komitmen terhadap Keberlanjutan</h2>
                <p>Sejalan dengan visi kami untuk pembangunan berkelanjutan, Semanan Premiere menerapkan konsep green living dengan area hijau yang luas, sistem pengelolaan air yang efisien, dan penggunaan material ramah lingkungan.</p>

                <h2>Informasi Lebih Lanjut</h2>
                <p>Untuk informasi lebih lanjut mengenai Semanan Premiere, termasuk harga, skema pembayaran, dan jadwal kunjungan, silakan hubungi tim marketing kami atau kunjungi kantor penjualan kami.</p>
            `,
            tags: ['Residensial', 'Jakarta', 'Premium', 'Peluncuran'],
        },
        'midland-group-raih-penghargaan-best-developer-2025': {
            category: 'Penghargaan',
            title: 'Midland Group Raih Penghargaan Best Developer 2025',
            date: '10 Desember 2025',
            author: 'Tim Komunikasi Korporat',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070',
            content: `
                <p>Midland Group dengan bangga mengumumkan pencapaian prestisius sebagai penerima penghargaan "Best Property Developer 2025" dari Indonesia Property Awards. Penghargaan ini merupakan pengakuan atas dedikasi dan komitmen kami dalam menghadirkan proyek-proyek properti berkualitas tinggi.</p>

                <h2>Pengakuan atas Keunggulan</h2>
                <p>Penghargaan ini diberikan berdasarkan penilaian komprehensif terhadap berbagai aspek, termasuk kualitas konstruksi, inovasi desain, kepuasan pelanggan, dan kontribusi terhadap industri properti Indonesia. Tim juri yang terdiri dari para ahli industri memberikan apresiasi khusus terhadap pendekatan inovatif kami dalam pengembangan properti.</p>

                <h2>Perjalanan Menuju Kesuksesan</h2>
                <p>Pencapaian ini merupakan hasil dari kerja keras seluruh tim Midland Group yang telah konsisten menghadirkan proyek-proyek berkualitas. Dari perencanaan hingga eksekusi, setiap tahap dilakukan dengan standar tertinggi untuk memastikan kepuasan pelanggan.</p>

                <h2>Komitmen Berkelanjutan</h2>
                <p>Penghargaan ini semakin memotivasi kami untuk terus berinovasi dan meningkatkan kualitas layanan. Kami berkomitmen untuk terus menghadirkan proyek-proyek yang tidak hanya memenuhi, tetapi melampaui ekspektasi pasar.</p>
            `,
            tags: ['Penghargaan', 'Prestasi', 'Best Developer'],
        },
        'komitmen-midland-group-terhadap-pembangunan-hijau': {
            category: 'Keberlanjutan',
            title: 'Komitmen Midland Group terhadap Pembangunan Hijau',
            date: '5 Desember 2025',
            author: 'Departemen Sustainability',
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069',
            content: `
                <p>Midland Group mengukuhkan komitmennya terhadap pembangunan berkelanjutan dengan menerapkan standar green building di seluruh proyek pengembangan. Langkah ini sejalan dengan visi kami untuk menciptakan lingkungan hunian yang ramah lingkungan dan berkelanjutan.</p>

                <h2>Standar Green Building</h2>
                <p>Semua proyek baru Midland Group akan mengadopsi standar green building yang mencakup:</p>
                <ul>
                    <li>Efisiensi energi dengan penggunaan panel surya</li>
                    <li>Sistem pengelolaan air hujan</li>
                    <li>Material konstruksi ramah lingkungan</li>
                    <li>Ruang terbuka hijau minimal 30%</li>
                    <li>Sistem pengelolaan sampah terpadu</li>
                </ul>

                <h2>Dampak Positif</h2>
                <p>Implementasi green building tidak hanya memberikan manfaat lingkungan, tetapi juga ekonomis bagi penghuni melalui penghematan biaya operasional jangka panjang.</p>
            `,
            tags: ['Keberlanjutan', 'Green Building', 'Lingkungan'],
        },
    };

    const article = newsData[slug || 'midland-group-meluncurkan-semanan-premiere'] || newsData['midland-group-meluncurkan-semanan-premiere'];

    const relatedNews = [
        { slug: 'midland-group-raih-penghargaan-best-developer-2025', title: 'Midland Group Raih Penghargaan Best Developer 2025', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070' },
        { slug: 'komitmen-midland-group-terhadap-pembangunan-hijau', title: 'Komitmen Midland Group terhadap Pembangunan Hijau', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069' },
        { slug: 'eastwell-avenue-inovasi-hunian-vertikal', title: 'Eastwell Avenue: Inovasi Hunian Vertikal', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070' },
    ].filter(item => item.slug !== slug);

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Image */}
            <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="max-w-4xl mx-auto">
                        <span className="inline-block bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            {article.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            {article.title}
                        </h1>
                        <div className="flex items-center text-white/80 text-sm space-x-4">
                            <span className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {article.date}
                            </span>
                            <span className="flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                {article.author}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <article className="prose prose-lg max-w-none">
                    <div
                        dangerouslySetInnerHTML={{ __html: article.content }}
                        className="text-gray-700 leading-relaxed"
                        style={{
                            fontSize: '1.125rem',
                            lineHeight: '1.75rem',
                        }}
                    />
                </article>

                {/* Tags */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4">TAG:</h3>
                    <div className="flex flex-wrap gap-2">
                        {article.tags.map((tag: string, index: number) => (
                            <span key={index} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-emerald-100 hover:text-emerald-700 transition-colors cursor-pointer">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Share Buttons */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4">BAGIKAN:</h3>
                    <div className="flex space-x-4">
                        <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </button>
                        <button className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                            </svg>
                        </button>
                        <button className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Related News */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Berita Terkait</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedNews.map((news) => (
                            <Link key={news.slug} to={`/berita/${news.slug}`} className="group">
                                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={news.image}
                                            alt={news.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                                            {news.title}
                                        </h3>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/berita" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-colors">
                            Lihat Semua Berita
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
