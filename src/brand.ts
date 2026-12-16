/** Brand, organiser and contact constants. Placeholders in [KURUNGAN] await client confirmation. */
export const brand = {
  name: 'Korban Kasih',
  domain: 'korbankasih.com',
  tagline: 'Program qurban luar negara khas untuk ahli ANGKASA',
  season: 'Aidiladha 1448H',
  seasonCode: '1448H',
  organiser: {
    name: '[NAMA PENGANJUR]',
    registrationNo: '[NO. PENDAFTARAN]',
    licenceNo: '[NO. LESEN KUTIPAN]',
    address: '[ALAMAT PENGANJUR], Kuala Lumpur',
    email: 'hubungi@korbankasih.com',
    phone: '03-XXXX XXXX',
    bankAccount: 'Maybank ·····-···-4821',
  },
  whatsappNumber: '60XXXXXXXXX',
  colors: {
    navy: '#232176',
    navyDark: '#16154F',
    navyMuted: '#7372A8',
    amber: '#F2A900',
    ink: '#1A1840',
    bg: '#F7F7FB',
    border: '#E3E2EE',
    lavender: '#EEEEF7',
    lavender2: '#D1D0E2',
    text2: '#4B4A6B',
    text3: '#5D5C78',
  },
} as const

export const antiScamText = (organiserName: string = brand.organiser.name) =>
  `Korban Kasih tidak menerima bayaran ke akaun peribadi atau akaun agen. Bayar hanya melalui halaman bayaran rasmi atas nama ${organiserName}.`

export const waLink = (text?: string, number: string = brand.whatsappNumber) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const waShare = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`

export const siteUrl = (path: string) => `https://${brand.domain}${path}`
