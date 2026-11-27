import React, { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { assetUrl } from '../utils/assetUrl';

interface PWAInstallButtonProps {
  variant?: 'row' | 'header';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'row',
}) => {
  const { isInstallable, isInstalled, isIOS, isFirefox, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  // Only show guided modal button when native prompt isn't available on iOS / Firefox / other browsers
  const handlePress = () => {
    if (isInstallable) {
      void install();
    } else {
      setShowGuide(true);
    }
  };

  const buttonMarkup =
    variant === 'header' ? (
      <button
        type="button"
        onClick={handlePress}
        title="Install as web app"
        className="min-h-[40px] px-2.5 flex items-center gap-1.5 text-[13px] font-normal text-white/95 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4" />
        <span>Install</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={handlePress}
        className="w-full flex items-center justify-between min-h-[52px] px-4 bg-[#eaf2fb] hover:bg-[#dcebfa] text-[#0a5ca8] border-b border-[#d4d4d4] text-left transition-colors cursor-pointer"
      >
        <span className="text-[15px] font-medium">Install App to Device</span>
        <Download className="w-4 h-4 shrink-0 text-[#0a74d4]" />
      </button>
    );

  return (
    <>
      {buttonMarkup}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-sm bg-white border border-[#c8c8c8] shadow-lg text-[#1f1f1f]">
            <div className="flex items-center justify-between px-4 py-3 bg-[#0a74d4] text-white">
              <div className="flex items-center gap-2.5">
                <img
                  src={assetUrl('pwa-192x192.png')}
                  alt="Bend Calculator app icon"
                  className="w-6 h-6 shrink-0"
                />
                <h3 id="pwa-install-title" className="text-[16px] font-medium">
                  Install Bend Calculator
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center hover:bg-white/10 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 text-[14px] leading-relaxed text-[#2b2b2b] space-y-2.5">
              {isIOS ? (
                <>
                  <p>To install this app on iPhone or iPad:</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>
                      Open this URL in <strong>Safari</strong> (not an in-app
                      viewer).
                    </li>
                    <li>
                      Tap the <strong>Share</strong> icon in Safari&apos;s
                      toolbar.
                    </li>
                    <li>
                      Tap <strong>Add to Home Screen</strong>.
                    </li>
                  </ol>
                </>
              ) : isFirefox ? (
                <>
                  <p>To install as a standalone app in Firefox:</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>
                      Tap the <strong>⋮</strong> menu button in Firefox.
                    </li>
                    <li>
                      Choose <strong>Install</strong> (or{' '}
                      <strong>Add app to Home screen</strong>).
                    </li>
                  </ol>
                  <p className="text-[12px] text-[#555555]">
                    Note: Open the direct app URL in its own browser tab (not
                    inside an AI Studio preview frame) so the browser registers
                    the app manifest.
                  </p>
                </>
              ) : (
                <>
                  <p>To install as a standalone app:</p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>
                      Make sure the app is opened directly in its own browser
                      tab (not inside an iframe).
                    </li>
                    <li>
                      Open your browser&apos;s menu (<strong>⋮</strong>) and tap{' '}
                      <strong>Install app</strong> or{' '}
                      <strong>Add to Home screen</strong>.
                    </li>
                  </ol>
                </>
              )}
            </div>

            <div className="px-4 py-3 bg-[#f5f5f5] border-t border-[#d4d4d4] flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 text-[14px] font-medium bg-[#0a74d4] text-white hover:bg-[#0863b8] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 bg-[#1f1f1f] text-white px-3 py-2 text-[12px] font-medium shadow-md"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#93c5fd]" />
      <span>Offline Mode — Cached app ready</span>
    </div>
  );
};
