import React, { useState } from 'react';
import { Search, Menu, ArrowRight, ArrowLeft, MessageSquare, Phone, SlidersHorizontal, CheckCircle2, MapPin, Compass, Maximize, Layers, Home, Ruler, Calculator } from 'lucide-react';

// --- MOCK DATA ---
const designData = [
    {
        id: 1,
        title: "Desain Rumah Tropis Modern",
        description: "Desain rumah tinggal yang mengoptimalkan sirkulasi udara dan cahaya alami, sangat cocok untuk iklim tropis dengan sentuhan teknologi konstruksi modern.",
        mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600607687931-cecebd808cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        specs: {
            peruntukan: ["Rumah Tinggal", "Arah rumah ke utara", "Tabanan - Bali", "Konstruksi 3dcp"],
            dimensi: ["Luas site = (PxL) (12 x 8)", "2 Lantai", "Pelana Atap Genteng Metal"],
            ruangan: {
                lantai1: "Ruang Tamu, Dapur Bersih, 1 Kamar Tidur Tamu, 1 Kamar Mandi, Garasi",
                lantai2: "1 Kamar Utama, 2 Kamar Anak, 2 Kamar Mandi, Balkon"
            },
            finishing: ["Granit 60x60", "Cat Dinding Premium", "Plafon Gypsum", "Smart Home System"]
        },
        filterTags: ['Rumah Tinggal', '2 Lantai', 'Bali'],
        rabEstimates: {
            total: "Rp 850.000.000",
            rincian: [
                { item: "Pekerjaan Persiapan, Tanah & Pondasi", cost: "Rp 120.000.000" },
                { item: "Pekerjaan Struktur Utama (3DCP & Beton)", cost: "Rp 350.000.000" },
                { item: "Pekerjaan Arsitektur (Lantai, Dinding, Plafon)", cost: "Rp 250.000.000" },
                { item: "Pekerjaan MEP (Instalasi Air & Listrik)", cost: "Rp 130.000.000" }
            ]
        }
    },
    {
        id: 2,
        title: "Villa Minimalis 1 Lantai",
        description: "Konsep hunian satu lantai yang praktis namun elegan, dirancang khusus untuk kemudahan mobilitas dengan gaya arsitektur minimalis industrial.",
        mainImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        specs: {
            peruntukan: ["Rumah Tinggal / Villa", "Arah rumah ke timur", "Ubud - Bali", "Konstruksi Konvensional"],
            dimensi: ["Luas site = (PxL) (15 x 10)", "1 Lantai", "Atap Datar Beton"],
            ruangan: {
                lantai1: "3 Kamar Tidur, 2 Kamar Mandi, Ruang Keluarga Terbuka, Kolam Renang",
                lantai2: "-- Tidak Ada --"
            },
            finishing: ["Lantai Kayu Vinyl", "Bata Ekspos", "Plafon Kayu", "Kusen Aluminium Hitam"]
        },
        filterTags: ['Rumah Tinggal', '1 Lantai', 'Bali'],
        rabEstimates: {
            total: "Rp 1.200.000.000",
            rincian: [
                { item: "Pekerjaan Persiapan & Galian Kolam", cost: "Rp 150.000.000" },
                { item: "Pekerjaan Struktur & Konstruksi Kolam", cost: "Rp 450.000.000" },
                { item: "Pekerjaan Arsitektur (Vinyl, Bata Ekspos)", cost: "Rp 380.000.000" },
                { item: "Pekerjaan MEP & Pompa Kolam", cost: "Rp 220.000.000" }
            ]
        }
    },
    {
        id: 3,
        title: "Gedung Kantor Estetik",
        description: "Desain bangunan komersial untuk ruang kantor yang memaksimalkan produktivitas dengan tata ruang terbuka dan fasad bangunan modern.",
        mainImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        specs: {
            peruntukan: ["Komersial / Kantor", "Arah menghadap jalan utama", "Jakarta Selatan", "Konstruksi Baja & Kaca"],
            dimensi: ["Luas site = (PxL) (20 x 20)", "3 Lantai", "Atap Datar Rooftop"],
            ruangan: {
                lantai1: "Lobby, Area Resepsionis, Ruang Rapat Kecil, Toilet",
                lantai2: "Area Kerja Terbuka (Open Space), Ruang Direktur, Pantry"
            },
            finishing: ["Lantai Epoxy", "Partisi Kaca", "Plafon Industrial Terbuka", "Fasad Kaca Tempered"]
        },
        filterTags: ['Komersial', '3 Lantai', 'Jakarta'],
        rabEstimates: {
            total: "Rp 4.500.000.000",
            rincian: [
                { item: "Pekerjaan Persiapan & Pondasi Dalam", cost: "Rp 600.000.000" },
                { item: "Pekerjaan Struktur Baja (3 Lantai)", cost: "Rp 1.800.000.000" },
                { item: "Pekerjaan Fasad Kaca & Arsitektur", cost: "Rp 1.200.000.000" },
                { item: "Pekerjaan MEP (Lift, AC Sentral, Listrik)", cost: "Rp 900.000.000" }
            ]
        }
    },
    {
        id: 4,
        title: "Rumah Skandinavia Minimalis",
        description: "Desain rumah bergaya Skandinavia yang mengedepankan fungsionalitas, warna-warna netral, dan pencahayaan alami yang maksimal untuk kesan hangat dan luas.",
        mainImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        specs: {
            peruntukan: ["Rumah Tinggal", "Arah rumah ke selatan", "Bandung", "Konstruksi Konvensional"],
            dimensi: ["Luas site = (PxL) (10 x 12)", "2 Lantai", "Atap Pelana Modern"],
            ruangan: {
                lantai1: "Ruang Tamu, Ruang Keluarga, Dapur Terbuka, 1 Kamar Mandi, Taman Belakang",
                lantai2: "1 Kamar Utama, 2 Kamar Anak, 1 Kamar Mandi, Ruang Cuci"
            },
            finishing: ["Lantai Motif Kayu SPC", "Cat Dinding Putih Hangat", "Plafon Gypsum Flat", "Kusen Jendela UPVC Putih"]
        },
        filterTags: ['Rumah Tinggal', '2 Lantai', 'Bandung'],
        rabEstimates: {
            total: "Rp 950.000.000",
            rincian: [
                { item: "Pekerjaan Persiapan & Pondasi", cost: "Rp 140.000.000" },
                { item: "Pekerjaan Struktur Beton Bertulang", cost: "Rp 320.000.000" },
                { item: "Pekerjaan Arsitektur (Lantai, Dinding, Atap)", cost: "Rp 340.000.000" },
                { item: "Pekerjaan MEP & Sanitari", cost: "Rp 150.000.000" }
            ]
        }
    },
    {
        id: 5,
        title: "Cabin Kayu Tropis",
        description: "Desain cabin eksklusif bernuansa alam yang cocok untuk resort atau hunian singgah dengan material kayu dominan dan jendela kaca besar.",
        mainImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        specs: {
            peruntukan: ["Villa / Resort", "Arah rumah ke timur", "Bogor", "Konstruksi Baja Ringan & Kayu"],
            dimensi: ["Luas site = (PxL) (8 x 10)", "1 Lantai", "Atap Pelana Miring Kaca"],
            ruangan: {
                lantai1: "Studio Terbuka (Kamar, Ruang Santai, Pantry), 1 Kamar Mandi Semi-Outdoor, Teras Luas",
                lantai2: "-- Tidak Ada --"
            },
            finishing: ["Lantai Kayu Solid", "Dinding Panel Kayu & Kaca", "Plafon Kayu Ekspos", "Kamar Mandi Batu Alam"]
        },
        filterTags: ['Villa / Resort', '1 Lantai', 'Bogor'],
        rabEstimates: {
            total: "Rp 550.000.000",
            rincian: [
                { item: "Pekerjaan Persiapan & Pondasi Tapak", cost: "Rp 80.000.000" },
                { item: "Pekerjaan Struktur Baja & Rangka Kayu", cost: "Rp 210.000.000" },
                { item: "Pekerjaan Arsitektur (Panel Kayu & Kaca)", cost: "Rp 180.000.000" },
                { item: "Pekerjaan MEP & Lanskap", cost: "Rp 80.000.000" }
            ]
        }
    }
];

// --- BRAND COLOR ---
const BRAND_COLOR = "#F4A261"; // Oranye yang mendekati gambar
const BRAND_BORDER = "border-[#F4A261]";
const BRAND_TEXT = "text-[#F4A261]";
const BRAND_BG = "bg-[#F4A261]";

export default function App() {
    const [currentView, setCurrentView] = useState('catalog'); // 'catalog' | 'detail'
    const [selectedDesign, setSelectedDesign] = useState(null);

    // Filter States
    const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
    const [panjang, setPanjang] = useState('');
    const [lebar, setLebar] = useState('');

    // Multi-select States untuk Ruangan
    const [lantai1Rooms, setLantai1Rooms] = useState([]);
    const [lantai2Rooms, setLantai2Rooms] = useState([]);
    const [openDropdown1, setOpenDropdown1] = useState(false);
    const [openDropdown2, setOpenDropdown2] = useState(false);

    // Daftar opsi ruangan
    const roomOptions = ['Kamar Tidur', 'Kamar Mandi', 'Ruang Tamu', 'Dapur', 'Ruang Keluarga', 'Garasi', 'Balkon', 'Kolam Renang', 'Ruang Kerja', 'Taman Dalam'];

    // Daftar Kota di Indonesia
    const indonesianCities = [
        "Ambon", "Balikpapan", "Banda Aceh", "Bandar Lampung", "Bandung", "Banjarbaru", "Banjarmasin", "Batam", "Batu", "Bekasi", "Bengkulu", "Bima", "Binjai", "Bitung", "Blitar", "Bogor", "Bontang", "Bukittinggi", "Cilegon", "Cimahi", "Cirebon", "Denpasar", "Depok", "Dumai", "Gorontalo", "Jakarta", "Jambi", "Jayapura", "Kediri", "Kendari", "Kupang", "Madiun", "Magelang", "Makassar", "Malang", "Manado", "Mataram", "Medan", "Mojokerto", "Padang", "Palangka Raya", "Palembang", "Palu", "Pangkal Pinang", "Parepare", "Pasuruan", "Pekalongan", "Pekanbaru", "Pematangsiantar", "Pontianak", "Prabumulih", "Probolinggo", "Salatiga", "Samarinda", "Semarang", "Serang", "Sibolga", "Singkawang", "Sorong", "Sukabumi", "Surabaya", "Surakarta (Solo)", "Tangerang", "Tangerang Selatan", "Tanjung Pinang", "Tarakan", "Tasikmalaya", "Tegal", "Ternate", "Yogyakarta"
    ];

    // Auto kalkulasi luas
    const luas = (parseFloat(panjang) || 0) * (parseFloat(lebar) || 0);

    const toggleRoom = (floor, room) => {
        if (floor === 1) {
            setLantai1Rooms(prev => prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]);
        } else {
            setLantai2Rooms(prev => prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]);
        }
    };

    const handleViewDetail = (design) => {
        setSelectedDesign(design);
        setCurrentView('detail');
        window.scrollTo(0, 0);
    };

    const handleBackToCatalog = () => {
        setSelectedDesign(null);
        setCurrentView('catalog');
        window.scrollTo(0, 0);
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-800">
            {/* HEADER - Sesuai Tema Gambar 1 */}
            <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={handleBackToCatalog}>
                            <div className="relative w-12 h-12 flex items-center justify-center mr-2">
                                <div className={`absolute inset-0 border-4 ${BRAND_BORDER} transform rotate-45`}></div>
                                <div className="absolute inset-0 bg-white transform rotate-45 scale-90 border border-black"></div>
                                <span className="relative z-10 font-bold text-lg">A</span>
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight">AUTO<span className="font-light">CONZ</span></span>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                            <a href="#" className={`${BRAND_TEXT} hover:${BRAND_TEXT} transition-colors`}>Home</a>
                            <a href="#" className="hover:text-black transition-colors">About Us</a>
                            <a href="#" className="hover:text-black transition-colors">Services</a>
                            <a href="#" className="hover:text-black transition-colors">Project</a>
                            <a href="#" className="hover:text-black transition-colors">Katalog Desain</a>
                            <a href="#" className="hover:text-black transition-colors">Contact</a>
                            <button className="text-black hover:text-gray-600">
                                <Search className="w-5 h-5" strokeWidth={2.5} />
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button className="text-black">
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT AREA */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {currentView === 'catalog' && (
                    <div>
                        {/* Section Header */}
                        <div className="mb-10">
                            <h4 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">PILIHAN DESAIN</h4>
                            <h2 className={`text-4xl font-bold ${BRAND_TEXT} mb-6`}>Katalog Desain Bangunan</h2>
                            <p className="text-gray-600 max-w-3xl leading-relaxed">
                                Jelajahi berbagai pilihan desain bangunan yang telah dirancang dengan cermat. Anda dapat memfilter berdasarkan tipe peruntukan dan dimensi bangunan untuk menemukan desain yang sesuai dengan kebutuhan proyek Anda.
                            </p>
                        </div>

                        {/* Filter Section - Tampilan Sesuai Gambar Calculator RAB dengan Dropdown (Select) */}
                        <div className="mb-10 pb-8 border-b border-gray-100">
                            <button
                                onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-md font-bold transition-colors ${showAdvancedFilter ? `${BRAND_BG} text-white` : `bg-white text-gray-800 border-2 ${BRAND_BORDER} hover:bg-orange-50`
                                    }`}
                            >
                                <SlidersHorizontal className="w-5 h-5" />
                                {showAdvancedFilter ? 'Tutup Filter Pencarian' : 'Buka Filter Pencarian'}
                            </button>

                            {/* Tampilan Advanced Filter */}
                            {showAdvancedFilter && (
                                <div className="mt-6 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                                    <h3 className={`text-2xl font-bold ${BRAND_TEXT} mb-6`}>Filter Pencarian</h3>

                                    <div className="space-y-6">
                                        {/* Peruntukan Bangunan */}
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 mb-3">Peruntukan bangunan</h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Rumah Tinggal</option>
                                                    <option>Villa / Resort</option>
                                                    <option>Gedung Komersial</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option value="">-- Pilih Arah --</option>
                                                    <option value="Utara">Utara</option>
                                                    <option value="Timur">Timur</option>
                                                    <option value="Selatan">Selatan</option>
                                                    <option value="Barat">Barat</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option value="">-- Pilih Kota --</option>
                                                    {indonesianCities.map(city => (
                                                        <option key={city} value={city}>{city}</option>
                                                    ))}
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Konstruksi 3dcp</option>
                                                    <option>Konstruksi Konvensional</option>
                                                    <option>Konstruksi Baja</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Dimensi Bangunan */}
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 mb-3">Dimensi Bangunan</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {/* Input P x L Kustom */}
                                                <div className={`w-full flex items-center justify-between py-2 px-3 rounded border ${BRAND_BORDER} bg-white focus-within:ring-2 focus-within:ring-orange-300 transition-colors`}>
                                                    <div className="flex items-center w-[35%]">
                                                        <span className="text-gray-500 font-semibold mr-2 text-sm">P</span>
                                                        <input
                                                            type="number"
                                                            value={panjang}
                                                            onChange={e => setPanjang(e.target.value)}
                                                            className="w-full bg-transparent outline-none text-gray-700 text-sm"
                                                            placeholder="0"
                                                        />
                                                    </div>
                                                    <span className="text-gray-300 mx-1">x</span>
                                                    <div className="flex items-center w-[35%]">
                                                        <span className="text-gray-500 font-semibold mr-2 text-sm">L</span>
                                                        <input
                                                            type="number"
                                                            value={lebar}
                                                            onChange={e => setLebar(e.target.value)}
                                                            className="w-full bg-transparent outline-none text-gray-700 text-sm"
                                                            placeholder="0"
                                                        />
                                                    </div>
                                                    <div className="w-[30%] text-right border-l border-gray-200 pl-2">
                                                        <span className={`text-xs font-bold ${luas > 0 ? BRAND_TEXT : 'text-gray-400'}`}>
                                                            {luas > 0 ? `${luas} m²` : 'Luas'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>2 Lantai</option>
                                                    <option>1 Lantai</option>
                                                    <option>3 Lantai</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Pelana Atap Genteng Metal</option>
                                                    <option>Atap Datar Beton</option>
                                                    <option>Atap Limasan</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Keperluan Ruangan */}
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 mb-3">Keperluan Ruangan</h4>
                                            <div className="space-y-4">

                                                {/* Multi-select Lantai 1 */}
                                                <div className="flex flex-col sm:flex-row gap-4 relative">
                                                    <div className={`py-2.5 px-4 rounded border ${BRAND_BORDER} text-gray-800 font-medium text-center sm:w-1/4 bg-orange-50/30 flex items-center justify-center`}>Lantai 1</div>
                                                    <div className="relative sm:w-3/4">
                                                        <div
                                                            className={`w-full min-h-[46px] py-2 px-3 rounded border ${BRAND_BORDER} bg-white hover:bg-orange-50/50 cursor-pointer flex flex-wrap gap-1 items-center`}
                                                            onClick={() => { setOpenDropdown1(!openDropdown1); setOpenDropdown2(false); }}
                                                        >
                                                            {lantai1Rooms.length === 0 ? (
                                                                <span className="text-gray-400 text-sm">-- Pilih detail ruangan --</span>
                                                            ) : (
                                                                lantai1Rooms.map(room => (
                                                                    <span key={room} className={`bg-orange-100 ${BRAND_TEXT} text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 font-medium`}>
                                                                        {room}
                                                                        <button onClick={(e) => { e.stopPropagation(); toggleRoom(1, room); }} className="hover:text-red-500 font-bold">&times;</button>
                                                                    </span>
                                                                ))
                                                            )}
                                                        </div>
                                                        {/* Dropdown Menu Lantai 1 */}
                                                        {openDropdown1 && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                                                                <div className="p-2 space-y-1">
                                                                    {roomOptions.map(room => (
                                                                        <label key={room} className="flex items-center px-3 py-2 hover:bg-orange-50 cursor-pointer rounded">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={lantai1Rooms.includes(room)}
                                                                                onChange={() => toggleRoom(1, room)}
                                                                                className="mr-3 w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-400"
                                                                            />
                                                                            <span className="text-sm text-gray-700">{room}</span>
                                                                        </label>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Multi-select Lantai 2 */}
                                                <div className="flex flex-col sm:flex-row gap-4 relative">
                                                    <div className={`py-2.5 px-4 rounded border ${BRAND_BORDER} text-gray-800 font-medium text-center sm:w-1/4 bg-orange-50/30 flex items-center justify-center`}>Lantai 2</div>
                                                    <div className="relative sm:w-3/4">
                                                        <div
                                                            className={`w-full min-h-[46px] py-2 px-3 rounded border ${BRAND_BORDER} bg-white hover:bg-orange-50/50 cursor-pointer flex flex-wrap gap-1 items-center`}
                                                            onClick={() => { setOpenDropdown2(!openDropdown2); setOpenDropdown1(false); }}
                                                        >
                                                            {lantai2Rooms.length === 0 ? (
                                                                <span className="text-gray-400 text-sm">-- Pilih detail ruangan --</span>
                                                            ) : (
                                                                lantai2Rooms.map(room => (
                                                                    <span key={room} className={`bg-orange-100 ${BRAND_TEXT} text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 font-medium`}>
                                                                        {room}
                                                                        <button onClick={(e) => { e.stopPropagation(); toggleRoom(2, room); }} className="hover:text-red-500 font-bold">&times;</button>
                                                                    </span>
                                                                ))
                                                            )}
                                                        </div>
                                                        {/* Dropdown Menu Lantai 2 */}
                                                        {openDropdown2 && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                                                                <div className="p-2 space-y-1">
                                                                    {roomOptions.map(room => (
                                                                        <label key={room} className="flex items-center px-3 py-2 hover:bg-orange-50 cursor-pointer rounded">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={lantai2Rooms.includes(room)}
                                                                                onChange={() => toggleRoom(2, room)}
                                                                                className="mr-3 w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-400"
                                                                            />
                                                                            <span className="text-sm text-gray-700">{room}</span>
                                                                        </label>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                            </div>
                                        </div>

                                        {/* Finishing */}
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 mb-3">Finising</h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Lantai Granit</option>
                                                    <option>Lantai Keramik</option>
                                                    <option>Lantai Vinyl</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Dinding Cat Premium</option>
                                                    <option>Dinding Wallpaper</option>
                                                    <option>Dinding Bata Ekspos</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-700 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>Plafon Gypsum</option>
                                                    <option>Plafon PVC</option>
                                                    <option>Plafon Kayu</option>
                                                </select>
                                                <select className={`w-full py-2.5 px-3 rounded border ${BRAND_BORDER} text-gray-500 bg-white hover:bg-orange-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300 cursor-pointer`}>
                                                    <option>-- Kebutuhan lain --</option>
                                                    <option>Smart Home System</option>
                                                    <option>Pemanas Air Panel Surya</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="pt-4 flex justify-end">
                                            <button className={`${BRAND_BG} text-white px-8 py-2.5 rounded-md font-bold hover:bg-orange-500 transition-colors shadow-sm`}>Terapkan Filter</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Grid Catalog - Sesuai Gambar 1 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {designData.map((design) => (
                                <div
                                    key={design.id}
                                    onClick={() => handleViewDetail(design)}
                                    className="group flex flex-col h-full bg-white rounded-xl overflow-hidden border border-transparent hover:border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer"
                                >
                                    {/* Image Container with Arrow Button */}
                                    <div className="relative h-64 overflow-hidden bg-gray-100">
                                        <img
                                            src={design.mainImage}
                                            alt={design.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {/* The Orange Arrow Box */}
                                        <div className={`absolute bottom-0 left-0 ${BRAND_BG} p-4 text-white group-hover:bg-orange-500 transition-colors`}>
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="px-6 pt-6 pb-6 flex-grow flex flex-col">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#F4A261] transition-colors">{design.title}</h3>
                                        {/* Orange separator line */}
                                        <div className={`w-12 h-0.5 ${BRAND_BG} mb-4`}></div>
                                        <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                                            {design.description.length > 120 ? design.description.substring(0, 120) + '...' : design.description}
                                        </p>
                                        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-2">
                                            {design.filterTags.map((tag, idx) => (
                                                <span key={idx} className="text-xs font-semibold text-gray-400 uppercase bg-gray-50 px-2 py-1 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {currentView === 'detail' && selectedDesign && (
                    <div className="animate-fadeIn">
                        <button
                            onClick={handleBackToCatalog}
                            className="flex items-center text-gray-500 hover:text-black mb-8 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                            Kembali ke Katalog
                        </button>

                        {/* Top Section: Title & Gallery */}
                        <div className="mb-10">
                            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">{selectedDesign.title}</h1>

                            {/* Hero Image & Thumbnail Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[400px] lg:h-[500px] mb-6">
                                <div className="lg:col-span-3 h-full rounded-xl overflow-hidden min-h-0">
                                    <img
                                        src={selectedDesign.mainImage}
                                        alt={selectedDesign.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="hidden lg:flex flex-col gap-4 h-full min-h-0">
                                    {selectedDesign.gallery.slice(0, 3).map((img, index) => (
                                        <button
                                            key={index}
                                            className={`w-full flex-1 rounded-xl overflow-hidden border-2 transition-all ${selectedDesign.mainImage === img ? BRAND_BORDER : 'border-transparent hover:border-gray-300'}`}
                                            onClick={() => setSelectedDesign({ ...selectedDesign, mainImage: img })}
                                        >
                                            <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Thumbnails */}
                            <div className="flex lg:hidden overflow-x-auto gap-3 pb-2 snap-x">
                                {selectedDesign.gallery.map((img, index) => (
                                    <button
                                        key={index}
                                        className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 snap-center transition-all ${selectedDesign.mainImage === img ? BRAND_BORDER : 'border-transparent'}`}
                                        onClick={() => setSelectedDesign({ ...selectedDesign, mainImage: img })}
                                    >
                                        <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Section: 2 Columns */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Left Column: Specs */}
                            <div className="lg:col-span-2 space-y-10">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Tentang Desain Ini</h2>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {selectedDesign.description}
                                    </p>
                                </div>

                                {/* Quick Facts Grid */}
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <Ruler className={`w-6 h-6 ${BRAND_TEXT}`} />
                                        Spesifikasi Utama
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                                            <Home className="w-6 h-6 text-gray-400 mt-1" />
                                            <div>
                                                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Peruntukan</p>
                                                <p className="text-gray-900 font-semibold">{selectedDesign.specs.peruntukan[0]}</p>
                                                <p className="text-gray-500 text-sm mt-1">{selectedDesign.specs.peruntukan[3]}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                                            <MapPin className="w-6 h-6 text-gray-400 mt-1" />
                                            <div>
                                                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Lokasi & Orientasi</p>
                                                <p className="text-gray-900 font-semibold">{selectedDesign.specs.peruntukan[2]}</p>
                                                <p className="text-gray-500 text-sm mt-1">{selectedDesign.specs.peruntukan[1]}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                                            <Maximize className="w-6 h-6 text-gray-400 mt-1" />
                                            <div>
                                                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Dimensi Lahan</p>
                                                <p className="text-gray-900 font-semibold">{selectedDesign.specs.dimensi[0].replace('Luas site = (PxL) ', '')}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                                            <Layers className="w-6 h-6 text-gray-400 mt-1" />
                                            <div>
                                                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Struktur</p>
                                                <p className="text-gray-900 font-semibold">{selectedDesign.specs.dimensi[1]}</p>
                                                <p className="text-gray-500 text-sm mt-1">{selectedDesign.specs.dimensi[2]}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Detail Ruangan */}
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <Compass className={`w-6 h-6 ${BRAND_TEXT}`} />
                                        Denah & Ruangan
                                    </h3>
                                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                                        {Object.entries(selectedDesign.specs.ruangan).map(([lantai, detail], idx) => (
                                            <div key={idx} className={`p-5 ${idx !== 0 ? 'border-t border-gray-100' : ''}`}>
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                                                    <span className={`font-bold text-gray-800 min-w-[80px] px-3 py-1 bg-orange-50 rounded-md text-sm ${BRAND_TEXT} text-center`}>
                                                        {lantai === 'lantai1' ? 'Lantai 1' : 'Lantai 2'}
                                                    </span>
                                                    <span className="text-gray-700 text-[15px] leading-relaxed">
                                                        {detail}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Material & Finishing */}
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <CheckCircle2 className={`w-6 h-6 ${BRAND_TEXT}`} />
                                        Material & Finishing
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 px-2">
                                        {selectedDesign.specs.finishing.map((item, idx) => {
                                            const labels = ['Lantai Utama', 'Dinding', 'Plafon', 'Spesial/Lainnya'];
                                            return (
                                                <div key={idx} className="flex flex-col">
                                                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1.5">{labels[idx]}</span>
                                                    <div className="flex items-center gap-3 text-gray-900 font-medium">
                                                        <div className={`w-2 h-2 rounded-full ${BRAND_BG}`}></div>
                                                        {item}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Sticky RAB Details */}
                            <div className="lg:col-span-1">
                                <div className="sticky top-28 bg-white border border-gray-200 rounded-xl p-6 shadow-xl">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                        <Calculator className={`w-6 h-6 ${BRAND_TEXT}`} />
                                        Estimasi Biaya (RAB)
                                    </h3>

                                    <div className="space-y-4 mb-6">
                                        {selectedDesign.rabEstimates.rincian.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-start border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                                                <span className="text-gray-600 text-sm max-w-[60%]">{item.item}</span>
                                                <span className="text-gray-900 font-semibold text-right">{item.cost}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="bg-orange-50/80 rounded-xl p-4 mb-6 border border-orange-100">
                                        <div className="text-sm font-bold text-gray-900 mb-1">Total Estimasi</div>
                                        <div className={`text-2xl font-extrabold ${BRAND_TEXT}`}>
                                            {selectedDesign.rabEstimates.total}
                                        </div>
                                    </div>

                                    <button className={`w-full ${BRAND_BG} hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-xl shadow-[0_4px_14px_0_rgba(244,162,97,0.39)] hover:shadow-[0_6px_20px_rgba(244,162,97,0.23)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2`}>
                                        <MessageSquare className="w-5 h-5" />
                                        Konsultasikan Desain
                                    </button>

                                    <p className="mt-4 text-[11px] text-gray-400 text-center italic leading-tight">
                                        *Biaya di atas adalah estimasi kasar. Biaya aktual dapat berubah menyesuaikan harga material di lokasi pembangunan.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Floating Action Buttons */}
            <div className="fixed bottom-6 left-6">
                <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110">
                    <Phone className="w-6 h-6" />
                </button>
            </div>
            <div className="fixed bottom-6 right-6">
                <button className={`${BRAND_BG} hover:bg-orange-500 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 relative`}>
                    <MessageSquare className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                        1
                    </span>
                </button>
            </div>

        </div>
    );
}