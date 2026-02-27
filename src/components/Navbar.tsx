import Link from "next/link";

export default function Navbar() {
    return (
        <header className="nav">
            <div className="container">
                <div className="navwrap">
                    <Link className="brand" href="/" aria-label="istekamera.com">
                        <div className="logo">iK</div>
                        <div>
                            istekamera<span style={{ color: "var(--accent)" }}>.com</span>
                            <div style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 600, marginTop: "2px" }}>
                                Güvenlik • Bakım • Yangın Alarm
                            </div>
                        </div>
                    </Link>

                    <nav className="navlinks" aria-label="Sayfa menüsü">
                        <Link href="#hizmetler">Hizmetler</Link>
                        <Link href="#surec">Süreç</Link>
                        <Link href="#hesaplama">Fiyat Hesaplama Aracı</Link>
                        <Link href="#nedenbiz">Neden Biz?</Link>
                        <Link href="#iletisim">İletişim</Link>
                    </nav>

                    <div className="navcta">
                        <a className="btn ghost" href="tel:+905403000356">0540 300 03 56</a>
                        <a className="btn primary" href="https://wa.me/905403000356" target="_blank" rel="noopener">WhatsApp</a>
                    </div>
                </div>
            </div>
        </header>
    );
}
