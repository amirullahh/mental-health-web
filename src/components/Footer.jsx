import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-10 px-6 md:px-12 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="text-xl font-bold text-primary mb-4">Mudita</div>
          <p className="text-foreground/70 text-sm">
            Dukungan kesehatan mental profesional, kapan saja.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Navigasi</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li><Link href="/tentang" className="hover:text-primary">Tentang</Link></li>
            <li><Link href="/layanan" className="hover:text-primary">Layanan</Link></li>
            <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link href="/kontak" className="hover:text-primary">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Layanan</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>Konseling Online</li>
            <li>Psikolog Berlisensi</li>
            <li>Topik Spesifik</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Ikuti Kami</h4>
          <p className="text-sm text-foreground/70">Instagram • LinkedIn</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-foreground/50">
        © {new Date().getFullYear()} Mudita. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}