export default function CTA() {
    return (
        <section>
            <div className="card cta">
                <div className="ctaGrid">
                    <div>
                        <h3>Ücretsiz keşif ve net teklif için iletişime geçin.</h3>
                        <p>Alan fotoğrafı / kısa video gönderirseniz hızlı ön değerlendirme yapabiliriz.</p>
                    </div>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        <a className="btn" href="tel:+905403000356">
                            0540 300 03 56
                        </a>
                        <a
                            className="btn primary"
                            href="https://wa.me/905403000356"
                            target="_blank"
                            rel="noopener"
                        >
                            WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
