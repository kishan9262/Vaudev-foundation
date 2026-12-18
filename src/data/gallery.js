/**
 * Gallery images.
 * `image` matches a key in src/utils/images.js.
 * Replace the JPEG in src/assets/images, or point `image` at a new key.
 * These entries are illustrative placeholders, not records of foundation events.
 */
const illustrativeCaption = {
  en: 'Illustrative image for the website layout. Replace it with a photograph from the foundation.',
  gu: 'વેબસાઇટ લેઆઉટ માટેનું ઉદાહરણરૂપ ચિત્ર. તેને ફાઉન્ડેશનના ફોટાથી બદલો.',
  hi: 'वेबसाइट लेआउट के लिए उदाहरणात्मक चित्र। इसे फाउंडेशन की तस्वीर से बदलें।',
}

export const galleryCategories = ['education', 'health', 'community', 'events', 'activities']

export const galleryItems = [
  {
    id: 'classroom',
    image: 'education',
    category: 'education',
    featured: true,
    alt: {
      en: 'Illustrative photograph of a volunteer studying with children',
      gu: 'બાળકો સાથે અભ્યાસ કરતા સ્વયંસેવકનો ઉદાહરણરૂપ ફોટો',
      hi: 'बच्चों के साथ पढ़ते स्वयंसेवक की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'books',
    image: 'books',
    category: 'education',
    featured: false,
    alt: {
      en: 'Illustrative photograph of notebooks and pencils on a desk',
      gu: 'ટેબલ પર નોટબુક અને પેન્સિલનો ઉદાહરણરૂપ ફોટો',
      hi: 'मेज़ पर नोटबुक और पेंसिल की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'health-circle',
    image: 'health',
    category: 'health',
    featured: true,
    alt: {
      en: 'Illustrative photograph of a community health conversation',
      gu: 'સમુદાય આરોગ્ય વાતચીતનો ઉદાહરણરૂપ ફોટો',
      hi: 'सामुदायिक स्वास्थ्य बातचीत की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'courtyard',
    image: 'community',
    category: 'community',
    featured: true,
    alt: {
      en: 'Illustrative photograph of neighbors talking in a courtyard',
      gu: 'આંગણામાં વાત કરતા પડોશીઓનો ઉદાહરણરૂપ ફોટો',
      hi: 'आँगन में बात करते पड़ोसियों की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'unity',
    image: 'unity',
    category: 'community',
    featured: false,
    alt: {
      en: 'Illustrative photograph of hands joined together',
      gu: 'એકબીજા સાથે જોડાયેલા હાથનો ઉદાહરણરૂપ ફોટો',
      hi: 'एक साथ जुड़े हाथों की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'helping',
    image: 'helping',
    category: 'community',
    featured: false,
    alt: {
      en: 'Illustrative photograph of a volunteer walking with an older person',
      gu: 'વૃદ્ધ વ્યક્તિ સાથે ચાલતા સ્વયંસેવકનો ઉદાહરણરૂપ ફોટો',
      hi: 'एक वरिष्ठ व्यक्ति के साथ चलते स्वयंसेवक की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'gathering',
    image: 'events',
    category: 'events',
    featured: true,
    alt: {
      en: 'Illustrative photograph of an outdoor community gathering',
      gu: 'ખુલ્લી સમુદાય બેઠકનો ઉદાહરણરૂપ ફોટો',
      hi: 'खुले सामुदायिक जमावड़े की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'meal',
    image: 'food',
    category: 'events',
    featured: true,
    alt: {
      en: 'Illustrative photograph of a shared community meal',
      gu: 'સમુદાયના સાંજા ભોજનનો ઉદાહરણરૂપ ફોટો',
      hi: 'साझा सामुदायिक भोजन की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'trees',
    image: 'environment',
    category: 'activities',
    featured: false,
    alt: {
      en: 'Illustrative photograph of volunteers planting a sapling',
      gu: 'રોપો વાવતા સ્વયંસેવકોનો ઉદાહરણરૂપ ફોટો',
      hi: 'पौधा लगाते स्वयंसेवकों की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'women',
    image: 'women',
    category: 'activities',
    featured: true,
    alt: {
      en: 'Illustrative photograph of women learning a skill together',
      gu: 'સાથે મળીને કૌશલ્ય શીખતી મહિલાઓનો ઉદાહરણરૂપ ફોટો',
      hi: 'साथ मिलकर कौशल सीखती महिलाओं की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
  {
    id: 'workshop',
    image: 'social',
    category: 'activities',
    featured: false,
    alt: {
      en: 'Illustrative photograph of a community workshop',
      gu: 'સમુદાય કાર્યશાળાનો ઉદાહરણરૂપ ફોટો',
      hi: 'सामुदायिक कार्यशाला की उदाहरणात्मक तस्वीर',
    },
    caption: illustrativeCaption,
  },
]

export function getFeaturedGallery(limit = 5) {
  return galleryItems.filter((item) => item.featured).slice(0, limit)
}
