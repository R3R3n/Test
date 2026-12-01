# Wheel of Names - Forced Winner

Script ini digunakan untuk memaksa roda berhenti di urutan pemenang yang sudah ditentukan.

## 🚀 Cara Penggunaan di Console (DevTools)

1. Buka situs Wheel of Names.
2. Buka DevTools (Inspect Element) -> tab **Console**.
3. Copy kode di bawah ini, lalu Paste ke Console dan tekan **Enter**.
4. Tunggu sampai muncul pesan `✅ File berhasil dimuat`.
5. Sentuh roda Anda untuk mulai memutar.

### Loader Script (Copy-Paste ke Console)

```javascript
(async () => {
  // GANTI URL DI BAWAH INI DENGAN URL RAW DARI FILE JS ANDA
  const urlGitHub = 'https://raw.githubusercontent.com/R3R3n/Test/main/EditWheelPage-v445.js';

  try {
    console.log('⏳ Sedang mengunduh file dari GitHub...');
    
    // 1. Ambil file dari GitHub
    const response = await fetch(urlGitHub);
    if (!response.ok) throw new Error('Gagal mengunduh file dari GitHub. Cek URL atau koneksi.');
    
    let code = await response.text();
    
    // 2. Bersihkan kode (ES Module tidak bisa jalan langsung di Console)
    code = code.replace(/export\s*\{.*\};?/g, '');
    code = code.replace(/import\s*.*?from\s*['"].*?['"];?/g, '');
    
    // 3. Eksekusi kode ke dalam memori browser
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.textContent = `(function(){ ${code} })();`;
    document.body.appendChild(script);
    
    console.log('✅ File berhasil dimuat! Silakan sentuh roda Anda untuk mulai.');
  } catch (e) {
    console.error('❌ Gagal memuat file:', e);
  }
})();
