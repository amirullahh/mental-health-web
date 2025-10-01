import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const stats = [
  { value: '2.5 juta+', label: 'Cerita telah dipercayakan sejak 2015' },
  { value: '100+', label: 'Praktisi profesional berlisensi' },
  { value: '98%', label: '#PejuangKesehatanMental puas setelah konseling' },
  { value: '60%', label: 'Rutin konseling kembali tiap bulannya' },
];

const topics = [
  'Depresi', 'Anxiety Disorder', 'Toxic Relationship',
  'Burn Out', 'Trauma', 'Masalah Keluarga',
  'Trust Issue', 'Insomnia'
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="py-20 px-6 md:px-12 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Temukan Kedamaian <br /> dalam Setiap Napas
          </h1>
          <p className="text-lg mb-8 text-foreground/80">
            Dukungan psikolog profesional, kapan saja, di mana saja.
          </p>
          <Link
            href="/layanan"
            className="bg-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-purple-600 transition"
          >
            Mulai Perjalananmu
          </Link>
        </section>

        {/* Stats */}
        <section className="py-12 px-6 bg-white dark:bg-gray-900">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-foreground/70 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Topics */}
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Apapun masalahmu,</h2>
          <p className="text-center text-foreground/80 mb-10">psikolog Mudita siap mendengarkan!</p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {topics.map((topic, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {topic}
              </span>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/layanan"
              className="text-primary font-medium hover:underline"
            >
              Lihat semua topik →
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-6 bg-secondary dark:bg-gray-900 text-center">
          <h2 className="text-3xl font-bold mb-4">Kata mereka yang telah berproses</h2>
          <p className="text-foreground/80 mb-8">
            Kisah #PejuangKesehatanMental yang sudah menggunakan layanan Mudita.<br />
            Kamu juga bisa seperti mereka, karena ceritamu layak didengar.
          </p>
          <Link
            href="/layanan"
            className="border border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary/5 transition"
          >
            Dengarkan Ceritamu
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}