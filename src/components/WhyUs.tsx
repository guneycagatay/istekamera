export default function WhyUs() {
    return (
        <section id="nedenbiz">
            <div className="split">
                <div className="card box">
                    <div className="sectionHead" style={{ marginBottom: "6px" }}>
                        <h2>Neden Biz?</h2>
                        <p>Tecrübe + erişilebilirlik = güven</p>
                    </div>

                    <ul className="list">
                        <li>
                            <span className="tick"></span>
                            <div>
                                <b>10 yılı aşkın tecrübe</b>
                                <br />
                                Sahada oluşan pratik bilgiyle doğru sistemi doğru yere kurarız.
                            </div>
                        </li>
                        <li>
                            <span className="tick"></span>
                            <div>
                                <b>Güvenlik & Ulaşılabilirlik</b>
                                <br />
                                Bütçeye uygun seçeneklerle doğru ekipmanı seçmeyi kolaylaştırırız.
                            </div>
                        </li>
                        <li>
                            <span className="tick"></span>
                            <div>
                                <b>Şeffaf süreç</b>
                                <br />
                                Keşif → teklif → kurulum → test adımları net; sürpriz maliyet yok.
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="card box">
                    <div className="badge">
                        <span className="dot"></span> 2010’dan gelen saha tecrübesi • 2024’ten itibaren dijitalde
                    </div>

                    <h3 style={{ margin: "12px 0 6px", fontSize: "16px", letterSpacing: "-.02em" }}>
                        10 Yılı Aşkın Tecrübemizle Artık Dijitaldeyiz!
                    </h3>

                    <p style={{ margin: 0, color: "var(--muted)", fontSize: "13px", lineHeight: "1.75" }}>
                        2010 yılında işletmelerin güvenlik sistemi kurulumu ve benzeri operasyonel konularda destek veren
                        <b style={{ color: "var(--text)" }}> İşte Kamera Sistemleri</b>, 2024 yılı itibariyle artık dijitalde.
                    </p>

                    <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: "13px", lineHeight: "1.75" }}>
                        Güvenlik kamerası sistemlerinin montaj ve kurulumunun geçmiş yıllarda olduğu gibi karmaşık olmadığını ve artık
                        her isteyen kişiye hitap edecek bütçelere dahi satın alınabildiğini biliyoruz.
                    </p>

                    <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: "13px", lineHeight: "1.75" }}>
                        Bu amaçla kurduğumuz <b style={{ color: "var(--text)" }}>istekamera.com</b>; kişi ve işletmeleri daha fazla güvende tutmak,
                        ev için, iş yeri için ya da uzakta yaşayan ebeveyn ve çocuklarımızın güvenliğini takip etmek isteyen kişilerin
                        hizmet alabilmesi adına faaliyetlerini sürdürmektedir.
                    </p>

                    <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: "13px", lineHeight: "1.75" }}>
                        <b style={{ color: "var(--text)" }}>Güvenlik & Ulaşılabilirlik</b> en önemli ilkemiz olmuştur.
                        Çeşitli fiyatlara sahip bu geniş alanda doğru seçimi yapabileceğiniz paketler, ekipmanlar ve ek ürünlere
                        <b style={{ color: "var(--text)" }}>istekamera.com</b> güvencesi ile kolayca erişebilirsiniz.
                    </p>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "14px" }}>
                        <div className="chip">Doğru ürün seçimi</div>
                        <div className="chip">Temiz işçilik</div>
                        <div className="chip">Kurulum sonrası destek</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
