import type { AnalysisResult, HistoryItem } from "./types";

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  id: "a1b2c3",
  contractName: "Wheat Purchase Agreement 2026.pdf",
  analyzedAt: new Date().toISOString(),
  overallRisk: "HIGH",
  riskSummary:
    "This contract contains several clauses that are heavily biased against the farmer. Key concerns include delayed payment terms and one-sided penalty clauses.",
  riskSummaryHi:
    "इस अनुबंध में कई खंड हैं जो किसान के खिलाफ बहुत पक्षपाती हैं। मुख्य चिंताओं में विलंबित भुगतान शर्तें और एकतरफा दंड खंड शामिल हैं।",
  riskSummaryMr:
    "या करारात अनेक कलमा आहेत ज्या शेतकऱ्याच्या विरोधात खूप पक्षपाती आहेत. मुख्य चिंतांमध्ये विलंबित देयक अटी आणि एकतर्फी दंड कलमांचा समावेश आहे.",
  clauses: [
    {
      id: "c1",
      riskLevel: "HIGH",
      riskLabel: "High Risk",
      riskLabelHi: "उच्च जोखिम",
      riskLabelMr: "उच्च धोका",
      explanation:
        "Buyer can delay payment up to 90 days without any penalty.",
      explanationHi: "खरीदार बिना किसी जुर्माने के 90 दिनों तक भुगतान में देरी कर सकता है।",
      explanationMr: "खरेदीदार कोणत्याही दंडाशिवाय 90 दिवसांपर्यंत देयक विलंब करू शकतो.",
      warning:
        "This means you may not receive your money for 3 months after harvest.",
      warningHi: "इसका मतलब है कि आपको फसल के 3 महीने बाद तक पैसे नहीं मिल सकते।",
      warningMr: "याचा अर्थ असा आहे की कापणीनंतर 3 महिन्यांपर्यंत तुम्हाला पैसे मिळणार नाहीत.",
    },
    {
      id: "c2",
      riskLevel: "HIGH",
      riskLabel: "High Risk",
      riskLabelHi: "उच्च जोखिम",
      riskLabelMr: "उच्च धोका",
      explanation:
        "Farmer bears 100% loss if crop fails due to natural disaster.",
      explanationHi: "प्राकृतिक आपदा के कारण फसल खराब होने पर किसान को 100% नुकसान उठाना पड़ता है।",
      explanationMr: "नैसर्गिक आपत्तीमुळे पीक नष्ट झाल्यास शेतकऱ्याला 100% नुकसान सहन करावे लागते.",
      warning: "The buyer has no liability if your crop is destroyed by floods or drought.",
      warningHi: "बाढ़ या सूखे से फसल नष्ट होने पर खरीदार की कोई जिम्मेदारी नहीं है।",
      warningMr: "पूर किंवा दुष्काळाने पीक नष्ट झाल्यास खरेदीदाराची कोणतीही जबाबदारी नाही.",
    },
    {
      id: "c3",
      riskLevel: "MEDIUM",
      riskLabel: "Medium Risk",
      riskLabelHi: "मध्यम जोखिम",
      riskLabelMr: "मध्यम धोका",
      explanation: "Price can be revised by buyer 30 days before harvest.",
      explanationHi: "कटाई से 30 दिन पहले खरीदार द्वारा कीमत संशोधित की जा सकती है।",
      explanationMr: "कापणीच्या 30 दिवस आधी खरेदीदाराकडून किंमत सुधारली जाऊ शकते.",
      warning: "You could receive less money than agreed upon at signing.",
      warningHi: "आपको हस्ताक्षर पर सहमत राशि से कम मिल सकती है।",
      warningMr: "स्वाक्षरी वेळी सहमत झालेल्यापेक्षा कमी पैसे मिळू शकतात.",
    },
    {
      id: "c4",
      riskLevel: "LOW",
      riskLabel: "Low Risk",
      riskLabelHi: "कम जोखिम",
      riskLabelMr: "कमी धोका",
      explanation: "Quality testing must be done at government-certified lab.",
      explanationHi: "गुणवत्ता परीक्षण सरकारी प्रमाणित प्रयोगशाला में होना चाहिए।",
      explanationMr: "गुणवत्ता चाचणी सरकारी प्रमाणित प्रयोगशाळेत केली पाहिजे.",
      warning: "Ensure the lab is accessible in your area before signing.",
      warningHi: "हस्ताक्षर करने से पहले सुनिश्चित करें कि प्रयोगशाला आपके क्षेत्र में सुलभ है।",
      warningMr: "स्वाक्षरी करण्यापूर्वी प्रयोगशाळा तुमच्या परिसरात उपलब्ध आहे का ते तपासा.",
    },
  ],
};

export const MOCK_HISTORY: HistoryItem[] = [
  {
    id: "h1",
    contractName: "Soybean Contract 2025.pdf",
    analyzedAt: "2025-10-12T09:00:00Z",
    riskLevel: "MEDIUM",
  },
  {
    id: "h2",
    contractName: "Cotton Purchase Agreement.pdf",
    analyzedAt: "2025-08-03T11:30:00Z",
    riskLevel: "HIGH",
  },
  {
    id: "h3",
    contractName: "Sugarcane Supply Deal.pdf",
    analyzedAt: "2025-05-20T14:00:00Z",
    riskLevel: "LOW",
  },
];

export const PROCESSING_STEPS = [
  {
    id: "s1",
    label: "Reading document",
    labelHi: "दस्तावेज़ पढ़ा जा रहा है",
    labelMr: "दस्तऐवज वाचत आहे",
  },
  {
    id: "s2",
    label: "Detecting risks",
    labelHi: "जोखिम का पता लगाया जा रहा है",
    labelMr: "धोके शोधत आहे",
  },
  {
    id: "s3",
    label: "Simplifying language",
    labelHi: "भाषा को सरल बनाया जा रहा है",
    labelMr: "भाषा सोपी करत आहे",
  },
];
