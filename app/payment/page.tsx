"use client";
import React, { useState } from 'react'; 
import { motion, AnimatePresence } from 'framer-motion'; 
import { ArrowUpRight, CreditCard, Zap, ShieldCheck, QrCode, Landmark, Copy, CheckCircle2, X, Globe, User, Info } from 'lucide-react';

const PaymentLinksPage: React.FC = () => { 
  const [copiedField, setCopiedField] = useState(null); 
  const [isQrOpen, setIsQrOpen] = useState(false);

  const copyToClipboard = (text: string, field: string) => { 
    navigator.clipboard.writeText(text); 
    setCopiedField(field); 
    setTimeout(() => setCopiedField(null), 2000); 
  };

  const bankDetails = { 
    name: "PRIYARANG CHESS ACADEMY", 
    acc: "20000045902265", 
    routing: "028000024", 
    bank: "JPMorgan Chase & Co.", 
    address: "383 Madison Ave, New York, NY 10179, USA", 
    type: "Business Checking" 
  };

  // New Bank Details
  const auBank = {
    name: "PriyaRang Chess Academy",
    bank: "BC Payments",
    acc: "047560542",
    bsb: "252000",
    address: "Level 11/10 Carrington St, Sydney NSW 2000, Australia",
    type: "Business Checking"
  };

  const deBank = {
    name: "PriyaRang Chess Academy",
    bank: "Banking Circle",
    acc: "DE91202208000047560542",
    swift: "SXPYDEHH",
    address: "Banking Circle S.A. German Branch, Maximilianstraße 54, 80538 München",
    type: "Business Checking"
  };

  const caBank = {
    name: "PriyaRang Chess Academy",
    bank: "Digital Commerce Bank",
    acc: "951927474",
    routing: "035210009",
    institution: "352",
    transit: "10009",
    address: "736 Meridian Road N.E, Calgary, Alberta, CA",
    type: "Business Checking"
  };

  const ukBank = {
    name: "PriyaRang Chess Academy",
    bank: "Banking Circle",
    acc: "47560542",
    sortCode: "608382",
    address: "68 King William Street, London, EC4N 7HR, United Kingdom",
    type: "Business Checking"
  };

  return (
    <>
      {/* Background Accents */}

      {/* --- GST COMPLIANCE BANNER --- */}
      Domestic Notice: 18% GST is applicable on all domestic UPI transactions.

      {/* HEADER */}
      Payment Portal

      Choose Your
      Payment Method

      {/* PAYMENT GRID */}

        {/* 1. UPI TRANSFER (India) */}
        UPI Transfer
        India Local Payments

        {/* Specific GST Note inside Card */}
        Tax: Standard 18% GST Applied

        Pay via UPI ID
        9900514272.eazypay@icici 
        <button onClick={() => copyToClipboard("9900514272.eazypay@icici", "upi")}>
          {copiedField === 'upi' ? <CheckCircle2 /> : <Copy />}
        </button>

        <button onClick={() => setIsQrOpen(true)} className="w-full mt-8 bg-slate-900 text-white py-4 rounded-xl font-[1000] uppercase italic text-sm tracking-widest flex items-center justify-center gap-2 shadow-xl hover:bg-black transition-colors">
          Scan QR Code
        </button>

        {/* 2. ACH TRANSFER (USA / Preferred) */}
        ACH Transfer
        Direct Bank (USD)

        Beneficiary Name
        {bankDetails.name}

        Account Number
        {bankDetails.acc}
        <button onClick={() => copyToClipboard(bankDetails.acc, 'acc')} className="p-2 hover:bg-white rounded-lg transition-colors">
          {copiedField === 'acc' ? <CheckCircle2 /> : <Copy />}
        </button>

        Routing (ACH)
        {bankDetails.routing}
        <button onClick={() => copyToClipboard(bankDetails.routing, 'route')} className="p-2 hover:bg-white rounded-lg transition-colors">
          {copiedField === 'route' ? <CheckCircle2 /> : <Copy />}
        </button>

        Bank: {bankDetails.bank}
        {bankDetails.address}
        {bankDetails.type}

        {/* === NEW 4 BANK OPTIONS ADDED BELOW === */}

        {/* Australia Bank Transfer */}
        Bank Transfer (Australia)
        <div>Bank: {auBank.bank}</div>
        <div>Account Name: {auBank.name}</div>
        <div>Account Number: {auBank.acc}</div>
        <button onClick={() => copyToClipboard(auBank.acc, 'au-acc')}>
          {copiedField === 'au-acc' ? <CheckCircle2 /> : <Copy />}
        </button>
        BSB: {auBank.bsb}
        <button onClick={() => copyToClipboard(auBank.bsb, 'au-bsb')}>
          {copiedField === 'au-bsb' ? <CheckCircle2 /> : <Copy />}
        </button>
        {auBank.address}

        {/* Germany Bank Transfer */}
        Bank Transfer (Germany)
        <div>Bank: {deBank.bank}</div>
        <div>Account Name: {deBank.name}</div>
        <div>IBAN: {deBank.acc}</div>
        <button onClick={() => copyToClipboard(deBank.acc, 'de-acc')}>
          {copiedField === 'de-acc' ? <CheckCircle2 /> : <Copy />}
        </button>
        SWIFT: {deBank.swift}
        <button onClick={() => copyToClipboard(deBank.swift, 'de-swift')}>
          {copiedField === 'de-swift' ? <CheckCircle2 /> : <Copy />}
        </button>
        {deBank.address}

        {/* Canada Bank Transfer */}
        Bank Transfer (Canada)
        <div>Bank: {caBank.bank}</div>
        <div>Account Name: {caBank.name}</div>
        <div>Account Number: {caBank.acc}</div>
        <button onClick={() => copyToClipboard(caBank.acc, 'ca-acc')}>
          {copiedField === 'ca-acc' ? <CheckCircle2 /> : <Copy />}
        </button>
        Routing: {caBank.routing}
        Institution: {caBank.institution}
        Transit: {caBank.transit}
        {caBank.address}

        {/* UK Bank Transfer */}
        Bank Transfer (United Kingdom)
        <div>Bank: {ukBank.bank}</div>
        <div>Account Name: {ukBank.name}</div>
        <div>Account Number: {ukBank.acc}</div>
        <button onClick={() => copyToClipboard(ukBank.acc, 'uk-acc')}>
          {copiedField === 'uk-acc' ? <CheckCircle2 /> : <Copy />}
        </button>
        Sort Code: {ukBank.sortCode}
        <button onClick={() => copyToClipboard(ukBank.sortCode, 'uk-sort')}>
          {copiedField === 'uk-sort' ? <CheckCircle2 /> : <Copy />}
        </button>
        {ukBank.address}

        {/* 3. PAYPAL (Foreign Currencies) */}
        PayPal
        Foreign Currencies Only
        Supported
        USD • EUR • CAD • GBP • AUD
        via Credit Card or PayPal Wallet
        Pay with PayPal

        {/* FOOTER SAFETY */}
        SSL Secured • Encrypted Transactions

      {/* QR MODAL */} 
      {isQrOpen && (
        <>
          <div onClick={() => setIsQrOpen(false)} className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm" />
          <div onClick={() => setIsQrOpen(false)} className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
            <X />
          </div>
          Scan to Pay
          Priyarang Chess Academy
          Domestic Compliance:
          Total amount will include 18% GST
        </>
      )}
    </>
  ); 
};

export default PaymentLinksPage;
