/**
 * Sitede kayıtlı tutulan dosyalar.
 *
 * Her kayıt /dosyalar/<slug> adresinde açılır. Dosyaların kendisi
 * public/dosyalar/ altında repoda saklanır; yeni dosya eklemek için:
 *
 *   python3 scripts/dosya_ekle.py <kaynak.docx> <slug> "Başlık"
 *
 * komutunu çalıştırıp aşağıya bir kayıt eklemek yeterlidir.
 */

export interface SiteDocument {
  /** Adres uzantısı: /dosyalar/<slug> */
  slug: string;
  title: string;
  author: string;
  description: string;
  /** Sayfa sayısı (PDF kopyasına göre, yaklaşık) */
  pages: number;
  /** YYYY-AA-GG */
  addedAt: string;
  /** Orijinal kaynak (ör. Google Drive linki), isteğe bağlı */
  sourceUrl?: string;
}

export const documents: SiteDocument[] = [
  {
    slug: "bilal-aksoy-miras-kelime-analizi",
    title: "Miras Kelime Analizi",
    author: "Bilal Aksoy",
    description:
      "Kur'an'ın miras ayetlerinde (Nisâ 7, 11, 12 ve 176) tekil, ikil, çoğul ve hiçlik bildirimlerinin dilsel ve matematiksel bütünlüğü.",
    pages: 6,
    addedAt: "2026-11-24",
    sourceUrl: "https://docs.google.com/document/d/1UqPRHKP0lQCLiUOSLAjvXwmRkvdKo8xL/edit"
  },
  {
    slug: "bilal-aksoy-miras-hesap-tablolari",
    title: "Miras Hesap Tabloları",
    author: "Bilal Aksoy",
    description:
      "Miras bırakan erkek ve kadın için evlat durumlarına göre Nisâ 11, 12 ve 176. ayetlerdeki payların tablolar hâlinde hesaplanması.",
    pages: 148,
    addedAt: "2026-11-24",
    sourceUrl: "https://docs.google.com/document/d/1wIQXsZ2pv7VPFmsg8XbNKQA0DXHjjIAd/edit"
  },
  {
    slug: "bilal-aksoy-miras-delil",
    title: "Kur'an'da Miras Araştırması",
    author: "Bilal Aksoy",
    description:
      "Miras ayetlerindeki 27/24 sorununun kaynağı: Nisâ 11 ve 12'deki şart kategorileri, tekil-çoğul ayrımları ve iki hesaplama yönteminin karşılaştırılması.",
    pages: 9,
    addedAt: "2026-11-25",
    sourceUrl: "https://docs.google.com/document/d/1juJnjI6I2VMUY2zOH5cg3eULouJ9DVyb/edit"
  },
  {
    slug: "bilal-aksoy-miras-son-makale",
    title: "Kur'an'da Miras Araştırması — Son Makale",
    author: "Bilal Aksoy",
    description:
      "Matematiksel hata mı, ayetlerin okunmasında yapılan hata mı? 27/24 sorununun kaynağı, tekil-çoğul kelimelere ilişkin 27 dilsel delil ve şart kategorilerine bağlı miras hesaplamaları.",
    pages: 9,
    addedAt: "2026-11-25",
    sourceUrl: "https://docs.google.com/document/d/1UCVxLXZVOhe97VRBSukOjsVjKgmhJMtY/edit"
  },
  {
    slug: "bilal-aksoy-miras-elestirilere-cevap",
    title: "Miras Ayetleri Eleştirilere Cevap",
    author: "Bilal Aksoy",
    description:
      "Miras ayetlerine yöneltilen eleştirilere cevap; iki kız çocuğunun miras payının hesaplanması, miras hesap mimarisi ve geleneksel hesaplamaların ayet metniyle karşılaştırılması.",
    pages: 4,
    addedAt: "2026-11-29"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-1",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 1/7",
    author: "Bilal Aksoy",
    description:
      "Miras ayetlerinin orijinal Arapça metni ile tefsir ve ferâiz kayıtları arasındaki ayrımı ele alan cevap serisinin ilk bölümü.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-akademisyenlerle-gorusmeler-uc-ornek",
    title: "Akademisyenlerle Görüşmelerden Üç Örnek",
    author: "Bilal Aksoy",
    description:
      "Miras ayetlerindeki zamirlerin tercümesi, iki kız çocuğunun miras payı ve Nisâ 12’deki ifadeler üzerine akademisyenlerle yapılan üç görüşme örneği.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-2",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 2/7",
    author: "Bilal Aksoy",
    description:
      "Tartışmanın dayanağı olan ayet metnini, yorum kayıtlarını ve miras hesaplamalarından önce ele alınması gereken soruları irdeleyen ikinci bölüm.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-3",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 3/7",
    author: "Bilal Aksoy",
    description:
      "27/24 hesabının kaynağını, şart kategorilerini ve avliye öncesi geleneksel hesaplama ile önerilen hesaplamanın karşılaştırmasını ele alan üçüncü bölüm.",
    pages: 3,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-4",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 4/7",
    author: "Bilal Aksoy",
    description:
      "İki kız çocuğunun 7/12 miras payının aritmetik ortalama yoluyla belirlenmesini ve 3/5 önerisini matematiksel açıdan değerlendiren dördüncü bölüm.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-5",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 5/7",
    author: "Bilal Aksoy",
    description:
      "7/12 payının tamamlayıcısı olan 5/12 payını ve diğer mirasçıların paylarındaki matematiksel ilişkiyi ele alan beşinci bölüm.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-6",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 6/7",
    author: "Bilal Aksoy",
    description:
      "Kız çocuklarının miras paylarının erkek çocuklarına uygulandığı iddiasını ve ilgili hesaplama yöntemini inceleyen altıncı bölüm.",
    pages: 2,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-aydin-palm-elestirilere-cevap-7",
    title: "Aydın Palm'ın Eleştirilerine Cevap — Bölüm 7/7",
    author: "Bilal Aksoy",
    description:
      "Ayetin bildirim şekli ile yorumlama biçimini tartışan, iki örnek miras hesabı talebi içeren cevap serisinin son bölümü.",
    pages: 1,
    addedAt: "2026-12-06"
  },
  {
    slug: "bilal-aksoy-miras-paylarinin-matematiksel-islevi",
    title: "Miras Paylarının Bildirilmesinin Matematiksel İşlevi",
    author: "Bilal Aksoy",
    description:
      "Miras ayetlerinde bildirilen payların, mirasçıların alacakları payı belirlemenin yanı sıra diğer mirasçıların bu payları alamama gerekçelerini de nasıl oluşturduğunu ele alan çalışma.",
    pages: 2,
    addedAt: "2026-12-12"
  },
  {
    slug: "bilal-aksoy-veledun-22-ana-delil-109-alt-delil",
    title: "Nisâ 11 ve 12. Ayetlerinde Veledun Kelimesine İlişkin Deliller",
    author: "Bilal Aksoy",
    description:
      "Veledun kelimesinin birli bildirimini, ayetlerdeki tekil, ikili ve çoğul kullanımlar üzerinden 22 ana delil ve 109 alt delille inceleyen çalışma.",
    pages: 21,
    addedAt: "2026-12-16"
  }
];

export const documentFiles = (slug: string) => ({
  docx: `/dosyalar/${slug}.docx`,
  pdf: `/dosyalar/${slug}.pdf`
});

// Dosya adlarında geçersiz karakterler (? : / \ * " < > |) atılır; aksi hâlde
// tarayıcı indirilen dosyaya "download" gibi genel bir ad verir.
export const documentFileName = (doc: SiteDocument, ext: "docx" | "pdf") =>
  `${doc.author} - ${doc.title}`
    .replace(/[\\/:*?"<>|]+/g, "-")
    .replace(/\s+/g, " ")
    .trim() + `.${ext}`;
