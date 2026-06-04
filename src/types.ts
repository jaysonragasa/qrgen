export type QRDataType = 'url' | 'text' | 'wifi' | 'vcard' | 'sms' | 'email';

export interface QRData {
  type: QRDataType;
  url?: string;
  text?: string;
  wifiSsid?: string;
  wifiPassword?: string;
  wifiEncryption?: 'WEP' | 'WPA' | 'nopass';
  vcardFirstName?: string;
  vcardLastName?: string;
  vcardPhone?: string;
  vcardEmail?: string;
  vcardCompany?: string;
  vcardAddress?: string;
  smsPhone?: string;
  smsMessage?: string;
  emailAddress?: string;
  emailSubject?: string;
  emailBody?: string;
}

export type DotType = 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
export type CornerSquareType = 'dot' | 'square' | 'extra-rounded';
export type CornerDotType = 'dot' | 'square';

export interface QRCustomization {
  dotsColor: string;
  dotsType: DotType;
  backgroundColor: string;
  cornerSquaresColor: string;
  cornerSquaresType: CornerSquareType;
  cornerDotColor: string;
  cornerDotType: CornerDotType;
  logoImage: string | null;
}
