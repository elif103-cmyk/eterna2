export interface ChildProfile {
  age: string;
  gender?: string;
  mood: 'mutlu' | 'kaygılı' | 'öfkeli' | 'kararsız' | 'üzgün' | 'bilinmiyor' | '';
  context?: string;
}

export interface AnalysisResult {
  id: string;
  date: string;
  imageUrl: string;
  profile: ChildProfile;
  summary: string; // Genel özet
  fullReport: {
    emotionalAssessment: string; // Genel Duygusal Değerlendirme
    colorAnalysis: string; // Renk Kullanımının Yorumu
    lineDynamics: string; // Çizgi Baskısı ve Çizim Dinamikleri
    symbolism: string; // Figürler, Semboller ve Nesnelerin Anlamı
    spatialAnalysis: string; // Alan & Mekân Kullanımı
    developmentalFit: string; // Gelişimsel Uygunluk
    scientificBasis: string; // Bilimsel Yaklaşımlara Dayalı Açıklamalar
    parentAdvice: string; // Ebeveyn Dostu Sonuç & Öneriler
  };
}

export interface StoredAnalysis extends AnalysisResult {
  timestamp: number;
}
