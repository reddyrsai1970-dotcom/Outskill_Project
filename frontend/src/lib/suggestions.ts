export type HolidayType = 'mountains' | 'beaches' | 'pilgrimage' | 'adventure';

export interface Suggestion {
  id: string;
  name: string;
  pitch: string;
  type: HolidayType;
  state: string;
}

export const suggestions: Record<string, Record<HolidayType, Suggestion[]>> = {
  en: {
    mountains: [
      { id: 'gulmarg', name: 'Gulmarg', type: 'mountains', state: 'Jammu & Kashmir', pitch: 'Ski in the meadows of gold and explore Himalayan heights.' },
      { id: 'manali', name: 'Manali', type: 'mountains', state: 'Himachal Pradesh', pitch: 'Snow-capped peaks and vibrant local culture in Himachal.' },
      { id: 'tawang', name: 'Tawang', type: 'mountains', state: 'Arunachal Pradesh', pitch: 'Discover the land of the dawn-lit mountains and ancient monasteries.' },
      { id: 'munnar', name: 'Munnar', type: 'mountains', state: 'Kerala', pitch: 'Rolling tea estates and misty hills in the Western Ghats.' },
      { id: 'gangtok', name: 'Gangtok', type: 'mountains', state: 'Sikkim', pitch: 'The heart of Sikkim, blending spiritual peace with mountain vibes.' },
      { id: 'mahabaleshwar', name: 'Mahabaleshwar', type: 'mountains', state: 'Maharashtra', pitch: 'Sahyadri peaks and strawberry farms near Mumbai/Pune.' },
      { id: 'coorg', name: 'Coorg', type: 'mountains', state: 'Karnataka', pitch: 'Scotland of India, famous for coffee and misty hills.' }
    ],
    beaches: [
      { id: 'goa', name: 'Goa', type: 'beaches', state: 'Goa', pitch: 'Sun, sand, and serenity on the shores of the Arabian Sea.' },
      { id: 'marari', name: 'Marari Beach', type: 'beaches', state: 'Kerala', pitch: 'A quiet, pristine getaway in the heart of Kerala’s backwaters.' },
      { id: 'varkala', name: 'Varkala', type: 'beaches', state: 'Kerala', pitch: 'Unique cliff-side beaches and therapeutic mineral springs.' },
      { id: 'radhanagar', name: 'Radhanagar Beach', type: 'beaches', state: 'Andaman & Nicobar', pitch: 'Ranked among Asia’s best, a white-sand paradise in Havelock.' },
      { id: 'gokarna', name: 'Gokarna', type: 'beaches', state: 'Karnataka', pitch: 'Untouched beaches and sacred temples on the Karnataka coast.' },
      { id: 'alibaug', name: 'Alibaug', type: 'beaches', state: 'Maharashtra', pitch: 'Perfect coastal getaway just a ferry ride from Mumbai.' }
    ],
    pilgrimage: [
      { id: 'varanasi', name: 'Varanasi', type: 'pilgrimage', state: 'Uttar Pradesh', pitch: 'The spiritual heart of India on the banks of the Ganges.' },
      { id: 'mahakal', name: 'Mahakaleshwar', type: 'pilgrimage', state: 'Madhya Pradesh', pitch: 'The divine Jyotirlinga in Ujjain, the city of temples.' },
      { id: 'somnath', name: 'Somnath', type: 'pilgrimage', state: 'Gujarat', pitch: 'Eternal shrine on the shores of the Arabian Sea in Gujarat.' },
      { id: 'rameshwaram', name: 'Rameshwaram', type: 'pilgrimage', state: 'Tamil Nadu', pitch: 'The southern edge of faith, connecting India to the ocean.' },
      { id: 'goldentemple', name: 'Golden Temple', type: 'pilgrimage', state: 'Punjab', pitch: 'The ultimate symbol of peace and devotion in Amritsar.' },
      { id: 'shirdi', name: 'Shirdi', type: 'pilgrimage', state: 'Maharashtra', pitch: 'Sacred home of Sai Baba, a beacon of faith in Maharashtra.' }
    ],
    adventure: [
      { id: 'rishikesh', name: 'Rishikesh', type: 'adventure', state: 'Uttarakhand', pitch: 'Rafting on the white waters of the holy Ganges.' },
      { id: 'spiti', name: 'Spiti Expedition', type: 'adventure', state: 'Himachal Pradesh', pitch: 'A cold desert high-altitude drive through world’s highest villages.' },
      { id: 'billing', name: 'Bir Billing', type: 'adventure', state: 'Himachal Pradesh', pitch: 'Paraglide at the Asia’s best site amidst Himalayan vistas.' },
      { id: 'gandikota', name: 'Gandikota', type: 'adventure', state: 'Andhra Pradesh', pitch: 'Camp at the Grand Canyon of India beside the Pennar river.' },
      { id: 'dandeli', name: 'Dandeli', type: 'adventure', state: 'Karnataka', pitch: 'Jungle rafting and wildlife safaris in the Karnataka wilds.' },
      { id: 'kolad', name: 'Kolad', type: 'adventure', state: 'Maharashtra', pitch: 'White water rafting hub in the Sahyadri mountains.' }
    ]
  },
  hi: {
    mountains: [
      { id: 'gulmarg', name: 'गुलमर्ग', type: 'mountains', state: 'Jammu & Kashmir', pitch: 'स्वर्ण के मैदानों में स्कीइंग और हिमालय की ऊंचाइयों की खोज करें।' },
      { id: 'manali', name: 'मनाली', type: 'mountains', state: 'Himachal Pradesh', pitch: 'हिमाचल में बर्फ से ढकी चोटियाँ और जीवंत स्थानीय संस्कृति।' },
      { id: 'mahabaleshwar', name: 'महाबलेश्वर', type: 'mountains', state: 'Maharashtra', pitch: 'मुंबई/पुणे के पास सह्याद्रि की चोटियाँ और स्ट्रॉबेरी के खेत।' }
    ],
    beaches: [
      { id: 'goa', name: 'गोवा', type: 'beaches', state: 'Goa', pitch: 'अरब सागर के तट पर धूप, रेत और शांति।' },
      { id: 'alibaug', name: 'अलीबाग', type: 'beaches', state: 'Maharashtra', pitch: 'मुंबई से बस एक फेरी की दूरी पर प्यारा तटीय गंतव्य।' }
    ],
    pilgrimage: [
      { id: 'varanasi', name: 'वाराणसी', type: 'pilgrimage', state: 'Uttar Pradesh', pitch: 'गंगा के तट पर भारत का आध्यात्मिक हृदय।' },
      { id: 'shirdi', name: 'शिरडी', type: 'pilgrimage', state: 'Maharashtra', pitch: 'साईं बाबा का पावन धाम, महाराष्ट्र में आस्था का केंद्र।' }
    ],
    adventure: [
      { id: 'rishikesh', name: 'ऋषिकेश', type: 'adventure', state: 'Uttarakhand', pitch: 'पवित्र गंगा के सफेद पानी पर राफ्टिंग।' },
      { id: 'kolad', name: 'कोलाड', type: 'adventure', state: 'Maharashtra', pitch: 'सह्याद्रि पर्वतमाला में व्हाइट वॉटर राफ्टिंग का केंद्र।' }
    ]
  },
  ta: {
    mountains: [
      { id: 'ooty', name: 'ஊட்டி', type: 'mountains', state: 'Tamil Nadu', pitch: 'நீலகிரி மலைகளின் ராணி, தேயிலை தோட்டங்கள் மற்றும் ஏரிகள்.' },
      { id: 'munnar', name: 'மூணாறு', type: 'mountains', state: 'Kerala', pitch: 'மேற்குத் தொடர்ச்சி மலையில் அழகான தேயிலைத் தோட்டங்கள்.' }
    ],
    beaches: [
      { id: 'kanyakumari', name: 'கன்னியாகுமரி', type: 'beaches', state: 'Tamil Nadu', pitch: 'மூன்று கடல்கள் சங்கமிக்கும் இடம் மற்றும் சூரிய உதயக் காட்சிகள்.' },
      { id: 'marari', name: 'மாரி பீச்', type: 'beaches', state: 'Kerala', pitch: 'கேரளாவின் அமைதியான மற்றும் அழகான கடற்கரை.' }
    ],
    pilgrimage: [
      { id: 'madurai', name: 'மதுரை', type: 'pilgrimage', state: 'Tamil Nadu', pitch: 'மீனாட்சி அம்மன் ஆலயத்தின் ஆன்மீக ஒளி.' },
      { id: 'rameshwaram', name: 'ராமேஸ்வரம்', type: 'pilgrimage', state: 'Tamil Nadu', pitch: 'கடலோரத்தில் அமைந்துள்ள புனிதமான தலம்.' }
    ],
    adventure: [
      { id: 'rishikesh', name: 'ரிஷிகேஷ்', type: 'adventure', state: 'Uttarakhand', pitch: 'கங்கை நதியில் வெள்ளை நீர் ராஃப்டிங் சாகசம்.' }
    ]
  },
  mr: {
    mountains: [
      { id: 'mahabaleshwar', name: 'महाबळेश्वर', type: 'mountains', state: 'Maharashtra', pitch: 'सह्याद्रीच्या कुशीत स्ट्रॉबेरीचे मळे आणि निसर्गरम्य व्ह्यू पॉइंट्स.' }
    ],
    beaches: [
      { id: 'alibaug', name: 'अलिबाग', type: 'beaches', state: 'Maharashtra', pitch: 'कोकण किनारपट्टीवरील शांत आणि सुंदर समुद्रकिनारे.' }
    ],
    pilgrimage: [
      { id: 'shirdi', name: 'शिर्डी', type: 'pilgrimage', state: 'Maharashtra', pitch: 'साई बाबांच्या चरणी भक्ती आणि शांतीचा मार्ग.' }
    ],
    adventure: [
      { id: 'lohagad', name: 'लोहगड', type: 'adventure', state: 'Maharashtra', pitch: 'ऐतिहासिक किल्ल्यावर ट्रेकिंगचा आनंद घ्या.' }
    ]
  },
  kn: {
    mountains: [
      { id: 'coorg', name: 'ಕೊಡಗು', type: 'mountains', state: 'Karnataka', pitch: 'ಭಾರತದ ಸ್ಕಾಟ್ಲಂಡ್ ಎಂದೇ ಪ್ರಸಿದ್ಧವಾದ ಸುಂದರ ಬೆಟ್ಟಗಳು.' }
    ],
    beaches: [
      { id: 'gokarna', name: 'ಗೋಕರ್ಣ', type: 'beaches', state: 'Karnataka', pitch: 'ಶಿವನ ಸನ್ನಿಧಿಯಲ್ಲಿರುವ ಪ್ರशाಂತ ಸಮುದ್ರತೀರಗಳು.' }
    ],
    pilgrimage: [
      { id: 'mysore', name: 'ಮೈಸೂರು', type: 'pilgrimage', state: 'Karnataka', pitch: 'ಸಂಸ್ಕೃತಿ ಮತ್ತು ದೇವಾಲಯಗಳ ಅರಮನೆ ನಗರಿ.' }
    ],
    adventure: [
      { id: 'dandeli', name: 'ದಾಂಡೇಲಿ', type: 'adventure', state: 'Karnataka', pitch: 'ಕಾಳಿ ನದಿಯಲ್ಲಿ ಸಾಹಸಮಯ ಜಲಕ್ರೀಡೆಗಳು.' }
    ]
  },
  bn: {
    mountains: [
      { id: 'darjeeling', name: 'দার্জিলিং', type: 'mountains', state: 'West Bengal', pitch: 'পাহাড়ের রানী, যেখানে মেঘেদের ছড়ানো মনোরম দৃশ্য।' }
    ],
    beaches: [
      { id: 'digha', name: 'দিঘা', type: 'beaches', state: 'West Bengal', pitch: 'বাংলার জনপ্রিয় সমুদ্র তট, যেখানে ঢেউয়ের গর্জন শোনা যায়।' }
    ],
    pilgrimage: [
      { id: 'dakshineswar', name: 'দক্ষিণেশ্বর', type: 'pilgrimage', state: 'West Bengal', pitch: 'মা কালীর পবিত্র मंदिर এবং আধ্যাত্মিক পরিবেশ।' }
    ],
    adventure: [
      { id: 'sunderbans', name: 'সুন্দরবন', type: 'adventure', state: 'West Bengal', pitch: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ অরণ্যে রয়েল বেঙ্গল টাইগার দেখা।' }
    ]
  }
};
