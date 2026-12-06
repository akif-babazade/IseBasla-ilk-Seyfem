# İşə Başla — Təcrübə tələb etməyən iş elanları

Elan lövhəsi kimi dizayn olunmuş sadə sayt: HTML + CSS + JavaScript.
Server, verilənlər bazası və ödəniş tələb etmir.

## Qovluq quruluşu

```
IseBasla-ilk-Seyfem/
├── index.html      Ana səhifə: elan lövhəsi, məsləhətlər, CV bölməsi, haqqında
├── cv.html         CV hazırlayıcı (5 şablon)
├── beledci.html    İlk iş bələdçisi
├── css/
│   ├── style.css   Bütün səhifələrin görünüşü (rənglər faylın əvvəlində)
│   └── cv.css      CV hazırlayıcı, 5 şablon və çap qaydaları
├── js/
│   ├── jobs.js     Elanlar və saytın ayarları (SITE) — ən çox bunu dəyişəcəksən
│   ├── script.js   Axtarış, filtrlər, şəhərlər, kartlar, elan pəncərəsi, Google Sheets
│   ├── cv.js       CV hazırlayıcının kodu və şablon nümunələri
│   └── common.js   Bütün səhifələr üçün: işıqlı/qaranlıq rejim
├── img/
│   └── og.png      Paylaşım şəkli (WhatsApp/Telegram-da link göndərəndə görünür)
└── data/
    └── elanlar.csv Hazırkı elanlar — Google Sheets-ə yükləmək üçün
```

HTML səhifələri kökdə qalır ki, GitHub Pages ünvanları dəyişməsin.
## Saytda nələr var

- Elanlar mantar lövhəyə sancılmış kağız kimi görünür, sancağın rəngi və ikonu sahəyə görə dəyişir
- Elanın adına və ya "Ətraflı"ya basanda pəncərə açılır: bütün məlumat, son tarixə neçə gün qaldığı, müraciətdən əvvəl yoxlama siyahısı
- Axtarış ş, ə, ı hərfləri olmadan da işləyir: "satis" yazanda "Satış" tapılır
- Azərbaycanın 76 şəhəri və "Uzaqdan (onlayn)" seçimi var
- Filtrlər: sahə, iş növü, "yalnız təcrübəsiz", sıralama, "Saxladıqlarım"
- Son müraciət tarixi keçmiş elanlar avtomatik gizlənir
- Başlıqdakı düymə ilə işıqlı / qaranlıq rejim (seçim yadda qalır)
- **CV hazırlayıcı:** 5 şablon (Klassik, Müasir, Sadə, Yaradıcı, Tələbə), 7 rəng, istəyə görə şəkil. Hər şablonun öz nümunəsi var. Ziyarətçi yazır, CV dərhal yanda görünür, sonra çap edir və ya PDF kimi saxlayır. Yazılanlar yalnız ziyarətçinin brauzerində qalır, heç yerə göndərilmir
- **İlk iş bələdçisi:** 5 məqalə; hüquqi hissə rəsmi mənbələrə linklərlə

## Yeni elan necə əlavə edim?

**Yol 1 — `jobs.js` faylında (indiki yol):**
1. `js/jobs.js` faylını aç.
2. Faylın yuxarısındakı nümunəni kopyala və `const jobs = [` sətrindən sonra yapışdır.
3. Məlumatları dəyiş. Şəhər adını siyahıdakı kimi yaz (`"Bakı"`, `"Gəncə"`...). Sonda vergül qoymağı unutma.
4. Faylı GitHub-a yüklə.

**Yol 2 — Google Sheets-də (kod yazmadan, telefondan da olar):** aşağıya bax.

## SITE ayarları (`js/jobs.js` faylının yuxarısında)

Doldurduğun hər sahə saytda öz funksiyasını avtomatik işə salır. Boş qalanlar gizli qalır.

| Sahə | Nə işə salır |
|---|---|
| `email` | "İşəgötürənsiniz?" bölməsi və hər elanda "Problemi bildir" linki |
| `whatsapp` | İşəgötürənlər üçün WhatsApp düyməsi |
| `url` | "Saytı dostuna göndər" düyməsi; elan paylaşanda saytın linki də gedir |
| `goatcounter` | Ziyarətçi sayğacı |
| `telegram` | "Yeni elanlar Telegram-da" düyməsi (`https://t.me/...` ilə başlamalıdır) |
| `updated` | Saytda göstərilən "Son yenilənmə" tarixi |
| `sheet` | Elanları Google Sheets cədvəlindən oxuyur |
| `employerForm` | "İşəgötürənsiniz?" bölməsində "Elan formunu doldur" düyməsi |

## Google Sheets: elanları cədvəldə saxla (pulsuz)

1. sheets.google.com → yeni boş cədvəl.
2. **Fayl → İdxal et → Yüklə** (File → Import → Upload) və `data/elanlar.csv` faylını seç. Hazırkı 36 elan cədvələ düşəcək.
3. Başlıqları dəyişmə: `Vəzifə, Şirkət, Sahə, Şəhər, Maaş, İş növü, Təcrübə, Qeyd, Dərc tarixi, Son tarix, Link`.
   Tarixi `2026-12-06` və ya `06.12.2026` kimi yaz. Link `https://` ilə başlamalıdır.
4. **Fayl → Paylaş → Vebdə dərc et** (File → Share → Publish to web). "Bütün sənəd" yerinə vərəqi seç, formatı **CSV** et, **Dərc et**.
5. Verilən linki kopyala və `jobs.js`-də `sheet: "..."` sahəsinə yapışdır. Faylı GitHub-a yüklə.

Bundan sonra yeni elanı sadəcə cədvələ yeni sətir kimi əlavə edirsən. Sayt bir neçə dəqiqə ərzində yenilənir.
Cədvəl açılmasa (internet, səhv link), sayt avtomatik `jobs.js`-dəki siyahını göstərir — sayt boş qalmır.

## Google Forms: işəgötürənlər elanı özləri göndərsin (pulsuz)

1. forms.google.com → yeni forma. Sahələr: Şirkətin adı, Vəzifə, Şəhər, Maaş, İş növü, Təcrübə tələbi, Qısa şərtlər, Əlaqə (telefon/e-poçt), Son müraciət tarixi.
2. Cavablar avtomatik cədvələ düşür. Hər elanı **yoxla** (şirkət realdırmı, pul istəmirmi), sonra əsas cədvələ köçür.
3. **Göndər → link** (Send → link) düyməsi ilə linki götür və `jobs.js`-də `employerForm: "..."` sahəsinə yapışdır.

## Ziyarətçi sayğacı (GoatCounter, pulsuz)

1. goatcounter.com → **Sign up**. "Code" xanasına qısa ad yaz (məsələn `isebasla`).
2. `jobs.js`-də `goatcounter: "isebasla"` yaz və faylı GitHub-a yüklə.
3. Statistikaya baxmaq üçün: `https://isebasla.goatcounter.com` (öz kodunla) — öz e-poçt və şifrənlə gir.

Sayğac yalnız GitHub-dakı saytda işləyir (claude.ai linkində xarici skriptlər bloklanır).
Cookie istifadə etmir və şəxsi məlumat toplamır; saytda bu barədə "Məxfilik" qeydi avtomatik görünür.

## Paylaşım şəkli (img/og.png)

WhatsApp, Telegram və Facebook-da sayt linki göndərəndə `img/og.png` şəkli görünür.
Şəklin ünvanı hər səhifənin `<head>` hissəsində yazılıb (`og:image`). Sayt ünvanın dəyişsə, orada da dəyiş.
Şəkil dərhal görünməsə, narahat olma: bu proqramlar köhnə linkin görünüşünü bir müddət yadda saxlayır.

## Pulsuz necə yayımlayım? (GitHub Pages)

1. GitHub-da repository-ni aç.
2. "Add file → Upload files" ilə dəyişdirdiyin faylı (məsələn `js/jobs.js`) öz qovluğuna yüklə və **Commit changes** et. Qovluqları olduğu kimi sürüşdürsən, quruluş qorunur.
3. **Settings → Pages** bölməsində `main` və `/ (root)` seçili olsun.
4. 1–2 dəqiqədən sonra sayt yenilənir.

## Elan toplayarkən qaydalar

**Olar:**
- Elanı əl ilə seçib, qısaca öz sözlərinlə yazmaq və orijinal elana link vermək
- İşəgötürənin özünün göndərdiyi elanı yerləşdirmək (ən təhlükəsiz yol)
- Təcrübə tələbini olduğu kimi yazmaq: "Tələb olunmur", "Üstünlükdür, şərt deyil", "1 ildən az", "Qeyd olunmayıb"

**Olmaz:**
- Başqa saytın mətnini, şəklini və ya bütün siyahısını olduğu kimi köçürmək
- Proqram/bot ilə başqa saytlardan avtomatik elan çəkmək (məsələn, hellojob.az qaydaları bunu qadağan edir)
- Pul, "təlim haqqı" və ya kart məlumatı istəyən, şirkət adı olmayan elanları yerləşdirmək
- İnsanların telefon nömrəsini, CV-sini və ya şəxsi məlumatını saytda paylaşmaq
- Saytda CV və ya şəxsi məlumat toplamağa başlamaq (bunun üçün razılıq və qaydalar lazımdır).
  CV hazırlayıcı buna görə heç nə göndərmir: hər şey ziyarətçinin öz brauzerində qalır.

**Pul qazanmağa başlasan:** vergi orqanında qeydiyyatdan keçməlisən (VÖEN, e-taxes.gov.az).
Bu, hüquqi məsləhət deyil. Saytı kommersiya məqsədilə böyütməzdən əvvəl hüquqşünasla məsləhətləş.
