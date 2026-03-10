import { Link } from 'react-router-dom';
import { Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">
                            Midland Group
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Membangun komunitas residensial premium dengan desain kelas dunia dan ruang hidup berkelanjutan.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/yanproland.official/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.youtube.com/@yanproland.official" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href="https://www.tiktok.com/@official.emeraldaresort" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Tautan Cepat</h4>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-emerald-400 transition-colors">Beranda</Link></li>
                            <li><Link to="/company-overview" className="text-gray-400 hover:text-emerald-400 transition-colors">Perusahaan</Link></li>
                            <li><Link to="/bisnis" className="text-gray-400 hover:text-emerald-400 transition-colors">Bisnis</Link></li>
                            <li><Link to="/berita" className="text-gray-400 hover:text-emerald-400 transition-colors">Berita</Link></li>
                        </ul>
                    </div>

                    {/* Projects */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Proyek Kami</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Semanan Premiere</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Eastwell Avenue</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Translogi</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Lainnya</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Hubungi Kami</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                                <span className="text-gray-400 text-sm">Jl. Pahlawan No.55e, Sukaluyu, Kec. Cibeunying Kaler, Kota Bandung</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                                <a href="https://wa.me/6282246846950" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">+62 822-4684-6950</a>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                                <a href="mailto:marketing@yanproland.co.id" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">marketing@yanproland.co.id</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm mb-4 md:mb-0">
                            © 2026 Midland Group. Hak cipta dilindungi.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">Kebijakan Privasi</a>
                            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">Syarat Layanan</a>
                            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">Kebijakan Cookie</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
