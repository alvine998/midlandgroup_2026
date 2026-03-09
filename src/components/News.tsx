const newsArticles = [
    {
        id: 1,
        title: 'Kunci Investasi Properti: Cara Memilih Developer Perumahan yang Tepat',
        excerpt: 'Panduan lengkap dalam memilih developer properti terpercaya untuk investasi jangka panjang Anda.',
        date: 'January 5, 2026',
        category: 'Investment Tips',
    },
    {
        id: 2,
        title: '10 Alasan Mengapa Investasi Properti Masih Menjadi Pilihan Terbaik',
        excerpt: 'Temukan mengapa properti tetap menjadi pilihan investasi yang menguntungkan di era modern.',
        date: 'December 28, 2025',
        category: 'Market Insights',
    },
    {
        id: 3,
        title: 'Grand Opening: The Emeralda Resort Kertajati',
        excerpt: 'Kami dengan bangga mengumumkan pembukaan cluster terbaru di kawasan strategis Kertajati.',
        date: 'December 15, 2025',
        category: 'Company News',
    },
];

export default function News() {
    return (
        <section id="news" className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        News & <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Media</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Stay updated with our latest news, insights, and company announcements
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {newsArticles.map((article) => (
                        <article
                            key={article.id}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                                        {article.category}
                                    </span>
                                    <span className="text-sm text-gray-500">{article.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                                    {article.title}
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                                <a
                                    href="#"
                                    className="inline-flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
                                >
                                    Read More
                                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <a
                        href="#news"
                        className="inline-block bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                        View All News
                    </a>
                </div>
            </div>
        </section>
    );
}
