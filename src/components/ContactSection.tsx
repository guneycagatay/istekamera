import ContactForm from "./ContactForm";

export default function ContactSection() {
    return (
        <section id="iletisim">
            <div className="split">
                <div className="card contact">
                    <div className="sectionHead" style={{ marginBottom: "6px" }}>
                        <h2>İletişim</h2>
                        <p>Bilgileri doldurun — WhatsApp’a hazır mesaj oluşturalım.</p>
                    </div>

                    <ContactForm />
                </div>

                <div className="card contact">
                    <div className="sectionHead" style={{ marginBottom: "6px" }}>
                        <h2>Hızlı bilgiler</h2>
                        <p>İletişim kanalları.</p>
                    </div>

                    <ul className="list" style={{ marginTop: "10px" }}>
                        <li>
                            <div className="iconBox" style={{ width: "36px", height: "36px", borderRadius: "14px" }}>
                                T
                            </div>
                            <div>
                                <b>Telefon</b>
                                <br />
                                <span style={{ color: "var(--muted)" }}>0540 300 03 56</span>
                            </div>
                        </li>
                        <li>
                            <div className="iconBox" style={{ width: "36px", height: "36px", borderRadius: "14px" }}>
                                W
                            </div>
                            <div>
                                <b>WhatsApp</b>
                                <br />
                                <span style={{ color: "var(--muted)" }}>wa.me/905403000356</span>
                            </div>
                        </li>
                        <li>
                            <div className="iconBox" style={{ width: "36px", height: "36px", borderRadius: "14px" }}>
                                B
                            </div>
                            <div>
                                <b>Hizmet Bölgesi</b>
                                <br />
                                <span style={{ color: "var(--muted)" }}>İstanbul & çevre ilçeler</span>
                            </div>
                        </li>
                        <li>
                            <div className="iconBox" style={{ width: "36px", height: "36px", borderRadius: "14px" }}>
                                S
                            </div>
                            <div>
                                <b>Çalışma Saatleri</b>
                                <br />
                                <span style={{ color: "var(--muted)" }}>Hafta içi 09:00–19:00</span>
                            </div>
                        </li>
                    </ul>

                    <div className="card" style={{ marginTop: "12px", padding: "14px", borderRadius: "16px", boxShadow: "var(--shadow2)" }}>
                        <div style={{ fontWeight: 800, letterSpacing: "-.02em" }}>Kısa Öneri</div>
                        <div style={{ color: "var(--muted)", fontSize: "13px", marginTop: "6px", lineHeight: 1.6 }}>
                            En doğru tespit için müsait olduğunuzda keşif için ziyaret edebiliriz.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
