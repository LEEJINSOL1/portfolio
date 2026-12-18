import { PROFILE } from '../data/portfolio';

export function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${PROFILE.nameKo};;;;`,
    `FN:${PROFILE.nameKo} (${PROFILE.nameEn})`,
    `TITLE:${PROFILE.title}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `URL:${PROFILE.websiteUrl}`,
    `ADR;TYPE=WORK:;;${PROFILE.location};;;;`,
    `NOTE:${PROFILE.tagline}`,
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${PROFILE.nameEn.replace(/\s+/g, '_')}_Card.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
