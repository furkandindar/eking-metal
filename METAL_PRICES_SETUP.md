# Metal Fiyatları - Kurulum Rehberi

Bu proje metalpriceapi.com API'sini kullanarak anlık altın, gümüş ve çinko fiyatlarını göstermektedir.

## Kurulum Adımları

### 1. API Key Alın

1. https://metalpriceapi.com/ adresine gidin
2. Sağ üst köşedeki "Sign Up" butonuna tıklayın
3. E-posta adresinizi girin ve kayıt formunu doldurun
   - **Kredi kartı gerekmez!** Ücretsiz tier kullanabilirsiniz
4. E-posta onayını yapın
5. Dashboard'a giriş yapın
6. API key'inizi kopyalayın

### 2. Environment Variable'ı Ayarlayın

`.env.local` dosyasını proje kökünde oluşturun:

```bash
cp .env.local.example .env.local
```

Dosyayı açın ve `your_api_key_here` yerine aldığınız API key'i yapıştırın:

```
METAL_PRICE_API_KEY=your_actual_api_key_here
```

### 3. Projeyi Çalıştırın

```bash
npm install
npm run dev
```

Tarayıcınızda http://localhost:3000 adresine gidin.

## Özellikler

- ✅ Anlık altın (XAU) fiyatı
- ✅ Anlık gümüş (XAG) fiyatı
- ✅ Anlık çinko (ZNC) fiyatı
- ✅ Her 60 saniyede otomatik güncelleme
- ✅ Türkçe arayüz
- ✅ Responsive tasarım

## API Endpoints

### GET /api/metals

Tüm metal fiyatlarını döndürür.

**Response:**
```json
{
  "success": true,
  "timestamp": 1634567890,
  "base": "USD",
  "rates": {
    "gold": 1800.50,
    "silver": 24.30,
    "zinc": 0.35
  }
}
```

## Fiyatlandırma

MetalpriceAPI ücretsiz tier:
- Ayda 100 istek
- Tüm metal fiyatlarına erişim
- Hiçbir kredi kartı gerekmez

Daha fazla istek için premium planlar mevcuttur.

## Sorun Giderme

### "API key not configured" hatası

- `.env.local` dosyasının proje kökünde olduğundan emin olun
- `METAL_PRICE_API_KEY` değişkeninin doğru API key'i içerdiğini kontrol edin
- Sunucuyu yeniden başlatın: `npm run dev`

### Fiyatlar güncellenmiyorsa

- API key'in geçerli olduğundan emin olun
- Aylık istek limitini aşmadığınızı kontrol edin
- Tarayıcı konsolunda hataları kontrol edin (F12)

## Kaynaklar

- [MetalpriceAPI Documentation](https://metalpriceapi.com/documentation)
- [MetalpriceAPI Pricing](https://metalpriceapi.com/pricing)
- [Next.js Documentation](https://nextjs.org/docs)

