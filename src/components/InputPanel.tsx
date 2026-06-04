import React from 'react';
import { QRData, QRDataType } from '../types';
import { LinkIcon, AlignLeft, Wifi, Contact, MessageSquare, Mail } from 'lucide-react';

interface InputPanelProps {
  data: QRData;
  setData: React.Dispatch<React.SetStateAction<QRData>>;
}

const TABS: { id: QRDataType; label: string; icon: React.ReactNode }[] = [
  { id: 'url', label: 'Link', icon: <LinkIcon size={18} /> },
  { id: 'text', label: 'Text', icon: <AlignLeft size={18} /> },
  { id: 'wifi', label: 'WiFi', icon: <Wifi size={18} /> },
  { id: 'vcard', label: 'Contact', icon: <Contact size={18} /> },
  { id: 'sms', label: 'SMS', icon: <MessageSquare size={18} /> },
  { id: 'email', label: 'Email', icon: <Mail size={18} /> },
];

export const InputPanel: React.FC<InputPanelProps> = ({ data, setData }) => {
  const onChange = (field: keyof QRData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold text-slate-900 mb-6">Data Source</h2>
      
      <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-slate-100">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setData(prev => ({ ...prev, type: tab.id }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              data.type === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent hover:border-slate-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {data.type === 'url' && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Website URL</label>
            <input
              type="url"
              placeholder="https://example.com"
              className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm"
              value={data.url || ''}
              onChange={(e) => onChange('url', e.target.value)}
            />
          </div>
        )}

        {data.type === 'text' && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Plain Text</label>
            <textarea
              placeholder="Type your message here..."
              rows={4}
              className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm resize-none"
              value={data.text || ''}
              onChange={(e) => onChange('text', e.target.value)}
            />
          </div>
        )}

        {data.type === 'wifi' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Network Name (SSID)</label>
              <input
                type="text"
                placeholder="My WiFi Network"
                className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm"
                value={data.wifiSsid || ''}
                onChange={(e) => onChange('wifiSsid', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
              <input
                type="text"
                placeholder="SecurePassword123"
                className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm"
                value={data.wifiPassword || ''}
                onChange={(e) => onChange('wifiPassword', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Encryption</label>
              <select
                className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm appearance-none"
                value={data.wifiEncryption || 'WPA'}
                onChange={(e) => onChange('wifiEncryption', e.target.value as any)}
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None</option>
              </select>
            </div>
          </div>
        )}

        {data.type === 'vcard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">First Name</label>
              <input type="text" placeholder="Jane" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.vcardFirstName || ''} onChange={(e) => onChange('vcardFirstName', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Last Name</label>
              <input type="text" placeholder="Doe" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.vcardLastName || ''} onChange={(e) => onChange('vcardLastName', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone</label>
              <input type="tel" placeholder="+63 912 345 6789" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.vcardPhone || ''} onChange={(e) => onChange('vcardPhone', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
              <input type="email" placeholder="jane@example.com" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.vcardEmail || ''} onChange={(e) => onChange('vcardEmail', e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Address</label>
              <input type="text" placeholder="123 Main St, City, Country" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.vcardAddress || ''} onChange={(e) => onChange('vcardAddress', e.target.value)} />
            </div>
          </div>
        )}
        
        {data.type === 'sms' && (
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
              <input type="tel" placeholder="+63 912 345 6789" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.smsPhone || ''} onChange={(e) => onChange('smsPhone', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
              <textarea placeholder="Hi there!" rows={3} className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm resize-none" value={data.smsMessage || ''} onChange={(e) => onChange('smsMessage', e.target.value)} />
            </div>
          </div>
        )}
        
        {data.type === 'email' && (
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
              <input type="email" placeholder="contact@example.com" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.emailAddress || ''} onChange={(e) => onChange('emailAddress', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subject</label>
              <input type="text" placeholder="Hello" className="w-full bg-white px-4 py-2.5 rounded-lg border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 shadow-sm" value={data.emailSubject || ''} onChange={(e) => onChange('emailSubject', e.target.value)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
