/*
  =====================================================
  ELANLAR FAYLI — yeni elanı burada əlavə edirsən
  =====================================================

  Yeni elan əlavə etmək üçün aşağıdakı nümunəni kopyala,
  siyahının ƏN YUXARISINA yapışdır və məlumatları dəyiş:

  {
    title: "Vəzifənin adı",
    company: "Şirkətin adı",
    sector: "Satış",                 // aşağıdakı sektorlardan biri
    city: "Bakı",
    salary: "600–800 AZN",           // bilinmirsə: "Razılaşma ilə"
    type: "Tam ştat",                // Tam ştat / Yarım ştat / Təcrübə proqramı / Növbəli / Qeyd olunmayıb
    experience: "Tələb olunmur",     // Tələb olunmur / Üstünlükdür, şərt deyil / 1 ildən az / Qeyd olunmayıb
    note: "Qısa şərt, öz sözlərinlə",// məsələn yaş, dil tələbi
    date: "2026-12-06",              // elanın dərc tarixi (il-ay-gün)
    deadline: "2027-01-05",          // son müraciət tarixi, bilinmirsə: ""
    link: "https://..."              // orijinal elanın linki
  },

  Diqqət: hər elandan sonra vergül (,) qoymağı unutma!
  Son tarixi keçmiş elanlar saytda AVTOMATİK gizlənir.

  Sektorlar: Satış, Xidmət, Anbar və Logistika, Call-mərkəz, Ofis və Bank, Təcrübə proqramları
  (yeni sektor yazsan, filtr düyməsi özü əlavə olunacaq)

  Şəhər adını siyahıdakı kimi yaz: "Bakı", "Gəncə", "Sumqayıt"...
  Evdən iş üçün: "Uzaqdan (onlayn)"

  Son yoxlama: 13 dekabr 2026 (axşam)
*/

/*
  SAYTIN AYARLARI
  Doldurduğun hər sahə saytda öz funksiyasını avtomatik işə salır.
  Boş qalanlar gizli qalır. Ətraflı: README.md
*/
const SITE = {
  email: "",        // məsələn: "ise.basla@gmail.com" — "İşəgötürənsiniz?" bölməsi və "Problemi bildir" düymələri
  whatsapp: "",     // məsələn: "994501234567" (ölkə kodu ilə, + işarəsiz)
  url: "https://akif-babazade.github.io/IseBasla-ilk-Seyfem/",
                    // (doldursan, WhatsApp paylaşımında saytın linki də göndərilir)
  goatcounter: "isebasla",  // GoatCounter kodu, məsələn: "isebasla" (ziyarətçi sayğacı üçün)
  telegram: "",     // Telegram kanalı, məsələn: "https://t.me/isebasla"
  updated: "2026-12-13",  // elanları sonuncu dəfə yoxladığın tarix

  // GOOGLE SHEETS: elanları kodda yox, cədvəldə saxlamaq üçün.
  // Cədvəli "Publish to web" → CSV kimi dərc et və linki bura yapışdır.
  // Doldursan, sayt elanları cədvəldən oxuyur; boşdursa, aşağıdakı siyahıdan.
  sheet: "",        // məsələn: "https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?output=csv"

  // GOOGLE FORMS: işəgötürənlər elanı forma ilə göndərsin.
  // Doldursan, "İşəgötürənsiniz?" bölməsində "Elan formunu doldur" düyməsi görünür.
  employerForm: ""  // məsələn: "https://forms.gle/abc123"
};

const jobs = [
  {
    title: "Satış təmsilçisi",
    company: "Can Telecom",
    sector: "Satış",
    city: "Bakı",
    salary: "500 AZN + satış bonusu",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "Nərimanov, telefon mağazası. Təhsil tələb olunmur. Elanda xanım satıcı axtarılır; mağazanın sosial şəbəkə səhifəsinə də baxmaq lazımdır.",
    date: "2026-12-12",
    deadline: "2027-01-11",
    link: "https://www.hellojob.az/vakansiya/satis-temsilcisi-17918402"
  },
  {
    title: "Qeydiyyatçı (resepşn)",
    company: "Home Boutique Hotel",
    sector: "Xidmət",
    city: "Bakı",
    salary: "600 AZN + bonuslar",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "Şirkət hotel sistemləri üzrə təlim keçir. Azərbaycan dili əla, ingilis dili ən azı B2. Növbə 12:00–22:00, həftədə 1 istirahət.",
    date: "2026-12-11",
    deadline: "2027-01-15",
    link: "https://www.hellojob.az/vakansiya/qeydiyyatci-17918379"
  },
  {
    title: "HR üzrə Karyera Proqramı",
    company: "Port Education Center",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Qeyd olunmayıb",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "Tələblər elanda yazılmayıb. Müraciət xarici Google Form vasitəsilə edilir.",
    date: "2026-12-08",
    deadline: "",
    link: "https://smartjob.az/vakansiyalar/hr-uzre-karyera-proqrami-mxei5u1t"
  },
  {
    title: "Xidmətçi",
    company: "Ibis Baku City",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Tam ştat",
    experience: "Qeyd olunmayıb",
    note: "Tələblər elanda yazılmayıb — müraciətdən əvvəl təcrübə şərtini dəqiqləşdirin.",
    date: "2026-12-11",
    deadline: "",
    link: "https://smartjob.az/vakansiyalar/xidmetci-mxiykg2p"
  },
  {
    title: "Mikrokredit üzrə təcrübəçi (Gəncə)",
    company: "Bank of Baku",
    sector: "Təcrübə proqramları",
    city: "Gəncə",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "Kəpəz rayonu, Nərimanov prospekti. Azərbaycan dili mükəmməl, MS Office orta səviyyədə.",
    date: "2026-12-01",
    deadline: "2026-12-31",
    link: "https://www.hellojob.az/vakansiya/1-sayli-mikrokreditler-bolmesinin-resmilesdirme-uzre-tecrubecisi-1714"
  },
  {
    title: "Mikrokredit üzrə təcrübəçi (Lənkəran)",
    company: "Bank of Baku",
    sector: "Təcrübə proqramları",
    city: "Lənkəran",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "H. Aslanov xiyabanı. Azərbaycan dili mükəmməl, MS Office orta səviyyədə.",
    date: "2026-12-01",
    deadline: "2026-12-31",
    link: "https://www.hellojob.az/vakansiya/1-sayli-mikrokreditler-bolmesinin-resmilesdirme-uzre-tecrubecisi-1715"
  },
  {
    title: "Xidmət bölməsinin kiçik eksperti",
    company: "Bank of Baku",
    sector: "Ofis və Bank",
    city: "Xaçmaz",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Qeyd olunmayıb",
    note: "Elanda şəhər Xaçmaz, ünvan isə Şirvan göstərilib — müraciətdən əvvəl dəqiqləşdirin.",
    date: "2026-12-01",
    deadline: "2026-12-15",
    link: "https://www.hellojob.az/vakansiya/xidmet-bolmesinin-kicik-eksperti-1723"
  },
  {
    title: "Pərakəndə kredit məhsulları üzrə kiçik ekspert",
    company: "Bank of Baku",
    sector: "Ofis və Bank",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Üstünlükdür, şərt deyil",
    note: "Atatürk prospekti. Bank sektorunda 6 ay təcrübə arzuolunandır, amma şərt deyil.",
    date: "2026-12-01",
    deadline: "2026-12-31",
    link: "https://www.hellojob.az/vakansiya/perakende-kredit-mehsullari-sobesinin-kicik-eksperti-1717"
  },
  {
    title: "Mühasibat təcrübəçisi",
    company: "PASHA Life",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "Maliyyə, mühasibat və ya iqtisadiyyat üzrə bakalavr, yaxşı Excel. ACCA üstünlükdür.",
    date: "2026-11-26",
    deadline: "2026-12-26",
    link: "https://www.hellojob.az/vakansiya/accounting-intern-4121984216"
  },
  {
    title: "Barista",
    company: "VR Bee",
    sector: "Xidmət",
    city: "Bakı",
    salary: "500 AZN-dən + bonus",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "Nərgiz Mall, 12:00–21:00. Təhsil tələb olunmur. Elanda 19–27 yaş, yalnız xanım qeyd olunub.",
    date: "2026-11-25",
    deadline: "2026-12-30",
    link: "https://www.hellojob.az/vakansiya/barista-sotrudnik-bara"
  },
  {
    title: "Ekspeditor (su çatdırılması)",
    company: "GRAND REZERV",
    sector: "Anbar və Logistika",
    city: "Bakı",
    salary: "800–1200 AZN",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "6/1, 09:00–21:00. Növbə başına sabit ödəniş + bəxşiş. Ağır balon daşınır.",
    date: "2026-12-02",
    deadline: "2027-01-01",
    link: "https://www.hellojob.az/vakansiya/ekspeditor-17918103"
  },
  {
    title: "Operativ hesablama mərkəzinin operatoru",
    company: "Azərbaycan Dəmir Yolları",
    sector: "Ofis və Bank",
    city: "Gəncə",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Qeyd olunmayıb",
    note: "Ümumi orta təhsil, mühasibat və təhlükəsizlik qaydaları üzrə bilik.",
    date: "2026-12-02",
    deadline: "2027-01-02",
    link: "https://www.hellojob.az/vakansiya/operativ-texniki-hesablama-merkezinin-operatoru-gence-2905851589"
  },
  {
    title: "Satış məsləhətçisi (mebel)",
    company: "Kontakt Home",
    sector: "Satış",
    city: "Xırdalan",
    salary: "Razılaşma ilə",
    type: "Tam ştat",
    experience: "Üstünlükdür, şərt deyil",
    note: "Masazır/Xırdalan ərazisində mebel mağazası. Həftədə 6 iş günü.",
    date: "2026-12-02",
    deadline: "2027-01-02",
    link: "https://www.hellojob.az/vakansiya/satis-meslehetcisi-mebel-xirdalanmasazir-4033562424"
  },
  {
    title: "Müştəri xidmətləri üzrə kiçik təmsilçi",
    company: "ABB",
    sector: "Call-mərkəz",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Tam ştat",
    experience: "Qeyd olunmayıb",
    note: "Ali və ya texniki təhsil, Azərbaycan və rus dili, MS Office. Ünvan elanda dəqiq göstərilməyib.",
    date: "2026-12-02",
    deadline: "2027-01-01",
    link: "https://www.hellojob.az/vakansiya/elaqe-merkezi-sobesinin-melumat-merkezi-uzre-kicik-temsilci-5585"
  },
  {
    title: "Operator (anbar sistemi)",
    company: "Kontakt Home",
    sector: "Ofis və Bank",
    city: "Bakı",
    salary: "680 AZN",
    type: "Qeyd olunmayıb",
    experience: "Qeyd olunmayıb",
    note: "Ukrayna dairəsi. Orta təhsil, 1C/ERP proqramları üzrə əsas bilik.",
    date: "2026-12-03",
    deadline: "2027-01-03",
    link: "https://www.hellojob.az/vakansiya/operator-4113147328"
  },
  {
    title: "Satıcı (onlayn və canlı yayım)",
    company: "Uğur inşaat",
    sector: "Satış",
    city: "Bakı",
    salary: "600–1000 AZN",
    type: "Tam ştat",
    experience: "1 ildən az",
    note: "TikTok və Instagram-da canlı yayım bacarığı. Elanda xanım namizəd istənilir.",
    date: "2026-12-02",
    deadline: "2027-01-01",
    link: "https://www.hellojob.az/vakansiya/satici-17918110"
  },
  {
    title: "Sosial media təcrübəçisi",
    company: "Texnoera Academy",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "250 AZN təqaüd",
    type: "Təcrübə proqramı",
    experience: "1 ildən az",
    note: "Telefonla foto-video çəkmək, CapCut kimi proqramlarda montaj. Öz işlərindən nümunə istənilir.",
    date: "2026-12-02",
    deadline: "2026-12-22",
    link: "https://www.hellojob.az/vakansiya/social-media-intern-tecrubeci"
  },
  {
    title: "Satış meneceri (təcrübəçi)",
    company: "NLP Academy",
    sector: "Satış",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "Diqqət: təcrübə mərhələsi ödənişsizdir, uğurlu olan işə götürülür. Gənclik metrosu yaxınlığı.",
    date: "2026-11-30",
    deadline: "2027-01-04",
    link: "https://www.hellojob.az/vakansiya/satis-meneceri-17917983"
  },
  {
    title: "UX/UI təcrübəçi",
    company: "Bir",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "Son kurs tələbəsi və ya yeni məzun. Figma üzrə əsas bilik.",
    date: "2026-12-01",
    deadline: "2026-12-14",
    link: "https://www.hellojob.az/vakansiya/uxui-intern-9120"
  },
  {
    title: "Biznes analitikası üzrə təcrübəçi",
    company: "Kapital Bank",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "Data, biznes analitikası və ya oxşar ixtisasda oxuyan tələbələr üçün. Excel, SQL üstünlükdür.",
    date: "2026-12-01",
    deadline: "2026-12-31",
    link: "https://www.hellojob.az/vakansiya/biznes-analitikasi-uzre-tecrubeci-perakende-biznes-platformalari-sahesi-9119"
  },
  {
    title: "Satış və sosial media üzrə mütəxəssis",
    company: "GameeraPro",
    sector: "Satış",
    city: "Bakı",
    salary: "500 AZN-dən",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "11:00–20:00. Azərbaycan və rus dili. Öz kompüteri olmalıdır.",
    date: "2026-11-30",
    deadline: "2027-01-04",
    link: "https://www.hellojob.az/vakansiya/satis-ve-sosial-media-uzre-mutexessis-17918023"
  },
  {
    title: "İstirahət klubunun nəzarətçisi",
    company: "PASHA Property",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Üstünlükdür, şərt deyil",
    note: "Fitnes və hovuz zonasında iş. Məsuliyyətli və intizamlı olmaq.",
    date: "2026-12-04",
    deadline: "2027-01-04",
    link: "https://www.hellojob.az/vakansiya/istirahet-klubunun-nezaretcisi-396010475"
  },
  {
    title: "Kredit üzrə təcrübə proqramı (Şəki)",
    company: "GL ASC",
    sector: "Təcrübə proqramları",
    city: "Şəki",
    salary: "Razılaşma ilə + bonus",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "Ödənişli təcrübə. 18–30 yaş, son kurs tələbələri və məzunlar. Yarım və ya tam ştat.",
    date: "2026-11-19",
    deadline: "2026-12-19",
    link: "https://www.hellojob.az/vakansiya/kredit-mutexessisi-tecrube-proqrami-seki"
  },
  {
    title: "Xəzinə üzrə kiçik mütəxəssis (Kürdəmir)",
    company: "ABB",
    sector: "Ofis və Bank",
    city: "Kürdəmir",
    salary: "Razılaşma ilə",
    type: "Tam ştat",
    experience: "Qeyd olunmayıb",
    note: "İqtisadi ixtisas üzrə ali təhsil tələb olunur.",
    date: "2026-11-30",
    deadline: "2026-12-30",
    link: "https://www.hellojob.az/vakansiya/xezine-bolmesi-uzre-kicik-mutexessis-kurdemir-5569"
  },
  {
    title: "Satış meneceri",
    company: "Ozwell Organic MMC",
    sector: "Satış",
    city: "Bakı",
    salary: "500–2000 AZN (bonusla)",
    type: "Qeyd olunmayıb",
    experience: "Tələb olunmur",
    note: "19 yaşdan yuxarı. Təhsil və təcrübə tələb olunmur, iş öyrədilir.",
    date: "2026-11-30",
    deadline: "2026-12-30",
    link: "https://www.hellojob.az/vakansiya/satis-meneceri-17918017"
  },
  {
    title: "Ofisiant (idman klubu)",
    company: "Aqua Wellness Club",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Tələb olunmur",
    note: "28 May ərazisi. Təcrübəsi olmayanlar da müraciət edə bilər.",
    date: "2026-11-29",
    deadline: "2026-12-28",
    link: "https://www.hellojob.az/vakansiya/ofisiant-idman-zali"
  },
  {
    title: "Barista (idman klubu)",
    company: "Aqua Wellness Club",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Qeyd olunmayıb",
    experience: "Tələb olunmur",
    note: "28 May ərazisi. Kofe aparatlarını bilmək üstünlükdür.",
    date: "2026-11-29",
    deadline: "2026-12-28",
    link: "https://www.hellojob.az/vakansiya/barista-idman-zali"
  },
  {
    title: "Resepşn (idman klubu)",
    company: "Aqua Wellness Club",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Növbəli",
    experience: "Tələb olunmur",
    note: "28 May ərazisi. Kompüter və MS Office bilikləri lazımdır.",
    date: "2026-11-29",
    deadline: "2026-12-28",
    link: "https://www.hellojob.az/vakansiya/reception-idman-zali"
  },
  {
    title: "Çayçı (mağaza)",
    company: "Kontakt Home",
    sector: "Xidmət",
    city: "Bakı",
    salary: "500 AZN",
    type: "Tam ştat",
    experience: "Üstünlükdür, şərt deyil",
    note: "Nərimanov mağazası, I–VI günlər. 25–40 yaş, çay-kofe aparatlarından istifadə.",
    date: "2026-11-29",
    deadline: "2026-12-29",
    link: "https://www.hellojob.az/vakansiya/cayci-nerimanov-magazasi-3769953851"
  },
  {
    title: "Call-mərkəz operatoru",
    company: "Nero",
    sector: "Call-mərkəz",
    city: "Bakı",
    salary: "350 AZN + bonus",
    type: "Yarım ştat",
    experience: "Tələb olunmur",
    note: "Müştərilərə zəng edib məhsul haqqında məlumat vermək. Elanda yalnız xanımlar qeyd olunub.",
    date: "2026-11-18",
    deadline: "2026-12-23",
    link: "https://www.hellojob.az/vakansiya/call-center-de-operator"
  },
  {
    title: "Satıcı-fəhlə",
    company: "Karaca",
    sector: "Satış",
    city: "Bakı",
    salary: "900–1100 AZN",
    type: "Tam ştat",
    experience: "Tələb olunmur",
    note: "30–40 yaş, fiziki cəhətdən güclü. Həftədə 1 gün istirahət.",
    date: "2026-12-01",
    deadline: "2026-12-31",
    link: "https://www.hellojob.az/vakansiya/satici-fehle"
  },
  {
    title: "Satış təmsilçisi",
    company: "Çinici",
    sector: "Satış",
    city: "Bakı",
    salary: "635 AZN + bonus",
    type: "Növbəli",
    experience: "1 ildən az",
    note: "Orta və ya ali təhsil. Nahar pulu və satış bonusu verilir.",
    date: "2026-12-03",
    deadline: "2027-01-02",
    link: "https://www.hellojob.az/vakansiya/satis-temsilcisi-15942928-17190910-17918160"
  },
  {
    title: "Müştəri xidməti nümayəndəsi",
    company: "Positive Call Center",
    sector: "Call-mərkəz",
    city: "Bakı",
    salary: "Razılaşma ilə + bonus",
    type: "Növbəli",
    experience: "Tələb olunmur",
    note: "İngilis dili B2 və yuxarı, 19–35 yaş, bakalavr təhsili.",
    date: "2026-12-01",
    deadline: "2027-01-05",
    link: "https://www.hellojob.az/vakansiya/customer-service-representative-17918032"
  },
  {
    title: "Nəzarətçi (qəbul)",
    company: "F land idman kompleksi",
    sector: "Xidmət",
    city: "Bakı",
    salary: "500 AZN",
    type: "Növbəli",
    experience: "Qeyd olunmayıb",
    note: "Gün aşırı, 09:00–22:00. 30–45 yaş. Neftçilər metrosu yaxınlığı.",
    date: "2026-12-03",
    deadline: "2027-01-03",
    link: "https://www.hellojob.az/vakansiya/nezaretci-17918145"
  },
  {
    title: "Təmizlik işçisi (bəy)",
    company: "PASHA Property",
    sector: "Xidmət",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Tam ştat",
    experience: "Qeyd olunmayıb",
    note: "Biznes mərkəzində təcrübə üstünlükdür, amma şərt deyil.",
    date: "2026-12-04",
    deadline: "2027-01-04",
    link: "https://www.hellojob.az/vakansiya/temizlik-iscisi-bey-namizedler-3541645543"
  },
  {
    title: "Depoçu (anbar işçisi)",
    company: "Central Baku",
    sector: "Anbar və Logistika",
    city: "Bakı",
    salary: "700 AZN",
    type: "Tam ştat",
    experience: "1 ildən az",
    note: "08:00–17:00. Ağır yük daşımaq bacarığı. Təhsil tələb olunmur.",
    date: "2026-12-04",
    deadline: "2027-01-03",
    link: "https://www.hellojob.az/vakansiya/depocu"
  },
  {
    title: "Marketinq və brend tanıtımı üzrə təcrübəçi",
    company: "QRAVAN MMC",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "3 aylıq proqram. Sosial mediada aktiv, öyrənməyə həvəsli olanlar üçün.",
    date: "2026-12-02",
    deadline: "2027-01-06",
    link: "https://www.hellojob.az/vakansiya/marketinq-ve-brend-tanitimi-uzre-tecrubeci"
  },
  {
    title: "Kredit üzrə təcrübə proqramı",
    company: "GL ASC",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə + bonus",
    type: "Təcrübə proqramı",
    experience: "Tələb olunmur",
    note: "Region filiallarında da yer var. 18–30 yaş, son kurs tələbələri və yeni məzunlar.",
    date: "2026-11-13",
    deadline: "2026-12-13",
    link: "https://www.hellojob.az/vakansiya/tecrube-proqrami-baki-ve-region-filiallari-ucun-17802497"
  },
  {
    title: "Korporativ inkişaf üzrə təcrübəçi",
    company: "Bir",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "Maliyyə/iqtisadiyyat təhsili, əla ingilis dili, Excel.",
    date: "2026-12-04",
    deadline: "2026-12-18",
    link: "https://www.hellojob.az/vakansiya/korporativ-inkisaf-ve-investorlarla-elaqeler-uzre-tecrubeci-9170"
  },
  {
    title: "Yay təcrübə proqramı 2027",
    company: "Boston Consulting Group",
    sector: "Təcrübə proqramları",
    city: "Bakı",
    salary: "Razılaşma ilə",
    type: "Təcrübə proqramı",
    experience: "Qeyd olunmayıb",
    note: "Müraciət BCG-nin rəsmi karyera saytı üzərindən edilir.",
    date: "2026-12-04",
    deadline: "",
    link: "https://smartjob.az/vakansiyalar/bcg-summer-internship-2027-mx91hp3z"
  }
];
