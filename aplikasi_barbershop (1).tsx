import React, { useState, useEffect } from 'react';
import { 
  Scissors, Calendar, Clock, Settings, CheckCircle, 
  ChevronLeft, Plus, Trash2, Edit2, CreditCard, 
  Camera, User, Phone, Check, X, UploadCloud, LogOut
} from 'lucide-react';

const DEFAULT_SERVICES = [
  { 
    id: 1, 
    name: "Fade Haircut", 
    desc: "Potongan memudar presisi dari kulit kepala hingga atas dengan gradasi mulus.", 
    price: 60000, 
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 2, 
    name: "Classic Pompadour", 
    desc: "Gaya klasik bervolume elegan, cocok untuk acara formal maupun kasual.", 
    price: 75000, 
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 3, 
    name: "Buzz Cut & Line Up", 
    desc: "Potongan pendek militer yang rapi dipadu dengan garis tepi yang tajam.", 
    price: 50000, 
    image: "https://images.unsplash.com/photo-1517832606299-7ae9b620a186?auto=format&fit=crop&q=80&w=600" 
  }
];

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState('landing'); // landing, catalog, booking, payment, admin_login, admin_dashboard
  const [adminTab, setAdminTab] = useState('bookings'); // bookings, services
  
  // Data State (Simulated Database via LocalStorage)
  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('klimis_services');
    return saved ? JSON.parse(saved) : DEFAULT_SERVICES;
  });
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('klimis_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Transient State
  const [selectedService, setSelectedService] = useState(null);
  const [currentBookingId, setCurrentBookingId] = useState(null);
  
  // Forms State
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', date: '', time: '' });
  const [serviceForm, setServiceForm] = useState({ id: null, name: '', desc: '', price: '', image: '' });
  const [adminPin, setAdminPin] = useState('');

  // Save to LocalStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('klimis_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('klimis_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Format Currency
  const formatRp = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
  };

  const LandingPage = () => (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-amber-500 selection:text-black">
      <nav className="fixed w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 p-4 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-2">
          <div className="flex items-center gap-2">
            <Scissors className="text-amber-500" size={28} />
            <span className="text-2xl font-black tracking-tighter">KLIMIS<span className="text-amber-500">.</span></span>
          </div>
          <button onClick={() => setCurrentView('catalog')} className="bg-amber-500 hover:bg-amber-400 text-black px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg shadow-amber-500/20">
            Booking Now
          </button>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1920" alt="Background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-block border border-amber-500/30 bg-amber-500/10 text-amber-500 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
              Premium Barbershop
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] tracking-tight">
              GAYA <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300">KLASIK</span><br/>UNTUK PRIA.
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              Tingkatkan kepercayaan diri Anda dengan potongan rambut presisi dan pelayanan eksklusif dari barber profesional kami.
            </p>
            <button onClick={() => setCurrentView('catalog')} className="bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 px-8 rounded-full transition-all flex items-center gap-2 shadow-lg shadow-amber-500/20">
              <Calendar size={20} /> Lihat Katalog & Booking
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-900 bg-neutral-950 pt-8 pb-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} Klimis Barbershop. All rights reserved.</p>
          <button onClick={() => setCurrentView('admin_login')} className="text-neutral-600 hover:text-amber-500 text-xs flex items-center gap-2 transition-colors">
            <Settings size={14} /> Portal Admin
          </button>
        </div>
      </footer>
    </div>
  );

  const CustomerCatalog = () => (
    <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => setCurrentView('landing')} className="flex items-center gap-2 text-neutral-400 hover:text-amber-500 mb-8 transition-colors">
          <ChevronLeft size={20} /> Kembali ke Beranda
        </button>
        
        <h2 className="text-3xl md:text-5xl font-black mb-4">Katalog <span className="text-amber-500">Layanan</span></h2>
        <p className="text-neutral-400 mb-12">Pilih gaya potongan rambut dan layanan premium yang Anda inginkan.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-all group flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-sm font-bold border border-white/10">
                  {formatRp(service.price)}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-neutral-400 text-sm mb-6 flex-grow">{service.desc}</p>
                <button 
                  onClick={() => {
                    setSelectedService(service);
                    setCurrentView('booking');
                  }} 
                  className="w-full bg-neutral-800 hover:bg-amber-500 text-white hover:text-black py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                >
                  Pilih & Jadwalkan <ChevronLeft className="rotate-180" size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const BookingForm = () => {
    const handleSubmit = (e) => {
      e.preventDefault();
      const newBooking = {
        id: 'BK-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        service: selectedService,
        customer: bookingForm,
        status: 'Menunggu Pembayaran',
        createdAt: new Date().toISOString()
      };
      setBookings([newBooking, ...bookings]);
      setCurrentBookingId(newBooking.id);
      setCurrentView('payment');
    };

    return (
      <div className="min-h-screen bg-neutral-950 text-white p-6 flex items-center justify-center">
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8">
          {/* Sisi Kiri: Ringkasan */}
          <div>
            <button onClick={() => setCurrentView('catalog')} className="flex items-center gap-2 text-neutral-400 hover:text-amber-500 mb-8 transition-colors">
              <ChevronLeft size={20} /> Kembali ke Katalog
            </button>
            <h2 className="text-3xl font-black mb-6">Detail <span className="text-amber-500">Booking</span></h2>
            
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl mb-6">
              <img src={selectedService.image} alt={selectedService.name} className="w-full h-48 object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-bold">{selectedService.name}</h3>
              <p className="text-amber-500 font-bold text-xl mt-2">{formatRp(selectedService.price)}</p>
            </div>
          </div>

          {/* Sisi Kanan: Form */}
          <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl flex flex-col gap-5">
            <h3 className="text-xl font-bold border-b border-neutral-800 pb-4">Data Pemesan & Jadwal</h3>
            
            <div>
              <label className="block text-sm text-neutral-400 mb-2">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-neutral-500" size={18} />
                <input required type="text" value={bookingForm.name} onChange={e => setBookingForm({...bookingForm, name: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 focus:border-amber-500 focus:outline-none transition-colors" placeholder="Cth: Budi Santoso" />
              </div>
            </div>

            <div>
              <label className="block text-sm text-neutral-400 mb-2">Nomor WhatsApp</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 text-neutral-500" size={18} />
                <input required type="tel" value={bookingForm.phone} onChange={e => setBookingForm({...bookingForm, phone: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 focus:border-amber-500 focus:outline-none transition-colors" placeholder="Cth: 08123456789" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Tanggal</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 text-neutral-500" size={18} />
                  <input required type="date" value={bookingForm.date} onChange={e => setBookingForm({...bookingForm, date: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 focus:border-amber-500 focus:outline-none transition-colors [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Waktu</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-3.5 text-neutral-500" size={18} />
                  <input required type="time" value={bookingForm.time} onChange={e => setBookingForm({...bookingForm, time: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 focus:border-amber-500 focus:outline-none transition-colors [color-scheme:dark]" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-xl mt-4 transition-all shadow-lg shadow-amber-500/20">
              Lanjut ke Pembayaran
            </button>
          </form>
        </div>
      </div>
    );
  };

  const PaymentPage = () => {
    const booking = bookings.find(b => b.id === currentBookingId);
    
    const handleConfirmPayment = () => {
      // Simulasi upload bukti transfer
      const updatedBookings = bookings.map(b => 
        b.id === currentBookingId ? { ...b, status: 'Menunggu Konfirmasi' } : b
      );
      setBookings(updatedBookings);
      alert('Bukti pembayaran berhasil diunggah! Admin akan segera memverifikasi pesanan Anda.');
      setCurrentView('catalog');
    };

    if(!booking) return null;

    return (
      <div className="min-h-screen bg-neutral-950 text-white p-6 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 p-8 rounded-3xl text-center">
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CreditCard size={32} />
          </div>
          <h2 className="text-2xl font-black mb-2">Selesaikan Pembayaran</h2>
          <p className="text-neutral-400 mb-6">ID Pesanan: <span className="text-white font-mono">{booking.id}</span></p>
          
          <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-2xl mb-8">
            <p className="text-sm text-neutral-400 mb-1">Total Tagihan</p>
            <p className="text-3xl font-black text-amber-500">{formatRp(booking.service.price)}</p>
          </div>

          <div className="mb-8 space-y-4 text-left">
            <p className="text-sm text-neutral-400 text-center">Transfer ke rekening berikut:</p>
            <div className="bg-neutral-800 p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold">BCA - Klimis Barbershop</p>
                <p className="text-neutral-400 font-mono">1234 5678 90</p>
              </div>
            </div>
            <div className="bg-neutral-800 p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold">MANDIRI - Klimis Barbershop</p>
                <p className="text-neutral-400 font-mono">0987 6543 21</p>
              </div>
            </div>
          </div>

          <button onClick={handleConfirmPayment} className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
            <UploadCloud size={20} /> Saya Sudah Transfer
          </button>
        </div>
      </div>
    );
  };

  const AdminLogin = () => (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6 text-white">
      <div className="max-w-sm w-full bg-neutral-900 p-8 rounded-3xl border border-neutral-800 text-center">
        <Settings className="text-amber-500 mx-auto mb-4" size={40} />
        <h2 className="text-2xl font-black mb-6">Portal Admin</h2>
        <input 
          type="password" 
          placeholder="Masukkan PIN (1234)" 
          value={adminPin}
          onChange={e => setAdminPin(e.target.value)}
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 px-4 mb-4 text-center tracking-widest focus:border-amber-500 focus:outline-none"
        />
        <button 
          onClick={() => {
            if(adminPin === '1234') { setCurrentView('admin_dashboard'); setAdminPin(''); }
            else { alert('PIN Salah!'); }
          }} 
          className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all"
        >
          Masuk
        </button>
        <button onClick={() => setCurrentView('landing')} className="mt-4 text-sm text-neutral-500 hover:text-white">Batal</button>
      </div>
    </div>
  );

  const AdminDashboard = () => {
    // Image Upload Handler (Convert to Base64)
    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setServiceForm({ ...serviceForm, image: reader.result });
        };
        reader.readAsDataURL(file);
      }
    };

    const handleSaveService = (e) => {
      e.preventDefault();
      if (serviceForm.id) {
        setServices(services.map(s => s.id === serviceForm.id ? serviceForm : s));
      } else {
        setServices([...services, { ...serviceForm, id: Date.now() }]);
      }
      setServiceForm({ id: null, name: '', desc: '', price: '', image: '' }); // reset
    };

    const handleDeleteService = (id) => {
      if(confirm('Hapus layanan ini?')) {
        setServices(services.filter(s => s.id !== id));
      }
    };

    const handleUpdateBookingStatus = (id, newStatus) => {
      setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
    };

    return (
      <div className="min-h-screen bg-neutral-950 text-white flex flex-col md:flex-row">
        {/* Sidebar Admin */}
        <div className="w-full md:w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col">
          <div className="p-6 border-b border-neutral-800">
            <h2 className="text-xl font-black tracking-tighter">KLIMIS<span className="text-amber-500">.</span> ADMIN</h2>
          </div>
          <div className="flex flex-row md:flex-col p-4 gap-2 overflow-x-auto">
            <button onClick={() => setAdminTab('bookings')} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${adminTab === 'bookings' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'}`}>
              <Calendar size={18} /> Daftar Pesanan
            </button>
            <button onClick={() => setAdminTab('services')} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${adminTab === 'services' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'}`}>
              <Scissors size={18} /> Kelola Layanan
            </button>
          </div>
          <div className="mt-auto p-4 border-t border-neutral-800">
            <button onClick={() => setCurrentView('landing')} className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-neutral-800 rounded-xl w-full transition-all">
              <LogOut size={18} /> Keluar
            </button>
          </div>
        </div>

        {/* Konten Utama Admin */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto h-screen">
          
          {/* TAB: PESANAN */}
          {adminTab === 'bookings' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Daftar Pesanan</h2>
              <div className="grid gap-4">
                {bookings.length === 0 ? <p className="text-neutral-500">Belum ada pesanan.</p> : 
                 bookings.map(booking => (
                  <div key={booking.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl flex flex-col lg:flex-row justify-between lg:items-center gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-sm text-neutral-400">{booking.id}</span>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          booking.status === 'Selesai' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                          booking.status === 'Menunggu Konfirmasi' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                          'bg-neutral-800 text-neutral-400'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1">{booking.customer.name}</h3>
                      <p className="text-neutral-400 text-sm flex gap-4">
                        <span><Calendar className="inline mr-1" size={14}/> {booking.customer.date}</span>
                        <span><Clock className="inline mr-1" size={14}/> {booking.customer.time}</span>
                        <span><Phone className="inline mr-1" size={14}/> {booking.customer.phone}</span>
                      </p>
                      <p className="mt-3 text-sm"><span className="text-neutral-500">Layanan:</span> <span className="text-amber-400 font-medium">{booking.service.name} ({formatRp(booking.service.price)})</span></p>
                    </div>
                    
                    <div className="flex gap-2">
                      {booking.status === 'Menunggu Konfirmasi' && (
                        <button onClick={() => handleUpdateBookingStatus(booking.id, 'Selesai')} className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
                          <Check size={16} /> Verifikasi Pembayaran
                        </button>
                      )}
                      {booking.status !== 'Selesai' && (
                        <button onClick={() => handleUpdateBookingStatus(booking.id, 'Dibatalkan')} className="bg-neutral-800 hover:bg-red-500/20 hover:text-red-400 text-neutral-300 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
                          <X size={16} /> Batalkan
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: LAYANAN */}
          {adminTab === 'services' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Kelola Layanan & Katalog</h2>
              
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form Tambah/Edit */}
                <div className="lg:col-span-1 bg-neutral-900 border border-neutral-800 p-6 rounded-3xl h-fit sticky top-10">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    {serviceForm.id ? <Edit2 size={20} className="text-amber-500"/> : <Plus size={20} className="text-amber-500"/>}
                    {serviceForm.id ? 'Edit Layanan' : 'Tambah Layanan Baru'}
                  </h3>
                  <form onSubmit={handleSaveService} className="flex flex-col gap-4">
                    <div>
                      <label className="text-xs text-neutral-400 mb-1 block">Nama Potongan/Layanan</label>
                      <input required type="text" value={serviceForm.name} onChange={e => setServiceForm({...serviceForm, name: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm focus:border-amber-500 outline-none" />
                    </div>
                    <div>
                      <label className="text-xs text-neutral-400 mb-1 block">Harga (Rp)</label>
                      <input required type="number" value={serviceForm.price} onChange={e => setServiceForm({...serviceForm, price: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm focus:border-amber-500 outline-none" />
                    </div>
                    <div>
                      <label className="text-xs text-neutral-400 mb-1 block">Deskripsi</label>
                      <textarea required rows="3" value={serviceForm.desc} onChange={e => setServiceForm({...serviceForm, desc: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm focus:border-amber-500 outline-none"></textarea>
                    </div>
                    
                    {/* Upload Foto */}
                    <div>
                      <label className="text-xs text-neutral-400 mb-1 block">Foto Katalog</label>
                      <div className="border-2 border-dashed border-neutral-800 rounded-xl p-4 text-center relative hover:border-amber-500/50 transition-colors">
                        {serviceForm.image ? (
                           <img src={serviceForm.image} alt="Preview" className="w-full h-32 object-cover rounded-lg mb-2" />
                        ) : (
                           <Camera className="mx-auto text-neutral-600 mb-2" size={32} />
                        )}
                        <span className="text-xs text-amber-500 font-bold bg-neutral-950 px-3 py-1 rounded-full cursor-pointer">Pilih Foto</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button type="submit" className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-colors">
                        Simpan
                      </button>
                      {serviceForm.id && (
                        <button type="button" onClick={() => setServiceForm({ id: null, name: '', desc: '', price: '', image: '' })} className="bg-neutral-800 text-white px-4 rounded-xl hover:bg-neutral-700">
                          Batal
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Daftar Layanan */}
                <div className="lg:col-span-2 grid md:grid-cols-2 gap-4 content-start">
                  {services.map(service => (
                    <div key={service.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col group">
                      <img src={service.image} alt={service.name} className="w-full h-40 object-cover" />
                      <div className="p-4 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg leading-tight">{service.name}</h4>
                          <span className="text-amber-500 font-bold text-sm bg-amber-500/10 px-2 py-0.5 rounded whitespace-nowrap">{formatRp(service.price)}</span>
                        </div>
                        <p className="text-neutral-400 text-xs line-clamp-2 mb-4 flex-grow">{service.desc}</p>
                        <div className="flex gap-2 border-t border-neutral-800 pt-4 mt-auto">
                          <button onClick={() => setServiceForm(service)} className="flex-1 flex items-center justify-center gap-2 text-sm bg-neutral-800 hover:bg-amber-500 hover:text-black text-white py-2 rounded-lg transition-colors">
                            <Edit2 size={14} /> Edit
                          </button>
                          <button onClick={() => handleDeleteService(service.id)} className="flex-1 flex items-center justify-center gap-2 text-sm bg-neutral-800 hover:bg-red-500 hover:text-white text-neutral-400 py-2 rounded-lg transition-colors">
                            <Trash2 size={14} /> Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  switch(currentView) {
    case 'landing': return <LandingPage />;
    case 'catalog': return <CustomerCatalog />;
    case 'booking': return <BookingForm />;
    case 'payment': return <PaymentPage />;
    case 'admin_login': return <AdminLogin />;
    case 'admin_dashboard': return <AdminDashboard />;
    default: return <LandingPage />;
  }
}