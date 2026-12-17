/* Smart Meal — language, translation and speech helpers.
   UI strings are translated after render; recipe names and voice steps use
   the dictionaries below. Add a language by adding its code to LANGUAGES. */

const LANGUAGES = [
  { code: "en", label: "English", native: "English", speech: "en-IN", dir: "ltr" },
  { code: "hi", label: "Hindi", native: "हिन्दी", speech: "hi-IN", dir: "ltr" },
  { code: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ", speech: "pa-IN", dir: "ltr" },
  { code: "mr", label: "Marathi", native: "मराठी", speech: "mr-IN", dir: "ltr" },
  { code: "bn", label: "Bengali", native: "বাংলা", speech: "bn-IN", dir: "ltr" },
  { code: "ta", label: "Tamil", native: "தமிழ்", speech: "ta-IN", dir: "ltr" },
  { code: "te", label: "Telugu", native: "తెలుగు", speech: "te-IN", dir: "ltr" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી", speech: "gu-IN", dir: "ltr" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", speech: "kn-IN", dir: "ltr" },
  { code: "ml", label: "Malayalam", native: "മലയാളം", speech: "ml-IN", dir: "ltr" },
  { code: "ur", label: "Urdu", native: "اردو", speech: "ur-PK", dir: "ltr" },
  { code: "es", label: "Spanish", native: "Español", speech: "es-ES", dir: "ltr" },
];

/* Shared vocabulary used by the scanner and the voice guide. */
const I18N = {
  hi: {
    "Dashboard": "डैशबोर्ड", "My Fridge": "मेरा फ्रिज", "Recipes": "रेसिपी", "Food Scanner": "फूड स्कैनर",
    "Nutrition": "पोषण", "Basket": "बास्केट", "Community": "कम्युनिटी", "Smart Meal Pro": "स्मार्ट मील प्रो",
    "Operations": "ऑपरेशन्स", "About the venture": "हमारे बारे में", "Kitchen": "किचन", "Shop": "शॉप",
    "Growth": "ग्रोथ", "Company": "कंपनी", "Find dinner": "डिनर खोजें", "Ask the kitchen": "किचन से पूछें",
    "Search recipes, ingredients…": "रेसिपी, सामग्री खोजें…",
    "Point. Scan. Cook.": "देखो. स्कैन करो. पकाओ.", "Add manually": "खुद जोड़ें", "Open my fridge": "मेरा फ्रिज खोलें",
    "Photo scan": "फोटो स्कैन", "Barcode": "बारकोड", "Manual": "मैनुअल", "Start camera": "कैमरा शुरू करें",
    "Upload photo": "फोटो अपलोड करें", "Try a demo shelf": "डेमो शेल्फ देखें", "Capture shelf": "शेल्फ कैप्चर करें",
    "Cancel": "रद्द करें", "Scan again": "फिर स्कैन करें", "Add selected to my fridge": "चुनी हुई चीज़ें फ्रिज में जोड़ें",
    "Camera live · fill the frame": "कैमरा चालू · फ्रेम भरें", "Reading ingredients…": "सामग्री पढ़ रहे हैं…",
    "Analysing photo…": "फोटो जाँच रहे हैं…", "Ingredients": "सामग्री", "Method": "विधि", "Hostel hack.": "हॉस्टल हैक.",
    "Save this recipe": "रेसिपी सेव करें", "Cook this": "यह पकाएँ", "Cook with voice": "आवाज़ से पकाएँ",
    "Ready to cook": "पकाने के लिए तैयार", "All recipes": "सभी रेसिपी", "Start cooking": "पकाना शुरू करें",
    "Next step": "अगला स्टेप", "Previous": "पिछला", "Repeat": "दोहराएँ", "Pause": "रोकें", "Stop": "बंद करें",
    "Read ingredients": "सामग्री पढ़ें", "Step": "स्टेप", "Language": "भाषा", "Choose your language": "अपनी भाषा चुनें",
    "Close": "बंद करें", "Listening…": "सुन रहे हैं…", "Detected ingredient": "पहचानी गई सामग्री",
    "Pick ingredient": "सामग्री चुनें", "Camera blocked": "कैमरा बंद है", "Allow camera access": "कैमरा की अनुमति दें",
    "in fridge": "फ्रिज में", "minutes": "मिनट", "protein": "प्रोटीन", "carbs": "कार्ब्स", "fat": "फैट", "kcal": "कैलोरी",
  },
  pa: {
    "Dashboard": "ਡੈਸ਼ਬੋਰਡ", "My Fridge": "ਮੇਰਾ ਫਰਿੱਜ", "Recipes": "ਰੈਸਿਪੀਆਂ", "Food Scanner": "ਫੂਡ ਸਕੈਨਰ",
    "Nutrition": "ਪੋਸ਼ਣ", "Basket": "ਬਾਸਕਟ", "Community": "ਕਮਿਊਨਿਟੀ", "Smart Meal Pro": "ਸਮਾਰਟ ਮੀਲ ਪ੍ਰੋ",
    "Operations": "ਓਪਰੇਸ਼ਨਜ਼", "About the venture": "ਸਾਡੇ ਬਾਰੇ", "Kitchen": "ਰਸੋਈ", "Shop": "ਸ਼ਾਪ",
    "Growth": "ਗ੍ਰੋਥ", "Company": "ਕੰਪਨੀ", "Find dinner": "ਡਿਨਰ ਲੱਭੋ", "Ask the kitchen": "ਰਸੋਈ ਤੋਂ ਪੁੱਛੋ",
    "Search recipes, ingredients…": "ਰੈਸਿਪੀ, ਸਮੱਗਰੀ ਲੱਭੋ…",
    "Point. Scan. Cook.": "ਦੇਖੋ. ਸਕੈਨ ਕਰੋ. ਪਕਾਓ.", "Add manually": "ਖੁਦ ਜੋੜੋ", "Open my fridge": "ਮੇਰਾ ਫਰਿੱਜ ਖੋਲ੍ਹੋ",
    "Photo scan": "ਫੋਟੋ ਸਕੈਨ", "Barcode": "ਬਾਰਕੋਡ", "Manual": "ਮੈਨੁਅਲ", "Start camera": "ਕੈਮਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    "Upload photo": "ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ", "Try a demo shelf": "ਡੈਮੋ ਸ਼ੈਲਫ ਵੇਖੋ", "Capture shelf": "ਸ਼ੈਲਫ ਕੈਪਚਰ ਕਰੋ",
    "Cancel": "ਰੱਦ ਕਰੋ", "Scan again": "ਦੁਬਾਰਾ ਸਕੈਨ ਕਰੋ", "Add selected to my fridge": "ਚੁਣੀਆਂ ਚੀਜ਼ਾਂ ਫਰਿੱਜ ਵਿੱਚ ਪਾਓ",
    "Camera live · fill the frame": "ਕੈਮਰਾ ਚਾਲੂ · ਫ੍ਰੇਮ ਭਰੋ", "Reading ingredients…": "ਸਮੱਗਰੀ ਪੜ੍ਹ ਰਹੇ ਹਾਂ…",
    "Analysing photo…": "ਫੋਟੋ ਜਾਂਚ ਰਹੇ ਹਾਂ…", "Ingredients": "ਸਮੱਗਰੀ", "Method": "ਤਰੀਕਾ", "Hostel hack.": "ਹੋਸਟਲ ਹੈਕ.",
    "Save this recipe": "ਰੈਸਿਪੀ ਸੇਵ ਕਰੋ", "Cook this": "ਇਹ ਪਕਾਓ", "Cook with voice": "ਆਵਾਜ਼ ਨਾਲ ਪਕਾਓ",
    "Ready to cook": "ਪਕਾਉਣ ਲਈ ਤਿਆਰ", "All recipes": "ਸਾਰੀਆਂ ਰੈਸਿਪੀਆਂ", "Start cooking": "ਪਕਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ",
    "Next step": "ਅਗਲਾ ਸਟੈਪ", "Previous": "ਪਿਛਲਾ", "Repeat": "ਦੁਹਰਾਓ", "Pause": "ਰੋਕੋ", "Stop": "ਬੰਦ ਕਰੋ",
    "Read ingredients": "ਸਮੱਗਰੀ ਪੜ੍ਹੋ", "Step": "ਸਟੈਪ", "Language": "ਭਾਸ਼ਾ", "Choose your language": "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    "Close": "ਬੰਦ ਕਰੋ", "Listening…": "ਸੁਣ ਰਹੇ ਹਾਂ…", "Detected ingredient": "ਪਛਾਣੀ ਸਮੱਗਰੀ",
    "Pick ingredient": "ਸਮੱਗਰੀ ਚੁਣੋ", "Camera blocked": "ਕੈਮਰਾ ਬੰਦ ਹੈ", "Allow camera access": "ਕੈਮਰਾ ਇਜਾਜ਼ਤ ਦਿਓ",
    "in fridge": "ਫਰਿੱਜ ਵਿੱਚ", "minutes": "ਮਿੰਟ", "protein": "ਪ੍ਰੋਟੀਨ", "carbs": "ਕਾਰਬਸ", "fat": "ਫੈਟ", "kcal": "ਕੈਲੋਰੀ",
  },
  mr: {
    "Dashboard": "डॅशबोर्ड", "My Fridge": "माझा फ्रिज", "Recipes": "रेसिपी", "Food Scanner": "फूड स्कॅनर",
    "Nutrition": "पोषण", "Basket": "बास्केट", "Community": "कम्युनिटी", "Smart Meal Pro": "स्मार्ट मील प्रो",
    "Operations": "ऑपरेशन्स", "About the venture": "आमच्याबद्दल", "Kitchen": "किचन", "Shop": "शॉप",
    "Growth": "ग्रोथ", "Company": "कंपनी", "Find dinner": "डिनर शोधा", "Ask the kitchen": "किचनला विचारा",
    "Search recipes, ingredients…": "रेसिपी, साहित्य शोधा…",
    "Point. Scan. Cook.": "पहा. स्कॅन करा. शिजवा.", "Add manually": "स्वतः जोडा", "Open my fridge": "माझा फ्रिज उघडा",
    "Photo scan": "फोटो स्कॅन", "Barcode": "बारकोड", "Manual": "मॅन्युअल", "Start camera": "कॅमेरा सुरू करा",
    "Upload photo": "फोटो अपलोड करा", "Try a demo shelf": "डेमो शेल्फ पहा", "Capture shelf": "शेल्फ कॅप्चर करा",
    "Cancel": "रद्द करा", "Scan again": "पुन्हा स्कॅन करा", "Add selected to my fridge": "निवडलेले फ्रिजमध्ये जोडा",
    "Camera live · fill the frame": "कॅमेरा सुरू · फ्रेम भरा", "Reading ingredients…": "साहित्य वाचत आहोत…",
    "Analysing photo…": "फोटो तपासत आहोत…", "Ingredients": "साहित्य", "Method": "कृती", "Hostel hack.": "हॉस्टेल हॅक.",
    "Save this recipe": "रेसिपी सेव्ह करा", "Cook this": "हे शिजवा", "Cook with voice": "आवाजाने शिजवा",
    "Ready to cook": "शिजवायला तयार", "All recipes": "सर्व रेसिपी", "Start cooking": "शिजवायला सुरुवात करा",
    "Next step": "पुढचा स्टेप", "Previous": "मागचा", "Repeat": "पुन्हा", "Pause": "थांबा", "Stop": "बंद करा",
    "Read ingredients": "साहित्य वाचा", "Step": "स्टेप", "Language": "भाषा", "Choose your language": "तुमची भाषा निवडा",
    "Close": "बंद करा", "Listening…": "ऐकत आहोत…", "Detected ingredient": "ओळखलेले साहित्य",
    "Pick ingredient": "साहित्य निवडा", "Camera blocked": "कॅमेरा बंद आहे", "Allow camera access": "कॅमेराला परवानगी द्या",
    "in fridge": "फ्रिजमध्ये", "minutes": "मिनिटे", "protein": "प्रोटीन", "carbs": "कार्ब्स", "fat": "फॅट", "kcal": "कॅलरी",
  },
  bn: {
    "Dashboard": "ড্যাশবোর্ড", "My Fridge": "আমার ফ্রিজ", "Recipes": "রেসিপি", "Food Scanner": "ফুড স্ক্যানার",
    "Nutrition": "পুষ্টি", "Basket": "বাস্কেট", "Community": "কমিউনিটি", "Smart Meal Pro": "স্মার্ট মিল প্রো",
    "Operations": "অপারেশনস", "About the venture": "আমাদের সম্পর্কে", "Kitchen": "রান্নাঘর", "Shop": "শপ",
    "Growth": "গ্রোথ", "Company": "কোম্পানি", "Find dinner": "ডিনার খুঁজুন", "Ask the kitchen": "রান্নাঘরকে জিজ্ঞাসা করুন",
    "Search recipes, ingredients…": "রেসিপি, উপকরণ খুঁজুন…",
    "Point. Scan. Cook.": "দেখুন. স্ক্যান করুন. রান্না করুন.", "Add manually": "নিজে যোগ করুন", "Open my fridge": "আমার ফ্রিজ খুলুন",
    "Photo scan": "ফটো স্ক্যান", "Barcode": "বারকোড", "Manual": "ম্যানুয়াল", "Start camera": "ক্যামেরা শুরু করুন",
    "Upload photo": "ফটো আপলোড করুন", "Try a demo shelf": "ডেমো শেলফ দেখুন", "Capture shelf": "শেলফ ক্যাপচার করুন",
    "Cancel": "বাতিল", "Scan again": "আবার স্ক্যান করুন", "Add selected to my fridge": "নির্বাচিত উপকরণ ফ্রিজে যোগ করুন",
    "Camera live · fill the frame": "ক্যামেরা চালু · ফ্রেম পূরণ করুন", "Reading ingredients…": "উপকরণ পড়ছি…",
    "Analysing photo…": "ফটো বিশ্লেষণ করছি…", "Ingredients": "উপকরণ", "Method": "পদ্ধতি", "Hostel hack.": "হোস্টেল হ্যাক.",
    "Save this recipe": "রেসিপি সেভ করুন", "Cook this": "এটি রান্না করুন", "Cook with voice": "কণ্ঠে রান্না করুন",
    "Ready to cook": "রান্নার জন্য প্রস্তুত", "All recipes": "সব রেসিপি", "Start cooking": "রান্না শুরু করুন",
    "Next step": "পরের ধাপ", "Previous": "আগের", "Repeat": "পুনরাবৃত্তি", "Pause": "থামুন", "Stop": "বন্ধ করুন",
    "Read ingredients": "উপকরণ পড়ুন", "Step": "ধাপ", "Language": "ভাষা", "Choose your language": "আপনার ভাষা বেছে নিন",
    "Close": "বন্ধ করুন", "Listening…": "শুনছি…", "Detected ingredient": "শনাক্ত উপকরণ",
    "Pick ingredient": "উপকরণ বাছুন", "Camera blocked": "ক্যামেরা বন্ধ", "Allow camera access": "ক্যামেরার অনুমতি দিন",
    "in fridge": "ফ্রিজে", "minutes": "মিনিট", "protein": "প্রোটিন", "carbs": "কার্বস", "fat": "ফ্যাট", "kcal": "ক্যালোরি",
  },
  ta: {
    "Dashboard": "டாஷ்போர்டு", "My Fridge": "என் ஃப்ரிட்ஜ்", "Recipes": "செய்முறைகள்", "Food Scanner": "உணவு ஸ்கேனர்",
    "Nutrition": "ஊட்டச்சத்து", "Basket": "பாஸ்கெட்", "Community": "சமூகம்", "Smart Meal Pro": "ஸ்மார்ட் மீல் புரோ",
    "Operations": "செயல்பாடுகள்", "About the venture": "எங்களை பற்றி", "Kitchen": "சமையலறை", "Shop": "கடை",
    "Growth": "வளர்ச்சி", "Company": "நிறுவனம்", "Find dinner": "இரவு உணவை கண்டுபிடி", "Ask the kitchen": "சமையலறையிடம் கேள்",
    "Search recipes, ingredients…": "செய்முறை, பொருட்களை தேடு…",
    "Point. Scan. Cook.": "பார். ஸ்கேன் செய். சமை.", "Add manually": "கைமுறையாக சேர்", "Open my fridge": "என் ஃப்ரிட்ஜை திற",
    "Photo scan": "புகைப்பட ஸ்கேன்", "Barcode": "பார்கோட்", "Manual": "கைமுறை", "Start camera": "கேமராவை தொடங்கு",
    "Upload photo": "புகைப்படம் பதிவேற்று", "Try a demo shelf": "டெமோ அலமாரி பார்", "Capture shelf": "அலமாரியை பிடி",
    "Cancel": "ரத்து", "Scan again": "மீண்டும் ஸ்கேன்", "Add selected to my fridge": "தேர்ந்தவற்றை ஃப்ரிட்ஜில் சேர்",
    "Camera live · fill the frame": "கேமரா இயங்குகிறது · ஃப்ரேமை நிரப்பு", "Reading ingredients…": "பொருட்களை படிக்கிறோம்…",
    "Analysing photo…": "புகைப்படத்தை பரிசோதிக்கிறோம்…", "Ingredients": "பொருட்கள்", "Method": "முறை", "Hostel hack.": "ஹாஸ்டல் ஹேக்.",
    "Save this recipe": "செய்முறையை சேமி", "Cook this": "இதை சமை", "Cook with voice": "குரலில் சமை",
    "Ready to cook": "சமைக்க தயார்", "All recipes": "அனைத்து செய்முறைகள்", "Start cooking": "சமைக்க தொடங்கு",
    "Next step": "அடுத்த படி", "Previous": "முந்தைய", "Repeat": "மீண்டும்", "Pause": "இடைநிறுத்து", "Stop": "நிறுத்து",
    "Read ingredients": "பொருட்களை படி", "Step": "படி", "Language": "மொழி", "Choose your language": "உங்கள் மொழியை தேர்வு செய்",
    "Close": "மூடு", "Listening…": "கேட்கிறோம்…", "Detected ingredient": "கண்டறியப்பட்ட பொருள்",
    "Pick ingredient": "பொருளை தேர்வு செய்", "Camera blocked": "கேமரா தடுக்கப்பட்டது", "Allow camera access": "கேமரா அனுமதி கொடு",
    "in fridge": "ஃப்ரிட்ஜில்", "minutes": "நிமிடங்கள்", "protein": "புரோட்டீன்", "carbs": "கார்ப்ஸ்", "fat": "கொழுப்பு", "kcal": "கலோரி",
  },
  te: {
    "Dashboard": "డాష్‌బోర్డ్", "My Fridge": "నా ఫ్రిజ్", "Recipes": "వంటకాలు", "Food Scanner": "ఫుడ్ స్కానర్",
    "Nutrition": "పోషణ", "Basket": "బాస్కెట్", "Community": "కమ్యూనిటీ", "Smart Meal Pro": "స్మార్ట్ మీల్ ప్రో",
    "Operations": "ఆపరేషన్స్", "About the venture": "మా గురించి", "Kitchen": "వంటగది", "Shop": "షాప్",
    "Growth": "గ్రోత్", "Company": "కంపెనీ", "Find dinner": "డినర్ కనుగొనండి", "Ask the kitchen": "వంటగదిని అడగండి",
    "Search recipes, ingredients…": "వంటకాలు, పదార్థాలు వెతకండి…",
    "Point. Scan. Cook.": "చూడండి. స్కాన్ చేయండి. వండండి.", "Add manually": "మాన్యువల్‌గా జోడించండి", "Open my fridge": "నా ఫ్రిజ్ తెరవండి",
    "Photo scan": "ఫోటో స్కాన్", "Barcode": "బార్‌కోడ్", "Manual": "మాన్యువల్", "Start camera": "కెమెరా ప్రారంభించండి",
    "Upload photo": "ఫోటో అప్‌లోడ్", "Try a demo shelf": "డెమో షెల్ఫ్ చూడండి", "Capture shelf": "షెల్ఫ్ క్యాప్చర్",
    "Cancel": "రద్దు", "Scan again": "మళ్లీ స్కాన్", "Add selected to my fridge": "ఎంచుకున్నవి ఫ్రిజ్‌లో జోడించండి",
    "Camera live · fill the frame": "కెమెరా ఆన్ · ఫ్రేమ్ నింపండి", "Reading ingredients…": "పదార్థాలు చదువుతున్నాం…",
    "Analysing photo…": "ఫోటో విశ్లేషిస్తున్నాం…", "Ingredients": "పదార్థాలు", "Method": "విధానం", "Hostel hack.": "హాస్టల్ హ్యాక్.",
    "Save this recipe": "వంటకం సేవ్ చేయండి", "Cook this": "ఇది వండండి", "Cook with voice": "వాయిస్‌తో వండండి",
    "Ready to cook": "వండటానికి సిద్ధం", "All recipes": "అన్ని వంటకాలు", "Start cooking": "వంట ప్రారంభించండి",
    "Next step": "తదుపరి దశ", "Previous": "గత", "Repeat": "పునరావృతం", "Pause": "ఆపండి", "Stop": "నిలిపివేయండి",
    "Read ingredients": "పదార్థాలు చదవండి", "Step": "దశ", "Language": "భాష", "Choose your language": "మీ భాషను ఎంచుకోండి",
    "Close": "మూసివేయండి", "Listening…": "వింటున్నాం…", "Detected ingredient": "గుర్తించిన పదార్థం",
    "Pick ingredient": "పదార్థం ఎంచుకోండి", "Camera blocked": "కెమెరా నిరోధించబడింది", "Allow camera access": "కెమెరా అనుమతి ఇవ్వండి",
    "in fridge": "ఫ్రిజ్‌లో", "minutes": "నిమిషాలు", "protein": "ప్రోటీన్", "carbs": "కార్బ్స్", "fat": "ఫ్యాట్", "kcal": "కేలరీలు",
  },
  gu: {
    "Dashboard": "ડેશબોર્ડ", "My Fridge": "મારું ફ્રિજ", "Recipes": "રેસિપી", "Food Scanner": "ફૂડ સ્કેનર",
    "Nutrition": "પોષણ", "Basket": "બાસ્કેટ", "Community": "કોમ્યુનિટી", "Smart Meal Pro": "સ્માર્ટ મીલ પ્રો",
    "Operations": "ઓપરેશન્સ", "About the venture": "અમારા વિશે", "Kitchen": "રસોડું", "Shop": "શોપ",
    "Growth": "ગ્રોથ", "Company": "કંપની", "Find dinner": "ડિનર શોધો", "Ask the kitchen": "રસોડાને પૂછો",
    "Search recipes, ingredients…": "રેસિપી, સામગ્રી શોધો…",
    "Point. Scan. Cook.": "જુઓ. સ્કેન કરો. રાંધો.", "Add manually": "જાતે ઉમેરો", "Open my fridge": "મારું ફ્રિજ ખોલો",
    "Photo scan": "ફોટો સ્કેન", "Barcode": "બારકોડ", "Manual": "મેન્યુઅલ", "Start camera": "કેમેરા શરૂ કરો",
    "Upload photo": "ફોટો અપલોડ કરો", "Try a demo shelf": "ડેમો શેલ્ફ જુઓ", "Capture shelf": "શેલ્ફ કેપ્ચર કરો",
    "Cancel": "રદ કરો", "Scan again": "ફરી સ્કેન કરો", "Add selected to my fridge": "પસંદ કરેલા ફ્રિજમાં ઉમેરો",
    "Camera live · fill the frame": "કેમેરા ચાલુ · ફ્રેમ ભરો", "Reading ingredients…": "સામગ્રી વાંચીએ છીએ…",
    "Analysing photo…": "ફોટો તપાસીએ છીએ…", "Ingredients": "સામગ્રી", "Method": "રીત", "Hostel hack.": "હોસ્ટેલ હેક.",
    "Save this recipe": "રેસિપી સેવ કરો", "Cook this": "આ રાંધો", "Cook with voice": "અવાજથી રાંધો",
    "Ready to cook": "રાંધવા તૈયાર", "All recipes": "બધી રેસિપી", "Start cooking": "રાંધવાનું શરૂ કરો",
    "Next step": "આગળનું પગલું", "Previous": "પાછળ", "Repeat": "ફરી", "Pause": "થોભો", "Stop": "બંધ કરો",
    "Read ingredients": "સામગ્રી વાંચો", "Step": "પગલું", "Language": "ભાષા", "Choose your language": "તમારી ભાષા પસંદ કરો",
    "Close": "બંધ કરો", "Listening…": "સાંભળીએ છીએ…", "Detected ingredient": "ઓળખાયેલી સામગ્રી",
    "Pick ingredient": "સામગ્રી પસંદ કરો", "Camera blocked": "કેમેરા બંધ છે", "Allow camera access": "કેમેરાની પરવાનગી આપો",
    "in fridge": "ફ્રિજમાં", "minutes": "મિનિટ", "protein": "પ્રોટીન", "carbs": "કાર્બ્સ", "fat": "ફેટ", "kcal": "કેલરી",
  },
  kn: {
    "Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "My Fridge": "ನನ್ನ ಫ್ರಿಜ್", "Recipes": "ಪಾಕವಿಧಾನಗಳು", "Food Scanner": "ಫುಡ್ ಸ್ಕ್ಯಾನರ್",
    "Nutrition": "ಪೋಷಣೆ", "Basket": "ಬ್ಯಾಸ್ಕೆಟ್", "Community": "ಸಮುದಾಯ", "Smart Meal Pro": "ಸ್ಮಾರ್ಟ್ ಮೀಲ್ ಪ್ರೊ",
    "Operations": "ಕಾರ್ಯಾಚರಣೆಗಳು", "About the venture": "ನಮ್ಮ ಬಗ್ಗೆ", "Kitchen": "ಅಡುಗೆಮನೆ", "Shop": "ಶಾಪ್",
    "Growth": "ಬೆಳವಣಿಗೆ", "Company": "ಕಂಪನಿ", "Find dinner": "ಊಟ ಹುಡುಕಿ", "Ask the kitchen": "ಅಡುಗೆಮನೆಯನ್ನು ಕೇಳಿ",
    "Search recipes, ingredients…": "ಪಾಕವಿಧಾನ, ಪದಾರ್ಥ ಹುಡುಕಿ…",
    "Point. Scan. Cook.": "ನೋಡಿ. ಸ್ಕ್ಯಾನ್ ಮಾಡಿ. ಬೇಯಿಸಿ.", "Add manually": "ಕೈಯಿಂದ ಸೇರಿಸಿ", "Open my fridge": "ನನ್ನ ಫ್ರಿಜ್ ತೆರೆಯಿರಿ",
    "Photo scan": "ಫೋಟೋ ಸ್ಕ್ಯಾನ್", "Barcode": "ಬಾರ್‌ಕೋಡ್", "Manual": "ಕೈಪಿಡಿ", "Start camera": "ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ",
    "Upload photo": "ಫೋಟೋ ಅಪ್‌ಲೋಡ್", "Try a demo shelf": "ಡೆಮೊ ಶೆಲ್ಫ್ ನೋಡಿ", "Capture shelf": "ಶೆಲ್ಫ್ ಕ್ಯಾಪ್ಚರ್",
    "Cancel": "ರದ್ದು", "Scan again": "ಮತ್ತೆ ಸ್ಕ್ಯಾನ್", "Add selected to my fridge": "ಆಯ್ಕೆ ಮಾಡಿದ್ದನ್ನು ಫ್ರಿಜ್‌ಗೆ ಸೇರಿಸಿ",
    "Camera live · fill the frame": "ಕ್ಯಾಮೆರಾ ಆನ್ · ಫ್ರೇಮ್ ತುಂಬಿಸಿ", "Reading ingredients…": "ಪದಾರ್ಥ ಓದುತ್ತಿದ್ದೇವೆ…",
    "Analysing photo…": "ಫೋಟೋ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ…", "Ingredients": "ಪದಾರ್ಥಗಳು", "Method": "ವಿಧಾನ", "Hostel hack.": "ಹಾಸ್ಟೆಲ್ ಹ್ಯಾಕ್.",
    "Save this recipe": "ಪಾಕವಿಧಾನ ಉಳಿಸಿ", "Cook this": "ಇದನ್ನು ಬೇಯಿಸಿ", "Cook with voice": "ಧ್ವನಿಯಿಂದ ಬೇಯಿಸಿ",
    "Ready to cook": "ಬೇಯಿಸಲು ಸಿದ್ಧ", "All recipes": "ಎಲ್ಲಾ ಪಾಕವಿಧಾನ", "Start cooking": "ಅಡುಗೆ ಪ್ರಾರಂಭಿಸಿ",
    "Next step": "ಮುಂದಿನ ಹಂತ", "Previous": "ಹಿಂದಿನ", "Repeat": "ಪುನರಾವರ್ತಿಸಿ", "Pause": "ವಿರಾಮ", "Stop": "ನಿಲ್ಲಿಸಿ",
    "Read ingredients": "ಪದಾರ್ಥ ಓದಿ", "Step": "ಹಂತ", "Language": "ಭಾಷೆ", "Choose your language": "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    "Close": "ಮುಚ್ಚಿ", "Listening…": "ಕೇಳುತ್ತಿದ್ದೇವೆ…", "Detected ingredient": "ಗುರುತಿಸಿದ ಪದಾರ್ಥ",
    "Pick ingredient": "ಪದಾರ್ಥ ಆಯ್ಕೆಮಾಡಿ", "Camera blocked": "ಕ್ಯಾಮೆರಾ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ", "Allow camera access": "ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನೀಡಿ",
    "in fridge": "ಫ್ರಿಜ್‌ನಲ್ಲಿ", "minutes": "ನಿಮಿಷ", "protein": "ಪ್ರೋಟೀನ್", "carbs": "ಕಾರ್ಬ್ಸ್", "fat": "ಕೊಬ್ಬು", "kcal": "ಕ್ಯಾಲೊರಿ",
  },
  ml: {
    "Dashboard": "ഡാഷ്ബോർഡ്", "My Fridge": "എന്റെ ഫ്രിജ്", "Recipes": "പാചകക്കുറിപ്പുകൾ", "Food Scanner": "ഫുഡ് സ്കാനർ",
    "Nutrition": "പോഷണം", "Basket": "ബാസ്കറ്റ്", "Community": "കമ്മ്യൂണിറ്റി", "Smart Meal Pro": "സ്മാർട്ട് മീൽ പ്രോ",
    "Operations": "ഓപ്പറേഷൻസ്", "About the venture": "ഞങ്ങളെക്കുറിച്ച്", "Kitchen": "അടുക്കള", "Shop": "ഷോപ്പ്",
    "Growth": "വളർച്ച", "Company": "കമ്പനി", "Find dinner": "അത്താഴം കണ്ടെത്തുക", "Ask the kitchen": "അടുക്കളയോട് ചോദിക്കുക",
    "Search recipes, ingredients…": "പാചകക്കുറിപ്പ്, ചേരുവകൾ തിരയുക…",
    "Point. Scan. Cook.": "നോക്കുക. സ്കാൻ ചെയ്യുക. പാകം ചെയ്യുക.", "Add manually": "സ്വയം ചേർക്കുക", "Open my fridge": "എന്റെ ഫ്രിജ് തുറക്കുക",
    "Photo scan": "ഫോട്ടോ സ്കാൻ", "Barcode": "ബാർകോഡ്", "Manual": "മാനുവൽ", "Start camera": "ക്യാമറ തുടങ്ങുക",
    "Upload photo": "ഫോട്ടോ അപ്‌ലോഡ്", "Try a demo shelf": "ഡെമോ ഷെൽഫ് കാണുക", "Capture shelf": "ഷെൽഫ് ക്യാപ്ചർ",
    "Cancel": "റദ്ദാക്കുക", "Scan again": "വീണ്ടും സ്കാൻ", "Add selected to my fridge": "തിരഞ്ഞെടുത്തവ ഫ്രിജിൽ ചേർക്കുക",
    "Camera live · fill the frame": "ക്യാമറ ഓൺ · ഫ്രെയിം നിറയ്ക്കുക", "Reading ingredients…": "ചേരുവകൾ വായിക്കുന്നു…",
    "Analysing photo…": "ഫോട്ടോ പരിശോധിക്കുന്നു…", "Ingredients": "ചേരുവകൾ", "Method": "രീതി", "Hostel hack.": "ഹോസ്റ്റൽ ഹാക്ക്.",
    "Save this recipe": "പാചകക്കുറിപ്പ് സേവ് ചെയ്യുക", "Cook this": "ഇത് പാകം ചെയ്യുക", "Cook with voice": "ശബ്ദത്തോടെ പാകം ചെയ്യുക",
    "Ready to cook": "പാകം ചെയ്യാൻ തയ്യാർ", "All recipes": "എല്ലാ പാചകക്കുറിപ്പുകളും", "Start cooking": "പാകം ചെയ്യാൻ തുടങ്ങുക",
    "Next step": "അടുത്ത ഘട്ടം", "Previous": "മുൻപത്തെ", "Repeat": "ആവർത്തിക്കുക", "Pause": "നിർത്തുക", "Stop": "അവസാനിപ്പിക്കുക",
    "Read ingredients": "ചേരുവകൾ വായിക്കുക", "Step": "ഘട്ടം", "Language": "ഭാഷ", "Choose your language": "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",
    "Close": "അടയ്ക്കുക", "Listening…": "കേൾക്കുന്നു…", "Detected ingredient": "കണ്ടെത്തിയ ചേരുവ",
    "Pick ingredient": "ചേരുവ തിരഞ്ഞെടുക്കുക", "Camera blocked": "ക്യാമറ തടഞ്ഞു", "Allow camera access": "ക്യാമറ അനുമതി നൽകുക",
    "in fridge": "ഫ്രിജിൽ", "minutes": "മിനിറ്റ്", "protein": "പ്രോട്ടീൻ", "carbs": "കാർബ്സ്", "fat": "കൊഴുപ്പ്", "kcal": "കലോറി",
  },
  ur: {
    "Dashboard": "ڈیش بورڈ", "My Fridge": "میرا فریج", "Recipes": "ترکیبیں", "Food Scanner": "فوڈ اسکینر",
    "Nutrition": "غذائیت", "Basket": "باسکٹ", "Community": "کمیونٹی", "Smart Meal Pro": "اسمارٹ میل پرو",
    "Operations": "آپریشنز", "About the venture": "ہمارے بارے میں", "Kitchen": "باورچی خانہ", "Shop": "شاپ",
    "Growth": "گروتھ", "Company": "کمپنی", "Find dinner": "ڈنر تلاش کریں", "Ask the kitchen": "باورچی خانے سے پوچھیں",
    "Search recipes, ingredients…": "ترکیبیں، اجزاء تلاش کریں…",
    "Point. Scan. Cook.": "دیکھیں۔ اسکین کریں۔ پکائیں۔", "Add manually": "خود شامل کریں", "Open my fridge": "میرا فریج کھولیں",
    "Photo scan": "فوٹو اسکین", "Barcode": "بارکوڈ", "Manual": "دستی", "Start camera": "کیمرہ شروع کریں",
    "Upload photo": "فوٹو اپ لوڈ کریں", "Try a demo shelf": "ڈیمو شیلف دیکھیں", "Capture shelf": "شیلف کیپچر کریں",
    "Cancel": "منسوخ", "Scan again": "دوبارہ اسکین", "Add selected to my fridge": "منتخب اشیاء فریج میں شامل کریں",
    "Camera live · fill the frame": "کیمرہ آن · فریم بھریں", "Reading ingredients…": "اجزاء پڑھ رہے ہیں…",
    "Analysing photo…": "فوٹو جانچ رہے ہیں…", "Ingredients": "اجزاء", "Method": "طریقہ", "Hostel hack.": "ہاسٹل ہیک.",
    "Save this recipe": "ترکیب محفوظ کریں", "Cook this": "یہ پکائیں", "Cook with voice": "آواز سے پکائیں",
    "Ready to cook": "پکانے کے لیے تیار", "All recipes": "تمام ترکیبیں", "Start cooking": "پکانا شروع کریں",
    "Next step": "اگلا مرحلہ", "Previous": "پچھلا", "Repeat": "دہرائیں", "Pause": "روکیں", "Stop": "بند کریں",
    "Read ingredients": "اجزاء پڑھیں", "Step": "مرحلہ", "Language": "زبان", "Choose your language": "اپنی زبان منتخب کریں",
    "Close": "بند کریں", "Listening…": "سن رہے ہیں…", "Detected ingredient": "شناخت شدہ جزو",
    "Pick ingredient": "جزو منتخب کریں", "Camera blocked": "کیمرہ بند ہے", "Allow camera access": "کیمرہ اجازت دیں",
    "in fridge": "فریج میں", "minutes": "منٹ", "protein": "پروٹین", "carbs": "کاربس", "fat": "چکنائی", "kcal": "کیلوری",
  },
  es: {
    "Dashboard": "Panel", "My Fridge": "Mi nevera", "Recipes": "Recetas", "Food Scanner": "Escáner de comida",
    "Nutrition": "Nutrición", "Basket": "Cesta", "Community": "Comunidad", "Smart Meal Pro": "Smart Meal Pro",
    "Operations": "Operaciones", "About the venture": "Sobre nosotros", "Kitchen": "Cocina", "Shop": "Tienda",
    "Growth": "Crecimiento", "Company": "Empresa", "Find dinner": "Buscar cena", "Ask the kitchen": "Preguntar a la cocina",
    "Search recipes, ingredients…": "Buscar recetas, ingredientes…",
    "Point. Scan. Cook.": "Apunta. Escanea. Cocina.", "Add manually": "Añadir a mano", "Open my fridge": "Abrir mi nevera",
    "Photo scan": "Escaneo de foto", "Barcode": "Código de barras", "Manual": "Manual", "Start camera": "Iniciar cámara",
    "Upload photo": "Subir foto", "Try a demo shelf": "Probar estante demo", "Capture shelf": "Capturar estante",
    "Cancel": "Cancelar", "Scan again": "Escanear de nuevo", "Add selected to my fridge": "Añadir seleccionados a mi nevera",
    "Camera live · fill the frame": "Cámara activa · llena el encuadre", "Reading ingredients…": "Leyendo ingredientes…",
    "Analysing photo…": "Analizando foto…", "Ingredients": "Ingredientes", "Method": "Método", "Hostel hack.": "Truco de residencia.",
    "Save this recipe": "Guardar receta", "Cook this": "Cocinar esto", "Cook with voice": "Cocinar con voz",
    "Ready to cook": "Listo para cocinar", "All recipes": "Todas las recetas", "Start cooking": "Empezar a cocinar",
    "Next step": "Siguiente paso", "Previous": "Anterior", "Repeat": "Repetir", "Pause": "Pausar", "Stop": "Detener",
    "Read ingredients": "Leer ingredientes", "Step": "Paso", "Language": "Idioma", "Choose your language": "Elige tu idioma",
    "Close": "Cerrar", "Listening…": "Escuchando…", "Detected ingredient": "Ingrediente detectado",
    "Pick ingredient": "Elegir ingrediente", "Camera blocked": "Cámara bloqueada", "Allow camera access": "Permitir cámara",
    "in fridge": "en la nevera", "minutes": "minutos", "protein": "proteína", "carbs": "carbohidratos", "fat": "grasa", "kcal": "kcal",
  },
};

/* Page-level copy. Long-form stories stay in English; these headings make the
   language switch visible across every screen. */
const PAGE_I18N = {
  hi: {
    "Good morning": "सुप्रभात", "Good afternoon": "नमस्ते", "Good evening": "शुभ संध्या", "Good night": "शुभ रात्रि",
    "The fridge, digitised.": "फ्रिज, अब डिजिटल।",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.": "शेल्फ स्कैन करें या जो पहले से है वह जोड़ें। स्मार्ट मील सिर्फ़ वही सुझाता है जो आप सच में पका सकते हैं।",
    "15 minutes. Hostel budget.": "15 मिनट। हॉस्टल बजट।",
    "14 recipes, ranked by what is already in your kitchen.": "14 रेसिपी, आपकी रसोई में मौजूद चीज़ों के हिसाब से।",
    "Eating well, without a food diary.": "अच्छा खाएँ, फूड डायरी के बिना।",
    "Only the missing bits.": "सिर्फ़ जो कम है।",
    "Your basket is grouped by the partner who can actually deliver it.": "आपकी बास्केट उस पार्टनर के हिसाब से है जो सच में डिलीवर कर सकता है।",
    "Cook together, complain together.": "साथ पकाएँ, साथ शिकायत करें।",
    "A 500-person WhatsApp inner circle, now with a home.": "500 लोगों का WhatsApp इनर सर्कल, अब एक घर के साथ।",
    "Rs 99. Less than one delivery.": "Rs 99. एक डिलीवरी से भी कम।",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.": "अनलिमिटेड रेस्क्यू, पूरा पोषण और प्राथमिकता सपोर्ट। एक टैप में रद्द करें।",
    "The business, on one screen.": "पूरा बिज़नेस, एक स्क्रीन पर।",
    "Quality is a system, not a mood.": "गुणवत्ता एक सिस्टम है, मूड नहीं।",
    "Reach, revenue and the next 90 days.": "पहुँच, कमाई और अगले 90 दिन।",
    "Five founders, one owner per number.": "पाँच फाउंडर, हर आँकड़े का एक मालिक।",
    "Live operating data from across the Smart Meal kitchen network.": "स्मार्ट मील किचन नेटवर्क का लाइव ऑपरेटिंग डेटा।",
    "Turn a fridge shelf, a packet or a barcode into ingredients — no typing.": "फ्रिज शेल्फ, पैकेट या बारकोड को सामग्री में बदलें — टाइप किए बिना।",
    "THE 6 PM FRIDGE RESCUE": "शाम 6 बजे की फ्रिज रेस्क्यू",
    "Dinner is already": "डिनर पहले से",
    "in your kitchen.": "आपकी रसोई में है।",
    "Smart Meal turns what is already in your kitchen into a 15-minute meal — then routes only the missing bits to a partner.": "स्मार्ट मील आपकी रसोई में मौजूद चीज़ों से 15 मिनट का खाना बनाता है — और सिर्फ़ जो कम है उसे पार्टनर से मँगवाता है।",
    "Find my dinner": "मेरा डिनर खोजें",
    "Scan fridge": "फ्रिज स्कैन करें",
    "Cook from my fridge": "मेरे फ्रिज से पकाएँ",
    "pantry items": "फ्रिज में चीज़ें",
    "ready to cook": "पकाने को तैयार",
    "kcal today": "आज की कैलोरी",
    "day streak": "दिन की स्ट्रीक",
    "food rescued this month": "इस महीने बचाया खाना",
    "saved by cooking at home": "घर पर पकाकर बचाए",
    "delivery orders avoided": "डिलीवरी ऑर्डर टाले",
    "ZERO-WASTE KITCHEN": "ज़ीरो-वेस्ट किचन",
    "Your plate": "आपकी थाली",
    "Water": "पानी",
    "Best matches": "सबसे अच्छे मैच",
    "Open community": "कम्युनिटी खोलें",
    "Open challenge": "चैलेंज खोलें",
  },
  pa: {
    "Good morning": "ਸ਼ੁਭ ਸਵੇਰ", "Good afternoon": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "Good evening": "ਸ਼ੁਭ ਸ਼ਾਮ", "Good night": "ਸ਼ੁਭ ਰਾਤ",
    "The fridge, digitised.": "ਫਰਿੱਜ, ਹੁਣ ਡਿਜੀਟਲ।",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.": "ਸ਼ੈਲਫ ਸਕੈਨ ਕਰੋ ਜਾਂ ਜੋ ਪਹਿਲਾਂ ਹੈ ਉਹ ਜੋੜੋ। ਸਮਾਰਟ ਮੀਲ ਸਿਰਫ਼ ਉਹੀ ਸੁਝਾਉਂਦਾ ਹੈ ਜੋ ਤੁਸੀਂ ਸੱਚਮੁੱਚ ਪਕਾ ਸਕਦੇ ਹੋ।",
    "15 minutes. Hostel budget.": "15 ਮਿੰਟ। ਹੋਸਟਲ ਬਜਟ।",
    "14 recipes, ranked by what is already in your kitchen.": "14 ਰੈਸਿਪੀਆਂ, ਤੁਹਾਡੀ ਰਸੋਈ ਵਿੱਚ ਮੌਜੂਦ ਚੀਜ਼ਾਂ ਅਨੁਸਾਰ।",
    "Eating well, without a food diary.": "ਚੰਗਾ ਖਾਓ, ਫੂਡ ਡਾਇਰੀ ਤੋਂ ਬਿਨਾਂ।",
    "Only the missing bits.": "ਸਿਰਫ਼ ਜੋ ਘੱਟ ਹੈ।",
    "Your basket is grouped by the partner who can actually deliver it.": "ਤੁਹਾਡੀ ਬਾਸਕਟ ਉਸ ਪਾਰਟਨਰ ਅਨੁਸਾਰ ਹੈ ਜੋ ਸੱਚਮੁੱਚ ਡਿਲੀਵਰ ਕਰ ਸਕਦਾ ਹੈ।",
    "Cook together, complain together.": "ਨਾਲ ਪਕਾਓ, ਨਾਲ ਸ਼ਿਕਾਇਤ ਕਰੋ।",
    "A 500-person WhatsApp inner circle, now with a home.": "500 ਲੋਕਾਂ ਦਾ WhatsApp ਇਨਰ ਸਰਕਲ, ਹੁਣ ਇੱਕ ਘਰ ਨਾਲ।",
    "Rs 99. Less than one delivery.": "Rs 99. ਇੱਕ ਡਿਲੀਵਰੀ ਤੋਂ ਵੀ ਘੱਟ।",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.": "ਅਣਲਿਮਿਟਡ ਰੈਸਕਿਊ, ਪੂਰਾ ਪੋਸ਼ਣ ਅਤੇ ਤਰਜੀਹੀ ਸਹਾਇਤਾ। ਇੱਕ ਟੈਪ ਵਿੱਚ ਰੱਦ ਕਰੋ।",
    "The business, on one screen.": "ਪੂਰਾ ਕਾਰੋਬਾਰ, ਇੱਕ ਸਕਰੀਨ ਉੱਤੇ।",
    "Quality is a system, not a mood.": "ਗੁਣਵੱਤਾ ਇੱਕ ਸਿਸਟਮ ਹੈ, ਮੂਡ ਨਹੀਂ।",
    "Reach, revenue and the next 90 days.": "ਪਹੁੰਚ, ਕਮਾਈ ਅਤੇ ਅਗਲੇ 90 ਦਿਨ।",
    "Five founders, one owner per number.": "ਪੰਜ ਫਾਊਂਡਰ, ਹਰ ਅੰਕੜੇ ਦਾ ਇੱਕ ਮਾਲਕ।",
    "Live operating data from across the Smart Meal kitchen network.": "ਸਮਾਰਟ ਮੀਲ ਕਿਚਨ ਨੈੱਟਵਰਕ ਦਾ ਲਾਈਵ ਓਪਰੇਟਿੰਗ ਡੇਟਾ।",
    "Turn a fridge shelf, a packet or a barcode into ingredients — no typing.": "ਫਰਿੱਜ ਸ਼ੈਲਫ, ਪੈਕਟ ਜਾਂ ਬਾਰਕੋਡ ਨੂੰ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ — ਟਾਈਪ ਕੀਤੇ ਬਿਨਾਂ।",
  },
  mr: {
    "Good morning": "सुप्रभात", "Good afternoon": "नमस्कार", "Good evening": "शुभ संध्याकाळ", "Good night": "शुभ रात्री",
    "The fridge, digitised.": "फ्रिज, आता डिजिटल.",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.": "शेल्फ स्कॅन करा किंवा जे आहे ते जोडा. स्मार्ट मील फक्त तेच सुचवते जे तुम्ही खरोखर शिजवू शकता.",
    "15 minutes. Hostel budget.": "15 मिनिटे. हॉस्टेल बजेट.",
    "14 recipes, ranked by what is already in your kitchen.": "14 रेसिपी, तुमच्या किचनमधील साहित्यानुसार.",
    "Eating well, without a food diary.": "चांगले खा, फूड डायरीशिवाय.",
    "Only the missing bits.": "फक्त जे कमी आहे.",
    "Your basket is grouped by the partner who can actually deliver it.": "तुमची बास्केट ज्या पार्टनरकडून खरोखर डिलिव्हरी होऊ शकते त्यानुसार आहे.",
    "Cook together, complain together.": "एकत्र शिजवा, एकत्र तक्रार करा.",
    "A 500-person WhatsApp inner circle, now with a home.": "500 लोकांचे WhatsApp इनर सर्कल, आता एका घरासह.",
    "Rs 99. Less than one delivery.": "Rs 99. एका डिलिव्हरीपेक्षा कमी.",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.": "अनलिमिटेड रेस्क्यू, संपूर्ण पोषण आणि प्राधान्य सपोर्ट. एका टॅपमध्ये रद्द करा.",
    "The business, on one screen.": "संपूर्ण व्यवसाय, एका स्क्रीनवर.",
    "Quality is a system, not a mood.": "गुणवत्ता एक सिस्टम आहे, मूड नाही.",
    "Reach, revenue and the next 90 days.": "पोहोच, कमाई आणि पुढील 90 दिवस.",
    "Five founders, one owner per number.": "पाच फाउंडर, प्रत्येक आकड्याचा एक मालक.",
    "Live operating data from across the Smart Meal kitchen network.": "स्मार्ट मील किचन नेटवर्कचा लाइव्ह ऑपरेटिंग डेटा.",
    "Turn a fridge shelf, a packet or a barcode into ingredients — no typing.": "फ्रिज शेल्फ, पॅकेट किंवा बारकोड साहित्यात बदला — टाइप न करता.",
  },
  bn: {
    "Good morning": "শুভ সকাল", "Good afternoon": "নমস্কার", "Good evening": "শুভ সন্ধ্যা", "Good night": "শুভ রাত্রি",
    "The fridge, digitised.": "ফ্রিজ, এখন ডিজিটাল।",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.": "শেলফ স্ক্যান করুন বা যা আছে যোগ করুন। স্মার্ট মিল শুধু তাই প্রস্তাব করে যা আপনি সত্যিই রান্না করতে পারেন।",
    "15 minutes. Hostel budget.": "১৫ মিনিট। হোস্টেল বাজেট।",
    "14 recipes, ranked by what is already in your kitchen.": "১৪টি রেসিপি, আপনার রান্নাঘরে যা আছে তার ভিত্তিতে।",
    "Eating well, without a food diary.": "ভালো খান, ফুড ডায়েরি ছাড়াই।",
    "Only the missing bits.": "শুধু যা নেই।",
    "Your basket is grouped by the partner who can actually deliver it.": "আপনার বাস্কেট সেই পার্টনার অনুযায়ী যিনি সত্যিই ডেলিভারি করতে পারেন।",
    "Cook together, complain together.": "একসাথে রান্না করুন, একসাথে অভিযোগ করুন।",
    "A 500-person WhatsApp inner circle, now with a home.": "৫০০ জনের WhatsApp ইননার সার্কেল, এখন একটি ঠিকানা সহ।",
    "Rs 99. Less than one delivery.": "Rs 99. একটি ডেলিভারির চেয়েও কম।",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.": "আনলিমিটেড রেসকিউ, সম্পূর্ণ পুষ্টি ও অগ্রাধিকার সাপোর্ট। এক ট্যাপে বাতিল করুন।",
    "The business, on one screen.": "পুরো ব্যবসা, এক স্ক্রিনে।",
    "Quality is a system, not a mood.": "গুণমান একটি সিস্টেম, মুড নয়।",
    "Reach, revenue and the next 90 days.": "পৌঁছানো, আয় এবং পরবর্তী ৯০ দিন।",
    "Five founders, one owner per number.": "পাঁচ প্রতিষ্ঠাতা, প্রতিটি সংখ্যার এক মালিক।",
    "Live operating data from across the Smart Meal kitchen network.": "স্মার্ট মিল কিচেন নেটওয়ার্কের লাইভ অপারেটিং ডেটা।",
    "Turn a fridge shelf, a packet or a barcode into ingredients — no typing.": "ফ্রিজ শেলফ, প্যাকেট বা বারকোডকে উপকরণে বদলান — টাইপ না করেই।",
  },
  ta: {
    "Good morning": "காலை வணக்கம்", "Good afternoon": "மதிய வணக்கம்", "Good evening": "மாலை வணக்கம்", "Good night": "இரவு வணக்கம்",
    "The fridge, digitised.": "ஃப்ரிட்ஜ், இப்போது டிஜிட்டல்.",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.": "அலமாரியை ஸ்கேன் செய்யுங்கள் அல்லது இருப்பதைச் சேர்க்கவும். நீங்கள் உண்மையில் சமைக்கக்கூடியதை மட்டுமே ஸ்மார்ட் மீல் பரிந்துரைக்கும்.",
    "15 minutes. Hostel budget.": "15 நிமிடங்கள். ஹாஸ்டல் பட்ஜெட்.",
    "14 recipes, ranked by what is already in your kitchen.": "14 செய்முறைகள், உங்கள் சமையலறையில் இருப்பதற்கு ஏற்ப.",
    "Eating well, without a food diary.": "உணவு டைரி இல்லாமல் நன்றாக சாப்பிடுங்கள்.",
    "Only the missing bits.": "இல்லாதவை மட்டும்.",
    "Your basket is grouped by the partner who can actually deliver it.": "உண்மையில் டெலிவரி செய்யக்கூடிய பார்ட்னரின்படி உங்கள் பாஸ்கெட் பிரிக்கப்பட்டுள்ளது.",
    "Cook together, complain together.": "ஒன்றாக சமைக்கலாம், ஒன்றாக புகார் சொல்லலாம்.",
    "A 500-person WhatsApp inner circle, now with a home.": "500 பேரின் WhatsApp இன்னர் சர்க்கிள், இப்போது ஒரு வீட்டுடன்.",
    "Rs 99. Less than one delivery.": "Rs 99. ஒரு டெலிவரியை விட குறைவு.",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.": "வரம்பற்ற ரெஸ்க்யூ, முழு ஊட்டச்சத்து மற்றும் முன்னுரிமை ஆதரவு. ஒரு தட்டில் ரத்து செய்யுங்கள்.",
    "The business, on one screen.": "முழு வணிகமும், ஒரு திரையில்.",
    "Quality is a system, not a mood.": "தரம் ஒரு அமைப்பு, மனநிலை அல்ல.",
    "Reach, revenue and the next 90 days.": "அணுகல், வருவாய் மற்றும் அடுத்த 90 நாட்கள்.",
    "Five founders, one owner per number.": "ஐந்து நிறுவனர்கள், ஒவ்வொரு எண்ணுக்கும் ஒரு பொறுப்பாளர்.",
    "Live operating data from across the Smart Meal kitchen network.": "ஸ்மார்ட் மீல் சமையலறை நெட்வொர்க்கின் நேரடி இயக்கத் தரவு.",
    "Turn a fridge shelf, a packet or a barcode into ingredients — no typing.": "ஃப்ரிட்ஜ் அலமாரி, பாக்கெட் அல்லது பார்கோடை பொருட்களாக மாற்றுங்கள் — தட்டச்சு இல்லாமல்.",
  },
};

/* Recipe names and spoken steps for the three full voice languages. */
const RECIPE_I18N = {
  hi: {
    "paneer-bowl": { name: "पनीर भुर्जी बाउल", steps: [
      "पनीर को क्रम्बल करके अलग रखें। प्याज़ और टमाटर काट लें।",
      "तेल गरम करें, ज़ीरा चटकाएँ, फिर प्याज़ को दो मिनट तक भूनें।",
      "टमाटर, मिर्च और नमक डालें; टमाटर गलने तक पकाएँ।",
      "पनीर दो मिनट के लिए मिलाएँ, गैस बंद करें और ऊपर से दही डालकर चावल के साथ परोसें।",
    ] },
    "veg-pasta": { name: "वेज पास्ता", steps: [
      "पास्ता को नमक वाले पानी में उबालें; आधा कप पानी बचा लें।",
      "तेल में लहसुन, प्याज़ और शिमला मिर्च को तीन मिनट भूनें।",
      "कटा टमाटर और थोड़ा पास्ता पानी डालें; चार मिनट उबालें।",
      "पास्ता और चीज़ मिलाएँ, मसाला डालें और गरम परोसें।",
    ] },
    "egg-fried-rice": { name: "एग फ्राइड राइस", steps: [
      "अंडों को चुटकी नमक के साथ फेंटें। गाजर और प्याज़ काटें।",
      "गरम तेल में अंडे भूनें और एक तरफ कर दें।",
      "सब्ज़ियाँ और चावल डालें; तेज़ आँच पर तीन मिनट भूनें।",
      "मसाला डालें, अंडा मिलाएँ और धनिया से सजाएँ।",
    ] },
    "chana-chaat": { name: "छोले चाट", steps: [
      "छोलों को धोकर पानी निकाल लें।",
      "प्याज़, टमाटर और धनिया बारीक काटें।",
      "सबको नींबू, मिर्च और नमक के साथ मिलाएँ।",
      "पाँच मिनट रखें ताकि नींबू का स्वाद खुल जाए।",
    ] },
    "banana-oats": { name: "बनाना ओट पैनकेक", steps: [
      "ओट्स, केला, अंडा और दूध को गाढ़े बैटर में ब्लेंड करें।",
      "बैटर को तीन मिनट रखें।",
      "हल्के तेल वाले पैन पर छोटे पैनकेक दो मिनट हर तरफ पकाएँ।",
      "स्टैक करें और ऊपर शहद डालें।",
    ] },
    "spinach-dal": { name: "पालक दाल", steps: [
      "दाल धोएँ और कुकर में हल्दी, टमाटर और दो कप पानी के साथ डालें।",
      "तीन सीटी तक पकाएँ, या ढककर पंद्रह मिनट उबालें।",
      "कटी पालक मिलाएँ और दो मिनट और पकाएँ।",
      "एक चम्मच तेल में ज़ीरा और लहसुन तड़का लगाकर दाल पर डालें।",
    ] },
    "soya-chilli": { name: "सोया चिली", steps: [
      "सोया चंक्स को नमक वाले पानी में पाँच मिनट उबालें; पानी निचोड़ लें।",
      "तेज़ आँच पर लहसुन, प्याज़ और शिमला मिर्च भूनें।",
      "टमाटर, मिर्च और थोड़ा पानी डालकर गाढ़ी सॉस बनाएँ।",
      "सोया मिलाएँ और तीन मिनट उबालें।",
    ] },
    "curd-rice": { name: "दही चावल", steps: [
      "गरम चावल को चुटकी नमक के साथ थोड़ा मैश करें।",
      "चावल गरम रहते ही दही मिलाएँ, बहुत गरम न हो।",
      "कद्दूकस किया खीरा और धनिया मिलाएँ।",
      "एक चम्मच तेल में ज़ीरा तड़का लगाकर ऊपर डालें।",
    ] },
    "pb-toast": { name: "पीनट बटर टोस्ट", steps: [
      "ब्रेड को टोस्ट करें ताकि वह अपनी शक्ल बनाए रखे।",
      "पीनट बटर को किनारे तक फैलाएँ।",
      "केले के स्लाइस और थोड़ा शहद डालें।",
      "तुरंत खाएँ। यह इंतज़ार करने वाला नाश्ता नहीं है।",
    ] },
    "aloo-toast": { name: "मसाला आलू टोस्ट", steps: [
      "आलू को उबालें या माइक्रोवेव करें जब तक नरम हो जाएँ, फिर मैश करें।",
      "कटा प्याज़, मिर्च, हल्दी और नमक मिलाएँ।",
      "ब्रेड पर मोटी परत लगाएँ।",
      "थोड़े तेल वाले पैन में दोनों तरफ कुरकुरा होने तक टोस्ट करें।",
    ] },
    "tomato-noodles": { name: "टमाटर गार्लिक नूडल्स", steps: [
      "नूडल्स उबालें और एक कप पानी बचा लें।",
      "तेल में लहसुन और प्याज़ को खुशबू आने तक भूनें।",
      "टमाटर, मिर्च और नमक डालें; चार मिनट पकाएँ।",
      "थोड़ा नूडल पानी डालकर नूडल्स मिलाएँ।",
    ] },
    "chicken-stirfry": { name: "चिकन स्टर फ्राई", steps: [
      "चिकन को छोटा काटें ताकि जल्दी पके। नमक और मिर्च लगाएँ।",
      "गरम पैन में चार मिनट सियर करें, फिर अलग रखें।",
      "लहसुन, प्याज़ और शिमला मिर्च तीन मिनट भूनें।",
      "चिकन वापस डालें, चावल मिलाएँ और दो मिनट भूनें।",
    ] },
    "mushroom-omelette": { name: "मशरूम चीज़ ऑमलेट", steps: [
      "मशरूम काटें और मक्खन में सुनहरा होने तक भूनें।",
      "अंडों को नमक के साथ फेंटकर मशरूम पर डालें।",
      "धीमी आँच पर लगभग सेट होने तक पकाएँ, फिर चीज़ बिखेरें।",
      "मोड़ें, एक मिनट रखें और धनिया से सजाएँ।",
    ] },
    "lemon-rice": { name: "लेमन राइस", steps: [
      "चावल को गरम करें और दाने अलग रखें।",
      "तेल में ज़ीरा चटकाएँ, मटर डालें और दो मिनट पकाएँ।",
      "गैस बंद करें; नींबू का रस और नमक मिलाएँ।",
      "चावल मिलाएँ और दो मिनट रखें।",
    ] },
  },
  pa: {
    "paneer-bowl": { name: "ਪਨੀਰ ਭੁਰਜੀ ਬਾਊਲ", steps: [
      "ਪਨੀਰ ਨੂੰ ਕ੍ਰੰਬਲ ਕਰਕੇ ਇੱਕ ਪਾਸੇ ਰੱਖੋ। ਪਿਆਜ਼ ਅਤੇ ਟਮਾਟਰ ਕੱਟੋ।",
      "ਤੇਲ ਗਰਮ ਕਰੋ, ਜੀਰਾ ਚਟਕਾਓ, ਫਿਰ ਪਿਆਜ਼ ਦੋ ਮਿੰਟ ਭੁੰਨੋ।",
      "ਟਮਾਟਰ, ਮਿਰਚ ਅਤੇ ਲੂਣ ਪਾਓ; ਟਮਾਟਰ ਗਲਣ ਤੱਕ ਪਕਾਓ।",
      "ਪਨੀਰ ਦੋ ਮਿੰਟ ਮਿਲਾਓ, ਗੈਸ ਬੰਦ ਕਰੋ ਅਤੇ ਦਹੀਂ ਨਾਲ ਚੌਲਾਂ ਉੱਤੇ ਪਰੋਸੋ।",
    ] },
    "veg-pasta": { name: "ਵੈਜ ਪਾਸਤਾ", steps: [
      "ਪਾਸਤਾ ਨੂੰ ਲੂਣ ਵਾਲੇ ਪਾਣੀ ਵਿੱਚ ਉਬਾਲੋ; ਅੱਧਾ ਕੱਪ ਪਾਣੀ ਬਚਾਓ।",
      "ਤੇਲ ਵਿੱਚ ਲਹਿਸਣ, ਪਿਆਜ਼ ਅਤੇ ਸ਼ਿਮਲਾ ਮਿਰਚ ਤਿੰਨ ਮਿੰਟ ਭੁੰਨੋ।",
      "ਕੱਟਿਆ ਟਮਾਟਰ ਅਤੇ ਥੋੜ੍ਹਾ ਪਾਸਤਾ ਪਾਣੀ ਪਾਓ; ਚਾਰ ਮਿੰਟ ਉਬਾਲੋ।",
      "ਪਾਸਤਾ ਅਤੇ ਚੀਜ਼ ਮਿਲਾਓ, ਮਸਾਲਾ ਪਾਓ ਅਤੇ ਗਰਮ ਪਰੋਸੋ।",
    ] },
    "egg-fried-rice": { name: "ਅੰਡਾ ਫ੍ਰਾਈਡ ਰਾਈਸ", steps: [
      "ਅੰਡਿਆਂ ਨੂੰ ਚੁਟਕੀ ਲੂਣ ਨਾਲ ਫੈਂਟੋ। ਗਾਜਰ ਅਤੇ ਪਿਆਜ਼ ਕੱਟੋ।",
      "ਗਰਮ ਤੇਲ ਵਿੱਚ ਅੰਡੇ ਭੁੰਨੋ ਅਤੇ ਇੱਕ ਪਾਸੇ ਕਰੋ।",
      "ਸਬਜ਼ੀਆਂ ਅਤੇ ਚੌਲ ਪਾਓ; ਤੇਜ਼ ਅੱਗ ਉੱਤੇ ਤਿੰਨ ਮਿੰਟ ਭੁੰਨੋ।",
      "ਮਸਾਲਾ ਪਾਓ, ਅੰਡਾ ਮਿਲਾਓ ਅਤੇ ਧਨੀਆ ਨਾਲ ਸਜਾਓ।",
    ] },
    "chana-chaat": { name: "ਛੋਲੇ ਚਾਟ", steps: [
      "ਛੋਲਿਆਂ ਨੂੰ ਧੋ ਕੇ ਪਾਣੀ ਕੱਢੋ।",
      "ਪਿਆਜ਼, ਟਮਾਟਰ ਅਤੇ ਧਨੀਆ ਬਾਰੀਕ ਕੱਟੋ।",
      "ਸਭ ਨੂੰ ਨਿੰਬੂ, ਮਿਰਚ ਅਤੇ ਲੂਣ ਨਾਲ ਮਿਲਾਓ।",
      "ਪੰਜ ਮਿੰਟ ਰੱਖੋ ਤਾਂ ਜੋ ਨਿੰਬੂ ਦਾ ਸਵਾਦ ਖੁੱਲੇ।",
    ] },
    "banana-oats": { name: "ਕੇਲਾ ਓਟ ਪੈਨਕੇਕ", steps: [
      "ਓਟਸ, ਕੇਲਾ, ਅੰਡਾ ਅਤੇ ਦੁੱਧ ਨੂੰ ਗਾੜ੍ਹੇ ਬੈਟਰ ਵਿੱਚ ਬਲੈਂਡ ਕਰੋ।",
      "ਬੈਟਰ ਨੂੰ ਤਿੰਨ ਮਿੰਟ ਰੱਖੋ।",
      "ਹਲਕੇ ਤੇਲ ਵਾਲੇ ਪੈਨ ਉੱਤੇ ਛੋਟੇ ਪੈਨਕੇਕ ਦੋ ਮਿੰਟ ਹਰ ਪਾਸੇ ਪਕਾਓ।",
      "ਸਟੈਕ ਕਰੋ ਅਤੇ ਉੱਤੇ ਸ਼ਹਿਦ ਪਾਓ।",
    ] },
    "spinach-dal": { name: "ਪਾਲਕ ਦਾਲ", steps: [
      "ਦਾਲ ਧੋਵੋ ਅਤੇ ਕੁੱਕਰ ਵਿੱਚ ਹਲਦੀ, ਟਮਾਟਰ ਅਤੇ ਦੋ ਕੱਪ ਪਾਣੀ ਨਾਲ ਪਾਓ।",
      "ਤਿੰਨ ਸੀਟੀ ਤੱਕ ਪਕਾਓ, ਜਾਂ ਢੱਕ ਕੇ ਪੰਦਰਾਂ ਮਿੰਟ ਉਬਾਲੋ।",
      "ਕੱਟੀ ਪਾਲਕ ਮਿਲਾਓ ਅਤੇ ਦੋ ਮਿੰਟ ਹੋਰ ਪਕਾਓ।",
      "ਇੱਕ ਚਮਚ ਤੇਲ ਵਿੱਚ ਜੀਰਾ ਅਤੇ ਲਹਿਸਣ ਦਾ ਤੜਕਾ ਲਗਾ ਕੇ ਦਾਲ ਉੱਤੇ ਪਾਓ।",
    ] },
    "soya-chilli": { name: "ਸੋਇਆ ਚਿਲੀ", steps: [
      "ਸੋਇਆ ਚੰਕਸ ਨੂੰ ਲੂਣ ਵਾਲੇ ਪਾਣੀ ਵਿੱਚ ਪੰਜ ਮਿੰਟ ਉਬਾਲੋ; ਪਾਣੀ ਨਿਚੋੜੋ।",
      "ਤੇਜ਼ ਅੱਗ ਉੱਤੇ ਲਹਿਸਣ, ਪਿਆਜ਼ ਅਤੇ ਸ਼ਿਮਲਾ ਮਿਰਚ ਭੁੰਨੋ।",
      "ਟਮਾਟਰ, ਮਿਰਚ ਅਤੇ ਥੋੜ੍ਹਾ ਪਾਣੀ ਪਾ ਕੇ ਗਾੜ੍ਹੀ ਸਾਸ ਬਣਾਓ।",
      "ਸੋਇਆ ਮਿਲਾਓ ਅਤੇ ਤਿੰਨ ਮਿੰਟ ਉਬਾਲੋ।",
    ] },
    "curd-rice": { name: "ਦਹੀਂ ਚੌਲ", steps: [
      "ਗਰਮ ਚੌਲਾਂ ਨੂੰ ਚੁਟਕੀ ਲੂਣ ਨਾਲ ਥੋੜ੍ਹਾ ਮੈਸ਼ ਕਰੋ।",
      "ਚੌਲ ਗਰਮ ਰਹਿੰਦਿਆਂ ਦਹੀਂ ਮਿਲਾਓ, ਬਹੁਤ ਗਰਮ ਨਾ ਹੋਵੇ।",
      "ਕੱਦੂਕਸ ਕੀਤਾ ਖੀਰਾ ਅਤੇ ਧਨੀਆ ਮਿਲਾਓ।",
      "ਇੱਕ ਚਮਚ ਤੇਲ ਵਿੱਚ ਜੀਰਾ ਤੜਕਾ ਲਗਾ ਕੇ ਉੱਤੇ ਪਾਓ।",
    ] },
    "pb-toast": { name: "ਪੀਨਟ ਬਟਰ ਟੋਸਟ", steps: [
      "ਬ੍ਰੈਡ ਨੂੰ ਟੋਸਟ ਕਰੋ ਤਾਂ ਜੋ ਆਕਾਰ ਬਣਿਆ ਰਹੇ।",
      "ਪੀਨਟ ਬਟਰ ਨੂੰ ਕਿਨਾਰਿਆਂ ਤੱਕ ਫੈਲਾਓ।",
      "ਕੇਲੇ ਦੇ ਸਲਾਈਸ ਅਤੇ ਥੋੜ੍ਹਾ ਸ਼ਹਿਦ ਪਾਓ।",
      "ਤੁਰੰਤ ਖਾਓ। ਇਹ ਇੰਤਜ਼ਾਰ ਵਾਲਾ ਨਾਸ਼ਤਾ ਨਹੀਂ ਹੈ।",
    ] },
    "aloo-toast": { name: "ਮਸਾਲਾ ਆਲੂ ਟੋਸਟ", steps: [
      "ਆਲੂ ਉਬਾਲੋ ਜਾਂ ਮਾਈਕ੍ਰੋਵੇਵ ਕਰੋ ਜਦ ਤੱਕ ਨਰਮ ਹੋਣ, ਫਿਰ ਮੈਸ਼ ਕਰੋ।",
      "ਕੱਟਿਆ ਪਿਆਜ਼, ਮਿਰਚ, ਹਲਦੀ ਅਤੇ ਲੂਣ ਮਿਲਾਓ।",
      "ਬ੍ਰੈਡ ਉੱਤੇ ਮੋਟੀ ਪਰਤ ਲਗਾਓ।",
      "ਥੋੜ੍ਹੇ ਤੇਲ ਵਾਲੇ ਪੈਨ ਵਿੱਚ ਦੋਵੇਂ ਪਾਸੇ ਕਰਿਸਪੀ ਹੋਣ ਤੱਕ ਟੋਸਟ ਕਰੋ।",
    ] },
    "tomato-noodles": { name: "ਟਮਾਟਰ ਗਾਰਲਿਕ ਨੂਡਲਜ਼", steps: [
      "ਨੂਡਲਜ਼ ਉਬਾਲੋ ਅਤੇ ਇੱਕ ਕੱਪ ਪਾਣੀ ਬਚਾਓ।",
      "ਤੇਲ ਵਿੱਚ ਲਹਿਸਣ ਅਤੇ ਪਿਆਜ਼ ਨੂੰ ਖੁਸ਼ਬੂ ਆਉਣ ਤੱਕ ਭੁੰਨੋ।",
      "ਟਮਾਟਰ, ਮਿਰਚ ਅਤੇ ਲੂਣ ਪਾਓ; ਚਾਰ ਮਿੰਟ ਪਕਾਓ।",
      "ਥੋੜ੍ਹਾ ਨੂਡਲ ਪਾਣੀ ਪਾ ਕੇ ਨੂਡਲਜ਼ ਮਿਲਾਓ।",
    ] },
    "chicken-stirfry": { name: "ਚਿਕਨ ਸਟਰ ਫ੍ਰਾਈ", steps: [
      "ਚਿਕਨ ਨੂੰ ਛੋਟਾ ਕੱਟੋ ਤਾਂ ਜੋ ਜਲਦੀ ਪੱਕੇ। ਲੂਣ ਅਤੇ ਮਿਰਚ ਲਗਾਓ।",
      "ਗਰਮ ਪੈਨ ਵਿੱਚ ਚਾਰ ਮਿੰਟ ਸੀਅਰ ਕਰੋ, ਫਿਰ ਇੱਕ ਪਾਸੇ ਰੱਖੋ।",
      "ਲਹਿਸਣ, ਪਿਆਜ਼ ਅਤੇ ਸ਼ਿਮਲਾ ਮਿਰਚ ਤਿੰਨ ਮਿੰਟ ਭੁੰਨੋ।",
      "ਚਿਕਨ ਵਾਪਸ ਪਾਓ, ਚੌਲ ਮਿਲਾਓ ਅਤੇ ਦੋ ਮਿੰਟ ਭੁੰਨੋ।",
    ] },
    "mushroom-omelette": { name: "ਮਸ਼ਰੂਮ ਚੀਜ਼ ਆਮਲੇਟ", steps: [
      "ਮਸ਼ਰੂਮ ਕੱਟੋ ਅਤੇ ਮੱਖਣ ਵਿੱਚ ਸੁਨਹਿਰੀ ਹੋਣ ਤੱਕ ਭੁੰਨੋ।",
      "ਅੰਡਿਆਂ ਨੂੰ ਲੂਣ ਨਾਲ ਫੈਂਟ ਕੇ ਮਸ਼ਰੂਮ ਉੱਤੇ ਪਾਓ।",
      "ਹੌਲੀ ਅੱਗ ਉੱਤੇ ਲਗਭਗ ਸੈੱਟ ਹੋਣ ਤੱਕ ਪਕਾਓ, ਫਿਰ ਚੀਜ਼ ਖਿਲਾਰੋ।",
      "ਮੋੜੋ, ਇੱਕ ਮਿੰਟ ਰੱਖੋ ਅਤੇ ਧਨੀਆ ਨਾਲ ਸਜਾਓ।",
    ] },
    "lemon-rice": { name: "ਲੈਮਨ ਰਾਈਸ", steps: [
      "ਚੌਲ ਗਰਮ ਕਰੋ ਅਤੇ ਦਾਣੇ ਵੱਖ ਰੱਖੋ।",
      "ਤੇਲ ਵਿੱਚ ਜੀਰਾ ਚਟਕਾਓ, ਮਟਰ ਪਾਓ ਅਤੇ ਦੋ ਮਿੰਟ ਪਕਾਓ।",
      "ਗੈਸ ਬੰਦ ਕਰੋ; ਨਿੰਬੂ ਦਾ ਰਸ ਅਤੇ ਲੂਣ ਮਿਲਾਓ।",
      "ਚੌਲ ਮਿਲਾਓ ਅਤੇ ਦੋ ਮਿੰਟ ਰੱਖੋ।",
    ] },
  },
  mr: {
    "paneer-bowl": { name: "पनीर भुर्जी बाउल", steps: [
      "पनीर क्रंबल करून बाजूला ठेवा. कांदा आणि टोमॅटो चिरा.",
      "तेल गरम करा, जिरे तडतडा, नंतर कांदा दोन मिनिटे परता.",
      "टोमॅटो, मिरची आणि मीठ घाला; टोमॅटो मऊ होईपर्यंत शिजवा.",
      "पनीर दोन मिनिटे मिसळा, गॅस बंद करा आणि वर दही घालून भातासोबत वाढा.",
    ] },
    "veg-pasta": { name: "व्हेज पास्ता", steps: [
      "पास्ता मिठाच्या पाण्यात उकळा; अर्धा कप पाणी ठेवा.",
      "तेलात लसूण, कांदा आणि ढोबळी मिरची तीन मिनिटे परता.",
      "चिरलेला टोमॅटो आणि थोडे पास्ता पाणी घाला; चार मिनिटे उकळा.",
      "पास्ता आणि चीज मिसळा, मसाला घाला आणि गरम वाढा.",
    ] },
    "egg-fried-rice": { name: "एग फ्राइड राइस", steps: [
      "अंडी चिमूटभर मिठासह फेटा. गाजर आणि कांदा चिरा.",
      "गरम तेलात अंडी परता आणि बाजूला ठेवा.",
      "भाज्या आणि भात घाला; जोरदार आगीवर तीन मिनिटे परता.",
      "मसाला घाला, अंडी मिसळा आणि कोथिंबिरीने सजवा.",
    ] },
    "chana-chaat": { name: "छोले चाट", steps: [
      "छोले धुवा आणि पाणी काढा.",
      "कांदा, टोमॅटो आणि कोथिंबीर बारीक चिरा.",
      "सर्व लिंबू, मिरची आणि मिठासह मिसळा.",
      "पाच मिनिटे ठेवा जेणेकरून लिंबूची चव उमलेल.",
    ] },
    "banana-oats": { name: "बनाना ओट पॅनकेक", steps: [
      "ओट्स, केळे, अंडे आणि दूध घट्ट बॅटरमध्ये ब्लेंड करा.",
      "बॅटर तीन मिनिटे ठेवा.",
      "थोड्या तेलाच्या पॅनवर छोटे पॅनकेक दोन मिनिटे प्रत्येक बाजूला शिजवा.",
      "स्टॅक करा आणि वर मध घाला.",
    ] },
    "spinach-dal": { name: "पालक डाळ", steps: [
      "डाळ धुवा आणि कुकरमध्ये हळद, टोमॅटो आणि दोन कप पाण्यासह घाला.",
      "तीन शिट्ट्यांपर्यंत शिजवा, किंवा झाकून पंधरा मिनिटे उकळा.",
      "चिरलेली पालक मिसळा आणि दोन मिनिटे शिजवा.",
      "एका चमच्यात तेलात जिरे आणि लसूण तडका करून डाळीवर घाला.",
    ] },
    "soya-chilli": { name: "सोया चिली", steps: [
      "सोया चंक्स मिठाच्या पाण्यात पाच मिनिटे उकळा; पाणी पिळून काढा.",
      "जोरदार आगीवर लसूण, कांदा आणि ढोबळी मिरची परता.",
      "टोमॅटो, मिरची आणि थोडे पाणी घालून घट्ट सॉस बनवा.",
      "सोया मिसळा आणि तीन मिनिटे उकळा.",
    ] },
    "curd-rice": { name: "दही भात", steps: [
      "गरम भात चिमूटभर मिठासह थोडा मॅश करा.",
      "भात गरम असताना दही मिसळा, खूप गरम नको.",
      "किसलेली काकडी आणि कोथिंबीर मिसळा.",
      "एका चमच्यात तेलात जिरे तडका करून वर घाला.",
    ] },
    "pb-toast": { name: "पीनट बटर टोस्ट", steps: [
      "ब्रेड टोस्ट करा जेणेकरून आकार टिकेल.",
      "पीनट बटर कडेपर्यंत पसरवा.",
      "केळीचे तुकडे आणि थोडा मध घाला.",
      "लगेच खा. हा थांबणारा नाश्ता नाही.",
    ] },
    "aloo-toast": { name: "मसाला बटाटा टोस्ट", steps: [
      "बटाटे उकळा किंवा माइक्रोवेव्ह करा, नंतर मॅश करा.",
      "चिरलेला कांदा, मिरची, हळद आणि मीठ मिसळा.",
      "ब्रेडवर जाड थर लावा.",
      "थोड्या तेलाच्या पॅनवर दोन्ही बाजू कुरकुरीत होईपर्यंत टोस्ट करा.",
    ] },
    "tomato-noodles": { name: "टोमॅटो गार्लिक नूडल्स", steps: [
      "नूडल्स उकळा आणि एक कप पाणी ठेवा.",
      "तेलात लसूण आणि कांदा सुगंध येईपर्यंत परता.",
      "टोमॅटो, मिरची आणि मीठ घाला; चार मिनिटे शिजवा.",
      "थोडे नूडल पाणी घालून नूडल्स मिसळा.",
    ] },
    "chicken-stirfry": { name: "चिकन स्टर फ्राय", steps: [
      "चिकन लहान कापा जेणेकरून लवकर शिजेल. मीठ आणि मिरची लावा.",
      "गरम पॅनमध्ये चार मिनिटे सीअर करा, नंतर बाजूला ठेवा.",
      "लसूण, कांदा आणि ढोबळी मिरची तीन मिनिटे परता.",
      "चिकन परत घाला, भात मिसळा आणि दोन मिनिटे परता.",
    ] },
    "mushroom-omelette": { name: "मशरूम चीज ऑमलेट", steps: [
      "मशरूम चिरा आणि लोण्यात सोनेरी होईपर्यंत परता.",
      "अंडी मिठासह फेटून मशरूमवर घाला.",
      "हळू आगीवर जवळपास सेट होईपर्यंत शिजवा, नंतर चीज पसरवा.",
      "दुमडा, एक मिनिट ठेवा आणि कोथिंबिरीने सजवा.",
    ] },
    "lemon-rice": { name: "लेमन राइस", steps: [
      "भात गरम करा आणि दाणे वेगळे ठेवा.",
      "तेलात जिरे तडतडा, मटार घाला आणि दोन मिनिटे शिजवा.",
      "गॅस बंद करा; लिंबूचा रस आणि मीठ मिसळा.",
      "भात मिसळा आणि दोन मिनिटे ठेवा.",
    ] },
  },
};

function currentLang() {
  return (typeof S !== "undefined" && S && S.lang) || "en";
}

/* ---------- full-site translation dictionary (js/i18n-data.js) ----------
   I18N_DATA[lang] maps exact English source copy -> translated copy.
   Strings with numbers also register a digit-template ("3 recipes" -> "{0} recipes")
   so live counts and prices translate too. I18N / PAGE_I18N below remain as a
   fallback for older keys. */
const I18N_TEMPLATES = {};
const I18N_TPL_CACHE = {};
const I18N_CACHE = {};
function escapeI18nRx(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function i18nNumberPattern(text) {
  return String(text).replace(/\d+(?:[.,]\d+)?/g, (m, i) => `{${i}}`);
}
function i18nBuildTemplates(code) {
  if (I18N_TEMPLATES[code]) return I18N_TEMPLATES[code];
  const dict = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  const tpl = {};
  Object.keys(dict).forEach((src) => {
    if (!/\d/.test(src)) return;
    const srcNums = src.match(/\d+(?:[.,]\d+)?/g) || [];
    const dst = dict[src];
    const dstNums = String(dst).match(/\d+(?:[.,]\d+)?/g) || [];
    if (!srcNums.length || srcNums.length !== dstNums.length) return;
    const key = i18nNumberPattern(src.trim());
    if (!tpl[key]) tpl[key] = i18nNumberPattern(String(dst).trim());
  });
  I18N_TEMPLATES[code] = tpl;
  return tpl;
}
/* Phrase templates extracted from the app's dynamic copy, e.g.
   "{0} ingredients in your kitchen · {1} {2} ready to cook right now."
   Each placeholder captures one interpolated value, which is translated
   recursively when it is itself a word or phrase. */
function i18nTplMatchers(code) {
  if (I18N_TPL_CACHE[code]) return I18N_TPL_CACHE[code];
  const dict = (typeof I18N_TEMPLATES_DATA !== "undefined" && I18N_TEMPLATES_DATA[code]) || {};
  const list = Object.keys(dict)
    .sort((a, b) => ((b.match(/[A-Za-z]/g) || []).length) - ((a.match(/[A-Za-z]/g) || []).length))
    .map((src) => {
      const dst = dict[src];
      const order = [];
      let rx = "";
      let last = 0;
      const re = /\{(\d+)\}/g;
      let m;
      while ((m = re.exec(src))) {
        rx += escapeI18nRx(src.slice(last, m.index));
        rx += "([\\s\\S]+?)";
        order.push(Number(m[1]));
        last = m.index + m[0].length;
      }
      rx += escapeI18nRx(src.slice(last));
      return { src, dst, order, rx: new RegExp("^" + rx + "$") };
    });
  I18N_TPL_CACHE[code] = list;
  return list;
}
function translateIn(text, code, depth = 0) {
  const raw = String(text == null ? "" : text);
  if (!raw || !code || code === "en") return raw;
  const key = raw.trim();
  if (!key) return raw;
  const lead = raw.match(/^\s*/)[0];
  const trail = raw.match(/\s*$/)[0];
  const cache = I18N_CACHE[code] || (I18N_CACHE[code] = new Map());
  const hitCache = cache.get(key);
  if (hitCache !== undefined) return lead + hitCache + trail;
  const dict = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  let out = dict[key];
  if (!out) {
    out = (I18N[code] && I18N[code][key]) || (PAGE_I18N[code] && PAGE_I18N[code][key]);
  }
  if (!out && depth < 2) {
    const matchers = i18nTplMatchers(code);
    for (let i = 0; i < matchers.length; i++) {
      const m = matchers[i];
      if (m.src === key) continue;
      const hit = key.match(m.rx);
      if (!hit) continue;
      out = m.dst.replace(/\{(\d+)\}/g, (all, n) => {
        const pos = m.order.indexOf(Number(n));
        if (pos < 0 || hit[pos + 1] === undefined) return all;
        const cap = hit[pos + 1];
        return /^[\d\s.,:%/–—()+\-]*$/.test(cap) ? cap : translateIn(cap, code, depth + 1);
      });
      break;
    }
  }
  if (!out && /\d/.test(key)) {
    const tpl = i18nBuildTemplates(code);
    const pattern = i18nNumberPattern(key);
    const hit = tpl[pattern];
    if (hit) {
      const nums = key.match(/\d+(?:[.,]\d+)?/g) || [];
      out = hit.replace(/\{(\d+)\}/g, (m, i) => (nums[Number(i)] !== undefined ? nums[Number(i)] : m));
    }
  }
  if (!out) return raw;
  cache.set(key, out);
  return lead + out + trail;
}
function translateString(text, code = currentLang()) {
  return translateIn(text, code);
}
function tr(text) {
  return translateString(text);
}
function t(key) {
  return translateString(key);
}

function languageMeta(code = currentLang()) {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
}

function recipeName(r) {
  if (!r) return "";
  const code = currentLang();
  const dict = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  const old = RECIPE_I18N[code] && RECIPE_I18N[code][r.id];
  return dict[r.name] || (old && old.name) || r.name;
}

function recipeSteps(r) {
  if (!r) return [];
  const code = currentLang();
  const dict = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  if (code !== "en" && r.steps.every((s) => dict[s])) return r.steps.map((s) => dict[s]);
  const old = RECIPE_I18N[code] && RECIPE_I18N[code][r.id];
  return (old && old.steps) || r.steps;
}

function recipeBlurb(r) {
  if (!r) return "";
  return translateIn(r.blurb, currentLang());
}

function hasRecipeVoice(code = currentLang()) {
  if (code === "en" || RECIPE_I18N[code]) return true;
  const dict = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  if (!Object.keys(dict).length) return false;
  if (typeof RECIPES === "undefined") return false;
  // Voice guide is "native" when every recipe name, blurb and step is translated.
  return RECIPES.every((r) => r.name && dict[r.name] && dict[r.blurb] && r.steps.every((s) => dict[s]));
}

/* Walk the DOM and translate exact labels, placeholders and aria labels. */
function applyLanguage(root = document.body) {
  if (!root) return;
  const code = currentLang();
  document.documentElement.lang = code;
  document.documentElement.dir = languageMeta().dir;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest("script, style, noscript, [data-no-i18n]")) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() || node.__i18nSource ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  // Restore the English source copy first, so switching languages never stacks.
  nodes.forEach((node) => {
    if (node.__i18nSource !== undefined) node.nodeValue = node.__i18nSource;
  });

  root.querySelectorAll("input[placeholder], textarea[placeholder], [aria-label], [title], img[alt]").forEach((el) => {
    if (!el.__i18nOriginal) {
      const originals = {};
      ["placeholder", "aria-label", "title", "alt"].forEach((attr) => {
        if (el.hasAttribute(attr)) originals[attr] = el.getAttribute(attr);
      });
      el.__i18nOriginal = originals;
    } else {
      Object.entries(el.__i18nOriginal).forEach(([attr, value]) => el.setAttribute(attr, value));
    }
  });

  if (code === "en") return;

  nodes.forEach((node) => {
    const raw = node.nodeValue;
    const key = raw.trim();
    if (!key) return;
    const translated = translateIn(key, code);
    if (!translated || translated === key) return;
    const start = raw.indexOf(key);
    node.__i18nSource = raw;
    node.nodeValue = raw.slice(0, start) + translated.trim() + raw.slice(start + key.length);
  });

  root.querySelectorAll("input[placeholder], textarea[placeholder], [aria-label], [title], img[alt]").forEach((el) => {
    const originals = el.__i18nOriginal || {};
    Object.entries(originals).forEach(([attr, value]) => {
      if (!value) return;
      const key = value.trim();
      const translated = translateIn(key, code);
      if (translated && translated !== key) {
        const start = value.indexOf(key);
        el.setAttribute(attr, value.slice(0, start) + translated.trim() + value.slice(start + key.length));
      }
    });
  });
}

/* Speech synthesis with the best matching local voice. */
function speakText(text, opts = {}) {
  if (!("speechSynthesis" in window) || !text) return false;
  const meta = languageMeta(opts.lang || currentLang());
  try { window.speechSynthesis.cancel(); } catch (err) {}
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = meta.speech;
  utter.rate = opts.rate || 0.92;
  utter.pitch = opts.pitch || 1;
  const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
  const match = voices.find((v) => v.lang === meta.speech)
    || voices.find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(meta.speech.split("-")[0].toLowerCase()));
  if (match) utter.voice = match;
  if (opts.onend) utter.onend = opts.onend;
  if (opts.onerror) utter.onerror = opts.onerror;
  // Chrome drops an utterance queued in the same tick as cancel(); wait one beat.
  setTimeout(() => {
    try {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      window.speechSynthesis.speak(utter);
    } catch (err) {
      if (opts.onerror) opts.onerror(err);
    }
  }, 70);
  return true;
}

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (err) {}
  }
}
