export default function Process() {
    return (
        <section id="surec">
            <div className="card box">
                <div className="sectionHead" style={{ marginBottom: "6px" }}>
                    <h2>Süreç Nasıl İlerler?</h2>
                    <p>3 adımda net teslim.</p>
                </div>

                <div className="split" style={{ marginTop: "10px" }}>
                    <div>
                        <ul className="list">
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>1) Keşif & İhtiyaç Analizi</b>
                                    <br />
                                    Alanı inceler, ihtiyaçları netleştirir ve öneri planını çıkarırız.
                                </div>
                            </li>
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>2) Teklif & Plan</b>
                                    <br />
                                    Kalem kalem teklif sunar, kurulum günü ve süreç planını oluştururuz.
                                </div>
                            </li>
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>3) Kurulum, Test & Teslim</b>
                                    <br />
                                    Kurulumu yapar, test eder ve kısa kullanım anlatımıyla teslim ederiz.
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <ul className="list">
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>Bakım & Onarım Akışı</b>
                                    <br />
                                    Arıza tespiti → çözüm → tekrar test ile stabil çalışma sağlanır.
                                </div>
                            </li>
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>Yangın Alarm Akışı</b>
                                    <br />
                                    Planlama → kurulum → devreye alma → kontrol önerisiyle güvenlik artırılır.
                                </div>
                            </li>
                            <li>
                                <span className="tick"></span>
                                <div>
                                    <b>Kurulum Sonrası Destek</b>
                                    <br />
                                    Gerekirse uzaktan destekle ayarlar güncellenir, sorular çözülür.
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
