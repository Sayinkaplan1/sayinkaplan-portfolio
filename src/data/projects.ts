export type ProjectCategory =
  | 'Tümü'
  | 'Full-Stack'
  | '3D & Harita'
  | 'Veritabanı'
  | 'Masaüstü'
  | 'Web & Mobil'

export interface ProjectArchitectureLayer {
  layer: string
  platform: string
  details: string
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  kindLabel?: string
  status: 'Canlıda' | 'Geliştiriliyor' | 'Arşiv'
  year: string
  categories: Exclude<ProjectCategory, 'Tümü'>[]
  summary: string
  highlights: string[]
  stack: string[]
  productionUrl: string
  localDevUrl?: string
  repoUrl?: string
  ctaLabel?: string
  metrics: {
    label: string
    value: string
  }[]
  architecture: ProjectArchitectureLayer[]
}

/**
 * Yeni bir proje eklediğinizde bu diziye yeni bir nesne eklemeniz yeterlidir.
 * Arayüz, filtreler ve mimari detay penceresi otomatik olarak güncellenir.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'afet-stok-atlasi',
    index: '01',
    title: 'Afet Stok Atlası',
    subtitle: '81 İl 3D Afet Lojistik, Depo Stok ve Deprem Simülasyon Platformu',
    status: 'Canlıda',
    year: '2026',
    categories: ['Full-Stack', '3D & Harita', 'Veritabanı'],
    summary:
      'Türkiye’nin 81 ilindeki afet yardım depolarını gerçek zamanlı olarak 3 boyutlu harita üzerinde izleyen, il bazlı kritik açıkları tespit edip yakın illerden 3D yardım tırlarıyla sevkiyat planlayan uçtan uca lojistik yönetim sistemi.',
    highlights: [
      'Three.js ile 81 ilin yükseltilmiş 3D haritası, seçili il dışına uygulanan özel GPU seçici odak bulanıklığı ve 360° kamera kontrolü',
      'Sağ tıkla açılan MapLibre GL sokak/ilçe haritası, 3D binalar ve OSRM üzerinden depolar arası gerçek karayolu rota çizimi',
      'İzole Simülasyon Modu: Kahramanmaraş 7.7 Mw senaryosunda 11 etkilenen il için otomatik açık tespiti ve toplu 3D konvoy sevkiyatı',
      'ASP.NET Core 9 C# Web API + Microsoft SQL Server (T-SQL) katmanı: View, Transaction ve Cursor tabanlı Stored Procedure mimarisi',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Three.js',
      'MapLibre GL',
      'ASP.NET Core 9',
      'T-SQL / Dapper',
      'SQL Server 2025',
    ],
    productionUrl: 'https://afet.sayinkaplan.com',
    localDevUrl: 'http://localhost:5173',
    metrics: [
      { label: 'Kapsam', value: '81 İl' },
      { label: 'Depo Ağı', value: '167 Depo' },
      { label: 'Stok Kaydı', value: '1.002 Satır' },
      { label: 'Mimari', value: '3D + SQL' },
    ],
    architecture: [
      {
        layer: 'Ön Yüz (Frontend)',
        platform: 'Cloudflare Pages (afet.sayinkaplan.com)',
        details:
          'React 19, Vite, Three.js (@react-three/fiber) ve tembel yüklenen (lazy-loaded) MapLibre GL harita motoru. API çevrimdışı olsa bile otomatik yerel yedek veriyle kesintisiz çalışır.',
      },
      {
        layer: 'Uygulama Sunucusu (API)',
        platform: 'ASP.NET Core 9 Web API (EU Cloud)',
        details:
          'ASP.NET Core 9 C# Web API. Dapper ve Microsoft.Data.SqlClient kullanarak saf T-SQL View ve Stored Procedure çağrılarını güvenli REST uç noktalarına dönüştürür.',
      },
      {
        layer: 'Veritabanı Katmanı',
        platform: 'Microsoft SQL Server 2025 (T-SQL)',
        details:
          'Normalize edilmiş 6 tablo (Iller, Kategoriler, Depolar, DepoStoklari, Sevkiyatlar, StokHareketleri), özet View’lar ve atomik TRANSACTION + CURSOR kullanan sevkiyat prosedürleri.',
      },
    ],
  },
  {
    id: 'dinamik-ada',
    index: '02',
    title: 'Windows Dinamik Ada',
    subtitle: 'Windows 10/11 İçin iOS Tarzı Akıcı Dynamic Island Masaüstü Uygulaması',
    status: 'Canlıda',
    year: '2026',
    categories: ['Masaüstü', 'Full-Stack'],
    summary:
      'Spotify, YouTube ve tüm Windows medya oturumlarını canlı algılayan; doğrulanmış albüm kapağı, sürükle-bırak dosya tepsisi, zamanlayıcı, canlı hava durumu, özel tema ve tek tıkla kurulum sunan açık kaynak masaüstü uygulaması.',
    highlights: [
      'WinRT SMTC ve PyCaw ile tüm Windows medya oynatıcılarına tam kontrol ve canlı ses HUD entegrasyonu',
      'Paralel iTunes/Deezer doğrulamalı kapak motoru, kalıcı önbellek ve akıcı hover genişleme/kapanma fiziği',
      'Dosya tepsisi (drag-in / drag-out), Pomodoro zamanlayıcı, Open-Meteo hava durumu ve mini takvim widget’ları',
      'Kişiselleştirilebilir temalar, özel görsel/video arka planları ve Kurulum.bat ile tek tıkla kurulum',
    ],
    stack: ['Electron', 'JavaScript', 'Python', 'WinRT SMTC', 'PyCaw', 'CSS3'],
    productionUrl: 'https://github.com/Sayinkaplan1/Dinamic_Island',
    repoUrl: 'https://github.com/Sayinkaplan1/Dinamic_Island',
    ctaLabel: 'GitHub Reposunu Aç',
    metrics: [
      { label: 'Platform', value: 'Win 10/11' },
      { label: 'Kurulum', value: 'Tek Tık' },
      { label: 'Widget', value: '6+ Modül' },
      { label: 'Lisans', value: 'MIT' },
    ],
    architecture: [
      {
        layer: 'Şeffaf Masaüstü Arayüzü',
        platform: 'Electron + Chromium Renderer',
        details:
          'Çerçevesiz, her zaman üstte kalan şeffaf pencere; yumuşak CSS geçişleri, akıllı fare geçirgenliği (click-through) ve OS imleç takibi.',
      },
      {
        layer: 'Sistem Medya & Ses Servisi',
        platform: 'Python (WinRT SMTC + PyCaw)',
        details:
          'Windows GlobalSystemMediaTransportControls oturumlarını ve sistem sesini stdin/stdout JSON akışı üzerinden düşük gecikmeyle Electron’a iletir.',
      },
      {
        layer: 'Kapak Doğrulama & Önbellek',
        platform: 'Paralel iTunes + Deezer API',
        details:
          'Öncelikle oynatıcının yerel SMTC kapağını kullanır; bulunamazsa sanatçı/parça puanlamasıyla yalnızca doğrulanmış kapakları kalıcı önbelleğe alır.',
      },
    ],
  },
  {
    id: 'alisveris-listem',
    index: '03',
    title: 'Alışveriş Listem',
    subtitle: 'Gerçek Zamanlı Bulut Eşitlemeli Web, PWA ve Android Alışveriş Uygulaması',
    kindLabel: 'CANLI WEB & PWA',
    status: 'Canlıda',
    year: '2026',
    categories: ['Full-Stack', 'Web & Mobil'],
    summary:
      'Telefon, tablet ve bilgisayarda şifre saklamadan Google ile giriş yaparak anlık eşitlenen; tek tıkla süreli ortak liste davet linki paylaşılabilen, adet/miktar, özel kategori ve geri al destekli hafif alışveriş uygulaması.',
    highlights: [
      'Şifre saklamadan Google OAuth 2.0 + PKCE (S256) ve HttpOnly güvenli oturumlarla kullanıcıya özel izole bulut kasası',
      'Cloudflare Durable Objects (SQLite) ve WebSocket ile cihazlar arası milisaniye seviyesinde anlık liste ve favori eşitleme',
      '1 saat, 24 saat veya 7 gün süreli ve anında iptal edilebilir ortak liste davet bağlantısı (uygulama gerekmeden tarayıcıdan katılım)',
      'iOS/iPadOS ve Android için tam ekran PWA desteği, yerel-öncelikli çevrimdışı kullanım, otomatik sıralama ve özel kategoriler',
    ],
    stack: [
      'Cloudflare Workers',
      'Durable Objects',
      'WebSocket',
      'Google OAuth 2.0',
      'PWA',
      'Android Kotlin',
    ],
    productionUrl: 'https://liste.sayinkaplan.com',
    ctaLabel: 'Uygulamayı Aç',
    metrics: [
      { label: 'Eşitleme', value: 'Anlık WS' },
      { label: 'Giriş', value: 'Google OAuth' },
      { label: 'Platform', value: 'Web · PWA · APK' },
      { label: 'Paylaşım', value: 'Süreli Link' },
    ],
    architecture: [
      {
        layer: 'Web, PWA & Android Arayüzü',
        platform: 'liste.sayinkaplan.com · Android WebView',
        details:
          '120 FPS donanım hızlandırmalı mobil arayüz; giriş yapmadan yerel-öncelikli çalışır, PWA manifesti ile telefon ve tabletlere tek tıkla kurulur.',
      },
      {
        layer: 'Kimlik Doğrulama & API Katmanı',
        platform: 'Cloudflare Workers + Google OAuth 2.0',
        details:
          'PKCE (S256) + HMAC imzalı CSRF koruması, sunucuda SHA-256 özetli oturumlar ve HttpOnly/Secure çerezlerle şifresiz yüksek güvenlik.',
      },
      {
        layer: 'Gerçek Zamanlı Veri & Ortak Odalar',
        platform: 'Cloudflare Durable Objects (SQLite)',
        details:
          'Her Google hesabı için kalıcı izole bulut kasası ve süreli ortak liste odaları için otomatik süre bitimi (Alarm) silme mekanizması.',
      },
    ],
  },
]

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Tümü',
  'Full-Stack',
  '3D & Harita',
  'Veritabanı',
  'Masaüstü',
  'Web & Mobil',
]
