export default function Hero() {
    return (
        <section className="hero">
            <div className="gridHero">
                <div className="card heroCard">
                    <div className="badge">
                        <span className="dot"></span> Ücretsiz keşif • Net teklif • Garantili işçilik
                    </div>

                    <h1>
                        Daha güvenli bir ev ve işletme için <span style={{ color: "var(--accent)" }}>doğru</span> sistem.
                    </h1>
                    <p className="lead">
                        Güvenlik kamerası montajı, bakım & onarım ve yangın alarm sistemlerinde
                        keşiften kuruluma kadar sade, hızlı ve anlaşılır bir hizmet sunuyoruz.
                    </p>

                    <div className="heroActions">
                        <a className="btn primary" href="#iletisim">Teklif Al</a>
                        <a className="btn" href="#hizmetler">Hizmetleri İncele</a>
                    </div>

                    <div className="metaRow">
                        <div className="chip">Yerinde keşif</div>
                        <div className="chip">Hızlı kurulum</div>
                        <div className="chip">Kurulum sonrası destek</div>
                    </div>
                </div>

                <aside className="card sideCard" aria-label="Öne çıkanlar">
                    <h3 className="sideTitle">Öne Çıkanlar</h3>

                    <div className="sideList">
                        <div className="mini">
                            <div className="iconBox">01</div>
                            <div>
                                <b>Kamera Montajı</b>
                                <span>Kör nokta analizi, montaj, kayıt ve uzaktan izleme kurulumları.</span>
                            </div>
                        </div>

                        <div className="mini">
                            <div className="iconBox">02</div>
                            <div>
                                <b>Bakım & Onarım</b>
                                <span>Arıza tespiti, parça değişimi ve sistem stabilizasyonu.</span>
                            </div>
                        </div>

                        <div className="mini">
                            <div className="iconBox">03</div>
                            <div>
                                <b>Yangın Alarm</b>
                                <span>Planlama, kurulum, test ve devreye alma adımları.</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
}
