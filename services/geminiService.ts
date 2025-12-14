import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChildProfile, AnalysisResult } from '../types';

// NOTE: In a real production app, this key should be proxied through a backend.
// For this demo, we assume the environment variable is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove Data-URL declaration (e.g. data:image/png;base64,)
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeDrawing = async (file: File, profile: ChildProfile): Promise<AnalysisResult> => {
  try {
    const base64Data = await fileToBase64(file);
    
    const prompt = `
      Sen uzman bir çocuk psikoloğu ve sanat terapisti personasına sahip bir yapay zekasın.
      Aşağıdaki resmi ve çocuk hakkındaki bilgileri kullanarak derinlemesine, bilimsel temelli bir analiz yap.

      ÇOCUK PROFİLİ:
      - Yaş: ${profile.age}
      - Cinsiyet: ${profile.gender || 'Belirtilmedi'}
      - Ruh Hali: ${profile.mood}
      - Ek Bağlam: ${profile.context || 'Yok'}

      ANALİZ KURALLARI:
      1. KESİNLİKLE TIBBİ TEŞHİS KOYMA. (Depresyon, OKB, vb. deme). "Olası işaretler", "Gözlemlenen örüntüler" dilini kullan.
      2. Bilimsel Referanslar: Goodenough–Harris (DAP), Machover, House-Tree-Person (HTP), Renk psikolojisi ve çizgi baskısı literatürünü temel al.
      3. Çizime ÖZGÜ ol. Resimde ne görüyorsan (renkler, nesneler, boşluklar) onu yorumla. Genel geçer cümleler kurma.
      4. Çocuğun yaşına göre gelişimsel uygunluğunu değerlendir.
      5. Verilen "Ek Bağlam" bilgisini (varsa) çizimdeki sembollerle ilişkilendir.

      Aşağıdaki JSON formatında çıktı ver (Sadece JSON):
      {
        "summary": "Kısa bir özet cümlesi (maksimum 20 kelime).",
        "fullReport": {
          "emotionalAssessment": "Genel Duygusal Değerlendirme paragrafı...",
          "colorAnalysis": "Renk Kullanımının Yorumu...",
          "lineDynamics": "Çizgi Baskısı ve Çizim Dinamikleri...",
          "symbolism": "Figürler, Semboller ve Nesnelerin Anlamı...",
          "spatialAnalysis": "Alan & Mekân Kullanımı...",
          "developmentalFit": "Gelişimsel Uygunluk (yaşa göre)...",
          "scientificBasis": "Bilimsel Yaklaşımlara Dayalı Açıklamalar...",
          "parentAdvice": "Ebeveyn Dostu Sonuç & Öneriler..."
        }
      }
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: file.type, data: base64Data } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("AI yanıtı boş.");

    const jsonResponse = JSON.parse(text);

    return {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      imageUrl: URL.createObjectURL(file), // For local display
      profile,
      summary: jsonResponse.summary,
      fullReport: jsonResponse.fullReport
    };

  } catch (error) {
    console.error("Analysis Error:", error);
    throw new Error("Analiz sırasında bir hata oluştu. Lütfen tekrar deneyiniz.");
  }
};
