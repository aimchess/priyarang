"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CreditCard, Zap, ShieldCheck, QrCode, Landmark, Copy, CheckCircle2, X, Globe, User, Info } from 'lucide-react';

const PaymentLinksPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Existing US Bank Details
  const usBankDetails = {
    name: "PRIYARANG CHESS ACADEMY",
    acc: "20000045902265",
    routing: "028000024",
    bank: "JPMorgan Chase & Co.",
    address: "383 Madison Ave, New York, NY 10179, USA",
    type: "Business Checking"
  };

  // New International Bank Details
  const auBankDetails = {
    name: "PriyaRang Chess Academy",
    bank: "BC Payments",
    acc: "047560542",
    bsb: "252000",
    address: "Level 11/10 Carrington St, Sydney NSW 2000, Australia",
    type: "Business Checking"
  };

  const deBankDetails = {
    name: "PriyaRang Chess Academy",
    bank: "Banking Circle",
    acc: "DE91202208000047560542",
    swift: "SXPYDEHH",
    address: "Banking Circle S.A. German Branch, Maximilianstraße 54, 80538 München",
    type: "Business Checking"
  };

  const caBankDetails = {
    name: "PriyaRang Chess Academy",
    bank: "Digital Commerce Bank",
    acc: "951927474",
    routing: "035210009",
    institution: "352",
    transit: "10009",
    address: "736 Meridian Road N.E, Calgary, Alberta, CA",
    type: "Business Checking"
  };

  const ukBankDetails = {
    name: "PriyaRang Chess Academy",
    bank: "Banking Circle",
    acc: "47560542",
    sortCode: "608382",
    address: "68 King William Street, London, EC4N 7HR, United Kingdom",
    type: "Business Checking"
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Background Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#3b82f610_0%,transparent_50%)]"></div>

      <div className="max-w-5xl mx-auto px-6 py-12 relative">
        {/* GST COMPLIANCE BANNER */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 mb-10 text-center text-amber-400 text-sm">
          Domestic Notice: 18% GST is applicable on all domestic UPI transactions.
        </div>

        {/* HEADER */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[2px]">Secure Payment Portal</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tighter mb-3">Payment Portal</h1>
          <p className="text-zinc-400 text-xl">Choose Your Payment Method</p>
        </div>

        {/* PAYMENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 1. UPI TRANSFER (India) */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
                <QrCode className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">UPI Transfer</h3>
                <p className="text-emerald-400 text-sm">India Local Payments</p>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-2xl p-6 mb-8">
              <div className="text-sm text-zinc-400 mb-2">UPI ID</div>
              <div className="flex items-center justify-between bg-black rounded-xl px-5 py-4">
                <code className="text-lg font-mono">9900514272.eazypay@icici</code>
                <button
                  onClick={() => copyToClipboard("9900514272.eazypay@icici", "upi")}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {copiedField === 'upi' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-xs text-amber-400 mb-6 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Tax: Standard 18% GST Applied
            </div>

            <button
              onClick={() => setIsQrOpen(true)}
              className="w-full bg-emerald-600 hover:bg-emerald-500 transition-colors text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
            >
              <QrCode className="w-5 h-5" />
              Scan QR Code
            </button>
          </div>

          {/* 2. ACH TRANSFER (USA) */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                <Landmark className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">ACH Transfer</h3>
                <p className="text-blue-400 text-sm">USA • Preferred</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-zinc-400 mb-1">Beneficiary Name</div>
                <div className="font-medium">{usBankDetails.name}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Number</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono tracking-wider">{usBankDetails.acc}</span>
                  <button
                    onClick={() => copyToClipboard(usBankDetails.acc, 'acc')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'acc' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Routing (ACH)</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{usBankDetails.routing}</span>
                  <button
                    onClick={() => copyToClipboard(usBankDetails.routing, 'route')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'route' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-sm">
                <div>Bank: <span className="font-medium">{usBankDetails.bank}</span></div>
                <div className="text-zinc-400 text-xs mt-1">{usBankDetails.address}</div>
                <div className="text-zinc-400 text-xs mt-0.5">{usBankDetails.type}</div>
              </div>
            </div>
          </div>

          {/* 3. AUSTRALIA BANK TRANSFER */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Bank Transfer</h3>
                <p className="text-rose-400 text-sm">Australia</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Name</div>
                <div className="font-medium">{auBankDetails.name}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Bank</div>
                <div className="font-medium">{auBankDetails.bank}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Number</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{auBankDetails.acc}</span>
                  <button
                    onClick={() => copyToClipboard(auBankDetails.acc, 'au-acc')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'au-acc' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">BSB Code</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{auBankDetails.bsb}</span>
                  <button
                    onClick={() => copyToClipboard(auBankDetails.bsb, 'au-bsb')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'au-bsb' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-zinc-400">
                {auBankDetails.address}<br />
                {auBankDetails.type}
              </div>
            </div>
          </div>

          {/* 4. GERMANY BANK TRANSFER */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Bank Transfer</h3>
                <p className="text-amber-400 text-sm">Germany (EUR)</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Name</div>
                <div className="font-medium">{deBankDetails.name}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Bank</div>
                <div className="font-medium">{deBankDetails.bank}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">IBAN</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono text-sm break-all">{deBankDetails.acc}</span>
                  <button
                    onClick={() => copyToClipboard(deBankDetails.acc, 'de-acc')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'de-acc' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">SWIFT / BIC</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{deBankDetails.swift}</span>
                  <button
                    onClick={() => copyToClipboard(deBankDetails.swift, 'de-swift')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'de-swift' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-zinc-400">
                {deBankDetails.address}
              </div>
            </div>
          </div>

          {/* 5. CANADA BANK TRANSFER */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-sky-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Bank Transfer</h3>
                <p className="text-sky-400 text-sm">Canada</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Name</div>
                <div className="font-medium">{caBankDetails.name}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Bank</div>
                <div className="font-medium">{caBankDetails.bank}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Number</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{caBankDetails.acc}</span>
                  <button
                    onClick={() => copyToClipboard(caBankDetails.acc, 'ca-acc')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'ca-acc' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Routing</div>
                  <div className="font-mono bg-zinc-950 rounded-xl px-4 py-3 text-sm">{caBankDetails.routing}</div>
                </div>
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Institution</div>
                  <div className="font-mono bg-zinc-950 rounded-xl px-4 py-3 text-sm">{caBankDetails.institution}</div>
                </div>
              </div>

              <div className="pt-2 text-xs text-zinc-400">
                Transit: {caBankDetails.transit}<br />
                {caBankDetails.address}
              </div>
            </div>
          </div>

          {/* 6. UK BANK TRANSFER */}
          <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Bank Transfer</h3>
                <p className="text-violet-400 text-sm">United Kingdom</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Name</div>
                <div className="font-medium">{ukBankDetails.name}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Bank</div>
                <div className="font-medium">{ukBankDetails.bank}</div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Account Number</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{ukBankDetails.acc}</span>
                  <button
                    onClick={() => copyToClipboard(ukBankDetails.acc, 'uk-acc')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'uk-acc' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-sm text-zinc-400 mb-1">Sort Code</div>
                <div className="flex items-center justify-between bg-zinc-950 rounded-2xl px-5 py-4">
                  <span className="font-mono">{ukBankDetails.sortCode}</span>
                  <button
                    onClick={() => copyToClipboard(ukBankDetails.sortCode, 'uk-sort')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {copiedField === 'uk-sort' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-zinc-400">
                {ukBankDetails.address}
              </div>
            </div>
          </div>

          {/* 7. PAYPAL */}
          <div className="lg:col-span-2 bg-gradient-to-br from-purple-900/30 to-zinc-900 border border-purple-500/20 rounded-3xl p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">PayPal</h3>
                    <p className="text-purple-400">Foreign Currencies Only</p>
                  </div>
                </div>
                <p className="text-zinc-400 mb-6">
                  Supported currencies: USD • EUR • CAD • GBP • AUD<br />
                  via Credit Card or PayPal Wallet
                </p>
                <a
                  href="https://paypal.com"
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 transition-colors px-8 py-3.5 rounded-2xl font-semibold"
                >
                  Pay with PayPal <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              <div className="hidden md:block text-8xl opacity-10">💸</div>
            </div>
          </div>
        </div>

        {/* FOOTER SAFETY */}
        <div className="mt-16 text-center text-zinc-500 text-sm flex items-center justify-center gap-6">
          <div>SSL Secured</div>
          <div>•</div>
          <div>Encrypted Transactions</div>
          <div>•</div>
          <div>Protected by Priyarang Chess Academy</div>
        </div>
      </div>

      {/* QR MODAL */}
      <AnimatePresence>
        {isQrOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div
              onClick={() => setIsQrOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            
            <div className="relative bg-zinc-900 rounded-3xl p-10 max-w-md w-full text-center">
              <button
                onClick={() => setIsQrOpen(false)}
                className="absolute top-6 right-6 p-3 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-semibold mb-2">Scan to Pay</h3>
              <p className="text-zinc-400 mb-8">Priyarang Chess Academy</p>

              {/* Placeholder for QR Code - replace with actual QR image */}
              <div className="bg-white p-8 rounded-2xl mx-auto w-64 h-64 flex items-center justify-center mb-8">
                <div className="text-black text-center">
                  <QrCode className="w-32 h-32 mx-auto mb-4" />
                  <p className="text-xs">QR Code for UPI</p>
                </div>
              </div>

              <div className="text-xs text-amber-400">
                Domestic Compliance:<br />
                Total amount will include 18% GST
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentLinksPage;
