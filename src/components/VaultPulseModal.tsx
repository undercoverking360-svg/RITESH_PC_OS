import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';
import {
  X,
  Download,
  Share2,
  ExternalLink,
  Copy,
  Check,
  Smartphone,
  HardDrive,
  ShieldCheck,
  Zap,
  Wifi,
  Radio,
  Sparkles,
  QrCode,
  Terminal,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';

interface VaultPulseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VaultPulseModal: React.FC<VaultPulseModalProps> = ({ isOpen, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'download' | 'specs' | 'waydroid'>('download');

  const apkDownloadUrl = 'https://github.com/undercoverking360-svg/share-dbms/releases/download/v1.0.0/VaultPulse.apk';
  const webHubUrl = 'https://share.welcomeriteshguru.in';

  useEffect(() => {
    if (isOpen) {
      QRCode.toDataURL(apkDownloadUrl, {
        width: 180,
        margin: 1,
        color: {
          dark: '#00f0ff',
          light: '#080c14'
        }
      }).then((url) => {
        setQrCodeDataUrl(url);
      }).catch((err) => {
        console.error('QR code generation error:', err);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(apkDownloadUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCommand = () => {
    navigator.clipboard.writeText('ritesh-apk-runner VaultPulse.apk');
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const handleDownloadClick = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#00f0ff', '#3b82f6', '#10b981']
    });
  };

  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl rounded-3xl bg-[#080c14] border border-cyan-500/40 p-4 sm:p-6 md:p-8 text-white shadow-[0_0_80px_rgba(0,240,255,0.25)] space-y-6 my-auto max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 border border-slate-700 hover:border-cyan-400 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            Official Ecosystem Companion • Release v1.0.0
          </div>
          <h2 className="font-cyber font-black text-2xl sm:text-3xl text-white tracking-wide flex items-center gap-3">
            <span>VaultPulse Ecosystem Matrix</span>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-300">
              Live &amp; Verified
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-mono">
            High-speed encrypted P2P and Local Wi-Fi sharing suite built specifically for RITESH PC OS &amp; Android.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-slate-800 pb-2 text-xs font-mono">
          <button
            onClick={() => setActiveTab('download')}
            className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'download'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4 text-cyan-400" />
            <span>Mobile APK &amp; Web Hub</span>
          </button>
          <button
            onClick={() => setActiveTab('waydroid')}
            className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'waydroid'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>RITESH PC OS Integration</span>
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'specs'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Tech Architecture</span>
          </button>
        </div>

        {/* Tab 1: APK & Web Download Hub */}
        {activeTab === 'download' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Official Android APK */}
              <div className="p-5 rounded-2xl bg-[#0c1424] border border-cyan-500/40 shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/50 text-[10px] font-mono font-bold text-cyan-300 flex items-center gap-1">
                      <Smartphone className="w-3 h-3 text-cyan-400" /> ANDROID APK
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">9.5 MB • Signed v2/v3</span>
                  </div>

                  <div>
                    <h3 className="font-cyber font-bold text-lg text-white">VaultPulse for Android</h3>
                    <p className="text-xs text-slate-300 font-mono mt-1">
                      Install on any Android smartphone, tablet, or Waydroid container. Directly pairs with Ritesh PC OS without cloud data charges.
                    </p>
                  </div>

                  {/* QR Code preview */}
                  <div className="flex items-center gap-4 p-3 rounded-xl bg-black/60 border border-slate-800">
                    {qrCodeDataUrl ? (
                      <img
                        src={qrCodeDataUrl}
                        alt="VaultPulse APK QR Code"
                        className="w-24 h-24 rounded-lg border border-cyan-500/30 p-1 bg-[#080c14] shrink-0"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-lg bg-slate-900 animate-pulse shrink-0 flex items-center justify-center">
                        <QrCode className="w-8 h-8 text-cyan-400" />
                      </div>
                    )}
                    <div className="text-xs font-mono space-y-1">
                      <div className="text-cyan-300 font-bold flex items-center gap-1">
                        <QrCode className="w-3.5 h-3.5 text-cyan-400" /> Scan with Phone
                      </div>
                      <div className="text-[11px] text-slate-400 leading-snug">
                        Point phone camera to instantly download VaultPulse APK on your mobile.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href={apkDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-cyber font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>Download VaultPulse APK (9.5 MB)</span>
                  </a>

                  <button
                    onClick={handleCopyLink}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-300 font-mono text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Direct Link Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copy Direct Download Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Card 2: Cloud Web Sharing Hub */}
              <div className="p-5 rounded-2xl bg-[#0c1424] border border-cyan-500/40 shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-950/80 border border-blue-500/50 text-[10px] font-mono font-bold text-blue-300 flex items-center gap-1">
                      <Share2 className="w-3 h-3 text-blue-400" /> CLOUD &amp; BROWSER
                    </span>
                    <span className="text-xs font-mono text-cyan-400 font-bold">Zero Install Required</span>
                  </div>

                  <div>
                    <h3 className="font-cyber font-bold text-lg text-white">VaultPulse Web Portal</h3>
                    <p className="text-xs text-slate-300 font-mono mt-1">
                      Accessible from any device on Chrome, Brave, Safari, or Firefox. Share files between devices without installing any software.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/60 border border-slate-800 font-mono text-xs space-y-2">
                    <div className="text-slate-400 text-[11px]">Live Global Endpoint:</div>
                    <div className="text-cyan-300 font-bold truncate">https://share.welcomeriteshguru.in</div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Direct WebRTC TLS &amp; AES-GCM Encrypted Transfer</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300">
                      ⚡ <span className="text-white font-bold">100+ MB/s</span> LAN
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300">
                      ♾️ <span className="text-white font-bold">Unlimited</span> Size
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href={webHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-cyber font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all cursor-pointer"
                  >
                    <span>Launch Web Portal</span>
                    <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                  </a>

                  <div className="text-center font-mono text-[10px] text-slate-500 py-1">
                    Automatic local network fallback when on same Wi-Fi
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <Wifi className="w-4 h-4 text-cyan-400" /> Offline Wi-Fi P2P
                </div>
                <div className="text-[11px] text-slate-400">
                  Transfers fly directly over local Wi-Fi router without consuming any mobile data quota.
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <HardDrive className="w-4 h-4 text-cyan-400" /> Giant File Transfer
                </div>
                <div className="text-[11px] text-slate-400">
                  Easily send 5GB - 50GB ISO files, full 4K movies, ROMs, or large codebases in minutes.
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" /> Zero Cloud Retention
                </div>
                <div className="text-[11px] text-slate-400">
                  Files stream directly device-to-device. Zero copies remain on cloud servers.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Ritesh PC OS & Waydroid Integration */}
        {activeTab === 'waydroid' && (
          <div className="space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0a1120] border border-cyan-500/30 space-y-3 font-mono text-xs">
              <h3 className="font-cyber font-bold text-base text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Running VaultPulse inside RITESH PC OS</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-xs">
                RITESH PC OS contains a built-in Android Subsystem (Waydroid) and the universal APK runner <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">ritesh-apk-runner</code>. You can run VaultPulse directly as a native desktop window!
              </p>

              <div className="p-3.5 rounded-xl bg-black/80 border border-cyan-500/30 space-y-2">
                <div className="text-slate-400 flex items-center justify-between">
                  <span>1-Command Native APK Launch:</span>
                  <button
                    onClick={handleCopyCommand}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Copy command"
                  >
                    {copiedCommand ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="text-cyan-300 font-bold text-[11px] bg-slate-950 p-2 rounded border border-slate-900">
                  ritesh-apk-runner VaultPulse.apk
                </pre>
              </div>

              <div className="space-y-2 pt-2">
                <div className="text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                  Step-by-Step Instructions:
                </div>
                <div className="space-y-1.5 text-slate-300 text-[11px]">
                  <div className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">1.</span>
                    <span>Download <code className="text-cyan-300">VaultPulse.apk</code> directly to your Ritesh PC OS desktop or downloads folder.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">2.</span>
                    <span>Double-click the APK icon or open terminal and type <code className="text-cyan-300">ritesh-apk-runner VaultPulse.apk</code>.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">3.</span>
                    <span>VaultPulse will instantly launch with GPU acceleration inside your Ritesh PC OS desktop!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Technical Specs */}
        {activeTab === 'specs' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-4 rounded-xl bg-[#0c1424] border border-cyan-500/20 space-y-2">
                <div className="text-cyan-400 font-bold uppercase tracking-wider">Package Specification:</div>
                <ul className="space-y-1 text-slate-300 text-[11px]">
                  <li>• <strong className="text-white">App Package:</strong> in.welcomeriteshguru.vaultpulse</li>
                  <li>• <strong className="text-white">Release Tag:</strong> v1.0.0 Stable</li>
                  <li>• <strong className="text-white">Binary Size:</strong> 9.5 MB (Optimized Release)</li>
                  <li>• <strong className="text-white">Signatures:</strong> APK Signature Scheme v2 &amp; v3</li>
                  <li>• <strong className="text-white">Target SDK:</strong> Android 14 (API 34)</li>
                  <li>• <strong className="text-white">Min SDK:</strong> Android 8.0 (API 26)</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#0c1424] border border-cyan-500/20 space-y-2">
                <div className="text-cyan-400 font-bold uppercase tracking-wider">Network &amp; Security Protocols:</div>
                <ul className="space-y-1 text-slate-300 text-[11px]">
                  <li>• <strong className="text-white">Local Transport:</strong> WebSockets + LAN Broadcast</li>
                  <li>• <strong className="text-white">Cloud Transport:</strong> HTTPS / WSS WebRTC DataChannel</li>
                  <li>• <strong className="text-white">Encryption:</strong> AES-256-GCM End-to-End</li>
                  <li>• <strong className="text-white">Candidate Fallback:</strong> share.welcomeriteshguru.in</li>
                  <li>• <strong className="text-white">Cleartext Traffic:</strong> Enabled for local LAN subnet</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Footer info bar */}
        <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Designed for RITESH PC OS &amp; Mobile Super Connectivity</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs transition-colors cursor-pointer"
          >
            Close Matrix
          </button>
        </div>
      </motion.div>
    </div>
  );
};
