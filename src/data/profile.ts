export interface ProfileConfig {
  fullName: string
  monogram: string
  domain: string
  role: string
  location: string
  availability: string
  headline: string
  subheadline: string
  aboutParagraphs: string[]
  links: {
    email: string
    github: string
    linkedin: string
  }
  pillars: {
    index: string
    title: string
    summary: string
  }[]
  skills: {
    group: string
    subtitle: string
    items: string[]
  }[]
}

/**
 * Kişisel bilgilerinizi (e-posta, GitHub, LinkedIn, hakkımda metni)
 * tek noktadan güncellemek için bu dosyayı düzenleyebilirsiniz.
 */
export const PROFILE: ProfileConfig = {
  fullName: 'Ahmet Emir Sayınkaplan',
  monogram: 'AS',
  domain: 'sayinkaplan.com',
  role: 'Yazılım Geliştirici & Veri Tabanı Sistemleri',
  location: 'Türkiye',
  availability: 'Yeni projelere ve iş birliklerine açık',
  headline: 'Modern web ve masaüstü yazılım uygulamaları geliştiriyorum.',
  subheadline:
    'Modern arayüz tasarımını güçlü backend sistemleri, masaüstü teknolojileri ve bulut mimarileriyle birleştirerek gerçek problemlere akıcı ve ölçeklenebilir yazılım çözümleri üretiyorum.',
  aboutParagraphs: [
    'Üniversite eğitimimle paralel olarak özellikle ilişkisel veritabanı tasarımı (T-SQL, Stored Procedure, View, Transaction), ASP.NET Core Web API geliştirme ve etkileşimli ön yüz mimarileri üzerine çalışıyorum.',
    'sayinkaplan.com, geliştirdiğim projeleri canlı demoları, teknik mimarileri ve kaynak detaylarıyla düzenli bir katalog halinde paylaştığım kişisel alanımdır.',
  ],
  links: {
    email: 'sayinkaplanahmetemir@gmail.com',
    github: 'https://github.com/Sayinkaplan1',
    linkedin: 'https://www.linkedin.com/in/ahmet-emir-say%C4%B1nkaplan-079678238/',
  },
  pillars: [
    {
      index: '01',
      title: '3D & Coğrafi Arayüzler',
      summary: 'Three.js ve MapLibre GL ile akıcı, yüksek performanslı harita ve veri görselleştirme deneyimleri.',
    },
    {
      index: '02',
      title: 'ASP.NET Core & T-SQL',
      summary: 'Dapper, parametreli Stored Procedure, View ve güvenli transaction yapılarıyla temiz backend mimarileri.',
    },
    {
      index: '03',
      title: 'Bulut & Canlı Dağıtım',
      summary: 'Cloudflare Pages, IIS / ASP.NET Core ve bulut SQL Server üzerinde uçtan uca canlı dağıtım hatları.',
    },
  ],
  skills: [
    {
      group: 'Arayüz & Görselleştirme',
      subtitle: 'Etkileşimli ve duyarlı web deneyimleri',
      items: ['React 19', 'TypeScript', 'Three.js / WebGL', 'MapLibre GL', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      group: 'Backend & Veritabanı',
      subtitle: 'İlişkisel veri ve yüksek hızlı API katmanı',
      items: ['ASP.NET Core 9 (C#)', 'Microsoft SQL Server', 'T-SQL (View, SP, Cursor)', 'Dapper & SqlClient', 'REST API Tasarımı'],
    },
    {
      group: 'Bulut & Altyapı',
      subtitle: 'Canlı barındırma, DNS ve sürüm yönetimi',
      items: ['Cloudflare Pages & DNS', 'Cloud SQL Server (MSSQL)', 'ASP.NET Core Hosting', 'Git & GitHub', 'Docker'],
    },
  ],
}
