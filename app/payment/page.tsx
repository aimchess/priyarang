"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  CreditCard, 
  Zap, 
  ShieldCheck, 
  QrCode, 
  Landmark, 
  Copy, 
  CheckCircle2, 
  X,
  Globe,
  User,
  Info,
  Building2,
  ChevronRight,
  ExternalLink,
  ShieldAlert,
  MapPin,
  Coins
} from 'lucide-react';

// --- REAL FLAG ICON COMPONENT (flagcdn.com) ---
const FlagIcon = ({ code, className = "w-6 h-4" }: { code: string; className?: string }) => (
  <img
    src={`https://flagcdn.com/w80/${code}.png`}
    srcSet={`https://flagcdn.com/w160/${code}.png 2x`}
    alt={`${code.toUpperCase()} flag`}
    className={`${className} object-cover rounded-[3px] shadow-sm border border-black/5 inline-block align-middle`}
    loading="lazy"
  />
);

const PaymentLinksPage = () => {
  const [activeTab, setActiveTab] = useState('usd'); // Default to USD
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const bankAccounts = [
    {
      id: "usd",
      label: "USD (USA)",
      code: "us",
      bank: "JPMorgan Chase & Co.",
      acc: "20000045902265",
      type: "Business Checking",
      country: "United States",
      currency: "USD",
      secondaryLabel: "Routing (ACH)",
      secondaryValue: "028000024",
      swift: "N/A",
      address: "383 Madison Ave, New York, NY 10179, USA"
    },
    {
      id: "aud",
      label: "AUD (AUSTRALIA)",
      code: "au",
      bank: "BC Payments",
      acc: "047560542",
      type: "Business Checking",
      country: "Australia",
      currency: "AUD",
      secondaryLabel: "BSB Code",
      secondaryValue: "252000",
      swift: "N/A",
      address: "Level 11/10 Carrington St, Sydney NSW 2000, Australia"
    },
    {
      id: "eur",
      label: "EUR (EUROPE)",
      code: "eu",
      bank: "Banking Circle S.A.",
      acc: "DE91202208000047560542",
      type: "Business Checking",
      country: "Germany",
      currency: "EUR",
      secondaryLabel: "IBAN",
      secondaryValue: "DE91202208000047560542",
      swift: "SXPYDEHH",
      address: "Maximilianstraße 54, 80538 München, Germany"
    },
    {
      id: "cad",
      label: "CAD (CANADA)",
      code: "ca",
      bank: "Digital Commerce Bank",
      acc: "951927474",
      type: "Business Checking",
      country: "Canada",
      currency: "CAD",
      secondaryLabel: "Routing",
      secondaryValue: "035210009",
      swift: "352 (Inst.) / 10009 (Transit)",
      address: "736 Meridian Road N.E, Calgary, Alberta, CA"
    },
    {
      id: "gbp",
      label: "GBP (UK)",
      code: "gb",
      bank: "Banking Circle",
      acc: "47560542",
      type: "Business Checking",
      country: "United Kingdom",
      currency: "GBP",
      secondaryLabel: "Sort Code",
      secondaryValue: "608382",
      swift: "N/A",
      address: "68 King William Street, London, EC4N 7HR, United Kingdom"
    }
  ];

  const currentBank = bankAccounts.find(b => b.id === activeTab);

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 pb-12 pt-32 md:pt-48 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
        
        {/* --- SIDEBAR --- */}
        <aside className="w-full md:w-80 shrink-0 space-y-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900 mb-1 tracking-tight">PAYMENT METHODS</h1>
            <p className="text-xs text-slate-500">Choose your preferred payment option</p>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => setActiveTab('upi')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${activeTab === 'upi' ? 'bg-orange-50 border-orange-200 ring-2 ring-orange-100' : 'bg-white border-slate-200 hover:border-slate-300'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-center font-bold text-[#6B7280]">UPI</div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">UPI TRANSFER</p>
                  <p className="text-[10px] text-slate-500">India Local Payments</p>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 ${activeTab === 'upi' ? 'text-orange-500' : 'text-slate-400'}`} />
            </button>

            <button 
              onClick={() => setActiveTab('paypal')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${activeTab === 'paypal' ? 'bg-blue-50 border-blue-200 ring-2 ring-blue-100' : 'bg-white border-slate-200 hover:border-slate-300'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg border border-slate-100 flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="w-5" alt="Paypal" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">PAYPAL</p>
                  <p className="text-[10px] text-slate-500">Foreign Currencies Only</p>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 ${activeTab === 'paypal' ? 'text-blue-500' : 'text-slate-400'}`} />
            </button>

            <div className="pt-4 pb-2">
              <div className="flex items-center gap-2 px-2 mb-4">
                <Landmark className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Direct Bank Transfers</span>
              </div>
              
              <div className="space-y-2">
                {bankAccounts.map((bank) => (
                  <button 
                    key={bank.id}
                    onClick={() => setActiveTab(bank.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${activeTab === bank.id ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                  >
                    <div className="flex items-center gap-3">
                      <FlagIcon code={bank.code} className="w-6 h-4" />
                      <span className="text-xs font-bold text-slate-700">{bank.label}</span>
                    </div>
                    <ChevronRight className={`w-3 h-3 ${activeTab === bank.id ? 'text-indigo-600' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1">
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
            
            <AnimatePresence mode="wait">
              {currentBank && (
                <motion.div 
                  key={currentBank.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="p-6 md:p-10 space-y-8"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      {/* Desktop Flag Icon */}
                      <FlagIcon code={currentBank.code} className="w-12 h-8 hidden md:block" />
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                           <FlagIcon code={currentBank.code} className="w-6 h-4 md:hidden" /> {currentBank.label}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Bank details for direct transfer in {currentBank.currency}</p>
                      </div>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-full">
                       <Landmark className="w-5 h-5 text-indigo-500" />
                    </div>
                  </div>

                  {/* Top 4-Grid Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <InfoCard icon={<User className="text-indigo-600 w-4 h-4"/>} label="Beneficiary Name" value="PriyaRang Chess Academy" />
                    <InfoCard 
                      icon={<CreditCard className="text-indigo-600 w-4 h-4"/>} 
                      label="Account Number" 
                      value={currentBank.acc} 
                      copyFn={() => copyToClipboard(currentBank.acc, 'acc')}
                      isCopied={copiedField === 'acc'}
                    />
                    <InfoCard 
                      icon={<Globe className="text-indigo-600 w-4 h-4"/>} 
                      label="SWIFT/BIC" 
                      value={currentBank.swift} 
                      copyFn={currentBank.swift !== 'N/A' ? () => copyToClipboard(currentBank.swift, 'swift') : undefined}
                      isCopied={copiedField === 'swift'}
                    />
                    <InfoCard icon={<Building2 className="text-indigo-600 w-4 h-4"/>} label="Account Type" value={currentBank.type} />
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-2 text-indigo-600">
                       <Landmark className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider">Bank Details</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-lg font-bold text-slate-900">{currentBank.bank}</p>
                      <p className="text-sm text-slate-500 uppercase tracking-tight leading-relaxed">{currentBank.address}</p>
                    </div>
                  </div>

                  {/* Detailed Table with Desktop Icons */}
                  <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                    <DetailRow 
                      icon={<ShieldCheck className="w-3.5 h-3.5 text-slate-400" />}
                      label={currentBank.secondaryLabel} 
                      value={currentBank.secondaryValue} 
                      isOdd 
                    />
                    <DetailRow 
                      icon={<FlagIcon code={currentBank.code} className="w-4 h-3 mr-0.5" />}
                      label="Bank Country" 
                      value={currentBank.country} 
                    />
                    <DetailRow 
                      icon={<Coins className="w-3.5 h-3.5 text-slate-400" />}
                      label="Currency" 
                      value={currentBank.currency} 
                      isOdd 
                    />
                    <DetailRow 
                      icon={<MapPin className="w-3.5 h-3.5 text-slate-400" />}
                      label="Bank Address" 
                      value={currentBank.address} 
                    />
                    <DetailRow 
                      icon={<Info className="w-3.5 h-3.5 text-slate-400" />}
                      label="Notes" 
                      value="Include your invoice number or reference in the payment description." 
                      isOdd 
                    />
                  </div>

                  {/* Important Footer */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 flex gap-4">
                    <Info className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-blue-900">Important</p>
                      <p className="text-xs text-blue-700/80 leading-relaxed">
                        Ensure all details are entered correctly. We are not responsible for delays or failed transfers due to incorrect information.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* UPI & PayPal sections stay consistent... */}
              {activeTab === 'upi' && (
                <motion.div 
                  key="upi-view"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="p-6 md:p-10 flex flex-col items-center justify-center text-center h-full space-y-8"
                >
                  <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center border border-orange-100">
                    <QrCode className="w-10 h-10 text-orange-500" />
                  </div>
                  <div className="max-w-xs">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-2">
                      UPI Transfer <FlagIcon code="in" className="w-6 h-4" />
                    </h2>
                    <p className="text-sm text-slate-500 mt-2">Scan the QR code or use the VPA for domestic Indian payments.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-3xl border-4 border-white shadow-inner">
                    <img src="/qr.jpeg" className="w-48 h-48 object-contain rounded-xl" alt="UPI QR" />
                  </div>
                  <div className="w-full max-w-sm space-y-3">
                    <div className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between">
                       <code className="text-sm font-medium text-slate-700">9900514272.eazypay@icici</code>
                       <button onClick={() => copyToClipboard('9900514272.eazypay@icici', 'upi')} className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                         {copiedField === 'upi' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                       </button>
                    </div>
                    <div className="flex items-center gap-2 bg-amber-50 text-amber-700 p-3 rounded-xl text-[10px] font-bold uppercase tracking-wider justify-center">
                       <ShieldAlert className="w-3 h-3" /> 18% GST Applicable on Domestic Transactions
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'paypal' && (
                <motion.div 
                  key="paypal-view"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="p-6 md:p-10 flex flex-col items-center justify-center text-center h-full space-y-8"
                >
                  <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center border border-blue-100">
                    <CreditCard className="w-10 h-10 text-blue-600" />
                  </div>
                  <div className="max-w-sm">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-2">
                      PayPal Express <Globe className="w-5 h-5 text-blue-500" />
                    </h2>
                    <p className="text-sm text-slate-500 mt-2">The fastest way to pay using international Credit Cards or your PayPal wallet.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                    {['USD', 'EUR', 'CAD', 'GBP', 'AUD', 'SGD'].map(c => (
                       <div key={c} className="bg-slate-50 border border-slate-100 py-2 rounded-lg text-xs font-bold text-slate-600">{c}</div>
                    ))}
                  </div>
                  <a href="https://paypal.me/PriyaRangAcademy" target="_blank" className="flex items-center gap-2 bg-[#0070BA] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#005ea6] transition-all shadow-lg shadow-blue-100">
                    Proceed to PayPal <ExternalLink className="w-4 h-4" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

// --- SUBCOMPONENTS ---

const InfoCard = ({ icon, label, value, copyFn, isCopied }: any) => (
  <div className="bg-slate-50/50 border border-slate-100 p-4 rounded-2xl space-y-2 group">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</span>
    </div>
    <div className="flex items-center justify-between gap-2">
      <p className="text-xs font-bold text-slate-800 break-all">{value}</p>
      {copyFn && (
        <button onClick={copyFn} className="p-1 hover:bg-white rounded transition-colors shrink-0">
          {isCopied ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-slate-300 group-hover:text-slate-500" />}
        </button>
      )}
    </div>
  </div>
);

const DetailRow = ({ icon, label, value, isOdd }: { icon?: React.ReactNode, label: string; value: string; isOdd?: boolean }) => (
  <div className={`grid grid-cols-1 md:grid-cols-3 p-4 text-xs ${isOdd ? 'bg-slate-50/30' : 'bg-white'}`}>
    <span className="text-slate-400 font-medium uppercase tracking-wider flex items-center gap-2">
      {icon}
      {label}
    </span>
    <span className="md:col-span-2 text-slate-700 font-bold leading-relaxed">{value}</span>
  </div>
);

export default PaymentLinksPage;
