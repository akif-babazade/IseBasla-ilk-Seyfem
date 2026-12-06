# İşə Başla — Təcrübə tələb etməyən iş elanları

Elan lövhəsi kimi dizayn olunmuş sadə sayt: HTML + CSS + JavaScript.
Server, verilənlər bazası və ödəniş tələb etmir.

## Fayllar

| Fayl | Nə edir |
|---|---|
| `index.html` | Saytın quruluşu |
| `style.css` | Görünüş. Rəngləri faylın əvvəlində dəyişə bilərsən |
| `jobs.js` | **Elanlar** və işəgötürən əlaqəsi. Ən çox bu faylı dəyişəcəksən |
| `script.js` | Axtarış, filtrlər, şəhərlər, kartlar |

## Saytda nələr var

- Elanlar mantar lövhəyə sancılmış kağız kimi görünür, sancağın rəngi sahəyə görə dəyişir
- Axtarış ş, ə, ı hərfləri olmadan da işləyir: "satis" yazanda "Satış" tapılır
- Axtarış yazmağı dayandıranda işə düşür, ona görə sayt donmur
- Azərbaycanın 76 şəhəri və "Uzaqdan (onlayn)" seçimi var. Elan olan şəhərlər yuxarıda, sayı ilə göstərilir
- Filtrlər: sahə, iş növü, "yalnız təcrübəsiz", sıralama (ən yeni / son tarixi yaxın)
- Son müraciət tarixi keçmiş elanlar avtomatik gizlənir
- Hər elanı WhatsApp-da paylaşmaq mümkündür
- Telefon üçün uyğundur və qaranlıq rejimdə də düzgün görünür

## Yeni elan necə əlavə edim?

1. `jobs.js` faylını aç.
2. Faylın yuxarısındakı nümunəni kopyala və `const jobs = [` sətrindən sonra yapışdır.
3. Məlumatları dəyiş. Şəhər adını siyahıdakı kimi yaz (`"Bakı"`, `"Gəncə"`...). Sonda vergül qoymağı unutma.
4. Yadda saxla, səhifəni yenilə.

## SITE ayarları (`jobs.js` faylının yuxarısında)

Doldurduğun hər sahə saytda öz funksiyasını avtomatik işə salır. Boş qalanlar gizli qalır.

| Sahə | Nə işə salır |
|---|---|
| `email` | "İşəgötürənsiniz?" bölməsi və hər elanda "Problemi bildir" linki |
| `whatsapp` | İşəgötürənlər üçün WhatsApp düyməsi |
| `url` | "Saytı dostuna göndər" düyməsi; elan paylaşanda saytın linki də gedir |
| `goatcounter` | Ziyarətçi sayğacı |
| `telegram` | "Yeni elanlar Telegram-da" düyməsi (`https://t.me/...` ilə başlamalıdır) |
| `updated` | Saytda göstərilən "Son yenilənmə" tarixi |

## Ziyarətçi sayğacı (GoatCounter, pulsuz)

1. goatcounter.com → **Sign up**. "Code" xanasına qısa ad yaz (məsələn `isebasla`).
2. `jobs.js`-də `goatcounter: "isebasla"` yaz və faylı GitHub-a yüklə.
3. Statistikaya baxmaq üçün: `https://isebasla.goatcounter.com` (öz kodunla) — öz e-poçt və şifrənlə gir.

Sayğac yalnız GitHub-dakı saytda işləyir (claude.ai linkində xarici skriptlər bloklanır).
Cookie istifadə etmir və şəxsi məlumat toplamır; saytda bu barədə "Məxfilik" qeydi avtomatik görünür.

## Pulsuz necə yayımlayım? (GitHub Pages)

1. GitHub-da yeni repository yarat (məsələn `ise-basla`), **Public** seç.
2. "uploading an existing file" linkinə kliklə, 4 faylın hamısını sürüşdür və **Commit changes** et.
3. **Settings → Pages** bölməsinə keç.
4. "Branch" hissəsində `main` və `/ (root)` seç, **Save** et.
5. 1–2 dəqiqədən sonra saytın açılacaq: `https://İSTİFADƏÇİ-ADIN.github.io/ise-basla/`

Yeni elan əlavə edəndə yalnız `jobs.js` faylını GitHub-da yeniləmək kifayətdir.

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
- Saytda CV və ya şəxsi məlumat toplamağa başlamaq (bunun üçün razılıq və qaydalar lazımdır)

**Pul qazanmağa başlasan:** vergi orqanında qeydiyyatdan keçməlisən (VÖEN, e-taxes.gov.az).
Bu, hüquqi məsləhət deyil. Saytı kommersiya məqsədilə böyütməzdən əvvəl hüquqşünasla məsləhətləş.
