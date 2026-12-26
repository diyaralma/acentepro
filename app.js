// Interactive live console, module explorer, pricing switch, ROI estimator & modal

const heroThreads = [
  {
    customer: "Ahmet Yılmaz",
    meta: "Merkez Hattı · Temsilci: Defne Aydın (çevrimiçi)",
    system: "Sohbet çevrimiçi temsilci Defne Aydın'a otomatik atandı · 10:22",
    incoming: "Merhaba, yeni aldığımız aracın ruhsatını atıyorum. Trafik ve kasko teklifi alabilir miyiz?",
    inTime: "10:23",
    ocrTitle: "Ruhsat karekodu otomatik okundu",
    ocrBadge: "0,8 sn",
    ocrFields: [
      ["Plaka", "34 AC 4820"],
      ["TC / Vergi No", "391•••••814"],
      ["Belge Seri No", "EC 741928"],
      ["Araç", "2023 Volkswagen Golf"]
    ],
    actionLabel: "Teklif kaydına aktar",
    actionDone: "Kayıt oluşturuldu",
    outgoing: "Ruhsat bilgileriniz işlendi Ahmet Bey, 4 şirketten trafik ve kasko karşılaştırmasını hazırlıyorum.",
    outTime: "10:24",
    policies: [
      { title: "Kasko · 34 AC 1190", sub: "Allianz · 142 gün kaldı", status: "Ödendi", cls: "tag-green" },
      { title: "DASK · Kadıköy Konut", sub: "Türkiye Sigorta · 214 gün", status: "Ödendi", cls: "tag-green" }
    ]
  },
  {
    customer: "Demirtaş Lojistik",
    meta: "Kasko Hattı · Temsilci: Murat Kaya",
    system: "Banka dekontu okundu ve 34 DM 482 trafik poliçesiyle eşleştirildi · 10:18",
    incoming: "EFT dekontunu paylaştım, 34 DM 482 plakalı aracın trafik sigortası ödemesidir.",
    inTime: "10:17",
    ocrTitle: "Dekont poliçeyle otomatik eşleşti",
    ocrBadge: "Eşleşti",
    ocrFields: [
      ["Tutar", "11.840,00 ₺"],
      ["Gönderen", "Demirtaş Nakliyat Ltd."],
      ["Eşleşen Poliçe", "34 DM 482 · Trafik"],
      ["Durum", "Ödendi (Mükerrer yok)"]
    ],
    actionLabel: "Tahsilatı onayla",
    actionDone: "Tahsilat onaylandı",
    outgoing: "Ödemeniz poliçenize işlendi, poliçe PDF'iniz ve makbuzunuz müşteri portalınıza da yüklendi.",
    outTime: "10:19",
    policies: [
      { title: "Trafik · 34 DM 482", sub: "Axa · 11.840 ₺", status: "Ödendi", cls: "tag-green" },
      { title: "Kasko · 34 DM 904", sub: "Anadolu · 28.400 ₺", status: "Kısmi ödendi", cls: "tag-amber" }
    ]
  },
  {
    customer: "Selin Karaca",
    meta: "Merkez Hattı · Temsilci: Emre Demir",
    system: "07:00 otomatik trafik yenileme hatırlatması gönderildi",
    incoming: "Günaydın, 06 SK 215 Clio için yenileyelim lütfen. Kredi kartıyla ödeyebilirim.",
    inTime: "09:12",
    ocrTitle: "07:00 Otomatik Yenileme Akışı",
    ocrBadge: "Yanıt geldi",
    ocrFields: [
      ["Plaka", "06 SK 215"],
      ["Araç", "Renault Clio 1.0 TCe"],
      ["Bitiş Günü", "Bugün (Son gün)"],
      ["Önceki Prim", "13.420,00 ₺"]
    ],
    actionLabel: "Poliçe PDF gönder",
    actionDone: "PDF sohbete iletildi",
    outgoing: "Günaydın Selin Hanım, güncel yenileme poliçeniz ve ödeme bağlantınız hemen hazırlandı.",
    outTime: "09:14",
    policies: [
      { title: "Trafik · 06 SK 215", sub: "Sompo · Bugün bitiyor", status: "Yenileniyor", cls: "tag-amber" },
      { title: "Kasko · 06 SK 215", sub: "HDI · 18 gün kaldı", status: "Ödendi", cls: "tag-green" }
    ]
  }
];

function renderHeroThread(index) {
  const t = heroThreads[index];
  const chatEl = document.getElementById("hero-chat-view");
  const inspectorEl = document.getElementById("hero-inspector-view");
  if (!chatEl || !inspectorEl) return;

  chatEl.innerHTML = `
    <div class="chat-header">
      <div>
        <strong>${t.customer}</strong>
        <span>${t.meta}</span>
      </div>
      <span class="tag tag-green">Çevrimiçi</span>
    </div>
    <div class="chat-messages">
      <div class="msg-system">${t.system}</div>
      <div class="msg msg-in">
        ${t.incoming}
        <span class="msg-meta num">${t.inTime}</span>
      </div>
      <div class="ocr-card">
        <div class="ocr-card-head">
          <span>${t.ocrTitle}</span>
          <span class="tag tag-blue num">${t.ocrBadge}</span>
        </div>
        <div class="ocr-fields">
          ${t.ocrFields.map(([k, v]) => `<div><span>${k}</span><strong class="num">${v}</strong></div>`).join("")}
        </div>
        <button class="btn btn-primary btn-sm" type="button" id="hero-inline-action">${t.actionLabel}</button>
      </div>
      <div class="msg msg-out">
        ${t.outgoing}
        <span class="msg-meta num">${t.outTime}</span>
      </div>
    </div>
    <div class="chat-action-bar">
      <span>Hazır yanıt: /teklif · /iban</span>
      <span class="num">Bulut aktif</span>
    </div>
  `;

  inspectorEl.innerHTML = `
    <div class="inspector-title">Müşteri poliçeleri (${t.policies.length})</div>
    ${t.policies
      .map(
        (p) => `
      <div class="policy-mini">
        <div class="policy-mini-top">
          <strong>${p.title}</strong>
        </div>
        <span class="policy-mini-meta">${p.sub}</span>
        <div><span class="tag ${p.cls}">${p.status}</span></div>
      </div>`
      )
      .join("")}
    <div class="policy-mini">
      <strong>Hızlı işlem</strong>
      <span class="policy-mini-meta">Sohbeti aktar, etiketle veya kaçan teklif olarak işaretle.</span>
    </div>
  `;

  const actionBtn = document.getElementById("hero-inline-action");
  if (actionBtn) {
    actionBtn.addEventListener("click", () => {
      actionBtn.textContent = "✓ " + t.actionDone;
      actionBtn.disabled = true;
    });
  }
}

/* MODULE EXPLORER CONTENT */
const moduleState = {
  renewalRange: "today",
  docType: "ruhsat"
};

const renewalDatasets = {
  today: [
    { plate: "06 SK 215", customer: "Selin Karaca", type: "Trafik", insurer: "Sompo", status: "07.00 Gönderildi · Yanıt geldi", cls: "tag-green" },
    { plate: "34 MR 812", customer: "Mert Çelik", type: "Trafik", insurer: "Allianz", status: "07.00 Gönderildi", cls: "tag-blue" },
    { plate: "35 KA 409", customer: "Kaan Aksoy", type: "Trafik", insurer: "Axa", status: "07.00 Gönderildi", cls: "tag-blue" }
  ],
  "3d": [
    { plate: "16 BR 550", customer: "Burak Yılmazer", type: "Kasko", insurer: "Anadolu", status: "2 gün kaldı · Teklif hazır", cls: "tag-amber" },
    { plate: "34 DM 904", customer: "Demirtaş Lojistik", type: "Kasko", insurer: "HDI", status: "3 gün kaldı · Aranacak", cls: "tag-amber" },
    { plate: "06 YN 108", customer: "Yasemin Arslan", type: "Trafik", insurer: "Türkiye", status: "3 gün kaldı · Otomatik planlı", cls: "tag-blue" }
  ],
  "30d": [
    { plate: "34 AC 1190", customer: "Ahmet Yılmaz", type: "DASK", insurer: "Türkiye", status: "14 gün kaldı", cls: "tag-line" },
    { plate: "07 AN 731", customer: "Antalya Turizm A.Ş.", type: "Filo Trafik (6 araç)", insurer: "Axa", status: "19 gün kaldı · Toplu mesaj", cls: "tag-blue" },
    { plate: "34 EZ 624", customer: "Ezgi Doğan", type: "Kasko", insurer: "Allianz", status: "26 gün kaldı", cls: "tag-line" }
  ]
};

const docSamples = {
  ruhsat: {
    label: "Araç Ruhsat Fotoğrafı (QR)",
    next: "Sohbette kart olarak açılır; tek tıkla yeni teklif kaydına aktarılır.",
    fields: [
      ["Plaka", "34 AC 4820"],
      ["TC / Vergi No", "391•••••814"],
      ["Belge Seri No", "EC 741928"],
      ["Marka / Model", "2023 VW Golf 1.5 eTSI"]
    ]
  },
  police: {
    label: "Sigorta Poliçesi PDF",
    next: "Tüm alanlar dolu gelir; onayladığınız anda yenileme takvimine girer.",
    fields: [
      ["Poliçe No", "898168889"],
      ["Branş & Şirket", "Genişletilmiş Kasko · Allianz"],
      ["Başlangıç / Bitiş", "26.12.2026 – 26.12.2027"],
      ["Brüt Prim", "31.480,00 ₺"]
    ]
  },
  dekont: {
    label: "Banka EFT / Havale Dekontu",
    next: "Tutar ve açıklama okunarak ilgili poliçenin karşısına düşer; mükerrer kontrolü yapılır.",
    fields: [
      ["Gönderen", "Demirtaş Nakliyat Ltd."],
      ["Tutar", "11.840,00 ₺"],
      ["Açıklama", "34 DM 482 trafik sigortası"],
      ["Eşleşme", "Poliçe #900840190 · Ödendi"]
    ]
  },
  sozlesme: {
    label: "Noter Araç Satış Sözleşmesi",
    next: "Satıcı-sigortalı uyumu doğrulanır, poliçe bulunur ve iptal sırasına alınır.",
    fields: [
      ["Plaka", "16 ÖRN 784"],
      ["Satış Tarihi", "21.12.2026"],
      ["Satıcı Eşleşmesi", "Poliçe sahibi ile uyumlu ✓"],
      ["Sonraki Adım", "Trafik iptal kuyruğuna hazır"]
    ]
  }
};

function renderModule(key) {
  const stage = document.getElementById("module-stage");
  if (!stage) return;

  if (key === "sohbet") {
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Sigortacılığa özel çoklu WhatsApp merkezi</h3>
          <p>Merkez, kasko ve şube hatlarınızı tek bulut ekranında toplayın. Müşterinin poliçeleri sohbetin yanında açık durur; kaçan teklifler unutulmaz.</p>
        </div>
        <span class="tag tag-green">Bulut oturumu aktif</span>
      </div>

      <div class="stage-panel">
        <div class="stage-kpi-row" style="margin-bottom:14px">
          <div class="stage-kpi"><span>Bağlı WhatsApp hattı</span><strong class="num">3 hat</strong></div>
          <div class="stage-kpi"><span>Çevrimiçi temsilci</span><strong class="num">6 kişi</strong></div>
          <div class="stage-kpi"><span>Ortalama ilk yanıt</span><strong class="num">1 dk 40 sn</strong></div>
        </div>
        <table class="data-table">
          <thead>
            <tr><th>Müşteri</th><th>Hat</th><th>Atanan Temsilci</th><th>Etiket</th><th>Son Durum</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Ahmet Yılmaz</strong></td><td>Merkez</td><td>Defne Aydın</td><td><span class="tag tag-blue">Teklif bekliyor</span></td><td>Ruhsat QR okundu</td></tr>
            <tr><td><strong>Demirtaş Lojistik</strong></td><td>Kasko</td><td>Murat Kaya</td><td><span class="tag tag-green">Ödeme</span></td><td>Dekont eşleşti</td></tr>
            <tr><td><strong>Kaya İnşaat</strong></td><td>Şube 2</td><td>Selin Demir</td><td><span class="tag tag-rose">Kaçan teklif</span></td><td>Fiyat yüksek geldi</td></tr>
          </tbody>
        </table>
      </div>

      <ul class="stage-bullets">
        <li><strong>Sunucu tabanlı oturum</strong>PC değişse de hat düşmez, bağlantısız yazılan mesajlar kuyrukta bekler.</li>
        <li><strong>Otomatik temsilci dağıtımı</strong>Mesaj atan müşteri çevrimiçi personele düşer, aktarmalar kayıt altına alınır.</li>
        <li><strong>Tek tık poliçe gönderimi</strong>Yan panelden önizlemeli PDF gönderin, geçmiş gönderime tek tıkla zıplayın.</li>
      </ul>
    `;
  } else if (key === "yenileme") {
    const rows = renewalDatasets[moduleState.renewalRange];
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Sabah 07.00'de kendi kendine çalışan yenileme sistemi</h3>
          <p>30 günlük vade yoğunluğunu önden görün. Ekibiniz ofise geldiğinde hatırlatmalar çoktan gitmiş, müşterilerin onay yanıtları ekranınıza düşmüş olur.</p>
        </div>
        <div class="stage-pills">
          <button class="filter-pill ${moduleState.renewalRange === "today" ? "is-active" : ""}" data-ren="today">Bugün (3)</button>
          <button class="filter-pill ${moduleState.renewalRange === "3d" ? "is-active" : ""}" data-ren="3d">3 gün (3)</button>
          <button class="filter-pill ${moduleState.renewalRange === "30d" ? "is-active" : ""}" data-ren="30d">30 gün (3)</button>
        </div>
      </div>

      <div class="stage-split">
        <div class="stage-panel">
          <table class="data-table">
            <thead>
              <tr><th>Plaka</th><th>Müşteri</th><th>Branş</th><th>Durum</th></tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td class="num"><strong>${r.plate}</strong></td>
                  <td>${r.customer}</td>
                  <td>${r.type}</td>
                  <td><span class="tag ${r.cls}">${r.status}</span></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="whatsapp-preview">
          <div class="whatsapp-preview-head">
            <span>Otomatik WhatsApp Mesajı</span>
            <span class="num">07:00 · Kişiselleştirilmiş</span>
          </div>
          <p>Sayın Selin Karaca, <strong>06 SK 215</strong> plakalı <strong>Renault Clio</strong> aracınızın trafik sigortası bugün sona eriyor. Aracınız sigortasız kalmadan yenileme teklifinizi hazırlamamız için bu mesaja yanıt vermeniz yeterli.</p>
        </div>
      </div>

      <ul class="stage-bullets">
        <li><strong>Toplu duyuru değil, kişisel</strong>Plaka, marka, model içerir; aynı müşterinin birden fazla aracını tek mesajda toplar.</li>
        <li><strong>Çift mesaj koruması</strong>Poliçesini önceden yenilemiş müşterilere kesinlikle gereksiz hatırlatma gitmez.</li>
        <li><strong>Anında arama</strong>Plaka, poliçe no, motor no, sigorta şirketi veya isimle saniyeler içinde filtreleme.</li>
      </ul>
    `;

    stage.querySelectorAll("[data-ren]").forEach((btn) => {
      btn.addEventListener("click", () => {
        moduleState.renewalRange = btn.dataset.ren;
        renderModule("yenileme");
      });
    });
  } else if (key === "belge") {
    const sample = docSamples[moduleState.docType];
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Ruhsat, poliçe PDF, dekont ve sözleşmeleri saniyeler içinde okuyun</h3>
          <p>Elle plaka, TC veya prim yazmaya son verin. Bir belge türü seçip hangi alanların otomatik çıkarıldığını görün.</p>
        </div>
        <div class="stage-pills">
          <button class="filter-pill ${moduleState.docType === "ruhsat" ? "is-active" : ""}" data-doc="ruhsat">Ruhsat QR</button>
          <button class="filter-pill ${moduleState.docType === "police" ? "is-active" : ""}" data-doc="police">Poliçe PDF</button>
          <button class="filter-pill ${moduleState.docType === "dekont" ? "is-active" : ""}" data-doc="dekont">Dekont</button>
          <button class="filter-pill ${moduleState.docType === "sozlesme" ? "is-active" : ""}" data-doc="sozlesme">Satış Sözleşmesi</button>
        </div>
      </div>

      <div class="stage-panel">
        <div class="ocr-card" style="background:#FFFFFF">
          <div class="ocr-card-head">
            <span>${sample.label}</span>
            <span class="tag tag-green">Otomatik ayrıştırıldı</span>
          </div>
          <div class="ocr-fields" style="margin:12px 0">
            ${sample.fields.map(([k, v]) => `<div><span>${k}</span><strong class="num">${v}</strong></div>`).join("")}
          </div>
          <p style="font-size:0.84375rem;color:#475569;margin-top:8px;padding-top:10px;border-top:1px solid #E2E8F0">
            <strong style="color:#0B1B34">Sonraki adım:</strong> ${sample.next}
          </p>
        </div>
      </div>

      <ul class="stage-bullets">
        <li><strong>Tüm şirket PDF'leriyle uyumlu</strong>Hangi sigorta şirketinden kesilmiş olursa olsun poliçeyi bırakın, alanlar dolsun.</li>
        <li><strong>Sohbet içinde doğrudan okuma</strong>WhatsApp'a gelen belge fotoğrafı ayrıştırmak için indirip başka programa atmanız gerekmez.</li>
        <li><strong>İnsan onaylı kayıt</strong>Alanlar kontrolünüzle kaydedilir; hatalı poliçe verisinin sisteme girmesi önlenir.</li>
      </ul>
    `;

    stage.querySelectorAll("[data-doc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        moduleState.docType = btn.dataset.doc;
        renderModule("belge");
      });
    });
  } else if (key === "tahsilat") {
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Dekont kontrol, tahsilat yaşlandırma ve cari takip</h3>
          <p>Kim ödedi, kimde kaç gündür ne kadar alacak bekliyor tek ekranda görün. Gün sonunda banka hesap dökümüyle tek tıkla mutabakat yapın.</p>
        </div>
        <span class="tag tag-blue">Mükerrer dekont koruması</span>
      </div>

      <div class="stage-kpi-row">
        <div class="stage-kpi"><span>Toplam bekleyen alacak</span><strong class="num">250.600 ₺</strong></div>
        <div class="stage-kpi"><span>Bugün eşleşen dekont</span><strong class="num">21 adet</strong></div>
        <div class="stage-kpi"><span>İnceleme bekleyen</span><strong class="num" style="color:#B45309">2 adet</strong></div>
      </div>

      <div class="stage-panel">
        <div class="bar-row">
          <span class="bar-label">0–7 gün bekleyen</span>
          <div class="bar-track"><div class="bar-fill is-emerald" style="width:48%"></div></div>
          <span class="bar-val num">118.400 ₺</span>
        </div>
        <div class="bar-row">
          <span class="bar-label">8–30 gün bekleyen</span>
          <div class="bar-track"><div class="bar-fill is-amber" style="width:36%"></div></div>
          <span class="bar-val num">89.200 ₺</span>
        </div>
        <div class="bar-row">
          <span class="bar-label">30+ gün geciken</span>
          <div class="bar-track"><div class="bar-fill" style="width:17%;background:#BE123C"></div></div>
          <span class="bar-val num">43.000 ₺</span>
        </div>
      </div>

      <ul class="stage-bullets">
        <li><strong>Banka dökümü eşleştirme</strong>Bankadan aldığınız gün sonu ekstresini yükleyin, dekontlarla yan yana işaretleyin.</li>
        <li><strong>Kart hareket kontrolü</strong>Günlük kredi kartı çekimleri ayrı listede toplanır, kontrol edilen satır kilitlenir.</li>
        <li><strong>Cari hesap ekranı</strong>Aylık hesaplaşan kurumsal müşterilerin tüm poliçe, ödeme ve bakiyesi tek sayfada.</li>
      </ul>
    `;
  } else if (key === "iptal") {
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Satış sözleşmesi algılama, iptal kuyruğu ve kuruşuna iade hesabı</h3>
          <p>Müşteri noter satış sözleşmesini WhatsApp'tan gönderdiğinde poliçe otomatik bulunur; iptal süreci ve kampanya iade tutarı eksiksiz yönetilir.</p>
        </div>
        <span class="tag tag-amber">Satıcı doğrulamalı güvenlik</span>
      </div>

      <div class="stage-panel">
        <table class="data-table">
          <thead>
            <tr><th>Plaka</th><th>Poliçe Türü</th><th>Tetikleyen</th><th>İade Tutarı</th><th>Durum</th></tr>
          </thead>
          <tbody>
            <tr><td class="num"><strong>16 ÖRN 784</strong></td><td>Trafik</td><td>Noter satış sözleşmesi</td><td class="num">4.812,40 ₺</td><td><span class="tag tag-green">İptal edildi</span></td></tr>
            <tr><td class="num"><strong>06 ÖRN 118</strong></td><td>Trafik</td><td>Temsilci talebi</td><td class="num">6.190,00 ₺</td><td><span class="tag tag-blue">İşlemde</span></td></tr>
            <tr><td class="num"><strong>35 ÖRN 407</strong></td><td>Trafik</td><td>Noter satış sözleşmesi</td><td class="num">3.245,80 ₺</td><td><span class="tag tag-rose">Kontrol gerekli · Satıcı farklı</span></td></tr>
          </tbody>
        </table>
      </div>

      <ul class="stage-bullets">
        <li><strong>Çift işlem kilidi</strong>Aynı poliçeye birden fazla iptal isteği açılamaz; her adım denetim izinde kalır.</li>
        <li><strong>Hata nedeni kaybolmaz</strong>Tamamlanamayan iptaller kesin sebebiyle birlikte listede bekler, gözden kaçmaz.</li>
        <li><strong>Kampanya &amp; iade hesabı</strong>Yüzde veya tutar indirimli poliçelerin iptalinde iade tutarı kuruşuna kadar çıkar.</li>
      </ul>
    `;
  } else if (key === "rapor") {
    stage.innerHTML = `
      <div class="stage-top">
        <div>
          <h3>Gün sonu WhatsApp raporu, Excel muhasebe ve Markalı Müşteri Portalı</h3>
          <p>Akşam rapor hazırlamak için mesaiye kalmayın; müşterileriniz ise kendi poliçe PDF'lerini sizin acente logonuz altındaki portaldan indirsin.</p>
        </div>
        <span class="tag tag-green">White-label dahil</span>
      </div>

      <div class="stage-split">
        <div class="whatsapp-preview">
          <div class="whatsapp-preview-head">
            <span>Acente Yönetim Grubu · Gün Sonu Özeti</span>
            <span class="num">18:30</span>
          </div>
          <p><strong>26 Aralık 2026 Üretim Özeti</strong><br>
          • Kesilen poliçe: <strong>62 adet</strong> (38 Trafik, 17 Kasko, 7 DASK)<br>
          • İptal: <strong>12 adet</strong> · Gelen dekont: <strong>21</strong> (2 inceleme)<br>
          • Ekip: Defne (24), Murat (21), Selin (17)</p>
        </div>

        <div class="portal-mock">
          <div class="portal-mock-head">
            <strong>Kaya Sigorta · Müşteri Portalı</strong>
            <span class="tag tag-blue">Tarayıcıda açılır</span>
          </div>
          <p style="font-size:0.84375rem;color:#475569">Merhaba Derya Hanım, yürürlükte <strong style="color:#0B1B34">4 aktif poliçeniz</strong> bulunuyor.</p>
          <div class="policy-mini">
            <div class="policy-mini-top">
              <strong>34 DR 884 · Kasko</strong>
              <span class="tag tag-amber num">18 gün kaldı</span>
            </div>
            <span class="policy-mini-meta">Allianz Sigorta · PDF hazır · Tek tık yenileme iste</span>
          </div>
        </div>
      </div>

      <ul class="stage-bullets">
        <li><strong>Muhasebe için hazır Excel</strong>Üretim dökümü ve acente dökümünü seçtiğiniz ay için tek tıkla indirin.</li>
        <li><strong>14 günlük trend ve ekip ekranı</strong>Sabah ofisi açtığınızda tüm ekip aynı canlı hedeflere bakarak güne başlar.</li>
        <li><strong>7/24 self-servis müşteri portalı</strong>Müşteriniz poliçesini, araçlarını ve bitiş günlerini uygulama kurmadan görür.</li>
      </ul>
    `;
  }
}

/* INIT */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobil-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      navToggle.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileMenu.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero console interactive switcher
  renderHeroThread(0);
  document.querySelectorAll("[data-hero-thread]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hero-thread]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderHeroThread(Number(btn.dataset.heroThread));
    });
  });

  // Module explorer tabs
  renderModule("sohbet");
  document.querySelectorAll("[data-module]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-module]").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderModule(tab.dataset.module);
    });
  });

  // Billing period switcher
  const billingBtns = document.querySelectorAll("[data-billing]");
  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => {
        const active = b.dataset.billing === mode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-price-annual]").forEach((el) => {
        el.textContent = mode === "annual" ? el.dataset.priceAnnual : el.dataset.priceMonthly;
      });
      document.querySelectorAll("[data-note-annual]").forEach((el) => {
        el.textContent = mode === "annual" ? el.dataset.noteAnnual : el.dataset.noteMonthly;
      });
      updateRoi();
    });
  });

  // ROI calculator
  const policiesInput = document.getElementById("roi-policies");
  const staffInput = document.getElementById("roi-staff");

  function updateRoi() {
    if (!policiesInput || !staffInput) return;
    const policies = Number(policiesInput.value);
    const staff = Number(staffInput.value);
    const annualActive = document.querySelector('[data-billing="annual"]')?.classList.contains("is-active");

    document.getElementById("roi-policies-val").textContent = `${policies} poliçe`;
    document.getElementById("roi-staff-val").textContent = `${staff} kişi`;

    // Conservative estimate: ~7 min saved per policy (OCR + renewal + receipt matching) + 4 hrs/staff/mo reporting
    const savedHours = Math.round((policies * 7) / 60 + staff * 4);
    let planName = "Başlangıç";
    let price = annualActive ? 790 : 990;
    if (staff > 10 || policies > 700) {
      planName = "Kurumsal";
      price = annualActive ? 2790 : 3490;
    } else if (staff > 3 || policies > 180) {
      planName = "Profesyonel";
      price = annualActive ? 1490 : 1890;
    }
    const perPolicy = (price / policies).toFixed(2).replace(".", ",");

    document.getElementById("roi-hours").textContent = `${savedHours} saat`;
    document.getElementById("roi-recommended").textContent = `${planName} (₺${price.toLocaleString("tr-TR")}/ay)`;
    document.getElementById("roi-per-policy").textContent = `₺${perPolicy}`;
  }

  policiesInput?.addEventListener("input", updateRoi);
  staffInput?.addEventListener("input", updateRoi);
  updateRoi();

  // Lead / Demo Modal
  const modal = document.getElementById("lead-modal");
  const form = document.getElementById("lead-form");
  const successBox = document.getElementById("modal-success");
  const errorBox = document.getElementById("form-error");
  const titleEl = document.getElementById("modal-title");
  const subEl = document.getElementById("modal-subtitle");
  const submitBtn = document.getElementById("modal-submit-btn");
  const typeInput = document.getElementById("lead-type");
  const planSelect = document.getElementById("f-plan");

  function openModal(mode, plan) {
    if (!modal) return;
    form.hidden = false;
    successBox.hidden = true;
    errorBox.hidden = true;
    typeInput.value = mode;
    if (plan && planSelect) planSelect.value = plan;

    if (mode === "demo") {
      titleEl.textContent = "15 dakikalık canlı demo planlayın";
      subEl.textContent = "Acentenizin iş akışına uygun örneklerle programı canlı olarak birlikte açalım.";
      submitBtn.textContent = "Demo randevusu iste";
    } else {
      titleEl.textContent = "14 gün ücretsiz denemeyi başlatın";
      subEl.textContent = "Kredi kartı gerekmez. Acente hesabınız 5 dakika içinde aktif edilir.";
      submitBtn.textContent = "Ücretsiz hesabımı oluştur";
    }
    modal.hidden = false;
    document.getElementById("f-name")?.focus();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.openModal, btn.dataset.plan);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const agency = document.getElementById("f-agency").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const plan = planSelect.value;

    if (!name || !agency || phone.replace(/\D/g, "").length < 10) {
      errorBox.textContent = "Lütfen ad soyad, acente adı ve geçerli bir telefon numarası girin.";
      errorBox.hidden = false;
      return;
    }

    errorBox.hidden = true;
    form.hidden = true;
    successBox.hidden = false;
    document.getElementById("success-message").textContent =
      typeInput.value === "demo"
        ? `${agency} için canlı demo talebiniz oluşturuldu (${plan} paketi). Uzman ekibimiz aynı gün içinde ${phone} numarasından size ulaşacaktır.`
        : `${agency} için 14 günlük ücretsiz ${plan} deneme hesabınız sıraya alındı. Aktivasyon bağlantısı ${phone} numaranıza iletilecektir.`;
    form.reset();
  });
});
