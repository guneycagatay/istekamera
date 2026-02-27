export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footRow">
                <div className="fine">© {currentYear} istekamera.com — Tüm hakları saklıdır.</div>
                <div className="fine">
                    <a href="https://tanitimx.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", fontWeight: 700, color: "var(--accent)" }}>
                        TanıtımX Dijital 🚀
                    </a>
                </div>
                <div className="fine">
                    <a href="#top">Yukarı çık</a>
                </div>
            </div>
        </footer>
    );
}
