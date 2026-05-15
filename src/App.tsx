export default function App() {
  const productionFlow = [
    {
      title: 'DP Masuk',
      status: 'Completed',
      active: true,
      description: 'Pembayaran DP telah diterima dan produksi dimulai.',
    },
    {
      title: 'Potong',
      status: 'Completed',
      active: true,
      description: 'Kain sedang dipotong sesuai pola produksi.',
    },
    {
      title: 'Bordir',
      status: 'On Progress',
      active: true,
      description: 'Produk sedang masuk tahap bordir custom.',
    },
    {
      title: 'Jahit',
      status: 'Waiting',
      active: false,
      description: 'Menunggu proses penjahitan.',
    },
    {
      title: 'QC & Finishing',
      status: 'Waiting',
      active: false,
      description: 'Quality control dan finishing produk.',
    },
    {
      title: 'Selesai',
      status: 'Waiting',
      active: false,
      description: 'Pesanan selesai dan siap dikirim.',
    },
  ]

  
  return (
    <div className="bg-white text-black font-sans min-h-screen overflow-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-red-100 bg-white/90 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-widest text-red-600">
              CEES INDUSTRY
            </h1>
            <p className="text-xs tracking-[4px] uppercase text-black/50">
              Garment & Konveksi Bali
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-black/70">
            <a href="#tracking" className="hover:text-red-600 transition">
              Tracking
            </a>
            
            <a href="#contact" className="hover:text-red-600 transition">
              Contact
            </a>

            <a
              href="#"
              className="bg-black text-white px-4 py-2 rounded-xl hover:bg-red-600 transition font-semibold"
              onClick={() => alert('Halaman admin masih dalam tahap development')}
            >
              Admin Panel
            </a>
          </nav>

          <button className="bg-red-600 hover:bg-red-500 transition px-5 py-2 rounded-xl font-semibold text-white shadow-lg shadow-red-500/20">
            WhatsApp
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-red-100">
        <div className="absolute inset-0 bg-gradient-to-br from-red-100 via-transparent to-red-50"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1 rounded-full border border-red-200 bg-red-50 text-red-600 text-sm font-semibold">
              Production Tracking System
            </span>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mt-5 text-black">
              Tracking
              <span className="block text-red-600">
                Produksi Real-Time
              </span>
            </h2>

            <p className="mt-6 text-lg text-black/60 max-w-xl leading-relaxed">
              Client dapat melihat status produksi secara realtime mulai dari DP masuk hingga produk selesai dikirim.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <button className="bg-red-600 hover:bg-red-500 transition px-7 py-4 rounded-2xl font-bold text-white shadow-xl shadow-red-500/20">
                Mulai Tracking
              </button>

              <button className="border border-red-200 hover:border-red-500 hover:text-red-600 transition px-7 py-4 rounded-2xl font-bold text-black/70 bg-white">
                Cek Progress Order
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section id="tracking" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-red-600 tracking-[5px] uppercase text-sm font-semibold">
            Tracking System
          </p>

          <h2 className="text-5xl font-black mt-4 text-black">
            Cek Status Produksi
          </h2>

          <p className="text-black/60 mt-5 max-w-2xl mx-auto text-lg">
            Sistem fleksibel mengikuti alur produksi garment yang bisa berubah sesuai kebutuhan produksi.
          </p>
        </div>

        <div className="bg-white border border-red-100 rounded-[40px] p-8 shadow-xl shadow-red-100">
          <div className="grid md:grid-cols-[1fr_auto] gap-4 mb-10">
            <input
              type="text"
              placeholder="Masukkan nomor order / invoice"
              className="bg-red-50 border border-red-100 rounded-2xl px-6 py-4 outline-none text-black placeholder:text-black/30 focus:border-red-500"
            />

            <button className="bg-red-600 hover:bg-red-500 transition rounded-2xl px-8 py-4 font-bold text-white">
              Lacak Produksi
            </button>
          </div>

          <div className="bg-red-50 border border-red-100 rounded-3xl p-6 mb-10">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-red-600">Nomor Order</p>
                <h3 className="text-2xl font-black mt-1 text-black">
                  #CEES-24001
                </h3>
              </div>

              <div>
                <p className="text-sm text-red-600">Client</p>
                <h3 className="text-xl font-bold mt-1 text-black">
                  URQE Clothing
                </h3>
              </div>

              <div>
                <p className="text-sm text-red-600">Status Saat Ini</p>
                <h3 className="text-xl font-bold mt-1 text-black">
                  Bordir
                </h3>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {productionFlow.map((item, index) => (
              <TrackingCard
                key={index}
                number={item.active ? '✓' : String(index + 1)}
                title={item.title}
                status={item.status}
                active={item.active}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-black text-white py-14 px-6"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-3xl font-black tracking-widest text-red-500">
              CEES INDUSTRY
            </h3>

            <p className="mt-4 text-white/60 leading-relaxed">
              Garment & Konveksi Bali dengan sistem tracking produksi realtime untuk mempermudah client memantau proses produksi.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-white mb-4">
              Contact & Instagram
            </h4>

            <a
              href="https://wa.me/6282146690017"
              target="_blank"
              className="block text-white/60 hover:text-red-400 transition"
            >
              WhatsApp: 082146690017
            </a>

            <a
              href="https://instagram.com/ceesindustry"
              target="_blank"
              className="mt-3 inline-block text-red-400 hover:text-red-300 transition font-semibold"
            >
              @ceesindustry
            </a>
          </div>

          <div>
            <h4 className="text-xl font-bold text-white mb-4">
              Alamat Workshop
            </h4>

            <a
              href="https://maps.app.goo.gl/6q4XhBYRqRTjL9Wj8"
              target="_blank"
              className="text-red-400 hover:text-red-300 transition leading-relaxed"
            >
              Yangapi, Kec. Tembuku, Kabupaten Bangli, Bali 80671
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function TrackingCard({
  number,
  title,
  status,
  description,
  active,
}: {
  number: string
  title: string
  status: string
  description: string
  active: boolean
}) {
  return (
    <div className={`relative flex gap-5 ${!active ? 'opacity-50' : ''}`}>
      <div
        className={`relative z-10 h-10 w-10 rounded-full flex items-center justify-center font-bold border-2 ${
          active
            ? 'bg-red-600 border-red-400 text-white'
            : 'bg-white border-red-200 text-black/50'
        }`}
      >
        {number}
      </div>

      <div
        className={`flex-1 rounded-3xl p-5 border ${
          active
            ? 'border-red-200 bg-red-50'
            : 'border-red-100 bg-white'
        }`}
      >
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-xl font-bold">{title}</h3>

          <span
            className={`px-4 py-1 rounded-full text-xs uppercase font-bold ${
              status === 'On Progress'
                ? 'bg-yellow-400 text-black'
                : status === 'Completed'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-black/60'
            }`}
          >
            {status}
          </span>
        </div>

        <p className="mt-3 text-black/60">{description}</p>
      </div>
    </div>
  )
}
