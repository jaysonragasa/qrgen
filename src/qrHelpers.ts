import { QRData } from './types';

export const buildQRString = (data: QRData): string => {
  switch (data.type) {
    case 'url':
      return data.url || 'https://';
    case 'text':
      return data.text || '';
    case 'wifi':
      const encryption = data.wifiEncryption || 'WPA';
      const ssid = data.wifiSsid || '';
      const password = data.wifiPassword || '';
      return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
    case 'vcard':
      const parts = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${data.vcardLastName || ''};${data.vcardFirstName || ''};;;`,
        `FN:${data.vcardFirstName || ''} ${data.vcardLastName || ''}`,
      ];
      if (data.vcardCompany) parts.push(`ORG:${data.vcardCompany}`);
      if (data.vcardPhone) parts.push(`TEL;TYPE=cell:${data.vcardPhone}`);
      if (data.vcardEmail) parts.push(`EMAIL;TYPE=work:${data.vcardEmail}`);
      if (data.vcardAddress) parts.push(`ADR;TYPE=work:;;${data.vcardAddress};;;;`);
      parts.push('END:VCARD');
      return parts.join('\n');
    case 'sms':
      return `sms:${data.smsPhone || ''}?body=${encodeURIComponent(data.smsMessage || '')}`;
    case 'email':
      return `mailto:${data.emailAddress || ''}?subject=${encodeURIComponent(data.emailSubject || '')}&body=${encodeURIComponent(data.emailBody || '')}`;
    default:
      return '';
  }
};
