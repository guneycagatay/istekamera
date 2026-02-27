export default function Services() {
    const serviceList = [
        {
            title: "Güvenlik Kamerası Tedariği & Montajı",
            description1: "Ev, ofis ve işletmeler için güvenlik kamerası sistemlerinin hem tedariğini hem de kurulumunu gerçekleştiriyoruz. Her projeye özel keşif yaparak en uygun ekipman listesini (IP/Analog kameralar, kayıt cihazları, depolama birimleri) oluşturuyoruz. Güçlü stok ağımızla kaliteli ürünleri hızlıca temin ediyor; montaj, kablolama ve uzaktan izleme kurulumlarını eksiksiz tamamlıyoruz.",
            description2: "İhtiyaca göre kayıt süresi optimizasyonu, kullanıcı yetkilendirme ve temel kullanım anlatımı da süreçte yer alır. Amaç: uygulama hızı, kaliteli ekipman ve kesintisiz güvenlik.",
            pills: ["Ürün tedariği", "Keşif & montaj", "Uzaktan izleme"],
            img: "/img/kamera-tedarik.jpg",
            ariaLabel: "Güvenlik Kamerası Tedariği ve Montajı"
        },
        {
            title: "Bakım & Onarım",
            description1: "Görüntü kesintisi, kayıt hatası, cihaz donması, disk (HDD) problemleri, bağlantı kopmaları veya zayıf görüntü kalitesi gibi sorunlarda hızlı arıza tespiti yapıyoruz. Sorunun kaynağı; cihaz, disk, ağ altyapısı veya kablolama olabilir — bu yüzden önce doğru teşhis, sonra kalıcı çözüm yaklaşımıyla ilerliyoruz.",
            description2: "Gerekli durumlarda parça değişimi, kablo/konnektör iyileştirme, ağ ayarlarının stabil hale getirilmesi ve tekrar test ile sistemi sağlıklı çalışır şekilde teslim ediyoruz. Talebe göre periyodik bakım planı da oluşturabiliriz.",
            pills: ["Arıza tespiti", "Onarım & iyileştirme", "Stabilizasyon"],
            img: "/img/bakim-onarim.jpg",
            ariaLabel: "Bakım ve onarım hizmeti"
        },
        {
            title: "Yangın Alarm Sistemleri",
            description1: "İşletme ve bina ihtiyaçlarına uygun yangın algılama ve uyarı sistemlerini planlıyor ve kuruyoruz. Alanın risk durumuna göre sensör tipi, panel konumlandırması ve uyarı senaryosu belirlenir. Kurulumdan sonra test ve devreye alma adımlarını tamamlayarak sistemin doğru çalıştığından emin oluruz.",
            description2: "Amacımız gereksiz karmaşa yaratmadan, ihtiyacı karşılayan ve düzenli kontrol edilebilir bir sistem kurmaktır. Talebe göre periyodik kontrol and bakım önerisiyle güvenliği sürdürülebilir hale getiririz.",
            pills: ["Planlama", "Kurulum", "Test & devreye alma"],
            img: "/img/yangin-alarm.jpg",
            ariaLabel: "Yangın alarm sistemleri kurulumu"
        }
    ];

    return (
        <section id="hizmetler">
            <div className="sectionHead">
                <div>
                    <h2>Hizmetler</h2>
                    <p>Her hizmet için tek kutu — detaylı açıklama + görsel alanı.</p>
                </div>
            </div>

            <div className="serviceStack">
                {serviceList.map((service, index) => (
                    <article key={index} className="card serviceWide">
                        <div className="serviceText">
                            <h3>{service.title}</h3>
                            <p>{service.description1}</p>
                            <p>{service.description2}</p>

                            <div className="serviceMeta">
                                {service.pills.map((pill, pIndex) => (
                                    <span key={pIndex} className="pill">{pill}</span>
                                ))}
                            </div>
                        </div>

                        <div className="serviceMedia" aria-label={service.ariaLabel}>
                            <img src={service.img} alt={service.ariaLabel} className="serviceImg" />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
