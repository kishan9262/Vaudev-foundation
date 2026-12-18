/**
 * Donation transfer details.
 * Leave every value empty until the foundation publishes the real account.
 * Do not enter guessed or sample banking information.
 * When `upiId` has a real value, the Donate page can copy it.
 */
export const donationDetails = {
  accountHolder: '',
  bankName: '',
  accountNumber: '',
  ifsc: '',
  branch: '',
  upiId: '',
}

/**
 * Razorpay online donations (frontend Key ID only).
 *
 * Configure values in `.env` (see `.env.example`):
 * - VITE_RAZORPAY_ENABLED=true
 * - VITE_RAZORPAY_KEY_ID=rzp_live_...
 * - VITE_RAZORPAY_PAYMENT_LINK=https://rzp.io/...
 * - VITE_RAZORPAY_CURRENCY=INR
 *
 * NEVER put the Razorpay Key Secret in `.env` with a VITE_ prefix.
 * Vite embeds VITE_* values into the browser bundle. The secret belongs
 * only on a server you control (not this static website).
 */
function envFlag(value) {
  return String(value || '').trim().toLowerCase() === 'true'
}

const razorpayKeyId = String(import.meta.env.VITE_RAZORPAY_KEY_ID || '').trim()
const razorpayPaymentLink = String(import.meta.env.VITE_RAZORPAY_PAYMENT_LINK || '').trim()
const razorpayEnabledFlag = envFlag(import.meta.env.VITE_RAZORPAY_ENABLED)

export const razorpayConfig = {
  // Turn on when the flag is true, or automatically when a Key ID / Payment Link is set.
  enabled: razorpayEnabledFlag || Boolean(razorpayKeyId) || Boolean(razorpayPaymentLink),
  keyId: razorpayKeyId,
  paymentLink: razorpayPaymentLink,
  currency: String(import.meta.env.VITE_RAZORPAY_CURRENCY || 'INR').trim() || 'INR',
  suggestedAmounts: [500, 1000, 2500, 5000],
  description: {
    en: 'Donation to Vasudev Humanity Foundation',
    gu: 'વાસુદેવ હ્યુમેનિટી ફાઉન્ડેશનને દાન',
    hi: 'वासुदेव ह्यूमैनिटी फाउंडेशन को दान',
  },
}

export const donationContent = {
  why: {
    en: 'A contribution helps the foundation meet practical needs: learning materials, health awareness, food and essentials, and support in the community. This page explains the intended use of a donation. It is not a report of money already spent.',
    gu: 'તમારું યોગદાન ફાઉન્ડેશનને વ્યવહારુ જરૂરિયાતોમાં મદદ કરે છે: અભ્યાસ સામગ્રી, આરોગ્ય જાગૃતિ, ખોરાક અને રોજિંદી જરૂરિયાતો, તથા સમુદાયમાં સહાય. આ પાનું દાનના હેતુ સમજાવે છે. તે પહેલેથી ખર્ચાયેલી રકમનો અહેવાલ નથી.',
    hi: 'आपका योगदान फाउंडेशन को व्यावहारिक ज़रूरतों में सहायता करता है: पढ़ाई की सामग्री, स्वास्थ्य जागरूकता, भोजन और दैनिक ज़रूरतें, तथा समुदाय में सहारा। यह पृष्ठ दान के उद्देश्य को समझाता है। यह पहले ही खर्च हो चुकी राशि की रिपोर्ट नहीं है।',
  },
  how: {
    en: 'These are the kinds of support donations are meant for. Choose the purpose that matters to you, then donate online with Razorpay when it is configured, or use the bank and UPI details once they are published.',
    gu: 'દાન આ પ્રકારની સહાય માટે છે. તમને મહત્વનો લાગે તે હેતુ પસંદ કરો, પછી Razorpay ગોઠવાયેલ હોય ત્યારે ઓનલાઇન દાન કરો, અથવા બેંક અને UPI વિગતો પ્રકાશિત થાય ત્યારે તેનો ઉપયોગ કરો.',
    hi: 'दान इसी तरह की सहायता के लिए है। जो उद्देश्य आपको महत्वपूर्ण लगे उसे चुनें, फिर Razorpay जोड़ने के बाद ऑनलाइन दान करें, या बैंक और UPI विवरण प्रकाशित होने पर उनका उपयोग करें।',
  },
  categories: [
    {
      id: 'education',
      icon: 'education',
      title: { en: 'Education', gu: 'શિક્ષણ', hi: 'शिक्षा' },
      text: {
        en: 'Books, study materials, and guidance for children and young people.',
        gu: 'બાળકો અને યુવાનો માટે પુસ્તકો, અભ્યાસ સામગ્રી અને માર્ગદર્શન.',
        hi: 'बच्चों और युवाओं के लिए किताबें, अध्ययन सामग्री और मार्गदर्शन।',
      },
    },
    {
      id: 'healthcare',
      icon: 'health',
      title: { en: 'Healthcare', gu: 'આરોગ્ય', hi: 'स्वास्थ्य' },
      text: {
        en: 'Health awareness that helps families understand everyday care.',
        gu: 'આરોગ્ય જાગૃતિ, જેથી પરિવારો રોજિંદી સંભાળ સમજી શકે.',
        hi: 'स्वास्थ्य जागरूकता, ताकि परिवार रोज़मर्रा की देखभाल समझ सकें।',
      },
    },
    {
      id: 'food',
      icon: 'food',
      title: { en: 'Food and essentials', gu: 'ખોરાક અને જરૂરિયાતો', hi: 'भोजन और ज़रूरतें' },
      text: {
        en: 'Meals and basic essentials for people who are short of them.',
        gu: 'જેમની પાસે ખોરાક અને મૂળભૂત વસ્તુઓ ઓછી હોય તેમના માટે ભોજન અને જરૂરિયાતો.',
        hi: 'जिनके पास भोजन और बुनियादी सामान कम हो, उनके लिए भोजन और ज़रूरी वस्तुएँ।',
      },
    },
    {
      id: 'community',
      icon: 'community',
      title: { en: 'Community support', gu: 'સમુદાય સહાય', hi: 'सामुदायिक सहायता' },
      text: {
        en: 'Local care that helps neighbors face a difficult time together.',
        gu: 'સ્થાનિક સંભાળ, જેથી પડોશીઓ મુશ્કેલ સમય એકસાથે પસાર કરી શકે.',
        hi: 'स्थानीय देखभाल, ताकि पड़ोसी कठिन समय एक साथ गुज़ार सकें।',
      },
    },
  ],
  instructions: {
    en: [
      'Prefer the online Razorpay payment on this page when it is configured. You can also use the bank account or UPI ID published below.',
      'If a bank or UPI field says “To be updated”, that detail is not available yet.',
      'Keep your Razorpay payment ID or transfer reference for your own records.',
      'For a receipt or a question, use the contact email or phone once the foundation has published them.',
      'Never share your OTP, PIN, or banking password. The foundation will not ask for them.',
    ],
    gu: [
      'Razorpay ગોઠવાયેલ હોય ત્યારે આ પાનાં પરની ઓનલાઇન ચુકવણી પસંદ કરો. નીચે પ્રકાશિત બેંક ખાતું અથવા UPI ID પણ વાપરી શકો છો.',
      'જો કોઈ બેંક અથવા UPI વિગત “હજુ ઉમેરાયું નથી” કહે, તો તે હજુ ઉપલબ્ધ નથી.',
      'તમારા રેકોર્ડ માટે Razorpay પેમેન્ટ ID અથવા ટ્રાન્સફર સંદર્ભ સાચવી રાખો.',
      'રસીદ અથવા પ્રશ્ન માટે, ફાઉન્ડેશન ઈમેલ અથવા ફોન પ્રકાશિત કરે ત્યારે તેનો ઉપયોગ કરો.',
      'તમારો OTP, PIN અથવા બેંકિંગ પાસવર્ડ કોઈની સાથે શેર કરશો નહીં. ફાઉન્ડેશન તે ક્યારેય માગશે નહીં.',
    ],
    hi: [
      'Razorpay जोड़ने के बाद इस पृष्ठ पर ऑनलाइन भुगतान को प्राथमिकता दें। नीचे प्रकाशित बैंक खाते या UPI ID का भी उपयोग कर सकते हैं।',
      'यदि कोई बैंक या UPI विवरण “अभी जोड़ा नहीं गया है” कहता है, तो वह अभी उपलब्ध नहीं है।',
      'अपने रिकॉर्ड के लिए Razorpay पेमेंट ID या ट्रांसफर संदर्भ संभाल कर रखें।',
      'रसीद या प्रश्न के लिए, फाउंडेशन द्वारा ईमेल या फ़ोन प्रकाशित किए जाने पर उनका उपयोग करें।',
      'अपना OTP, PIN या बैंकिंग पासवर्ड किसी के साथ साझा न करें। फाउंडेशन इन्हें कभी नहीं माँगेगा।',
    ],
  },
}
