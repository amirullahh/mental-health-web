import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Layanan() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Layanan Konseling</h1>
        <p className="text-foreground/80 mb-12">
          Temukan dukungan dan pemahaman di setiap langkah perjalanan kesehatan mentalmu.
        </p>

        <div className="space-y-8">
          <div className="p-6 border rounded-xl">
            <h2 className="text-xl font-semibold mb-2">Konseling Individu</h2>
            <p className="text-foreground/80">Sesi 1-on-1 dengan psikolog berlisensi, fleksibel jadwal, via chat/video.</p>
          </div>
          <div className="p-6 border rounded-xl">
            <h2 className="text-xl font-semibold mb-2">Topik Spesifik</h2>
            <p className="text-foreground/80">Pilih sesuai kebutuhan: kecemasan, depresi, hubungan, trauma, dll.</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/kontak"
            className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-purple-600 transition"
          >
            Pilih Psikolog Sekarang
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}