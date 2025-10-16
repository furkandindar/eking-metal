'use client';

import { useEffect, useState } from 'react';

interface MetalPrices {
  success: boolean;
  timestamp: number;
  base: string;
  rates: {
    gold: number | null;
    silver: number | null;
  };
}

export default function Home() {
  const [prices, setPrices] = useState<MetalPrices | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/metals');

        if (!response.ok) {
          throw new Error('Failed to fetch metal prices');
        }

        const data = await response.json();
        setPrices(data);
        setLastUpdate(new Date());
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setPrices(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();

    // Her 30 saniyede bir fiyatları güncelle
    const interval = setInterval(fetchPrices, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8 p-3 sm:p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-lg text-center">
          <p className="text-sm sm:text-base text-purple-200 font-semibold">
            <span className="text-pink-300">SEN NE ANLARSIN LAN KOFIK 🚀</span>
            
          </p>
          
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 text-center">
          Metal Fiyatları
        </h1>
        <p className="text-sm sm:text-base text-slate-300 text-center mb-4 sm:mb-6">
          Anlık Altın ve Gümüş Fiyatları (USD)
        </p>

        <div className="mb-6 sm:mb-8 p-3 sm:p-4 bg-blue-500/10 border border-blue-400/30 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-200">
            <span className="font-semibold">💎 Ücretsiz Sürüm:</span> Altın (XAU) ve Gümüş (XAG)
          </p>
          <p className="text-xs sm:text-sm text-blue-200 mt-2">
            <span className="font-semibold">🔒 Ücretli Sürümde:</span> Çinko (ZNC), Bakır (XCU), Paladyum (XPD), Platin (XPT) ve daha fazlası
          </p>
          <p className="text-xs text-blue-300 mt-2">
            <a href="https://metalpriceapi.com/pricing" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-100">
              Premium planlara göz at →
            </a>
          </p>
        </div>

        {loading && (
          <div className="text-center py-8 sm:py-12">
            <div className="inline-block animate-spin rounded-full h-10 sm:h-12 w-10 sm:w-12 border-b-2 border-white"></div>
            <p className="text-white mt-3 sm:mt-4 text-sm sm:text-base">Fiyatlar yükleniyor...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 sm:p-4 text-red-200 text-sm sm:text-base">
            <p className="font-semibold">Hata:</p>
            <p className="mt-1">{error}</p>
            <p className="text-xs sm:text-sm mt-2">
              Lütfen .env.local dosyasında METAL_PRICE_API_KEY'i ayarladığınızdan emin olun.
            </p>
          </div>
        )}

        {prices && !loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Altın */}
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">Altın</h2>
              <p className="text-yellow-100 text-xs sm:text-sm mb-3 sm:mb-4">XAU</p>
              {prices.rates.gold ? (
                <p className="text-3xl sm:text-4xl font-bold text-white break-words">
                  ${prices.rates.gold.toFixed(2)}
                </p>
              ) : (
                <p className="text-white text-sm sm:text-base">Veri yok</p>
              )}
              <p className="text-yellow-100 text-xs mt-3 sm:mt-4">/ troy ons</p>
            </div>

            {/* Gümüş */}
            <div className="bg-gradient-to-br from-gray-300 to-gray-500 rounded-lg p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">Gümüş</h2>
              <p className="text-gray-100 text-xs sm:text-sm mb-3 sm:mb-4">XAG</p>
              {prices.rates.silver ? (
                <p className="text-3xl sm:text-4xl font-bold text-white break-words">
                  ${prices.rates.silver.toFixed(2)}
                </p>
              ) : (
                <p className="text-white text-sm sm:text-base">Veri yok</p>
              )}
              <p className="text-gray-100 text-xs mt-3 sm:mt-4">/ troy ons</p>
            </div>


          </div>
        )}

        {prices && lastUpdate && (
          <div className="mt-6 sm:mt-8 text-center text-slate-400 text-xs sm:text-sm">
            <p className="break-words">
              Son güncelleme: {lastUpdate.toLocaleString('tr-TR')}
            </p>
            <p className="mt-2">Fiyatlar her 30 saniyede bir güncellenir</p>
          </div>
        )}
      </div>
    </div>
  );
}
