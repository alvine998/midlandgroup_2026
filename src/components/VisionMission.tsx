import { useState } from 'react';

export default function VisionMission() {
    const [activeTab, setActiveTab] = useState<'vision' | 'mission'>('vision');

    return (
        <section id="vision" className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Our <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Vision & Mission</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Committed to creating sustainable, innovative property developments that enhance quality of life
                    </p>
                </div>

                {/* Tab Navigation */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex rounded-full bg-white p-1 shadow-lg">
                        <button
                            onClick={() => setActiveTab('vision')}
                            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'vision'
                                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                                    : 'text-gray-600 hover:text-emerald-600'
                                }`}
                        >
                            Vision
                        </button>
                        <button
                            onClick={() => setActiveTab('mission')}
                            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'mission'
                                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                                    : 'text-gray-600 hover:text-emerald-600'
                                }`}
                        >
                            Mission
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="max-w-4xl mx-auto">
                    {activeTab === 'vision' ? (
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 transform transition-all duration-500">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        To become Indonesia's leading property developer, recognized for creating innovative, sustainable, and high-quality residential communities that enhance the lives of our customers and contribute positively to society.
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 transform transition-all duration-500">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                                    <ul className="space-y-3 text-lg text-gray-700">
                                        <li className="flex items-start">
                                            <svg className="w-6 h-6 text-emerald-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Develop premium residential properties with world-class design and facilities</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg className="w-6 h-6 text-emerald-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Ensure customer satisfaction through excellent service and quality construction</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg className="w-6 h-6 text-emerald-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Implement sustainable and environmentally-friendly development practices</span>
                                        </li>
                                        <li className="flex items-start">
                                            <svg className="w-6 h-6 text-emerald-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Create value for stakeholders and contribute to community development</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
