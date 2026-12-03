import { DISTRICT_DETAILS, DIVISION_META } from './bdDistrictDetails';
import { UPAZILA_SOURCED_FACTS } from './bdUpazilaFacts';
import { toBnDigits } from '../utils/format';
import type { GeoDistrict, GeoDivision, GeoUpazila } from '../types/map';

export interface UpazilaDetail {
  directionLabelBn: string;
  directionLabelEn: string;
  famousForBn: string;
  famousForEn: string;
  landmarksBn: string[];
  landmarksEn: string[];
  specialtiesBn: string;
  specialtiesEn: string;
  historyEconomyBn: string;
  historyEconomyEn: string;
  connectivityBn: string;
  connectivityEn: string;
  summaryBn: string;
  summaryEn: string;
  interestingFactsBn: string[];
  interestingFactsEn: string[];
  isUrbanThana: boolean;
  isCoastal: boolean;
  isHaor: boolean;
  isHill: boolean;
}

type CuratedUpazilaPatch = Partial<Omit<UpazilaDetail, 'directionLabelBn' | 'directionLabelEn'>>;

const CURATED_UPAZILAS: Record<string, CuratedUpazilaPatch> = {
  // Dhaka Metropolitan & District
  u10: {
    famousForBn: 'ঢাকা জেলার উত্তর-পশ্চিমে বংশী ও গাজীখালী নদীবিধৌত কৃষি ও শিল্পাঞ্চল, ধামরাই রথযাত্রা ও কাঁসা-পিতল শিল্প',
    famousForEn: 'Bangshi–Gazikhali river basin, historic Dhamrai Rath Yatra, and traditional brassware craft',
    landmarksBn: ['ধামরাই জগন্নাথ রথ (ঐতিহ্যবাহী রথযাত্রা)', 'যশোমাধব মন্দির', 'কাঁসা-পিতল কারুপল্লি', 'আলাদিনস পার্ক'],
    landmarksEn: ['Dhamrai Jagannath Rath', 'Yashomadhav Temple', 'Brass & Bell-Metal Craft Village', 'Aladin’s Park'],
    specialtiesBn: 'ঐতিহ্যবাহী কাঁসা ও পিতলের শিল্পকর্ম, মিষ্টান্ন ও মৌসুমি সবজি',
    specialtiesEn: 'Artisanal brass and bell-metalware, traditional sweets, and winter vegetables',
    connectivityBn: 'ঢাকা-আরিচা মহাসড়ক (N5) ও বংশী নদী',
    connectivityEn: 'Dhaka–Aricha Highway (N5) and Bangshi River',
    summaryBn: 'ঢাকার উত্তর-পশ্চিম প্রান্তের সমৃদ্ধ উপজেলা ধামরাই; প্রাচীন রথযাত্রা, কাঁসা-পিতল শিল্প ও ক্রমবর্ধমান শিল্পাঞ্চলের জন্য পরিচিত।',
    summaryEn: 'Located in northwestern Dhaka district, Dhamrai is renowned for its centuries-old Rath Yatra, bell-metal crafts, and growing industrial zones.',
  },
  u36: {
    famousForBn: 'জাতীয় স্মৃতিসৌধ, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়, বিকেএসপি এবং বাংলাদেশের প্রধান তৈরি পোশাক ও শিল্প কেন্দ্র',
    famousForEn: 'National Martyrs’ Memorial, Jahangirnagar University, BKSP, and major garment & industrial hub',
    landmarksBn: ['জাতীয় স্মৃতিসৌধ (নবীনগর)', 'জাহাঙ্গীরনগর বিশ্ববিদ্যালয় ও অতিথি পাখির লেক', 'বিকেএসপি (BKSP)', 'ফ্যান্টাসি কিংডম ও নন্দন পার্ক', 'গোলাপ গ্রাম (সাদুল্লাহপুর)'],
    landmarksEn: ['National Martyrs’ Memorial (Nabinagar)', 'Jahangirnagar University Campus', 'BKSP Sports Complex', 'Golap Gram (Rose Village, Sadullahpur)', 'Fantasy Kingdom'],
    specialtiesBn: 'সাদুল্লাহপুরের গোলাপ ফুল চাষ, দুগ্ধজাত পণ্য (সাভার ডেইরি) ও তৈরি পোশাক শিল্প',
    specialtiesEn: 'Commercial rose farming in Sadullahpur, dairy products, and export-oriented garments & pharmaceuticals',
    historyEconomyBn: '১৯৭১ সালের মহান মুক্তিযুদ্ধের শহীদদের স্মরণে নির্মিত জাতীয় স্মৃতিসৌধ এখানে অবস্থিত। সাভার ও আশুলিয়া দেশের অন্যতম বৃহৎ শিল্প-কারখানা ও ইপিজেড অঞ্চল।',
    historyEconomyEn: 'Home to Bangladesh’s National Martyrs’ Memorial and Dhaka EPZ, Savar–Ashulia forms a backbone of national manufacturing and higher education.',
    connectivityBn: 'ঢাকা-আরিচা ও নবীনগর-চন্দ্রা মহাসড়ক, বংশী ও তুরাগ নদী',
    connectivityEn: 'Dhaka–Aricha & Nabinagar–Chandra Highways; Bangshi & Turag rivers',
    summaryBn: 'রাজধানী ঢাকার ঠিক উত্তর-পশ্চিমে অবস্থিত সাভার উপজেলা ইতিহাস, শিক্ষা, প্রকৃতি ও আধুনিক শিল্পায়নের অনন্য সমন্বয়।',
    summaryEn: 'Bordering Dhaka city to the northwest, Savar blends liberation heritage, university greenery, rose gardens, and major industry.',
  },

  // Narayanganj / Munshiganj / Gopalganj / Kishoreganj / Madaripur / Tangail / Netrokona
  u119: {
    famousForBn: 'মধ্যযুগীয় বাংলার প্রাচীন রাজধানী, পানাম নগর, লোক ও কারুশিল্প জাদুঘর এবং গোয়ালদী মসজিদ',
    famousForEn: 'Medieval capital of Bengal featuring Panam Nagar, Folk Arts Museum, and Goaldi Mosque',
    landmarksBn: ['পানাম নগর (ঐতিহাসিক বণিক শহর)', 'বাংলাদেশ লোক ও কারুশিল্প জাদুঘর (বড় সরদার বাড়ি)', 'গোয়ালদী শাহী মসজিদ (১৫১৯)', 'গিয়াসউদ্দিন আযম শাহের মাজার', 'বাংলার তাজমহল ও মায়াদ্বীপ'],
    landmarksEn: ['Panam Nagar Heritage Street', 'Bangladesh Folk Arts & Crafts Museum', 'Goaldi Mosque (1519)', 'Tomb of Sultan Ghiyasuddin Azam Shah'],
    specialtiesBn: 'ঐতিহ্যবাহী জামদানি বুনন, নকশীকাঁথা ও বাংলার সুলতানি ইতিহাস',
    specialtiesEn: 'Jamdani handloom weaving, folk crafts, and Sultanate-era history',
    connectivityBn: 'ঢাকা-চট্টগ্রাম মহাসড়ক (মোগরাপাড়া), মেঘনা ও শীতলক্ষ্যা নদী',
    connectivityEn: 'Dhaka–Chattogram Highway (N1), Meghna & Shitalakshya rivers',
    summaryBn: 'বাংলার সুলতানি আমলের রাজধানী সোনারগাঁও আজ পানাম নগর ও লোকশিল্প জাদুঘরের জন্য দেশের অন্যতম শীর্ষ ঐতিহাসিক গন্তব্য।',
    summaryEn: 'Once the medieval capital of Bengal, Sonargaon preserves the haunting merchant ruins of Panam Nagar and the Folk Arts Museum.',
  },
  u98: {
    famousForBn: 'পদ্মা বহুমুখী সেতুর উত্তর প্রান্ত (মাওয়া), পদ্মার তাজা ইলিশ ও বিক্রমপুরের আড়িয়াল বিল',
    famousForEn: 'Northern gateway of the Padma Multipurpose Bridge (Mawa), fresh Padma hilsa, and riverine heritage',
    landmarksBn: ['পদ্মা সেতু মাওয়া প্রান্ত ও সার্ভিস এরিয়া', 'মাওয়া ফেরি ও ইলিশ ঘাট', 'শিমুলিয়া ঘাট বিনোদন এলাকা'],
    landmarksEn: ['Padma Bridge North Approach (Mawa)', 'Mawa Hilsa Ghat', 'Shimulia Riverfront'],
    specialtiesBn: 'পদ্মা নদীর তাজা ইলিশ ও মাওয়া ঘাটের ইলিশ ভাজা-ভর্তা',
    specialtiesEn: 'Fresh Padma River hilsa fish and riverside culinary culture',
    connectivityBn: 'ঢাকা-মাওয়া-ভাঙ্গা এক্সপ্রেসওয়ে (N8) ও পদ্মা সেতু',
    connectivityEn: 'Dhaka–Mawa–Bhanga Expressway (N8) via Padma Bridge',
    summaryBn: 'পদ্মার উত্তর তীরে অবস্থিত লৌহজং উপজেলা পদ্মা সেতুর উত্তর প্রবেশদ্বার ও সুস্বাদু ইলিশের জন্য দেশব্যাপী পরিচিত।',
    summaryEn: 'Sitting on the Padma’s north bank, Lohajang anchors the northern approach to the Padma Bridge and famous Mawa hilsa markets.',
  },
  u89: {
    famousForBn: 'পদ্মা বহুমুখী সেতুর দক্ষিণ প্রান্ত (জাজিরা-শিবচর সংযোগ), পদ্মা-আড়িয়াল খাঁ নদী ও তাঁত শিল্প',
    famousForEn: 'Southern gateway corridor of Padma Bridge, Arial Khan–Padma confluence, and handloom crafts',
    landmarksBn: ['পদ্মা সেতু দক্ষিণ টোল প্লাজা ও সংযোগ সড়ক', 'বাহাদুরপুর দরবার শরীফ', 'চান্দেরচর ও পদ্মার চর'],
    landmarksEn: ['Padma Bridge South Approach', 'Bahadurpur Heritage Site', 'Padma–Arial Khan Riverfront'],
    specialtiesBn: 'তাঁতবস্ত্র, পাট ও পদ্মার মাছ',
    specialtiesEn: 'Handloom weaving, jute, and river fisheries',
    connectivityBn: 'পদ্মা সেতু ও ঢাকা-ভাঙ্গা-খুলনা এক্সপ্রেসওয়ে',
    connectivityEn: 'Padma Bridge & Dhaka–Bhanga Expressway',
    summaryBn: 'মাদারীপুর জেলার উত্তর-পূর্ব প্রান্তের শিবচর উপজেলা পদ্মা সেতু সংযোগের ফলে দক্ষিণবঙ্গের প্রধান প্রবেশপথে পরিণত হয়েছে।',
    summaryEn: 'In northeastern Madaripur, Shibchar has become a strategic gateway connecting southern Bangladesh to Dhaka via the Padma Bridge.',
  },
  u65: {
    famousForBn: 'বঙ্গবন্ধু সমাধিসৌধ, মধুমতী নদী ও বাগিয়ার বিলের প্রাকৃতিক পরিবেশ',
    famousForEn: 'Historic Tungipara mausoleum complex, Madhumati River, and serene wetland heritage',
    landmarksBn: ['টুঙ্গিপাড়া সমাধিসৌধ কমপ্লেক্স', 'মধুমতী নদীর পাড়', 'পাটগাতী নৌবন্দর ও বাগিয়ার বিল'],
    landmarksEn: ['Tungipara Mausoleum Complex', 'Madhumati Riverfront', 'Patgati Waterway & Bagiar Beel'],
    specialtiesBn: 'ধান, পাট, খেজুরের গুড় ও মিঠাপানির মাছ',
    specialtiesEn: 'Rice, jute, date-palm molasses, and freshwater fish',
    connectivityBn: 'গোপালগঞ্জ-টুঙ্গিপাড়া সড়ক ও মধুমতী নদীপথ',
    connectivityEn: 'Gopalganj–Tungipara Highway and Madhumati River',
    summaryBn: 'মধুমতী ও বাগিয়ার বিলের তীরে অবস্থিত টুঙ্গিপাড়া গোপালগঞ্জ জেলার ঐতিহাসিক ও শান্ত জলজ জনপদ।',
    summaryEn: 'Set along the Madhumati River in southern Gopalganj, Tungipara is a historic riverside upazila surrounded by lush wetlands.',
  },
  u73: {
    famousForBn: 'বিখ্যাত পনির ও ইটাখোলা-অষ্টগ্রাম হাওর, ঐতিহাসিক কুতুব শাহ মসজিদ (ষোড়শ শতক) ও হাওরের অল-ওয়েদার সড়ক',
    famousForEn: 'Famous Austagram artisan cheese, 16th-century Qutub Shah Mosque, and scenic haor wetlands',
    landmarksBn: ['অষ্টগ্রাম কুতুব শাহ মসজিদ (ষোড়শ শতক)', 'ইটনা-মিঠামইন-অষ্টগ্রাম হাওর অল-ওয়েদার সড়ক', 'ভাতশালা হাওর'],
    landmarksEn: ['16th-Century Qutub Shah Mosque', 'Itna–Mithamain–Austagram All-Weather Haor Road', 'Bhatshala Haor'],
    specialtiesBn: 'অষ্টগ্রামের ঐতিহ্যবাহী পনির (দুগ্ধজাত) ও হাওরের শুঁটকি-মিঠাপানির মাছ',
    specialtiesEn: 'Traditional Austagram artisan cheese and abundant haor freshwater fish',
    connectivityBn: 'হাওর অল-ওয়েদার সড়ক (ইটনা-মিঠামইন-অষ্টগ্রাম) ও ধনু-মেঘনা নৌপথ',
    connectivityEn: 'Haor All-Weather Road and Dhanu–Meghna waterways',
    summaryBn: 'কিশোরগঞ্জের হাওরবেষ্টিত অষ্টগ্রাম উপজেলা ষোড়শ শতকের কুতুব শাহ মসজিদ এবং ঐতিহ্যবাহী পনিরের জন্য দেশখ্যাত।',
    summaryEn: 'Surrounded by vast seasonal wetlands in Kishoreganj, Austagram is famous for heritage artisan cheese and the 16th-century Qutub Shah Mosque.',
    isHaor: true,
  },
  u82: {
    famousForBn: 'ইটনা-মিঠামইন-অষ্টগ্রাম দৃষ্টিনন্দন হাওর সড়ক, দিল্লির আখড়া (৪০০ বছরের পুরনো) ও বিশাল হাওর পর্যটন',
    famousForEn: 'Scenic Itna–Mithamain–Austagram all-weather haor road and 400-year-old Dilli Akhara',
    landmarksBn: ['মিঠামইন হাওর অল-ওয়েদার সড়ক', 'দিল্লির আখড়া (হিজল বন ও ঐতিহাসিক আশ্রম)', 'মালিকপুর ও ঘোড়াউত্রা নদীর তীর'],
    landmarksEn: ['Mithamain All-Weather Haor Road', '400-Year-Old Dilli Akhara & Hijal Forest', 'Ghorautra Riverbank'],
    specialtiesBn: 'বোরো ধান, হাওরের মিঠাপানির মাছ ও হাঁসের ডিম',
    specialtiesEn: 'Boro rice, haor fisheries, and duck farming',
    connectivityBn: 'মিঠামইন-করিমগঞ্জ-অষ্টগ্রাম সড়ক ও বর্ষায় নৌযান',
    connectivityEn: 'Haor All-Weather Road and seasonal river ferries',
    summaryBn: 'জলমগ্ন হাওরের বুক চিরে যাওয়া অল-ওয়েদার সড়কের কারণে মিঠামইন বাংলাদেশের অন্যতম জনপ্রিয় পর্যটন গন্তব্যে পরিণত হয়েছে।',
    summaryEn: 'Famous for the elevated highway cutting across endless monsoon waters, Mithamain is a centerpiece of Bangladesh’s haor region.',
    isHaor: true,
  },
  u83: {
    famousForBn: 'নিকলী হাওরের অপরূপ জলরাশি, বেরিবাঁধ পর্যটন কেন্দ্র ও শতবর্ষী হিজল-করচ বন',
    famousForEn: 'Nikli Haor monsoon seascape, scenic embankment, and swamp-forest islands',
    landmarksBn: ['নিকলী হাওর ও বেরিবাঁধ', 'ছতিরচর হিজল-করচ বন', 'গুরই শাহী মসজিদ'],
    landmarksEn: ['Nikli Haor & Embankment', 'Chhatirchar Swamp Forest', 'Guroi Shahi Mosque'],
    specialtiesBn: 'বোরো ধান, হাওরের দেশি মাছ ও গবাদিপশু',
    specialtiesEn: 'Boro rice and fresh haor fish',
    connectivityBn: 'কিশোরগঞ্জ-নিকলী সড়ক ও নৌপথ',
    connectivityEn: 'Kishoreganj–Nikli Road and waterways',
    summaryBn: 'বর্ষাকালে সাগরের মতো বিস্তৃত জলরাশির জন্য নিকলী হাওর ভ্রমণপিপাসুদের কাছে অত্যন্ত আকর্ষণীয় এক জনপদ।',
    summaryEn: 'Turning into an inland sea during the monsoon, Nikli in Kishoreganj is beloved for boat tours and submerged hijal groves.',
    isHaor: true,
  },
  u128: {
    famousForBn: 'গারো পাহাড়ের পাদদেশে চিনামাটির নীল পাহাড় (বিজয়পুর), সোমেশ্বরী নদী ও রাণীখং মিশন',
    famousForEn: 'Birishiri white-clay hills & turquoise lakes, Someshwari River, and Garo cultural heritage',
    landmarksBn: ['বিজয়পুর চিনামাটির পাহাড় ও নীল পানির হ্রদ', 'সোমেশ্বরী নদী', 'রাণীখং ক্যাথলিক মিশন', 'টংক আন্দোলনের স্মৃতিস্তম্ভ ও বিরিশিরি কালচারাল একাডেমি'],
    landmarksEn: ['Bijoypur White Clay Hills & Turquoise Lakes', 'Someshwari River', 'Ranikhong Hilltop Mission', 'Birishiri Tribal Cultural Academy'],
    specialtiesBn: 'চিনামাটি (সাদা মাটি), গারো ও হাজং আদিবাসী সংস্কৃতি এবং নদীবাহিত পাথর-বালু',
    specialtiesEn: 'White kaolin clay deposits, Garo–Hajong weaving, and Someshwari river sands',
    connectivityBn: 'নেত্রকোনা-শ্যামগঞ্জ-দুর্গাপুর সড়ক ও সোমেশ্বরী নদী',
    connectivityEn: 'Netrokona–Birishiri Road and Someshwari River',
    summaryBn: 'নেত্রকোনার উত্তর সীমান্তে গারো পাহাড়ের কোলে দুর্গাপুর (বিরিশিরি) চিনামাটির পাহাড় ও স্বচ্ছ সোমেশ্বরী নদীর জন্য খ্যাত।',
    summaryEn: 'Nestled against the Garo Hills on the Meghalaya border, Durgapur (Birishiri) is famous for kaolin hills and the Someshwari River.',
  },
  u159: {
    famousForBn: 'মধুপুর শালবন জাতীয় উদ্যান, পীরগাছা রাবার বাগান ও দেশের বিখ্যাত মধুপুর আনারস',
    famousForEn: 'Madhupur Sal Forest National Park, rubber plantations, and famous Madhupur pineapples',
    landmarksBn: ['মধুপুর জাতীয় উদ্যান (দোখলা শালবন)', 'পীরগাছা রাবার বাগান', 'জলছত্র গারো পল্লি ও মিশন'],
    landmarksEn: ['Madhupur National Park (Dokhla)', 'Pirgachha Rubber Estate', 'Jalachhatra Garo Village'],
    specialtiesBn: 'মধুপুরের জিআই/বিখ্যাত আনারস (জলডুগি ও জায়ান্ট কিউ), কাঁঠাল ও কলা',
    specialtiesEn: 'Sweet Madhupur pineapples, bananas, jackfruit, and natural rubber',
    connectivityBn: 'টাঙ্গাইল-ময়মনসিংহ মহাসড়ক',
    connectivityEn: 'Tangail–Mymensingh Highway',
    summaryBn: 'প্রাকৃতিক শালবন, লালমাটির গড় ও সুস্বাদু আনারসের জন্য টাঙ্গাইলের মধুপুর উপজেলা সারা দেশে পরিচিত।',
    summaryEn: 'Famous for its red-soil Sal forest, Garo heritage, and Bangladesh’s finest pineapples, Madhupur anchors northern Tangail.',
  },
  u163: {
    famousForBn: 'ঐতিহ্যবাহী টাঙ্গাইল শাড়ি (সন্তোষ-পাথরাইল), পোড়াবাড়ির চমচম ও করটিয়া-সন্তোষ জমিদার ইতিহাস',
    famousForEn: 'GI-tagged Tangail handloom sarees, Porabari Chomchom sweets, and Santosh–Atia heritage',
    landmarksBn: ['পাথরাইল টাঙ্গাইল শাড়ি তাঁতপল্লি', 'সন্তোষ মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', 'পোড়াবাড়ির ঐতিহাসিক চমচম বাজার', 'এসপি পার্ক ও ডিসি লেক'],
    landmarksEn: ['Pathrail Tangail Saree Weaving Village', 'Santosh (MBSTU Campus)', 'Porabari Sweet Market', 'DC Lake Tangail'],
    specialtiesBn: 'জিআই স্বীকৃত টাঙ্গাইল শাড়ি ও পোড়াবাড়ির আসল চমচম',
    specialtiesEn: 'GI-certified Tangail cotton/jamdani sarees and Porabari Chomchom',
    connectivityBn: 'ঢাকা-টাঙ্গাইল-বঙ্গবন্ধু সেতু মহাসড়ক (N4) ও রেলপথ',
    connectivityEn: 'Dhaka–Tangail Highway (N4) and Tangail Railway Station',
    summaryBn: 'টাঙ্গাইল জেলার কেন্দ্রস্থল টাঙ্গাইল সদর বিশ্বখ্যাত টাঙ্গাইল শাড়ি ও পোড়াবাড়ির চমচমের আঁতুড়ঘর।',
    summaryEn: 'The heart of Tangail district, celebrated worldwide for handwoven Tangail sarees and iconic Porabari Chomchom sweets.',
  },
  u72: {
    famousForBn: 'তারাকান্দির যমুনা সার কারখানা, ঐতিহাসিক জগন্নাথগঞ্জ ঘাট এবং পাট-ধান কৃষি ও রেলসংযোগ',
    famousForEn: 'Jamuna Fertilizer Factory at Tarakandi, historic Jagannathganj Ghat, jute farming, and railway links',
    landmarksBn: [
      'যমুনা ফার্টিলাইজার কোম্পানি লিমিটেড (তারাকান্দি)',
      'জগন্নাথগঞ্জ ঘাট ও যমুনা-ঝিনাই তীর',
      'পিংনা ঐতিহাসিক বন্দর ও সরিষাবাড়ী রেলস্টেশন',
      'বীর ধনু মিয়া ও মুক্তিযুদ্ধ স্মৃতিসৌধ',
    ],
    landmarksEn: [
      'Jamuna Fertilizer Company Limited (Tarakandi)',
      'Jagannathganj Ghat & Jamuna–Jhenai Riverside',
      'Historic Pingna Trade Center & Sarishabari Railway Station',
      'Sarishabari Liberation War Memorial',
    ],
    interestingFactsBn: [
      'সরিষাবাড়ীর তারাকান্দিতে বাংলাদেশের অন্যতম বৃহৎ সরকারি ইউরিয়া সার কারখানা ‘যমুনা ফার্টিলাইজার’ অবস্থিত।',
      'ময়মনসিংহ বিভাগে অবস্থিত হলেও সরিষাবাড়ী সরাসরি ঢাকা (টাঙ্গাইল) ও রাজশাহী (বগুড়া ও সিরাজগঞ্জ)—৩টি ভিন্ন বিভাগের জেলার সাথে সীমান্ত স্পর্শ করেছে।',
      'ব্রিটিশ ও পাকিস্তান আমলে সরিষাবাড়ীর জগন্নাথগঞ্জ ঘাট ও পিংনা নদীবন্দর উত্তরবঙ্গের অন্যতম ব্যস্ত পাট ও স্টিমার ঘাট ছিল।',
      'সরিষাবাড়ীতে মোট ৮টি পার্শ্ববর্তী উপজেলা রয়েছে, যার মধ্যে ৫টিই নিজ জেলা জামালপুরের বাইরের।',
    ],
    interestingFactsEn: [
      'Hosts Jamuna Fertilizer Company Ltd. at Tarakandi—one of Bangladesh’s largest urea fertilizer plants.',
      'Situated in Mymensingh Division, Sarishabari touches districts from three divisions simultaneously (Jamalpur, Tangail, Bogura, and Sirajganj).',
      'Jagannathganj Ghat and Pingna historically served as bustling river-steamer and jute hubs linking northern and central Bengal.',
      'Surrounded by 8 bordering upazilas—5 of which lie across neighboring districts.',
    ],
    specialtiesBn: 'ইউরিয়া সার উৎপাদন, সোনালি আঁশ পাট, বোরো ধান, সরিষা ও মিঠাপানির মাছ',
    specialtiesEn: 'Urea fertilizer production, golden jute fiber, Boro rice, mustard & river fish',
    historyEconomyBn: 'জামালপুর জেলার দক্ষিণাঞ্চলের প্রধান শিল্প ও কৃষি কেন্দ্র। তারাকান্দির যমুনা সার কারখানা জাতীয় কৃষি সরবরাহে গুরুত্বপূর্ণ ভূমিকা রাখে; পাশাপাশি ঝিনাই ও যমুনা অববাহিকায় পাট ও ধান চাষ সমৃদ্ধ।',
    historyEconomyEn: 'A major industrial-agrarian hub of southern Jamalpur anchored by the Tarakandi urea fertilizer complex and fertile jute and paddy plains.',
    connectivityBn: 'জামালপুর-সরিষাবাড়ী-তারাকান্দি-ভূঞাপুর মহাসড়ক ও তারাকান্দি-বঙ্গবন্ধু সেতু পূর্ব রেলপথ',
    connectivityEn: 'Jamalpur–Sarishabari–Bhuapur Highway and Tarakandi–Jamuna Bridge East Railway',
    summaryBn: 'জামালপুর জেলার দক্ষিণ প্রান্তের সমৃদ্ধ উপজেলা সরিষাবাড়ী; তারাকান্দি যমুনা সার কারখানা, ঐতিহাসিক জগন্নাথগঞ্জ ঘাট ও পাট-কৃষির জন্য পরিচিত।',
    summaryEn: 'At the southern tip of Jamalpur District, Sarishabari is renowned for the Jamuna Fertilizer Factory, historic Jagannathganj Ghat, and jute cultivation.',
  },
  u70: {
    famousForBn: 'যমুনা নদীবিধৌত চরাঞ্চল, তারতাপাড়া নীলকুঠি, তালুকদার বাড়ি জামে মসজিদ, খোরকা ও চিরাধুনা বিল, পাট-দুধ ও নকশীকাঁথা শিল্প',
    famousForEn: 'Jamuna riverine charlands, historic Tartapara Indigo Kuthi, Talukdar Bari Jame Mosque, Khorka Beel, jute, dairy, and Nakshi Kantha craft',
    landmarksBn: [
      'তারতাপাড়া ঐতিহাসিক নীলকুঠি (ব্রিটিশ আমল)',
      'তালুকদার বাড়ি জামে মসজিদ (মাদারগঞ্জ)',
      'খোরকা ও চিরাধুনা বিল',
      'যমুনা-ঝিনাই ও চাতাল নদীর চরাঞ্চল',
      'বালিজুড়ী ও জোড়খালী ঐতিহ্যবাহী বাজার ও ঘাট',
    ],
    landmarksEn: [
      'Historic Tartapara Indigo Kuthi',
      'Talukdar Bari Jame Mosque',
      'Khorka & Chiradhuna Beel Wetlands',
      'Jamuna & Jhenai River Charlands',
      'Balijuri & Jorekhali Traditional Markets',
    ],
    interestingFactsBn: [
      'মাদারগঞ্জ উপজেলার পশ্চিম প্রান্ত দিয়ে বাংলাদেশের অন্যতম প্রধান নদী যমুনা প্রবাহিত হয়েছে; পাশাপাশি ঝিনাই ও চাতাল নদী এখানকার কৃষি ও মৎস্য সম্পদের প্রাণ।',
      'ব্রিটিশ আমলের তারতাপাড়া নীলকুঠি, তালুকদার বাড়ি জামে মসজিদ এবং বিস্তীর্ণ খোরকা বিল মাদারগঞ্জের ইতিহাস ও প্রকৃতির অন্যতম নিদর্শন।',
      'জামালপুরের জিআই-স্বীকৃত নকশীকাঁথা, সোনালি আঁশ পাট ও দুগ্ধ উৎপাদনে মাদারগঞ্জের ৭টি ইউনিয়ন ও ১৪৭টি গ্রাম উল্লেখযোগ্য অবদান রাখে।',
    ],
    interestingFactsEn: [
      'The western flank of Madarganj is traversed by the mighty Jamuna River alongside local Jhenai and Chatal waterways.',
      'Preserves the British-era Tartapara Indigo Kuthi, Talukdar Bari Mosque, and scenic Khorka Beel wetlands.',
      'Across 7 unions and 147 enumerated villages, jute cultivation, dairy farming, and GI-tagged Nakshi Kantha embroidery anchor livelihoods.',
    ],
    specialtiesBn: 'সোনালি আঁশ পাট, দুধ ও ছানা-দই, নকশীকাঁথা, চরাঞ্চলের মরিচ-ভুট্টা ও বিলের দেশি মাছ',
    specialtiesEn: 'Golden jute fiber, fresh milk & dairy sweets, Nakshi Kantha embroidery, char-grown chili/maize, and native fish',
    historyEconomyBn: 'মাদারী শাহর স্মৃতি ও প্রাচীন নীলচাষের ইতিহাসবিজড়িত মাদারগঞ্জ যমুনা-ঝিনাই অববাহিকার একটি কৃষিপ্রধান জনপদ। ১৯০৬ সালে প্রতিষ্ঠিত থানা পরবর্তী সময়ে উপজেলায় রূপান্তরিত হয়; পাট, ধান, দুগ্ধ খামার ও নকশীকাঁথা হস্তশিল্প অর্থনীতির মূল চালিকাশক্তি।',
    historyEconomyEn: 'Rooted in indigo-era heritage and Jamuna–Jhenai floodplain agriculture, Madarganj transitioned from a 1906 thana into a thriving hub for jute, dairy, paddy, and Nakshi Kantha embroidery.',
    connectivityBn: 'জামালপুর-মাদারগঞ্জ-বালিজুড়ী আঞ্চলিক মহাসড়ক, সরিষাবাড়ী-মাদারগঞ্জ সংযোগ সড়ক ও যমুনা নদীপথ',
    connectivityEn: 'Jamalpur–Madarganj–Balijuri Regional Highway, Sarishabari link road, and Jamuna riverways',
    summaryBn: 'জামালপুর জেলার পশ্চিম সীমান্তে যমুনা ও ঝিনাই নদীর অববাহিকায় অবস্থিত মাদারগঞ্জ উপজেলা তারতাপাড়া নীলকুঠি, খোরকা বিল এবং পাট-দুধ-নকশীকাঁথার জন্য সুপরিচিত।',
    summaryEn: 'Set along the western Jamuna–Jhenai basin of Jamalpur District, Madarganj is noted for the Tartapara Indigo Kuthi, Khorka Beel, jute, dairy, and Nakshi Kantha crafts.',
  },
  u66: {
    famousForBn: 'গারো পাহাড়ের পাদদেশে লাউচাপড়া ক্ষণিকা অবসর কেন্দ্র, ১৯৭১ সালের ১১ নম্বর সেক্টরের কামালপুর রণাঙ্গন ও ধানুয়া-কামালপুর স্থলবন্দর',
    famousForEn: 'Lauchapra hill resort at the Garo foothills, Sector 11 Kamalpur battleground of 1971, and Dhanua–Kamalpur Land Port',
    landmarksBn: [
      'লাউচাপড়া পাহাড় ও ক্ষণিকা অবসর কেন্দ্র',
      'কামালপুর মুক্তিযুদ্ধ স্মৃতিসৌধ (সেক্টর ১১ সদর দপ্তর অঞ্চল)',
      'ধানুয়া-কামালপুর আন্তর্জাতিক স্থলবন্দর',
      'পুরাতন ব্রহ্মপুত্র ও দশানী নদী অববাহিকা',
    ],
    landmarksEn: [
      'Lauchapra Hill & Khonika Retreat',
      'Kamalpur 1971 Liberation War Memorial',
      'Dhanua–Kamalpur Land Port',
      'Garo Foothills & Old Brahmaputra Basin',
    ],
    interestingFactsBn: [
      '১৯৭১ সালের মুক্তিযুদ্ধে ১১ নম্বর সেক্টরের অন্যতম প্রধান ও বীরত্বপূর্ণ রণাঙ্গন কামালপুর বকশীগঞ্জ উপজেলায় অবস্থিত; ৪ ডিসেম্বর এটি মুক্ত হয়।',
      'ভারতের মেঘালয় রাজ্যের গারো পাহাড়ের পাদদেশে অবস্থিত লাউচাপড়া সবুজ টিলা ও বনাঞ্চলের জন্য উত্তর-মধ্যাঞ্চলের অন্যতম আকর্ষণীয় পর্যটন কেন্দ্র।',
    ],
    interestingFactsEn: [
      'Kamalpur in Bakshiganj was a decisive Sector 11 battleground during the 1971 Liberation War.',
      'Lauchapra sits directly against the Garo Hills of Meghalaya, offering rare hill-forest vistas in Jamalpur.',
    ],
    specialtiesBn: 'পাহাড়ি পাদদেশের ধান, আনারস-কলা, পাট, মরিচ ও স্থলবন্দর বাণিজ্য',
    specialtiesEn: 'Rice, foothill fruits, jute, chilies, and cross-border land port commerce',
    historyEconomyBn: 'গারো পাহাড় ও পুরাতন ব্রহ্মপুত্র-দশানী অববাহিকার সীমান্তবর্তী বকশীগঞ্জ ১৯৭১-এর মুক্তিযুদ্ধে ঐতিহাসিক কামালপুর যুদ্ধের জন্য চিরস্মরণীয়; ধানুয়া-কামালপুর স্থলবন্দর আঞ্চলিক বাণিজ্যে গতি এনেছে।',
    historyEconomyEn: 'Immortalized in 1971 Liberation War history at Kamalpur, Bakshiganj pairs border commerce at Dhanua Land Port with Garo foothill farming.',
    connectivityBn: 'জামালপুর-শেরপুর-বকশীগঞ্জ-কামালপুর মহাসড়ক ও রৌমারী সংযোগ সড়ক',
    connectivityEn: 'Jamalpur–Sherpur–Bakshiganj–Kamalpur Highway',
    summaryBn: 'মেঘালয় সীমান্ত ও গারো পাহাড়ের পাদদেশে অবস্থিত বকশীগঞ্জ ঐতিহাসিক কামালপুর রণাঙ্গন, লাউচাপড়া পর্যটন কেন্দ্র ও স্থলবন্দরের জন্য খ্যাত।',
    summaryEn: 'At the foot of the Garo Hills bordering Meghalaya, Bakshiganj is celebrated for Kamalpur’s 1971 heritage, Lauchapra hills, and its land port.',
    isHill: true,
  },
  u67: {
    famousForBn: 'ঐতিহাসিক বাহাদুরাবাদ রেলওয়ে ফেরিঘাট, জিল বাংলা চিনিকল এবং যমুনা-পুরাতন ব্রহ্মপুত্রের বিস্তীর্ণ চরাঞ্চল',
    famousForEn: 'Historic Bahadurabad Railway Ferry Ghat, Zeal Bangla Sugar Mills, and vast Jamuna–Old Brahmaputra chars',
    landmarksBn: [
      'ঐতিহাসিক বাহাদুরাবাদ রেলওয়ে ঘাট',
      'জিল বাংলা সুগার মিলস লিমিটেড (দেওয়ানগঞ্জ)',
      'যমুনা ও পুরাতন ব্রহ্মপুত্র নদীর বিভাজন মুখ ও চরাঞ্চল',
      'সানন্দবাড়ী ও ডাংধরা গ্রামীণ জনপদ',
    ],
    landmarksEn: [
      'Historic Bahadurabad Ghat Railway Terminal',
      'Zeal Bangla Sugar Mills',
      'Jamuna–Old Brahmaputra Bifurcation & Charlands',
      'Sanandabari & Dangdhara Riverplains',
    ],
    specialtiesBn: 'আখ ও চিনি (জিল বাংলা), চরাঞ্চলের ভুট্টা, মরিচ, পাট ও বোরো ধান',
    specialtiesEn: 'Sugarcane & sugar, char-grown maize, red chilies, jute, and rice',
    historyEconomyBn: 'জামালপুরের উত্তরাংশে যেখান থেকে পুরাতন ব্রহ্মপুত্র ও যমুনার ধারা প্রবাহিত, সেখানেই দেওয়ানগঞ্জের অবস্থান। জিল বাংলা চিনিকল ও দীর্ঘকালের বাহাদুরাবাদ ঘাট এর অর্থনীতিকে গড়ে তুলেছে।',
    historyEconomyEn: 'Sitting where the Old Brahmaputra diverges beside the Jamuna, Dewanganj has long been shaped by Bahadurabad Ghat river-rail transfers and Zeal Bangla Sugar Mills.',
    connectivityBn: 'জামালপুর-দেওয়ানগঞ্জ বাজার রেলপথ (বাহাদুরাবাদ ঘাট পর্যন্ত) ও আঞ্চলিক সড়ক',
    connectivityEn: 'Jamalpur–Dewanganj Bazar Railway Line and regional river-ferry roads',
    summaryBn: 'যমুনা ও পুরাতন ব্রহ্মপুত্র নদীবিধৌত দেওয়ানগঞ্জ জিল বাংলা চিনিকল এবং ঐতিহাসিক বাহাদুরাবাদ রেলওয়ে ঘাটের জন্য সুপরিচিত।',
    summaryEn: 'Shaped by the Jamuna and Old Brahmaputra rivers, Dewanganj is known for Zeal Bangla Sugar Mills and historic Bahadurabad Ghat.',
  },
  u68: {
    famousForBn: 'ইসলামপুরের ঐতিহ্যবাহী কাঁসা-পিতল শিল্প, গুড়ের মণ্ডা, কুলকান্দি যমুনা হার্ডপয়েন্ট ও পাট-কৃষি',
    famousForEn: 'Traditional Islampur brass & bell-metal craft, cane-jaggery monda, Kulkandi Jamuna hardpoint, and jute',
    landmarksBn: [
      'ঐতিহ্যবাহী কাঁসা-পিতল কারুপল্লি (ইসলামপুর)',
      'কুলকান্দি যমুনা নদী রক্ষা বাঁধ ও প্রাকৃতিক দৃশ্য',
      'গুঠাইল বাজার ও যমুনা ঘাট',
      'পাথর্শী ও পুরাতন ব্রহ্মপুত্র তীর',
    ],
    landmarksEn: [
      'Islampur Artisanal Brassware Cluster',
      'Kulkandi Jamuna River Hardpoint',
      'Guthail Jamuna Ghat & Bazaar',
      'Old Brahmaputra Riverfront',
    ],
    specialtiesBn: 'হাতে তৈরি কাঁসা ও পিতলের তৈজসপত্র, আখের গুড়, পাট ও চরাঞ্চলের সবজি',
    specialtiesEn: 'Handcrafted brass & bell-metal utensils, sugarcane jaggery, jute, and river-island vegetables',
    historyEconomyBn: 'ব্রিটিশ আমল থেকেই ইসলামপুরের কারিগরদের তৈরি কাঁসা-পিতলের বাসনপত্র সারা বাংলায় সমাদৃত। পশ্চিমে যমুনা ও পূর্বে পুরাতন ব্রহ্মপুত্র নদীর পলিমাটি সমৃদ্ধ কৃষি ও মৎস্য ভান্ডার গড়ে তুলেছে।',
    historyEconomyEn: 'Celebrated since the colonial era for brassware craftsmanship, Islampur lies nestled between the Jamuna on the west and the Old Brahmaputra on the east.',
    connectivityBn: 'জামালপুর-ইসলামপুর-দেওয়ানগঞ্জ রেলপথ ও মহাসড়ক',
    connectivityEn: 'Jamalpur–Islampur–Dewanganj Railway & Regional Highway',
    summaryBn: 'যমুনা ও পুরাতন ব্রহ্মপুত্র নদীর মধ্যবর্তী ইসলামপুর শতাব্দী প্রাচীন কাঁসা-পিতল শিল্প ও কুলকান্দি হার্ডপয়েন্টের জন্য খ্যাত।',
    summaryEn: 'Framed by the Jamuna and Old Brahmaputra rivers, Islampur is famed for centuries-old brassware craftsmanship and Kulkandi riverfront.',
  },
  u69: {
    famousForBn: 'হযরত শাহ জামাল (রহ.) মাজার, ঐতিহ্যবাহী দয়াময়ী মন্দির, জিআই-স্বীকৃত নকশীকাঁথা শিল্প ও পুরাতন ব্রহ্মপুত্র তীর',
    famousForEn: 'Shrine of Hazrat Shah Jamal, historic Doyamoyee Temple, GI-tagged Nakshi Kantha heritage, and Old Brahmaputra riverfront',
    landmarksBn: [
      'হযরত শাহ জামাল (রহ.) মাজার শরীফ',
      'শ্রী শ্রী দয়াময়ী মন্দির (সপ্তদশ শতক)',
      'সিংহজানী ও ব্রহ্মপুত্র সেতু তীর',
      'গভর্নমেন্ট আশেক মাহমুদ কলেজ ও কেন্দ্রীয় শহীদ মিনার',
      'জামালপুর নকশীকাঁথা হস্তশিল্প পল্লি',
    ],
    landmarksEn: [
      'Shrine of Hazrat Shah Jamal (R.)',
      'Historic Doyamoyee Temple (17th Century)',
      'Old Brahmaputra Bridge & Singhjani Station',
      'Ashek Mahmud Govt. College Campus',
      'Jamalpur Nakshi Kantha Artisan Clusters',
    ],
    specialtiesBn: 'জিআই-স্বীকৃত নকশীকাঁথা, হাতের কাজের পোশাক, সরিষার তেল, ধান ও মিঠাপানির মাছ',
    specialtiesEn: 'GI-recognized Nakshi Kantha quilts, hand-embroidered apparel, mustard oil, rice, and river fish',
    historyEconomyBn: 'আধ্যাত্মিক সাধক হযরত শাহ জামাল (রহ.)-এর নামানুসারে জামালপুরের নামকরণ। পুরাতন ব্রহ্মপুত্র নদীর তীরে অবস্থিত সদর উপজেলা দেশের প্রধান নকশীকাঁথা ও হস্তশিল্প রপ্তানি কেন্দ্র।',
    historyEconomyEn: 'Named after 16th-century Sufi saint Shah Jamal, Jamalpur Sadar along the Old Brahmaputra leads Bangladesh’s artisan Nakshi Kantha embroidery sector.',
    connectivityBn: 'ঢাকা-ময়মনসিংহ-জামালপুর মহাসড়ক, জামালপুর টাউন জংশন রেলস্টেশন ও ব্রহ্মপুত্র সেতু',
    connectivityEn: 'Mymensingh–Jamalpur Highway, Jamalpur Town Railway Junction & Brahmaputra Bridge',
    summaryBn: 'পুরাতন ব্রহ্মপুত্রের তীরে অবস্থিত জামালপুর সদর জেলা শহরের প্রাণকেন্দ্র—শাহ জামালের মাজার, দয়াময়ী মন্দির ও নকশীকাঁথা শিল্পের জন্য প্রসিদ্ধ।',
    summaryEn: 'Standing on the Old Brahmaputra River, Jamalpur Sadar anchors the district’s administration, spiritual landmarks, and Nakshi Kantha craft industry.',
  },
  u71: {
    famousForBn: 'জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (জাবিপ্রবি), ঐতিহাসিক গান্ধী আশ্রম (কাপাসহাটিয়া) ও দুরমুট শাহ কামালের মাজার',
    famousForEn: 'Jamalpur Science & Technology University (JSTU), historic Gandhi Ashram (Kapashhatia), and Durmut Shah Kamal Shrine',
    landmarksBn: [
      'জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় ক্যাম্পাস (মেলান্দহ)',
      'ঐতিহাসিক গান্ধী আশ্রম ও জাদুঘর (কাপাসহাটিয়া)',
      'হযরত শাহ কামাল (রহ.) মাজার শরীফ (দুরমুট)',
      'মেলান্দহ ও দুরমুট রেলওয়ে স্টেশন',
    ],
    landmarksEn: [
      'Jamalpur Science & Technology University Campus',
      'Historic Gandhi Ashram & Museum (Kapashhatia)',
      'Hazrat Shah Kamal Shrine (Durmut)',
      'Melandaha & Durmut Railway Stations',
    ],
    specialtiesBn: 'আমন-বোরো ধান, আলু, মরিচ, পাট ও নকশীকাঁথা',
    specialtiesEn: 'Paddy, potatoes, chili, jute, and hand-stitched Nakshi Kantha',
    historyEconomyBn: '১৯৩৪ সালে মহাত্মা গান্ধীর অসহযোগ ও স্বদেশী আন্দোলনের স্মৃতিবিজড়িত গান্ধী আশ্রম মেলান্দহে অবস্থিত। আধুনিক কালে জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় স্থাপনের ফলে শিক্ষাঙ্গন হিসেবেও সমৃদ্ধ হয়েছে।',
    historyEconomyEn: 'Home to the 1934 Gandhi Ashram at Kapashhatia and the modern Jamalpur Science & Technology University, Melandaha blends Swadeshi heritage with higher education and farming.',
    connectivityBn: 'জামালপুর-মেলান্দহ-দেওয়ানগঞ্জ রেলপথ ও আঞ্চলিক মহাসড়ক',
    connectivityEn: 'Jamalpur–Melandaha–Dewanganj Railway & Highway Corridor',
    summaryBn: 'জামালপুরের মেলান্দহ উপজেলা ঐতিহাসিক গান্ধী আশ্রম, দুরমুট মাজার এবং জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের জন্য বিশেষভাবে পরিচিত।',
    summaryEn: 'In central Jamalpur, Melandaha unites the 1934 Gandhi Ashram, Durmut Sufi shrine, and Jamalpur Science & Technology University.',
  },

  // Chattogram Division & Hill Tracts & Cox's Bazar
  u378: {
    famousForBn: 'চন্দ্রনাথ পাহাড় ও মন্দির, গুলিয়াখালী সমুদ্রসৈকত, মহামায়া-বাঁশবাড়িয়া এবং দেশের বৃহত্তম জাহাজভাঙা শিল্প',
    famousForEn: 'Chandranath Hill & Temple, Guliakhali Sea Beach, Mahamaya-adjacent hills, and ship-recycling coast',
    landmarksBn: ['চন্দ্রনাথ পাহাড় ও মন্দির', 'গুলিয়াখালী সমুদ্রসৈকত (সবুজ ঘাসের সৈকত)', 'বাঁশবাড়িয়া সমুদ্রসৈকত', 'সীতাকুণ্ড ইকোপার্ক (সহস্রধারা ও সুপ্তধারা ঝরনা)', 'কুমিরা-সন্দ্বীপ ফেরিঘাট'],
    landmarksEn: ['Chandranath Hill & Shrine', 'Guliakhali Sea Beach', 'Sitakunda Eco-Park & Waterfalls', 'Banshbaria Beach'],
    specialtiesBn: 'সীতাকুণ্ডের শিম, পাহাড়ি জলপ্রপাত, ইস্পাত ও জাহাজভাঙা শিল্প',
    specialtiesEn: 'Winter hyacinth beans, waterfall trails, and coastal steel/ship-recycling industry',
    connectivityBn: 'ঢাকা-চট্টগ্রাম মহাসড়ক (N1) ও রেলপথ',
    connectivityEn: 'Dhaka–Chattogram Highway (N1) and Railway',
    summaryBn: 'একদিকে সুউচ্চ চন্দ্রনাথ পাহাড় ও ঝরনা, অন্যদিকে বঙ্গোপসাগরের গুলিয়াখালী সৈকত—সীতাকুণ্ড প্রকৃতিপ্রেমীদের প্রিয় গন্তব্য।',
    summaryEn: 'Flanked by the Sitakunda hill range and the Bay of Bengal, Sitakunda combines Chandranath peak, waterfalls, and Guliakhali beach.',
    isCoastal: true,
    isHill: true,
  },
  u376: {
    famousForBn: 'বঙ্গোপসাগরের বুকে বিচ্ছিন্ন ঐতিহাসিক দ্বীপ উপজেলা; নারিকেল ও সন্দ্বীপ চ্যানেলের ফেরি/স্টিমার পথ',
    famousForEn: 'Historic offshore island upazila in the Bay of Bengal, known for maritime culture and green coastal chars',
    landmarksBn: ['রহমতপুর ও গাছুয়া বেড়িবাঁধ', 'সন্দ্বীপ স্টিমার ঘাট (গুপ্তছড়া)', 'মরিয়ম বিবি শাহী মসজিদ', 'উরির চর'],
    landmarksEn: ['Guptachhara Ghat', 'Sandwip Coastal Embankment', 'Mariam Bibi Shahi Mosque', 'Urir Char'],
    specialtiesBn: 'সন্দ্বীপের মিষ্টি আলু, ইলিশ, খেজুরের গুড় ও প্রবাসী রেমিট্যান্স অর্থনীতি',
    specialtiesEn: 'Island hilsa, sweet potatoes, coconut, and seafaring heritage',
    connectivityBn: 'সীতাকুণ্ড (কুমিরা)-গুপ্তছড়া ফেরি/স্পিডবোট ও স্টিমার',
    connectivityEn: 'Sea ferry & speedboat links to Kumira (Sitakunda) and Chattogram',
    summaryBn: 'বঙ্গোপসাগরের উত্তর-পূর্ব মোহনায় অবস্থিত প্রাচীন দ্বীপ সন্দ্বীপ; সমুদ্রযাত্রা ও সামুদ্রিক ঐতিহ্যের জন্য খ্যাত।',
    summaryEn: 'An ancient offshore island at the Meghna estuary, Sandwip is renowned for its maritime history and fertile island agriculture.',
    isCoastal: true,
  },
  u396: {
    famousForBn: 'বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্রসৈকত (কলাতলী-লাবণী), মেরিন ড্রাইভ ও আন্তর্জাতিক পর্যটন রাজধানী',
    famousForEn: 'World’s longest unbroken sea beach (Laboni–Kolatoli), Marine Drive, and Bangladesh’s tourism capital',
    landmarksBn: ['লাবণী, সুগন্ধা ও কলাতলী সমুদ্রসৈকত', 'কক্সবাজার আন্তর্জাতিক রেলস্টেশন (ঝিনুক আকৃতি)', 'বৌদ্ধ মন্দির (অগ্গমেধা ক্যাং) ও বার্মিজ মার্কেট', 'কক্সবাজার-টেকনাফ মেরিন ড্রাইভ শুরু'],
    landmarksEn: ['Laboni & Kolatoli Sea Beach', 'Oyster-Shaped Cox’s Bazar Railway Station', 'Aggmeda Khyang Monastery', 'Marine Drive Gateway'],
    specialtiesBn: 'সামুদ্রিক শুঁটকি, শামুক-ঝিনুক শিল্প, লবণ ও পর্যটন আতিথেয়তা',
    specialtiesEn: 'Dried marine fish (shutki), shell crafts, coastal salt, and hospitality',
    connectivityBn: 'কক্সবাজার বিমানবন্দর, ঢাকা-কক্সবাজার রেলপথ ও চট্টগ্রাম-কক্সবাজার মহাসড়ক',
    connectivityEn: 'Cox’s Bazar Airport, Rail Link, and Chattogram–Cox’s Bazar Highway',
    summaryBn: 'বঙ্গোপসাগরের তীরে কক্সবাজার সদর দেশের প্রধান পর্যটন নগরী; সুবিস্তৃত বালুকাময় সৈকত ও পাহাড়ের মেলবন্ধনে অনন্য।',
    summaryEn: 'Facing the Bay of Bengal, Cox’s Bazar Sadar anchors Bangladesh’s premier coastal resort city and scenic Marine Drive.',
    isCoastal: true,
  },
  u398: {
    famousForBn: 'দেশের একমাত্র পাহাড়ি দ্বীপ উপজেলা; আদিনাথ মন্দির, মাতারবাড়ি গভীর সমুদ্রবন্দর ও পানের বরজ',
    famousForEn: 'Bangladesh’s only hilly island upazila; Adinath Temple, Matarbari deep seaport, and betel-leaf hills',
    landmarksBn: ['মৈনাক পাহাড়ে আদিনাথ মন্দির', 'মাতারবাড়ি গভীর সমুদ্রবন্দর ও বিদ্যুৎ কেন্দ্র', 'সোনাদিয়া দ্বীপ ও প্যারাবন', 'মহেশখালী জেটি ও শুঁটকি পল্লি'],
    landmarksEn: ['Adinath Temple on Mainak Hill', 'Matarbari Deep-Sea Port', 'Sonadia Island Mangroves', 'Maheshkhali Jetty'],
    specialtiesBn: 'মহেশখালীর বিখ্যাত মিষ্টি পান, সমুদ্রের লবণ ও শুঁটকি',
    specialtiesEn: 'Renowned Maheshkhali sweet betel leaf, sea salt, and dried fish',
    connectivityBn: 'কক্সবাজার ৬ নম্বর ঘাট থেকে স্পিডবোট/ট্রলার ও চকরিয়া-বদরখালী সেতু',
    connectivityEn: 'Speedboat from Cox’s Bazar and Badarkhali bridge road',
    summaryBn: 'পাহাড়, সাগর ও ম্যানগ্রোভ নিয়ে গঠিত দ্বীপ মহেশখালী; মিষ্টি পান, আদিনাথ মন্দির ও মাতারবাড়ি গভীর সমুদ্রবন্দরের জন্য খ্যাত।',
    summaryEn: 'Bangladesh’s sole hilly island, Maheshkhali blends Mainak Hill temples, sweet betel leaf farms, and the Matarbari deep-sea port.',
    isCoastal: true,
    isHill: true,
  },
  u402: {
    famousForBn: 'বাংলাদেশের সর্বদক্ষিণের মূল ভূখণ্ড, সেন্ট মার্টিন্স দ্বীপ (নারিকেল জিঞ্জিরা), নাফ নদী ও মেরিন ড্রাইভের শেষ প্রান্ত',
    famousForEn: 'Mainland Bangladesh’s southernmost point, gateway to St. Martin’s coral island, Naf River, and Marine Drive',
    landmarksBn: ['সেন্ট মার্টিন্স দ্বীপ ও ছেঁড়াদ্বীপ', 'শাহপরীর দ্বীপ', 'টেকনাফ গেম রিজার্ভ ও নেচার পার্ক', 'মাথিনের কূপ ও নাফ নদী তীর', 'সাবরাং ও মেরিন ড্রাইভ'],
    landmarksEn: ['St. Martin’s Island & Chhera Dwip', 'Shah Porir Dwip', 'Teknaf Wildlife Sanctuary', 'Mathin’s Well & Naf Riverfront'],
    specialtiesBn: 'সেন্ট মার্টিন্সের ডাব, সামুদ্রিক মাছ, শুঁটকি ও মিয়ানমার সীমান্ত বাণিজ্য',
    specialtiesEn: 'St. Martin’s coconuts, marine seafood, dried fish, and Teknaf land port trade',
    connectivityBn: 'মেরিন ড্রাইভ (কক্সবাজার-টেকনাফ ৮০ কিমি) ও কক্সবাজার-টেকনাফ মহাসড়ক',
    connectivityEn: '80 km Cox’s Bazar–Teknaf Marine Drive and N1 Highway',
    summaryBn: 'নাফ নদী ও বঙ্গোপসাগরের মধ্যবর্তী সরু উপদ্বীপ টেকনাফ; বাংলাদেশের প্রবাল দ্বীপ সেন্ট মার্টিন্সের প্রবেশদ্বার।',
    summaryEn: 'Stretching down to Bangladesh’s southernmost tip between the Naf River and the Bay of Bengal, Teknaf is the gateway to St. Martin’s Island.',
    isCoastal: true,
    isHill: true,
  },
  u426: {
    famousForBn: 'নিঝুম দ্বীপ জাতীয় উদ্যান (চিত্রা হরিণের অভয়ারণ্য), মেঘনা মোহনা ও প্রাচীন দ্বীপাঞ্চল',
    famousForEn: 'Nijhum Dwip National Park (spotted deer sanctuary), Meghna estuary, and coastal islands',
    landmarksBn: ['নিঝুম দ্বীপ জাতীয় উদ্যান ও কেওড়া বন', 'কমলার দ্বীপ ও নামার বাজার সৈকত', 'চেয়ারম্যান ঘাট-নলচিরা নৌপথ'],
    landmarksEn: ['Nijhum Dwip National Park', 'Namar Bazar Beach', 'Char Ishwar & Nalchira Jetty'],
    specialtiesBn: 'মেঘনা মোহনার ইলিশ, মহিষের দই ও নারিকেল',
    specialtiesEn: 'Estuary hilsa, buffalo curd, and island coconuts',
    connectivityBn: 'নোয়াখালী চেয়ারম্যান ঘাট ও চট্টগ্রাম থেকে সি-ট্রাক/ট্রলার',
    connectivityEn: 'Sea-truck and ferries from Noakhali Chairman Ghat',
    summaryBn: 'বঙ্গোপসাগরের কোলে অবস্থিত নোয়াখালীর বিশাল দ্বীপ উপজেলা হাতিয়া; নিঝুম দ্বীপের চিত্রা হরিণ ও ম্যানগ্রোভ বনের জন্য বিখ্যাত।',
    summaryEn: 'At the mouth of the Meghna estuary, Hatiya Island encompasses Nijhum Dwip National Park, famous for spotted deer and mangrove shores.',
    isCoastal: true,
  },
  u432: {
    famousForBn: 'মেঘের উপত্যকা সাজেক ভ্যালি (রুইলুই ও কংলাক পাড়া) এবং বাংলাদেশের আয়তনে বৃহত্তম উপজেলা',
    famousForEn: 'Cloud-draped Sajek Valley (Ruilui & Konglak peaks) and the largest upazila in Bangladesh by area',
    landmarksBn: ['সাজেক ভ্যালি (রুইলুই ও কংলাক পাড়া)', 'কাচালং নদী ও মাসালং ভ্যালি', 'সাজেক হেলিপ্যাড ও সূর্যোদয় পয়েন্ট'],
    landmarksEn: ['Sajek Valley (Ruilui & Konglak Para)', 'Kachalong River Valley', 'Sajek Sunrise Viewpoints'],
    specialtiesBn: 'পাহাড়ি জুম চাষ, কমলা, বাঁশ কোড়ল ও পাহাড়ি হস্তশিল্প',
    specialtiesEn: 'Jhum hill farming, hill oranges, bamboo crafts, and cloud-top eco-tourism',
    connectivityBn: 'খাগড়াছড়ি-দীঘিনালা-বাঘাইহাট সড়ক (সাজেক রুট) ও কাচালং নৌপথ',
    connectivityEn: 'Dighinala–Baghaihat Mountain Road (via Khagrachhari) and Kachalong River',
    summaryBn: 'রাঙ্গামাটির উত্তরে অবস্থিত আয়তনে দেশের বৃহত্তম উপজেলা বাঘাইছড়ি; মনোরম সাজেক ভ্যালির মেঘের রাজ্যের জন্য বিখ্যাত।',
    summaryEn: 'Bangladesh’s largest upazila by area in northern Rangamati, Baghaichhari is celebrated nationwide for cloud-kissed Sajek Valley.',
    isHill: true,
  },
  u436: {
    famousForBn: 'কাপ্তাই হ্রদ, দেশের একমাত্র জলবিদ্যুৎ কেন্দ্র, কর্ণফুলী কাগজকল ও কাপ্তাই জাতীয় উদ্যান',
    famousForEn: 'Kaptai Lake, Bangladesh’s only hydroelectric power station, Karnaphuli River, and National Park',
    landmarksBn: ['কাপ্তাই জলবিদ্যুৎ কেন্দ্র ও বাঁধ', 'কাপ্তাই জাতীয় উদ্যান (রামপাহাড়-সীতা পাহাড়)', 'কায়াকিং ও প্রশান্তি পার্ক', 'চিৎমরম বৌদ্ধ বিহার ও নেভি ক্যাম্প'],
    landmarksEn: ['Kaptai Hydroelectric Dam', 'Kaptai National Park', 'Chitmaram Buddhist Temple', 'Karnaphuli Kayaking Points'],
    specialtiesBn: 'জলবিদ্যুৎ, কাঠ-বাঁশ ও কাপ্তাই হ্রদের মাছ',
    specialtiesEn: 'Hydroelectricity, forestry, kayaking tourism, and lake fisheries',
    connectivityBn: 'চট্টগ্রাম-কাপ্তাই সড়ক ও কর্ণফুলী নদী',
    connectivityEn: 'Chattogram–Kaptai Highway and Karnaphuli Waterway',
    summaryBn: 'সবুজ পাহাড়, নীল কাপ্তাই হ্রদ ও কর্ণফুলী নদীর অপরূপ দৃশ্যের জন্য কাপ্তাই পার্বত্য চট্টগ্রামের অন্যতম আকর্ষণীয় জনপদ।',
    summaryEn: 'Cradled between forested hills, Kaptai Lake, and the Karnaphuli River, Kaptai is home to Bangladesh’s sole hydroelectric dam.',
    isHill: true,
  },
  u441: {
    famousForBn: 'কাপ্তাই হ্রদের ওপর ঝুলন্ত সেতু, শুভলং ঝরনা নৌপথ, রাজবন বিহার ও পাহাড়ি পর্যটন শহর',
    famousForEn: 'Iconic Hanging Bridge over Kaptai Lake, Shuvolong boat route, and Rajbana Vihara',
    landmarksBn: ['রাঙ্গামাটি ঝুলন্ত সেতু', 'রাজবন বিহার ও চাকমা রাজবাড়ি', 'পলওয়েল পার্ক ও আরণ্যক', 'কাপ্তাই হ্রদ নৌবিহার'],
    landmarksEn: ['Rangamati Hanging Bridge', 'Rajbana Vihara & Chakma Rajbari', 'Polwel Park', 'Kaptai Lake Cruises'],
    specialtiesBn: 'চাকমা-মারমা তাঁতবস্ত্র (পিনন-হাদি), বাঁশ-বেত ও পাহাড়ি ফল',
    specialtiesEn: 'Indigenous Chakma textiles, bamboo handicrafts, and hill fruits',
    connectivityBn: 'চট্টগ্রাম-রাঙ্গামাটি মহাসড়ক ও কাপ্তাই হ্রদ নৌপথ',
    connectivityEn: 'Chattogram–Rangamati Highway and Kaptai Lake ferries',
    summaryBn: 'কাপ্তাই হ্রদে ঘেরা পাহাড়ি শহর রাঙ্গামাটি সদর ঝুলন্ত সেতু, বৌদ্ধ বিহার ও আদিবাসী ঐতিহ্যের জন্য খ্যাত।',
    summaryEn: 'Wrapped in the winding arms of Kaptai Lake, Rangamati Sadar is celebrated for its hanging bridge, Rajbana Vihara, and hill textiles.',
    isHill: true,
  },
  u335: {
    famousForBn: 'বগালেক, কেওক্রাডং চূড়া, রিজুক ঝরনা এবং সাঙ্গু নদীর ওপর অ্যাডভেঞ্চার ট্রেকিংয়ের মূল কেন্দ্র',
    famousForEn: 'Boga Lake, Keokradong peak, Rijuk Waterfall, and premier trekking hub along the Sangu River',
    landmarksBn: ['বগালেক (প্রাকৃতিক পাহাড়ি হ্রদ)', 'কেওক্রাডং পাহাড় চূড়া', 'রিজুক জলপ্রপাত (সাঙ্গু নদী)', 'দার্জিলিং পাড়া ও জাদিপাই ঝরনা'],
    landmarksEn: ['Boga Lake', 'Keokradong Summit', 'Rijuk Waterfall', 'Jadipai Waterfall & Darjeeling Para'],
    specialtiesBn: 'পাহাড়ি কমলা, কফি, জুম ফসল ও ইকো-ট্রেকিং',
    specialtiesEn: 'Hilltop oranges, wild coffee, and adventure mountain trekking',
    connectivityBn: 'বান্দরবান-রুমা সড়ক ও সাঙ্গু নদী',
    connectivityEn: 'Bandarban–Ruma Mountain Road and Sangu River',
    summaryBn: 'বান্দরবানের রুমা উপজেলা দেশের উচ্চতম পর্বত ট্রেকিং পথ—বগালেক ও কেওক্রাডংয়ের প্রধান প্রবেশদ্বার।',
    summaryEn: 'Ruma is Bangladesh’s premier mountain trekking hub, offering access to natural alpine Boga Lake, Rijuk Falls, and Keokradong.',
    isHill: true,
  },
  u336: {
    famousForBn: 'নাফাখুম, আমিয়াখুম ও রেমাক্রি জলপ্রপাত, তাজিংডং-সাকা হাফং সীমান্ত পর্বতশ্রেণি ও সাঙ্গু নদীর উৎস',
    famousForEn: 'Nafakhum & Amiakhum waterfalls, Remakri, Saka Haphong range, and upper Sangu River gorge',
    landmarksBn: ['নাফাখুম ও আমিয়াখুম জলপ্রপাত', 'রেমাক্রি খাল ও পাথুরে নাফাকুম পথ', 'তিন্দু ও রাজা পাথর', 'ডিম পাহাড় (আলীকদম-থানচি রোড, দেশের সর্বোচ্চ সড়ক)'],
    landmarksEn: ['Nafakhum & Amiakhum Waterfalls', 'Tindu Stone Gorge (Raja Pathor)', 'Remakri Valley', 'Dim Pahar (Bangladesh’s Highest Road)'],
    specialtiesBn: 'অ্যাডভেঞ্চার পর্যটন, পাহাড়ি জুম চাষ ও সাঙ্গু বন্যপ্রাণী অভয়ারণ্য',
    specialtiesEn: 'Adventure eco-tourism, Sangu Reserve Forest, and highland hill cultures',
    connectivityBn: 'বান্দরবান-চিম্বুক-থানচি সড়ক ও সাঙ্গু নদীর ইঞ্জিনচালিত নৌকা',
    connectivityEn: 'Bandarban–Chimbuk–Thanchi Road and Sangu River boats',
    summaryBn: 'বাংলাদেশের দক্ষিণ-পূর্ব সীমান্তে সুউচ্চ পাহাড় ও নাফাখুম-আমিয়াখুম ঝরনার জন্য বিখ্যাত অনন্য জনপদ থানচি।',
    summaryEn: 'In far southeastern Bandarban, Thanchi harbors dramatic Sangu river gorges, Dim Pahar, and the famous Nafakhum and Amiakhum cascades.',
    isHill: true,
  },
  u332: {
    famousForBn: 'নীলাচল, মেঘলা পর্যটন কমপ্লেক্স, স্বর্ণমন্দির (বুদ্ধ ধাতু জাদি) ও শৈলপ্রপাত',
    famousForEn: 'Nilachal cloud viewpoint, Meghla resort, Golden Temple (Buddha Dhatu Jadi), and Shoilo Propat',
    landmarksBn: ['নীলাচল পর্যটন কেন্দ্র', 'বুদ্ধ ধাতু জাদি (স্বর্ণমন্দির)', 'মেঘলা পর্যটন কমপ্লেক্স ও ঝুলন্ত সেতু', 'শৈলপ্রপাত (চিম্বুক রোড)'],
    landmarksEn: ['Nilachal Viewpoint', 'Buddha Dhatu Jadi (Golden Temple)', 'Meghla Lake & Resort', 'Shoilo Propat Waterfall'],
    specialtiesBn: 'মারমা-ত্রিপুরা হস্তশিল্প, পাহাড়ি ফল ও পর্যটন সেবা',
    specialtiesEn: 'Hill crafts, bamboo shoots, pineapples, and mountain hospitality',
    connectivityBn: 'চট্টগ্রাম-কেরানিহাট-বান্দরবান মহাসড়ক',
    connectivityEn: 'Chattogram–Keranihat–Bandarban Highway',
    summaryBn: 'সাঙ্গু নদীর তীরে পাহাড়ি শহর বান্দরবান সদর স্বর্ণমন্দির ও নীলাচলের মেঘের দৃশ্যের জন্য সুপরিচিত।',
    summaryEn: 'Along the Sangu River, Bandarban Sadar serves as the gateway to Nilachal, the Golden Temple, and Chimbuk hill ranges.',
    isHill: true,
  },
  u338: {
    famousForBn: 'আশুগঞ্জ তাপবিদ্যুৎ কেন্দ্র, মেঘনা নদী বন্দর (ভৈরব সেতু) ও প্রসিদ্ধ চাতাল/চাল প্রক্রিয়াকরণ কেন্দ্র',
    famousForEn: 'Major power generation hub, Meghna river port & railway bridges, and eastern rice-milling center',
    landmarksBn: ['সৈয়দ নজরুল ইসলাম সড়ক সেতু ও রেল সেতু (ভৈরব-আশুগঞ্জ)', 'আশুগঞ্জ নদী বন্দর', 'ভাস্কর্য "জাগ্রত বাংলা"'],
    landmarksEn: ['Syed Nazrul Islam & Railway Bridges across Meghna', 'Ashuganj River Port', 'Ashuganj Power Hub'],
    specialtiesBn: 'বিদ্যুৎ উৎপাদন, চাল কল ও মেঘনা নদীর মিঠাপানির মাছ',
    specialtiesEn: 'Power generation, rice milling, and Meghna river logistics',
    connectivityBn: 'ঢাকা-সিলেট মহাসড়ক (N2) ও ঢাকা-চট্টগ্রাম/সিলেট রেলপথ',
    connectivityEn: 'Dhaka–Sylhet Highway (N2), Meghna Bridges, and Eastern Rail Corridor',
    summaryBn: 'মেঘনা নদীর পূর্ব তীরে অবস্থিত আশুগঞ্জ বিদ্যুৎ উৎপাদন, নদী বন্দর ও পূর্বাঞ্চলের প্রধান সড়ক-রেল সেতুর সংযোগস্থল।',
    summaryEn: 'On the eastern bank of the Meghna, Ashuganj is a vital energy, river-port, and bridge gateway linking Dhaka to Sylhet and Chattogram.',
  },
  u345: {
    famousForBn: 'বিশ্বখ্যাত সরাইল গ্রেহাউন্ড কুকুর, ঐতিহাসিক আরিফাইল মসজিদ (সপ্তদশ শতক) ও হাওরাঞ্চল',
    famousForEn: 'Historic 17th-century Arifail Mosque, famous Sarail Hound dog breed, and haor wetlands',
    landmarksBn: ['আরিফাইল মসজিদ ও জোড়া কবর', 'ধরন্তি হাওর ও পর্যটন বাঁধ', 'হাটখোলা মসজিদ'],
    landmarksEn: ['Arifail Mosque (17th Century)', 'Dharanti Haor Viewpoint', 'Hatkhola Mosque'],
    specialtiesBn: 'ঐতিহ্যবাহী সরাইল গ্রেহাউন্ড কুকুর, বোরো ধান ও হাওরের মাছ',
    specialtiesEn: 'Historic Sarail Hound breed, haor rice, and freshwater fish',
    connectivityBn: 'ঢাকা-সিলেট মহাসড়ক (বিশ্বরোড) ও তিতাস-মেঘনা সংযোগ',
    connectivityEn: 'Dhaka–Sylhet Highway (Bishwaroad) and local riverways',
    summaryBn: 'ব্রাহ্মণবাড়িয়ার সরাইল সপ্তদশ শতকের আরিফাইল মসজিদ, ধরন্তি হাওর ও ঐতিহাসিক সরাইল কুকুরের জন্য প্রসিদ্ধ।',
    summaryEn: 'Known for the 17th-century Arifail Mosque, scenic Dharanti Haor, and the heritage Sarail Hound breed.',
    isHaor: true,
  },

  // Sylhet Division (Sreemangal, Jaflong, Sada Pathor, Tanguar Haor, Chhatak)
  u456: {
    famousForBn: 'বাংলাদেশের চায়ের রাজধানী, লাউয়াছড়া জাতীয় উদ্যান, বাইক্কা বিল ও মাধবপুর লেক',
    famousForEn: 'Tea capital of Bangladesh, Lawachara National Park, Baikka Beel bird sanctuary, and Madhabpur Lake',
    landmarksBn: ['সাত রঙের চা ও চা বাগান (ফিনলে ও জেরিন টি এস্টেট)', 'লাউয়াছড়া জাতীয় উদ্যান', 'বাইক্কা বিল পাখির অভয়ারণ্য (হাইল হাওর)', 'বাংলাদেশ চা গবেষণা ইনস্টিটিউট (BTRI)', 'বধ্যভূমি ৭১ ও নীলকণ্ঠ চা কেবিন'],
    landmarksEn: ['Rolling Tea Estates & BTRI', 'Lawachara National Park', 'Baikka Beel Bird Sanctuary', 'Seven-Layer Tea Cabin'],
    specialtiesBn: 'সিলেটি চা, সাত রঙের চা, শ্রীমঙ্গলের লেবু ও রসালো আনারস',
    specialtiesEn: 'Single-origin tea, seven-layer tea, fragrant lemons, and juicy hill pineapples',
    connectivityBn: 'ঢাকা-সিলেট-শ্রীমঙ্গল রেল ও মহাসড়ক',
    connectivityEn: 'Dhaka–Sylhet Railway and Highway corridor',
    summaryBn: 'পাহাড়ি ঢাল, সবুজ চা বাগান আর লাউয়াছড়া বনের জন্য মৌলভীবাজারের শ্রীমঙ্গল "বাংলাদেশের চায়ের রাজধানী" হিসেবে খ্যাত।',
    summaryEn: 'Celebrated as Bangladesh’s tea capital, Sreemangal pairs emerald tea gardens with Lawachara rainforest and Baikka Beel wetlands.',
  },
  u475: {
    famousForBn: 'মেঘালয় পাহাড়ের পাদদেশে জাফলং পাথর কোয়ারি, বিছনাকান্দি ও রাতারগুল জলারবন (সোয়াম্প ফরেস্ট)',
    famousForEn: 'Jaflong stone river, Bichhanakandi mountain stream, and Ratargul Freshwater Swamp Forest',
    landmarksBn: ['জাফলং ও পিয়াইন নদী (ডাউকি পাহাড়ের দৃশ্য)', 'রাতারগুল সোয়াম্প ফরেস্ট (দেশের একমাত্র জলারবন)', 'বিছনাকান্দি পাথর ও জলপ্রবাহ', 'পান্তুমাই (বড়হিল ঝরনা দৃশ্য)'],
    landmarksEn: ['Jaflong & Piyain River', 'Ratargul Swamp Forest', 'Bichhanakandi Riverbed', 'Pantumai Waterfall View'],
    specialtiesBn: 'প্রাকৃতিক পাথর, পান-সুপারি, খাসিয়া পুঞ্জি ও প্রকৃতি-পর্যটন',
    specialtiesEn: 'River boulders, Khasi betel leaf gardens, and eco-tourism',
    connectivityBn: 'সিলেট-তামাবিল মহাসড়ক ও পিয়াইন-গোয়াইন নদী',
    connectivityEn: 'Sylhet–Tamabil Highway and Piyain–Gowainghat Waterways',
    summaryBn: 'জাফলং, রাতারগুল জলারবন ও বিছনাকান্দির মতো বাংলাদেশের তিনটি অন্যতম সেরা প্রাকৃতিক সৌন্দর্যের স্থান গোয়াইনঘাটে অবস্থিত।',
    summaryEn: 'On the Meghalaya border north of Sylhet, Gowainghat hosts Jaflong, Bichhanakandi, and Ratargul—Bangladesh’s famed swamp forest.',
  },
  u471: {
    famousForBn: 'ভোলাগঞ্জ সাদা পাথর পর্যটন কেন্দ্র, ধলাই নদী ও বাংলাদেশের বৃহত্তম প্রাকৃতিক পাথর কোয়ারি',
    famousForEn: 'Bholaganj Sada Pathor (White Stone) river bed, crystal Dhalai River, and Meghalaya hill backdrop',
    landmarksBn: ['ভোলাগঞ্জ সাদা পাথর', 'ধলাই নদীর জিরো পয়েন্ট', 'উৎমাছড়া ও তুরুংছড়া', 'রোপওয়ে বাংকার এলাকা'],
    landmarksEn: ['Bholaganj Sada Pathor', 'Dhalai River Zero Point', 'Utmachhara Stream', 'Ropeway Bunker Zone'],
    specialtiesBn: 'সাদা নুড়ি পাথর, স্বচ্ছ পাহাড়ি পানি ও ইকো-ট্যুরিজম',
    specialtiesEn: 'White river cobbles, crystal mountain waters, and tourism',
    connectivityBn: 'সিলেট-কোম্পানীগঞ্জ (ভোলাগঞ্জ) মহাসড়ক',
    connectivityEn: 'Sylhet–Companiganj (Bholaganj) Highway',
    summaryBn: 'ধলাই নদীর স্বচ্ছ জলের তলে অসংখ্য সাদা পাথরের সমাহারের জন্য সিলেটের কোম্পানীগঞ্জ (ভোলাগঞ্জ) দেশব্যাপী বিখ্যাত।',
    summaryEn: 'Famous for the crystal Dhalai River flowing over dazzling white boulders at Bholaganj Sada Pathor.',
  },
  u467: {
    famousForBn: 'বিশ্ব ঐতিহ্য রামসার সাইট টাঙ্গুয়ার হাওর, নীলাদ্রি লেক (শহীদ সিরাজ লেক), শিমুল বাগান ও যাদুকাটা নদী',
    famousForEn: 'Tanguar Haor (Ramsar Wetland), Niladri Lake, Jadukata River, and Shimul Bagan',
    landmarksBn: ['টাঙ্গুয়ার হাওর (রামসার সাইট ও হাউসবোট পর্যটন)', 'নীলাদ্রি / শহীদ সিরাজ লেক (টেকেরঘাট)', 'যাদুকাটা নদী ও বারিক্কা টিলা', 'জয়নাল আবেদীন শিমুল বাগান'],
    landmarksEn: ['Tanguar Haor Ramsar Wetland', 'Niladri (Shaheed Siraj) Lake', 'Jadukata River & Barikka Tila', 'Shimul Bagan'],
    specialtiesBn: 'হাওরের মাছ, শীতকালীন অতিথি পাখি, বোরো ধান ও কয়লা-চুনাপাথর বাণিজ্য',
    specialtiesEn: 'Wetland biodiversity, migratory birds, boro rice, and cross-border limestone',
    connectivityBn: 'সুনামগঞ্জ-তাহিরপুর সড়ক ও সুরমা-বাউলাই নৌপথ',
    connectivityEn: 'Sunamganj–Tahirpur Road and Haor houseboat waterways',
    summaryBn: 'মেঘালয় পাহাড়ের পাদদেশে টাঙ্গুয়ার হাওর, নীলাদ্রি লেক ও যাদুকাটা নদীর অপার সৌন্দর্য নিয়ে সুনামগঞ্জের তাহিরপুর অবস্থিত।',
    summaryEn: 'Cradled below the Meghalaya hills in Sunamganj, Tahirpur is home to Tanguar Haor Ramsar wetland, Niladri Lake, and the Jadukata River.',
    isHaor: true,
  },
  u458: {
    famousForBn: 'বাংলাদেশের প্রথম ও বৃহৎ সিমেন্ট কারখানা (ছাতক সিমেন্ট), সুরমা নদী ও কমলা-পাথর বাণিজ্য',
    famousForEn: 'Surma River limestone & cement industry (Chhatak Cement), hillocks, and historic river trade',
    landmarksBn: ['ছাতক সিমেন্ট কারখানা (১৯৩৭)', 'সুরমা নদীর পাড় ও রোপওয়ে', 'টেংরাটিলা ও দোয়ারা সীমান্ত টিলা', 'লাফার্জ হোলসিম ক্লিংকার কনভেয়ার'],
    landmarksEn: ['Chhatak Cement Factory (1937)', 'Surma Riverfront', 'Cross-Border Limestone Conveyor'],
    specialtiesBn: 'সিমেন্ট, চুনাপাথর, ছাতকের কমলা ও পাথর-বালু ব্যবসা',
    specialtiesEn: 'Cement manufacturing, limestone quarrying, and oranges',
    connectivityBn: 'সিলেট-ছাতক সড়ক ও রেলপথ, সুরমা নদী',
    connectivityEn: 'Sylhet–Chhatak Road, Rail Spur, and Surma River',
    summaryBn: 'সুরমা নদীর তীরে অবস্থিত সুনামগঞ্জের শিল্প ও বাণিজ্যনগরী ছাতক দেশের প্রাচীনতম সিমেন্ট কারখানার জন্য সুপরিচিত।',
    summaryEn: 'Sitting on the Surma River, Chhatak is an industrial river-port town famous for Bangladesh’s oldest cement plant and limestone trade.',
  },

  // Rangpur & Rajshahi Divisions
  u278: {
    famousForBn: 'বাংলাদেশের সর্বউত্তরের উপজেলা; বাংলাবান্ধা জিরো পয়েন্ট, সমতল ভূমির চা বাগান ও কাঞ্চনজঙ্ঘা দর্শন',
    famousForEn: 'Northernmost upazila of Bangladesh; Banglabandha Zero Point, plains tea gardens, and Kanchenjunga views',
    landmarksBn: ['বাংলাবান্ধা জিরো পয়েন্ট ও স্থলবন্দর', 'তেঁতুলিয়া ডাকবাংলো (মহানন্দা নদীর পাড়)', 'সমতল ভূমির চা বাগান ও রওশনপুর কাজী টি এস্টেট', 'শীতকালে কাঞ্চনজঙ্ঘার চূড়া দর্শন'],
    landmarksEn: ['Banglabandha Zero Point & Quad-Border Port', 'Tetulia Dak Bungalow on Mahananda', 'Plains Tea Estates', 'Winter Kanchenjunga Viewpoint'],
    specialtiesBn: 'সমতল ভূমির অর্গানিক চা, নুড়ি পাথর ও শীতল জলবায়ু',
    specialtiesEn: 'Organic plains tea, river pebbles, and cool Himalayan foothill climate',
    connectivityBn: 'তেঁতুলিয়া-বাংলাবান্ধা-পঞ্চগড় মহাসড়ক (N5)',
    connectivityEn: 'N5 Highway terminating at Banglabandha Land Port',
    summaryBn: 'হিমালয়ের কোলঘেঁষে মহানন্দা নদীর তীরে অবস্থিত তেঁতুলিয়া বাংলাদেশের সর্বউত্তরের প্রান্ত; এখান থেকে শরৎ-শীতে কাঞ্চনজঙ্ঘা দেখা যায়।',
    summaryEn: 'At Bangladesh’s northernmost tip along the Mahananda River, Tentulia is famed for plains tea gardens and clear-sky views of Kanchenjunga.',
  },
  u267: {
    famousForBn: 'তিস্তা-ধরলা উপত্যকার ঐতিহাসিক তিনবিঘা করিডোর ও দহগ্রাম-আঙ্গরপোতা ছিটমহল সংযোগ',
    famousForEn: 'Historic Tin Bigha Corridor, Dahagram–Angorpota enclave link, and Burimari Land Port',
    landmarksBn: ['তিনবিঘা করিডোর', 'দহগ্রাম-আঙ্গরপোতা', 'বুড়িমারী আন্তর্জাতিক স্থলবন্দর', 'ধরলা ও তিস্তা নদীর চর'],
    landmarksEn: ['Tin Bigha Corridor', 'Dahagram–Angorpota', 'Burimari Land Port', 'Dharla Riverbanks'],
    specialtiesBn: 'ভুট্টা, তামাক, আলু ও ভারত-ভুটান স্থলবন্দর বাণিজ্য',
    specialtiesEn: 'Maize, potatoes, cross-border Bhutan/India trade via Burimari',
    connectivityBn: 'লালমনিরহাট-বুড়িমারী মহাসড়ক ও রেলপথ',
    connectivityEn: 'Lalmonirhat–Burimari Highway and Railway',
    summaryBn: 'লালমনিরহাটের পাটগ্রাম উপজেলা ঐতিহাসিক তিনবিঘা করিডোর ও বুড়িমারী আন্তর্জাতিক স্থলবন্দরের জন্য দেশব্যাপী পরিচিত।',
    summaryEn: 'In northern Lalmonirhat, Patgram connects the historic Tin Bigha Corridor and operates the busy Burimari international land port.',
  },
  u264: {
    famousForBn: 'তিস্তা ব্যারেজ ও ডালিয়া প্রকল্প, তিস্তা নদীর তীরবর্তী কৃষি জনপদ',
    famousForEn: 'Teesta Barrage irrigation project vicinity and northern Teesta floodplain',
    landmarksBn: ['তিস্তা ব্যারেজ প্রকল্প সংলগ্ন চর ও পাড়', 'সিন্দুরমতি দিঘি সংযোগ'],
    landmarksEn: ['Teesta Barrage Zone', 'Teesta River Char Lands'],
    specialtiesBn: 'ভুট্টা, তিস্তার চরের বাদাম, আলু ও শীতকালীন সবজি',
    specialtiesEn: 'Char-land peanuts, maize, potatoes, and winter vegetables',
    connectivityBn: 'লালমনিরহাট-পাটগ্রাম মহাসড়ক',
    connectivityEn: 'Lalmonirhat–Patgram Highway',
    summaryBn: 'তিস্তা নদীর উত্তর তীরে লালমনিরহাটের হাতিবান্ধা উপজেলা বাংলাদেশের বৃহত্তম সেচ প্রকল্প তিস্তা ব্যারেজের জন্য প্রসিদ্ধ।',
    summaryEn: 'Along the Teesta River in Lalmonirhat, Hatibandha is anchored by the Teesta Barrage irrigation hub and fertile char plains.',
  },
  u256: {
    famousForBn: 'ভাওয়াইয়া সম্রাট আব্বাসউদ্দীনের গানে অমর "চিলমারী বন্দর", ব্রহ্মপুত্র নদ ও অষ্টমীর স্নান',
    famousForEn: 'Historic Chilmari River Port immortalized in Bhawaiya folk songs, Brahmaputra River, and Ashtami Snan',
    landmarksBn: ['ঐতিহাসিক চিলমারী নদীবন্দর (রমনা ঘাট)', 'ব্রহ্মপুত্র নদের চর ও অষ্টমীর স্নান ঘাট'],
    landmarksEn: ['Historic Chilmari River Port', 'Brahmaputra Riverbank & Ashtami Bathing Ghat'],
    specialtiesBn: 'ব্রহ্মপুত্রের মাছ, মরিচ, ভুট্টা ও ভাওয়াইয়া লোকসংগীত ঐতিহ্য',
    specialtiesEn: 'Brahmaputra river trade, chilies, maize, and Bhawaiya folk heritage',
    connectivityBn: 'কুড়িগ্রাম-চিলমারী সড়ক, রেল ও ব্রহ্মপুত্র নৌপথ',
    connectivityEn: 'Kurigram–Chilmari Road, Rail & Brahmaputra Waterway',
    summaryBn: '"ও কি গাড়িয়াল ভাই" ও "হাঁকাও গাড়ি তুই চিলমারীর বন্দরে"—ভাওয়াইয়া গানে অমর হয়ে থাকা চিলমারী কুড়িগ্রামের প্রাচীন নদীবন্দর।',
    summaryEn: 'Immortalized in classic Bhawaiya folk ballads, Chilmari sits on the wide Brahmaputra River in southern Kurigram.',
  },
  u273: {
    famousForBn: 'উত্তরাঞ্চলের অন্যতম প্রধান রেল ও বিমানবন্দর শহর, বাংলাদেশের বৃহত্তম রেলওয়ে কারখানা ও চিনি মসজিদ',
    famousForEn: 'Northern aviation & rail junction, Bangladesh’s largest railway workshop (1870), and Chini Mosque',
    landmarksBn: ['চিনি মসজিদ (ইসলামপুর, ১৮৬৩)', 'সৈয়দপুর রেলওয়ে কারখানা (১৮৭০)', 'সৈয়দপুর অভ্যন্তরীণ বিমানবন্দর', 'নীলসাগর সংযোগ ও বিসিক শিল্পনগরী'],
    landmarksEn: ['Chini Mosque (Chinese-tile Mosaic Mosque)', 'Saidpur Railway Workshop (1870)', 'Saidpur Airport'],
    specialtiesBn: 'হালকা প্রকৌশল, ঝুট কাপড় পুনঃপ্রক্রিয়াজাত শিল্প ও রেল-বিমান যোগাযোগ',
    specialtiesEn: 'Light engineering, apparel upcycling, and regional transport services',
    connectivityBn: 'সৈয়দপুর বিমানবন্দর, ব্রডগেজ রেলওয়ে ও রংপুর-দিনাজপুর মহাসড়ক',
    connectivityEn: 'Saidpur Airport, Major Rail Junction, and Rangpur–Dinajpur Highway',
    summaryBn: 'উত্তরবঙ্গের প্রবেশদ্বার হিসেবে পরিচিত সৈয়দপুর একটি আধুনিক বিমানবন্দর, ঐতিহাসিক চিনি মসজিদ ও বৃহৎ রেল কারখানার শহর।',
    summaryEn: 'A vital transport hub in Nilphamari, Saidpur hosts northern Bangladesh’s airport, the historic 1870 railway workshop, and the mosaic Chini Mosque.',
  },
  u287: {
    famousForBn: '২০০ বছরের পুরনো হরিপুর রাজবাড়ি ও এশিয়ার অন্যতম বৃহৎ ঐতিহ্যবাহী সূর্যপুরী আমগাছ',
    famousForEn: '200-year-old Haripur Rajbari palace and the giant centuries-old Suryapuri mango tree',
    landmarksBn: ['হরিনমারি বিশাল সূর্যপুরী আমগাছ (প্রায় ২ বিঘা জুড়ে বিস্তৃত)', 'হরিপুর রাজবাড়ি', 'গোবিন্দ জিউ মন্দির ও নাগর-তীরনই নদী'],
    landmarksEn: ['Giant Ancient Suryapuri Mango Tree (Harinmari)', 'Haripur Rajbari Palace', 'Nagar River Valley'],
    specialtiesBn: 'সূর্যপুরী আম, ভুট্টা, গম ও সুপারি',
    specialtiesEn: 'Suryapuri mangoes, wheat, maize, and betel nuts',
    connectivityBn: 'ঠাকুরগাঁও-বালিয়াডাঙ্গী সড়ক',
    connectivityEn: 'Thakurgaon–Baliadangi Road',
    summaryBn: 'ঠাকুরগাঁওয়ের পশ্চিম সীমান্তবর্তী বালিয়াডাঙ্গী প্রকাণ্ড প্রাচীন আমগাছ ও হরিপুর রাজবাড়ির জন্য পর্যটকদের কাছে বিশেষ আকর্ষণীয়।',
    summaryEn: 'On Thakurgaon’s western border, Baliadangi is renowned for its sprawling two-century-old mango tree and historic Haripur Rajbari.',
  },
  u243: {
    famousForBn: 'টেরাকোটা অলংকরণের শ্রেষ্ঠ নিদর্শন ঐতিহাসিক কান্তজিউ মন্দির (১৭৫২) ও নয়াবাদ মসজিদ',
    famousForEn: 'Terracotta masterpiece Kantajew Temple (1752) and historic Nayabad Mosque along the Dhepa River',
    landmarksBn: ['কান্তজিউ মন্দির (কান্তনগর, ১৭৫২)', 'নয়াবাদ মসজিদ (১৭৯৩)', 'ঢেপা নদী ও কান্তনগর মেলা'],
    landmarksEn: ['Kantajew Terracotta Temple (1752)', 'Nayabad Mosque (1793)', 'Dhepa River'],
    specialtiesBn: 'টেরাকোটা স্থাপত্য ঐতিহ্য, দিনাজপুরের লিচু ও কাটারিভোগ চাল',
    specialtiesEn: 'Terracotta heritage tourism, Dinajpur litchi, and aromatic Kataribhog rice',
    connectivityBn: 'দিনাজপুর-পঞ্চগড় মহাসড়ক (N508)',
    connectivityEn: 'Dinajpur–Panchagarh Highway',
    summaryBn: 'পোড়ামাটির ফলকের অনন্য স্থাপত্য কান্তজিউ মন্দির ও নয়াবাদ মসজিদের জন্য দিনাজপুরের কাহারোল বিশ্বজুড়ে সুপরিচিত।',
    summaryEn: 'Home to the extraordinary 18th-century Kantajew Temple covered in intricate terracotta panels and the historic Nayabad Mosque.',
  },
  u174: {
    famousForBn: 'প্রাচীন পুণ্ড্রবর্ধনের রাজধানী মহাস্থানগড়, বেহুলার বাসরঘর ও গোবিন্দ ভিটা',
    famousForEn: 'Ancient Mahasthangarh citadel (Pundranagara), Behula’s Lakshindarer Medh, and Govinda Bhita',
    landmarksBn: ['মহাস্থানগড় প্রত্নতাত্ত্বিক দুর্গ ও জাদুঘর', 'বেহুলার বাসরঘর (গোকুল মেধ)', 'শাহ সুলতান বলখীর মাজার', 'ভাসু বিহার ও মশলার গবেষণা কেন্দ্র'],
    landmarksEn: ['Mahasthangarh Citadel & Museum', 'Behula’s Basar Ghar (Gokul Medh)', 'Vasu Vihara', 'Shah Sultan Balkhi Shrine'],
    specialtiesBn: 'সবজি (শিবগঞ্জের আলু ও কলা), কটকটি ও প্রত্নতাত্ত্বিক পর্যটন',
    specialtiesEn: 'Mahasthan famous Katkati sweet, potatoes, bananas, and archaeological tourism',
    connectivityBn: 'বগুড়া-রংপুর মহাসড়ক (N5) ও করতোয়া নদী',
    connectivityEn: 'Bogura–Rangpur Highway (N5) and Karatoya River',
    summaryBn: 'করতোয়া নদীর তীরে প্রায় আড়াই হাজার বছরের পুরনো নগরী মহাস্থানগড় নিয়ে বগুড়ার শিবগঞ্জ বাংলাদেশের অন্যতম সমৃদ্ধ প্রত্নস্থল।',
    summaryEn: 'Along the Karatoya River in northern Bogura, Shibganj preserves Mahasthangarh—the 2,400-year-old capital of ancient Pundravardhana.',
  },
  u182: {
    famousForBn: 'ইউনেস্কো বিশ্ব ঐতিহ্য পাহাড়পুর বৌদ্ধ বিহার (সোমপুর মহাবিহার) ও হলুদ বিহার',
    famousForEn: 'UNESCO World Heritage Somapura Mahavihara (Paharpur Buddhist Monastery) and Halud Vihara',
    landmarksBn: ['পাহাড়পুর বৌদ্ধ বিহার (সোমপুর মহাবিহার, অষ্টম শতক)', 'পাহাড়পুর প্রত্নতাত্ত্বিক জাদুঘর', 'সত্যপীরের ভিটা ও হলুদ বিহার'],
    landmarksEn: ['Somapura Mahavihara (8th-Century UNESCO Site)', 'Paharpur Archaeological Museum', 'Satyapir Bhita'],
    specialtiesBn: 'বিশ্ব ঐতিহ্য পর্যটন, ধান, আখ ও ছাতু-গুড়',
    specialtiesEn: 'UNESCO archaeological heritage, rice, and sugarcane',
    connectivityBn: 'নওগাঁ-জয়পুরহাট সড়ক ও জামালগঞ্জ রেলস্টেশন',
    connectivityEn: 'Naogaon–Joypurhat Road and Jamalganj Railway Station',
    summaryBn: 'পাল বংশের রাজা ধর্মপালের নির্মিত অষ্টম শতকের সোমপুর মহাবিহার (পাহাড়পুর বৌদ্ধ বিহার) নওগাঁর বদলগাছীতে অবস্থিত।',
    summaryEn: 'Badalgachhi in Naogaon houses Paharpur (Somapura Mahavihara), a monumental 8th-century Pala-era UNESCO World Heritage monastery.',
  },
  u202: {
    famousForBn: 'সুলতানি স্থাপত্যের অনন্য নিদর্শন ছোট সোনা মসজিদ, সোনামসজিদ স্থলবন্দর ও আম্রকানন',
    famousForEn: '15th-century Choto Sona Mosque, Sonamasjid Land Port, and famous Chapainawabganj mango orchards',
    landmarksBn: ['ছোট সোনা মসজিদ (১৪৯৩–১৫১৯)', 'তাহাখানা কমপ্লেক্স ও শাহ নিয়ামতউল্লাহ মসজিদ', 'দারাসবাড়ি মসজিদ ও মাদ্রাসা', 'সোনামসজিদ আন্তর্জাতিক স্থলবন্দর'],
    landmarksEn: ['Choto Sona Mosque (1493–1519)', 'Tahakhana Mughal Complex', 'Darasbari Mosque', 'Sonamasjid Land Port'],
    specialtiesBn: 'ফজলি, ল্যাংড়া, ক্ষীরসাপাত ও আম্রপালি আম (দেশের বৃহত্তম আমবাগান)',
    specialtiesEn: 'Fazli, Langra, and Khirsapat mangoes and Sultanate terracotta mosques',
    connectivityBn: 'চাঁপাইনবাবগঞ্জ-সোনামসজিদ মহাসড়ক ও পাগলা-মহানন্দা নদী',
    connectivityEn: 'Chapainawabganj–Sonamasjid Highway and Mahananda River',
    summaryBn: 'গৌড় বাংলার প্রাচীন ঐতিহ্যবাহী ছোট সোনা মসজিদ আর বাংলাদেশের বৃহত্তম আমবাগানের জন্য শিবগঞ্জ দেশবিখ্যাত।',
    summaryEn: 'Bordering historic Gaur in Chapainawabganj, Shibganj preserves the exquisite 15th-century Choto Sona Mosque and endless mango orchards.',
  },
  u221: {
    famousForBn: 'পুঠিয়া রাজবাড়ি, বাংলাদেশের সবচেয়ে বড় শিবমন্দির ও গোবিন্দ-পঞ্চরত্ন মন্দির কমপ্লেক্স',
    famousForEn: 'Puthia Rajbari palace, Bangladesh’s largest Shiva Temple, and terracotta Govinda shrines',
    landmarksBn: ['পুঠিয়া রাজবাড়ি (১৮৯৫)', 'বড় শিবমন্দির (১৮২৩)', 'পঞ্চরত্ন গোবিন্দ মন্দির ও দোলমন্দির', 'বড় আহ্নিক মন্দির ও শ্যামসাগর দিঘি'],
    landmarksEn: ['Puthia Rajbari Palace (1895)', 'Bara Shiva Temple (1823)', 'Pancharatna Govinda Temple', 'Dolmandir'],
    specialtiesBn: 'মন্দির স্থাপত্য ঐতিহ্য, পান বরজ, আম ও খেজুরের গুড়',
    specialtiesEn: 'Terracotta temple architecture, betel leaf, mangoes, and date jaggery',
    connectivityBn: 'ঢাকা-রাজশাহী মহাসড়ক (N6)',
    connectivityEn: 'Dhaka–Rajshahi Highway (N6)',
    summaryBn: 'বাংলাদেশের সর্বাধিক সংখ্যক প্রাচীন হিন্দু মন্দির ও রাজপ্রাসাদ নিয়ে রাজশাহীর পুঠিয়া "মন্দিরের শহর" নামে পরিচিত।',
    summaryEn: 'Just east of Rajshahi city along the N6 highway, Puthia boasts Bangladesh’s finest concentration of historic Rajbari palaces and terracotta temples.',
  },
  u212: {
    famousForBn: 'ষোড়শ শতকের বাঘা শাহী মসজিদ (টাকার নোটে মুদ্রিত ঐতিহ্য), বাঘা দিঘি ও পদ্মা পাড়ের আম',
    famousForEn: '16th-century Bagha Shahi Mosque (featured on Bangladesh currency), Bagha Dighi, and Padma orchards',
    landmarksBn: ['বাঘা শাহী মসজিদ (১৫২৩, সুলতান নুসরত শাহ)', 'বাঘা জাদুঘর ও বিশাল দিঘি', 'হযরত শাহ দৌলার মাজার', 'পদ্মা নদীর পাড়'],
    landmarksEn: ['Bagha Shahi Mosque (1523)', 'Bagha Dighi & Museum', 'Padma Riverbank Orchards'],
    specialtiesBn: 'বাঘার সুস্বাদু আম, খেজুরের গুড় ও সুলতানি টেরাকোটা শিল্প',
    specialtiesEn: 'Export-grade Rajshahi mangoes, date-palm molasses, and Sultanate terracotta art',
    connectivityBn: 'রাজশাহী-চারঘাট-বাঘা-ঈশ্বরদী সড়ক',
    connectivityEn: 'Rajshahi–Bagha–Ishwardi Corridor',
    summaryBn: 'পদ্মা নদীর উত্তর তীরে অবস্থিত বাঘা ১৫২৩ সালে নির্মিত টেরাকোটা খচিত বাঘা শাহী মসজিদ ও আমবাগানের জন্য বিখ্যাত।',
    summaryEn: 'On the Padma River’s northern bank, Bagha preserves the 1523 Sultanate Shahi Mosque and lush mango orchards.',
  },
  u197: {
    famousForBn: 'চলনবিলের প্রাণকেন্দ্র, জলাভূমির জীববৈচিত্র্য ও মিঠাপানির মাছের ভাণ্ডার',
    famousForEn: 'Heart of Chalan Beel—Bangladesh’s largest inland wetland—and freshwater fisheries',
    landmarksBn: ['চলনবিল পর্যটন এলাকা ও তিসীখালী মাজার', 'আত্রাই-গুর নদী ও সাবমার্জিবল সড়ক'],
    landmarksEn: ['Chalan Beel Wetland Horizon', 'Atrai–Gur River Basin', 'Tisikhali Heritage Site'],
    specialtiesBn: 'চলনবিলের শুঁটকি, বোয়াল-কই-শিং মাছ, রসুন ও আমন ধান',
    specialtiesEn: 'Chalan Beel dried fish, native freshwater fish, garlic, and paddy',
    connectivityBn: 'বগুড়া-নাটোর মহাসড়ক',
    connectivityEn: 'Bogura–Natore Highway',
    summaryBn: 'বাংলাদেশের বৃহত্তম বিল "চলনবিল"-এর সিংহভাগ জুড়ে বিস্তৃত নাটোরের সিংড়া উপজেলা মাছ ও বর্ষার জলাভূমির জন্য খ্যাত।',
    summaryEn: 'Anchoring the expanse of Chalan Beel, Singra transforms into a shimmering inland wetland during monsoon and yields rich winter garlic and paddy.',
  },
  u230: {
    famousForBn: 'রবীন্দ্রনাথ ঠাকুরের কাছারিবাড়ি (শাহজাদপুর), বাঘাবাড়ি নদী বন্দর ও দেশের প্রধান দুগ্ধ উৎপাদন অঞ্চল (মিল্ক ভিটা)',
    famousForEn: 'Rabindranath Tagore’s Kachari Bari estate, Baghabari River Port, and Bangladesh’s dairy capital (Milk Vita)',
    landmarksBn: ['রবীন্দ্রনাথ ঠাকুরের কাছারিবাড়ি ও জাদুঘর', 'মখদুম শাহদৌলা শহীদ ইয়ামেনীর মাজার ও মসজিদ', 'বাঘাবাড়ি নদীবন্দর ও মিল্ক ভিটা'],
    landmarksEn: ['Rabindranath Tagore’s Kachari Bari', 'Makhdum Shahdowla Shrine & Mosque', 'Baghabari Port & Milk Vita'],
    specialtiesBn: 'গরুর খাঁটি দুধ, ঘি, দই (মিল্ক ভিটা) ও হস্তচালিত তাঁতশিল্প',
    specialtiesEn: 'Fresh dairy milk, ghee, yogurt (Milk Vita hub), and traditional handlooms',
    connectivityBn: 'বগুড়া-নগরবাড়ি মহাসড়ক (N507) ও করতোয়া-হুরাসাগর নদী',
    connectivityEn: 'N507 Highway, Baghabari River Port, and Railway via Ullapara',
    summaryBn: 'রবীন্দ্রনাথ ঠাকুরের স্মৃতিবিজড়িত কাছারিবাড়ি আর দেশের সবচেয়ে সমৃদ্ধ দুগ্ধ ও তাঁতশিল্পের কেন্দ্র হিসেবে সিরাজগঞ্জের শাহজাদপুর বিখ্যাত।',
    summaryEn: 'Celebrated for Rabindranath Tagore’s Kachari Bari and Milk Vita’s dairy cooperative heartland along the Hurasagar–Karatoya.',
  },

  // Khulna & Barishal Divisions
  u543: {
    famousForBn: 'বিশ্ব ঐতিহ্য সুন্দরবনের পশ্চিম অংশ (কলাগাছিয়া-মান্দারবাড়িয়া), ঐতিহাসিক ঈশ্বরীপুর ও সুন্দরবনের মধু',
    famousForEn: 'Gateway to Western Sundarbans mangrove forest, 16th-century Ishwaripur ruins, and wild honey',
    landmarksBn: ['সুন্দরবন পশ্চিম রেঞ্জ (কলাগাছিয়া ইকো-ট্যুরিজম ও আকাশলীনা)', 'যশোরেশ্বরী কালীমন্দির ও ঈশ্বরীপুর হাম্মামখানা', 'তেঁতুলিয়া-মুন্সীগঞ্জ ম্যানগ্রোভ নৌপথ', 'মান্দারবাড়িয়া সমুদ্রসৈকত'],
    landmarksEn: ['Western Sundarbans (Kalagachia & Akashlina)', 'Ishwaripur Hammamkhana & Temple', 'Mandarbaria Forest Beach'],
    specialtiesBn: 'সুন্দরবনের প্রাকৃতিক খলিশা মধু (জিআই), বাগদা চিংড়ি ও কাঁকড়া',
    specialtiesEn: 'Sundarbans wild honey (GI), export tiger shrimp, and mud crabs',
    connectivityBn: 'সাতক্ষীরা-মুন্সীগঞ্জ সড়ক ও সুন্দরবন নদীপথ',
    connectivityEn: 'Satkhira–Munshiganj Highway and Sundarbans waterways',
    summaryBn: 'দক্ষিণ-পশ্চিম প্রান্তে সুন্দরবনের কোলঘেঁষে শ্যামনগর উপজেলা ম্যানগ্রোভ অরণ্য, মধু আহরণ ও রাজা প্রতাপাদিত্যের ইতিহাসের জন্য খ্যাত।',
    summaryEn: 'The gateway to the western Sundarbans, Shyamnagar combines mangrove eco-tours, wild honey harvesting, and 16th-century heritage.',
    isCoastal: true,
  },
  u485: {
    famousForBn: 'বাংলাদেশের দ্বিতীয় প্রধান সমুদ্রবন্দর মোংলা, সুন্দরবন পূর্ব রেঞ্জ (করমজল) ও খান জাহান আলী বিমানবন্দর প্রকল্প',
    famousForEn: 'Bangladesh’s second seaport (Mongla), Sundarbans Karamjal wildlife center, and Pashur River estuary',
    landmarksBn: ['করমজল বন্যপ্রাণী প্রজনন কেন্দ্র (সুন্দরবন)', 'মোংলা সমুদ্রবন্দর ও পশুর নদী', 'জয়মনি-হারবাড়িয়া ইকো-ট্যুরিজম কেন্দ্র'],
    landmarksEn: ['Karamjal Wildlife Center (Sundarbans)', 'Mongla Seaport on Pashur River', 'Harbaria Eco-Tourism Center'],
    specialtiesBn: 'সামুদ্রিক বন্দর বাণিজ্য, চিংড়ি রপ্তানি ও সুন্দরবন পর্যটন',
    specialtiesEn: 'Seaport logistics, frozen shrimp export, and Sundarbans eco-cruises',
    connectivityBn: 'খুলনা-মোংলা রেলপথ ও মহাসড়ক (N7), পশুর নদী',
    connectivityEn: 'Khulna–Mongla Rail Link & Highway (N7), Pashur River',
    summaryBn: 'পশুর নদীর তীরে অবস্থিত মোংলা দেশের দ্বিতীয় বৃহত্তম সমুদ্রবন্দর এবং সুন্দরবনের করমজল-হারবাড়িয়া ভ্রমণের প্রধান প্রবেশপথ।',
    summaryEn: 'Positioned along the Pashur River, Mongla operates Bangladesh’s second seaport and serves as the main hub for Sundarbans tours.',
    isCoastal: true,
  },
  u480: {
    famousForBn: 'ইউনেস্কো বিশ্ব ঐতিহ্য ষাটগম্বুজ মসজিদ (বাগেরহাট মসজিদ নগরী) ও খান জাহান আলীর মাজার',
    famousForEn: 'UNESCO World Heritage Sixty Dome Mosque (Shat Gombuj) and Khan Jahan Ali’s historic Mosque City',
    landmarksBn: ['ষাটগম্বুজ মসজিদ (পঞ্চদশ শতক)', 'খান জাহান আলীর মাজার ও ঠাকুর দিঘি', 'নয়গম্বুজ ও সিঙ্গার মসজিদ', 'বাগেরহাট জাদুঘর'],
    landmarksEn: ['Sixty Dome Mosque (UNESCO Heritage)', 'Tomb of Khan Jahan Ali', 'Nine Dome Mosque', 'Bagerhat Museum'],
    specialtiesBn: 'সুলতানি মসজিদ স্থাপত্য, নারিকেল-সুপারি ও চিংড়ি চাষ',
    specialtiesEn: '15th-century Sultanate architecture, coconuts, and aquaculture',
    connectivityBn: 'খুলনা-বাগেরহাট মহাসড়ক ও রেলপথ',
    connectivityEn: 'Khulna–Bagerhat Highway and Rail Link',
    summaryBn: 'পঞ্চদশ শতকে হযরত খান জাহান আলী (রহ.) প্রতিষ্ঠিত ঐতিহাসিক খলিফাতাবাদ নগরী—ষাটগম্বুজ মসজিদের জন্য বাগেরহাট সদর বিশ্ববিখ্যাত।',
    summaryEn: 'Home to the UNESCO World Heritage Mosque City of Khalifatabad, centered on the iconic 15th-century Sixty Dome Mosque.',
  },
  u497: {
    famousForBn: 'বাংলাদেশের "ফুলের রাজধানী" গদখালী; সারা দেশে সরবরাহকৃত গোলাপ, গাঁদা, রজনীগন্ধা ও জারবেরা ফুলের মূল উৎস',
    famousForEn: 'Gadkhali—the "Flower Capital of Bangladesh"—supplying roses, marigolds, and gerberas nationwide',
    landmarksBn: ['গদখালী ফুলের বাজার ও বাগানসমূহ (পানিসারা)', 'কপোতাক্ষ নদের পাড়'],
    landmarksEn: ['Gadkhali Wholesale Flower Market & Fields', 'Kopotakkho Riverbank'],
    specialtiesBn: 'বাণিজ্যিক ফুল চাষ (গদখালী), যশোরের খেজুর গুড় ও সবজি',
    specialtiesEn: 'Commercial floriculture (Gadkhali), date-palm jaggery, and vegetables',
    connectivityBn: 'যশোর-বেনাপোল মহাসড়ক (N706)',
    connectivityEn: 'Jashore–Benapole Highway (N706)',
    summaryBn: 'যশোরের ঝিকরগাছা উপজেলার গদখালী দেশের সবচেয়ে বড় ফুল উৎপাদন ও বিপণন কেন্দ্র হিসেবে পরিচিত।',
    summaryEn: 'Famous nationwide for Gadkhali’s vibrant flower fields, Jhikargachha drives Bangladesh’s commercial floriculture.',
  },
  u501: {
    famousForBn: 'দেশের বৃহত্তম স্থলবন্দর বেনাপোল, ভারত-বাংলাদেশ প্রধান আন্তর্জাতিক প্রবেশপথ',
    famousForEn: 'Benapole—Bangladesh’s largest international land port—and border trade hub with West Bengal',
    landmarksBn: ['বেনাপোল আন্তর্জাতিক স্থলবন্দর ও ইমিগ্রেশন চেকপোস্ট', 'নাভারন-শার্শা ঐতিহাসিক সড়ক'],
    landmarksEn: ['Benapole International Land Port & Border Checkpost', 'Shata-Rupa Border Corridor'],
    specialtiesBn: 'আন্তর্জাতিক স্থল বাণিজ্য, আমদানি-রপ্তানি লজিস্টিকস ও কৃষি',
    specialtiesEn: 'Cross-border trade, customs logistics, and fertile western agriculture',
    connectivityBn: 'যশোর-বেনাপোল-কলকাতা মহাসড়ক ও রেলপথ (মৈত্রী/বন্ধন এক্সপ্রেস)',
    connectivityEn: 'Benapole–Kolkata Highway & Cross-Border Railway',
    summaryBn: 'যশোরের পশ্চিম সীমান্তবর্তী শার্শা উপজেলা দেশের বৃহত্তম ও ব্যস্ততম বেনাপোল আন্তর্জাতিক স্থলবন্দরের জন্য পরিচিত।',
    summaryEn: 'On the western border of Jashore, Sharsha hosts Benapole—the busiest international land port between Bangladesh and India.',
  },
  u498: {
    famousForBn: 'মহাকবি মাইকেল মধুসূদন দত্তের জন্মস্থান সাগরদাঁড়ি (কপোতাক্ষ নদের তীরে) ও ভরত ভায়না বৌদ্ধ স্তূপ',
    famousForEn: 'Birthplace of poet Michael Madhusudan Dutt at Sagardari on the Kopotakkho River and Bharat Bhayna mound',
    landmarksBn: ['মাইকেল মধুসূদন দত্তের বাড়ি ও জাদুঘর (সাগরদাঁড়ি)', 'কপোতাক্ষ নদের তীর', 'ভরত ভায়না প্রাচীন প্রত্নতাত্ত্বিক স্তূপ', 'কালাপাহাড়-পাঁজিয়া'],
    landmarksEn: ['Michael Madhusudan Dutt’s Homestead (Sagardari)', 'Kopotakkho Riverfront', 'Bharat Bhayna Archaeological Mound'],
    specialtiesBn: 'মধুসূদন সাহিত্য ঐতিহ্য, খেজুরের গুড় ও মিঠাপানির মাছ',
    specialtiesEn: 'Bengali literary heritage, date-palm molasses, and river fisheries',
    connectivityBn: 'যশোর-চুকনগর-সাতক্ষীরা সড়ক',
    connectivityEn: 'Jashore–Chuknagar–Satkhira Highway',
    summaryBn: 'কপোতাক্ষ নদের তীরে সাগরদাঁড়িতে বাংলা সাহিত্যের সনেট ও অমিত্রাক্ষর ছন্দের প্রবর্তক মাইকেল মধুসূদন দত্তের জন্মভূমি।',
    summaryEn: 'Home to Sagardari on the banks of the Kopotakkho River, birthplace of pioneering Bengali poet Michael Madhusudan Dutt.',
  },
  u534: {
    famousForBn: '১৯৭১ সালের ১৭ এপ্রিল বাংলাদেশের প্রথম অস্থায়ী সরকার শপথ গ্রহণের স্থান—ঐতিহাসিক মুজিবনগর (বৈদ্যনাথতলা)',
    famousForEn: 'Historic Mujibnagar (Baidyanathtala) where Bangladesh’s first provisional government took oath on 17 April 1971',
    landmarksBn: ['মুজিবনগর স্মৃতিসৌধ কমপ্লেক্স ও ঐতিহাসিক আম্রকানন', 'মুক্তিযুদ্ধের মানচিত্র ভাস্কর্য', 'স্বাধীনতার প্রথম রাজধানী জাদুঘর'],
    landmarksEn: ['Mujibnagar Memorial Complex & Mango Grove', '1971 Sector Map Sculpture', 'Liberation Heritage Museum'],
    specialtiesBn: 'মুক্তিযুদ্ধের গৌরবময় ইতিহাস, মেহেরপুরের হিমসাগর আম ও সবজি',
    specialtiesEn: 'Liberation War heritage, mangoes, and borderland agriculture',
    connectivityBn: 'মেহেরপুর-মুজিবনগর সড়ক',
    connectivityEn: 'Meherpur–Mujibnagar Highway',
    summaryBn: 'মেহেরপুরের মুজিবনগর বাংলাদেশের ইতিহাসে চিরস্মরণীয়—১৯৭১ সালের ১৭ এপ্রিল এখানেই স্বাধীন বাংলাদেশের প্রথম সরকার শপথ গ্রহণ করে।',
    summaryEn: 'A sacred landmark of 1971 history, Mujibnagar in Meherpur hosted the swearing-in of Bangladesh’s first provisional government.',
  },
  u525: {
    famousForBn: 'বাউল সম্রাট ফকির লালন শাহের আখড়া (ছেঁউড়িয়া), কাঙাল হরিনাথের ছাপাখানা ও দেশের অন্যতম প্রধান তাঁতশিল্প',
    famousForEn: 'Lalon Shah’s Akhara (Chheuria), Kangal Harinath’s 19th-century press, and vibrant handloom weaving',
    landmarksBn: ['লালন শাহের মাজার ও আখড়া (ছেঁউড়িয়া)', 'কাঙাল হরিনাথ স্মৃতি জাদুঘর', 'কুমারখালী-পান্টি তাঁতপল্লি', 'গড়াই নদী'],
    landmarksEn: ['Lalon Shah Akhara & Mausoleum (Chheuria)', 'Kangal Harinath Museum', 'Kumarkhali Textile Markets'],
    specialtiesBn: 'লুঙ্গি-গামছা-বেডশিট বয়ন শিল্প, বাউল সংগীত ও তিলের খাজা',
    specialtiesEn: 'Traditional lungi, gamcha, & textile weaving, Baul music, and sesame sweets',
    connectivityBn: 'কুষ্টিয়া-রাজবাড়ী মহাসড়ক (R710) ও রেলপথ',
    connectivityEn: 'Kushtia–Rajbari Highway (R710) and Railway',
    summaryBn: 'গড়াই নদীর তীরে কুমারখালী ও ছেঁউড়িয়া লালন ফকিরের মাজার এবং সমৃদ্ধ তাঁত-বস্ত্র শিল্পের জন্য দেশজুড়ে খ্যাত।',
    summaryEn: 'Along the Gorai River in Kushtia, Kumarkhali encompasses Lalon Shah’s spiritual shrine at Chheuria and a thriving textile industry.',
  },
  u526: {
    famousForBn: 'বিশ্বকবি রবীন্দ্রনাথ ঠাকুরের কুঠিবাড়ি (শিলাইদহ), মীর মশাররফ হোসেনের বাস্তুভিটা সংযোগ ও কুষ্টিয়ার তিলের খাজা',
    famousForEn: 'Rabindranath Tagore’s Shilaidaha Kuthibari manor, Garai–Padma cultural legacy, and sesame khaja sweets',
    landmarksBn: ['শিলাইদহ রবীন্দ্র কুঠিবাড়ি (কুমারখালী সীমান্ত সংলগ্ন)', 'ইসলামী বিশ্ববিদ্যালয় (শান্তিডাঙ্গা)', 'কুষ্টিয়া তিলের খাজা কারখানা', 'গড়াই রেলসেতু ও পদ্মা-গড়াই মোহনা'],
    landmarksEn: ['Islamic University Campus', 'Garai Railway Bridge', 'Kushtia Municipal Heritage & Parks'],
    specialtiesBn: 'কুষ্টিয়ার বিখ্যাত তিলের খাজা, কুলফি মালাই, চাল কল ও সাহিত্য ঐতিহ্য',
    specialtiesEn: 'Famous Kushtia Tiler Khaja, rice milling, and literary heritage',
    connectivityBn: 'কুষ্টিয়া-ঝিনাইদহ মহাসড়ক (N704) ও রেলপথ',
    connectivityEn: 'Kushtia–Jhenaidah Highway (N704) and Western Railway',
    summaryBn: 'বাংলাদেশের সাংস্কৃতিক রাজধানী খ্যাত কুষ্টিয়া সদর চাল উৎপাদন, তিলের খাজা ও সাহিত্য-সংগীতের ঐতিহ্যের জন্য সুপরিচিত।',
    summaryEn: 'Often celebrated as Bangladesh’s cultural heartland in the southwest, Kushtia Sadar anchors literature, rice mills, and famous sesame sweets.',
  },
  u322: {
    famousForBn: 'সাগরকন্যা কুয়াকাটা সমুদ্রসৈকত (যেখান থেকে একই স্থানে সূর্যোদয় ও সূর্যাস্ত দেখা যায়), পায়রা বন্দর সংলগ্ন ও রাখাইন পল্লি',
    famousForEn: 'Kuakata Sea Beach ("Daughter of the Sea") offering both sunrise and sunset over the Bay of Bengal, and Payra Port',
    landmarksBn: ['কুয়াকাটা সমুদ্রসৈকত (১৮ কিমি দীর্ঘ)', 'গঙ্গামতির চর ও লাল কাঁকড়ার চর', 'মিশ্রিপাড়া বৌদ্ধ বিহার ও রাখাইন পল্লি', 'পায়রা সমুদ্রবন্দর ও সাবমেরিন কেবল স্টেশন'],
    landmarksEn: ['Kuakata Sea Beach (Sunrise & Sunset)', 'Gangamati Char & Red Crab Beach', 'Misripara Rakhine Buddhist Temple', 'Payra Seaport'],
    specialtiesBn: 'সামুদ্রিক মাছ, রাখাইন তাঁতবস্ত্র, শুঁটকি ও নারিকেল',
    specialtiesEn: 'Rakhine handloom fabrics, marine hilsa, dried fish, and beach tourism',
    connectivityBn: 'পটুয়াখালী-কুয়াকাটা মহাসড়ক (পায়রা ও লেবুখালী সেতু হয়ে)',
    connectivityEn: 'Barishal–Patuakhali–Kuakata Highway via Payra Bridge',
    summaryBn: 'বঙ্গোপসাগরের তীরে কলাপাড়া উপজেলায় অবস্থিত কুয়াকাটা সৈকত থেকে একই সাথে সূর্যোদয় ও সূর্যাস্তের বিরল দৃশ্য দেখা যায়।',
    summaryEn: 'At the southern tip of Patuakhali, Kalapara hosts Kuakata—one of the rare beaches in the world offering both sunrise and sunset over the sea—plus Payra Seaport.',
    isCoastal: true,
  },
  u309: {
    famousForBn: 'কুকরি-মুকরি বন্যপ্রাণী অভয়ারণ্য, ঢালচর, জ্যাকব টাওয়ার এবং ভোলার সর্বদক্ষিণ দ্বীপাঞ্চল',
    famousForEn: 'Kukri Mukri coastal mangrove sanctuary, Jacob Watchtower, and southern island chars of Bhola',
    landmarksBn: ['চর কুকরি-মুকরি বন্যপ্রাণী অভয়ারণ্য ও তারুয়া সৈকত', 'জ্যাকব টাওয়ার (১৯তলা পর্যবেক্ষণ টাওয়ার)', 'মনপুরা-বেতুয়া লঞ্চঘাট ও মেঘনা মোহনা'],
    landmarksEn: ['Char Kukri Mukri Wildlife Sanctuary & Tarua Beach', 'Jacob Observation Tower', 'Betua Riverfront'],
    specialtiesBn: 'ভোলার মহিষের দই, ইলিশ, ম্যানগ্রোভ মধু ও নারিকেল',
    specialtiesEn: 'Buffalo curd, Meghna estuary hilsa, mangrove tourism, and coconuts',
    connectivityBn: 'ভোলা-চরফ্যাশন মহাসড়ক ও বেতুয়া-ঢাকা লঞ্চ সার্ভিস',
    connectivityEn: 'Bhola–Char Fasson Highway and Dhaka–Betua Launch Route',
    summaryBn: 'বঙ্গোপসাগরের মোহনায় ভোলার চর ফ্যাশন জ্যাকব টাওয়ার ও চর কুকরি-মুকরির ম্যানগ্রোভ সৈকতের জন্য ভ্রমণকারীদের কাছে প্রসিদ্ধ।',
    summaryEn: 'At the southern tip of Bhola Island, Char Fasson draws visitors to towering Jacob Tower and the wild mangrove beaches of Char Kukri Mukri.',
    isCoastal: true,
  },
  u329: {
    famousForBn: 'আটঘর কুড়িয়ানা ভাসমান পেয়ারা বাজার (বাংলার ভেনিস), ব্যাকওয়াটার খাল ও কাঠের নৌকা শিল্প',
    famousForEn: 'Floating guava market of Atghar Kuriana, scenic backwater canals, and traditional wooden boat building',
    landmarksBn: ['আটঘর কুড়িয়ানা ভাসমান পেয়ারা বাজার', 'সন্ধ্যা ও স্বরূপকাঠী নদীর কাঠ ও নৌকার হাট', 'ভীমরুলী সংযোগ জলপথ'],
    landmarksEn: ['Atghar Kuriana Floating Guava Market', 'Swarupkathi Timber & Boat Bazaar', 'Backwater Canal Cruises'],
    specialtiesBn: 'স্বরূপকাঠীর পেয়ারা, আমড়া, কাঠের আসবাব ও নৌকা তৈরি',
    specialtiesEn: 'Kuriana guavas, hog-plums (amra), timber trade, and hand-built wooden boats',
    connectivityBn: 'বরিশাল-বানারীপাড়া-স্বরূপকাঠী সড়ক ও সন্ধ্যা নদী',
    connectivityEn: 'Barishal–Banaripara–Swarupkathi Road and Sandhya River',
    summaryBn: 'জালিয়া-খাল আর শত শত বাগানের জন্য বিখ্যাত পিরোজপুরের নেছারাবাদ (স্বরূপকাঠী)—আটঘর কুড়িয়ানার ভাসমান পেয়ারা বাজার এখানেই।',
    summaryEn: 'Known locally as Swarupkathi, Nesarabad is famed for its labyrinth of canals, floating guava markets at Kuriana, and boat-building yards.',
  },
  u122: {
    famousForBn: 'প্রাচীন বস্ত্রশিল্প কেন্দ্র বাবুরহাট-শেখেরচর (প্রাচ্যের ম্যানচেস্টার খ্যাত), মেঘনা-আড়িয়াল খাঁ সংলগ্ন পাট ও নরসিংদীর অমৃতসাগর কলা',
    famousForEn: 'Baburhat–Shekherchar textile wholesale hub ("Manchester of the East"), Amritasagar bananas, and Meghna–Shitalakshya trade',
    landmarksBn: [
      'শেখেরচর-বাবুরহাট ঐতিহ্যবাহী পাইকারি কাপড়ের হাট',
      'মেঘনা বাজার ও চরমাধবদী নদী বন্দর',
      'নরসিংদী পৌর পার্ক ও ড্রিম হলিডে পার্ক (পাঁচদোনা)',
      'মাধবদী টেক্সটাইল ও শিল্পাঞ্চল',
    ],
    landmarksEn: [
      'Shekherchar–Baburhat Wholesale Textile Market',
      'Madhabdi Powerloom & Textile Zone',
      'Dream Holiday Park (Panchdona)',
      'Meghna Riverside Heritage',
    ],
    specialtiesBn: 'তাঁত ও পাওয়ারলুম বস্ত্র (থ্রি-পিস, লুঙ্গি, গামছা), অমৃতসাগর কলা (জিআই) ও লটকন',
    specialtiesEn: 'Powerloom & handloom fabrics, GI-tagged Amritasagar bananas, and lotkon fruit trade',
    connectivityBn: 'ঢাকা-সিলেট মহাসড়ক (N2) ও ঢাকা-চট্টগ্রাম-সিলেট রেলপথ (নরসিংদী জংশন)',
    connectivityEn: 'Dhaka–Sylhet Highway (N2) & Narsingdi Railway Junction',
    summaryBn: 'দেশের বৃহত্তম বস্ত্র বিপণন কেন্দ্র বাবুরহাট ও মাধবদী টেক্সটাইল শিল্পের জন্য নরসিংদী সদর দেশব্যাপী খ্যাত।',
    summaryEn: 'Narsingdi Sadar anchors Bangladesh’s largest domestic textile wholesale market at Baburhat–Madhabdi alongside Meghna river commerce.',
  },
  u153: {
    famousForBn: 'যমুনা নদীর পূর্ব তীরের যমুনা সেতু সংলগ্ন অঞ্চল, গোবিন্দাসী গবাদিপশুর হাট ও পাট-চরাঞ্চল কৃষি',
    famousForEn: 'Eastern bank of the Jamuna River north of Jamuna Bridge, historic Gobindasi cattle & trade market, and char agriculture',
    landmarksBn: [
      'যমুনা নদী তীর ও ভূঞাপুর-তারাকান্দি বন্যা নিয়ন্ত্রণ বাঁধ',
      'গোবিন্দাসী ঐতিহ্যবাহী বৃহৎ হাট',
      'নিকরাইল-যমুনা চরাঞ্চল',
    ],
    landmarksEn: [
      'Jamuna River Embankment & Scenic Charlands',
      'Historic Gobindasi Market',
      'Nikrail–Jamuna Riverside Corridor',
    ],
    specialtiesBn: 'পাট, চরাঞ্চলের মরিচ, চিনাবাদাম, টাঙ্গাইলের তাঁত ও দুগ্ধজাত পণ্য',
    specialtiesEn: 'Jute, char-grown peanuts & chilies, handloom textiles, and dairy',
    connectivityBn: 'যমুনা সেতু পূর্ব-ভূঞাপুর-তারাকান্দি-জামালপুর মহাসড়ক ও রেল সংযোগ',
    connectivityEn: 'Jamuna Bridge East–Bhuapur–Sarishabari Highway & Rail Link',
    summaryBn: 'টাঙ্গাইলের উত্তর-পশ্চিমে যমুনা নদীর পাড়ে অবস্থিত ভূঞাপুর চরাঞ্চলের কৃষি ও উত্তর-মধ্যাঞ্চলের নদী বাণিজ্যের গুরুত্বপূর্ণ কেন্দ্র।',
    summaryEn: 'Bordering the Jamuna River in northwestern Tangail, Bhuapur bridges fertile charlands and regional river highways.',
  },
  u155: {
    famousForBn: 'নবাব নওয়াব আলী চৌধুরী প্রতিষ্ঠিত শতাব্দী প্রাচীন ধনবাড়ী নওয়াব প্যালেস (রাজবাড়ি) ও মসজিদ এবং মধুপুর-সংলগ্ন আনারস ও লিচু',
    famousForEn: 'Historic Dhanbari Nawab Palace & 700-year mosque heritage, royal Zamindar estate, and pineapples',
    landmarksBn: [
      'ঐতিহাসিক ধনবাড়ী নওয়াব প্যালেস (নওয়াব মঞ্জিল)',
      'নওয়াব মঞ্জিল প্রাচীন জামে মসজিদ ও দিঘি',
      'বংশাই নদী অববাহিকা ও মধুপুর গড় প্রান্ত',
    ],
    landmarksEn: [
      'Historic Dhanbari Nawab Palace (Nawab Manzil)',
      'Ancient Dhanbari Mosque & Palace Pond',
      'Banshai River & Madhupur Edge',
    ],
    specialtiesBn: 'আনারস, কাঠবিচালি ও মালভোগ কলা, আমন ধান এবং ধনবাড়ী রাজকীয় ঐতিহ্য',
    specialtiesEn: 'Pineapples, bananas, high-yield rice, and Nawab heritage',
    connectivityBn: 'টাঙ্গাইল-মধুপুর-ধনবাড়ী-জামালপুর আঞ্চলিক মহাসড়ক',
    connectivityEn: 'Tangail–Madhupur–Dhanbari–Jamalpur Highway',
    summaryBn: 'ঢাকা বিশ্ববিদ্যালয়ের অন্যতম প্রতিষ্ঠাতা নবাব নওয়াব আলী চৌধুরীর স্মৃতিবিজড়িত ধনবাড়ী নওয়াব প্যালেস দেশের অন্যতম দর্শনীয় ঐতিহাসিক স্থাপনা।',
    summaryEn: 'Famous for the elegant Nawab Palace of Nawab Ali Chowdhury, Dhanbari blends aristocratic heritage with Madhupur-edge orchards.',
  },
  u157: {
    famousForBn: 'বিশ্বের সর্বাধিক গম্বুজবিশিষ্ট ঐতিহাসিক ২০১ গম্বুজ মসজিদ (দক্ষিণ পাথালিয়া) ও ঝিনাই নদীর অববাহিকা',
    famousForEn: 'World-renowned 201-Dome Mosque at Dakshin Pathalia and vibrant jute-rice agriculture along the Jhenai basin',
    landmarksBn: [
      'ঐতিহাসিক ২০১ গম্বুজ মসজিদ (দক্ষিণ পাথালিয়া)',
      '৪৫১ ফুট উঁচু বীর মুক্তিযোদ্ধা রফিকুল ইসলাম মিনার',
      'হেনা-পালের জমিদার বাড়ি ও ঝিনাই নদ',
    ],
    landmarksEn: [
      'Monumental 201-Dome Mosque (Dakshin Pathalia)',
      '451-ft Freedom Fighter Memorial Minaret',
      'Jhenai Riverfront & Heritage Estates',
    ],
    specialtiesBn: 'পাট, ধান, টাঙ্গাইলের তাঁতবস্ত্র ও ইসলামী স্থাপত্য পর্যটন',
    specialtiesEn: 'Jute, paddy, Tangail weaving clusters, and architectural pilgrimage',
    connectivityBn: 'টাঙ্গাইল-ভূঞাপুর-গোপালপুর-সরিষাবাড়ী আঞ্চলিক সড়ক',
    connectivityEn: 'Tangail–Gopalpur–Sarishabari Regional Highway',
    summaryBn: 'দক্ষিণ পাথালিয়ায় অবস্থিত দৃষ্টিনন্দন ২০১ গম্বুজ মসজিদ গোপালপুরকে দেশ-বিদেশের পর্যটকদের কাছে সুপরিচিত করেছে।',
    summaryEn: 'Home to the extraordinary 201-Dome Mosque, Gopalpur draws visitors from across Bangladesh to northwestern Tangail.',
  },
  u165: {
    famousForBn: 'বগুড়ার জিআই-স্বীকৃত মিষ্টি দই, ঐতিহাসিক নবাব প্যালেস জাদুঘর, করতোয়া নদী এবং উত্তরবঙ্গের প্রধান বাণিজ্য-শিক্ষা কেন্দ্র',
    famousForEn: 'GI-tagged Bogura Yogurt (Doi), Nawab Palace heritage, and North Bengal’s prime educational & commercial hub',
    landmarksBn: [
      'নবাব প্যালেস (মোহাম্মদ আলী প্যালেস জাদুঘর)',
      'শহীদ চান্দু আন্তর্জাতিক ক্রিকেট স্টেডিয়াম',
      'করতোয়া নদী ও বগুড়া পৌর এডওয়ার্ড পার্ক',
      'সরকারি আজিজুল হক কলেজ ও শহীদ জিয়াউর রহমান মেডিকেল কলেজ',
    ],
    landmarksEn: [
      'Nawab Palace Museum',
      'Shaheed Chandu International Stadium',
      'Edward Park & Karatoya Riverfront',
      'Govt. Azizul Haque College',
    ],
    specialtiesBn: 'বগুড়ার ঐতিহ্যবাহী দই (জিআই), চিকন সেমাই, আলু ও হালকা প্রকৌশল যন্ত্রাংশ',
    specialtiesEn: 'GI-tagged sweet Doi (yogurt), vermicelli, potatoes, and agricultural machinery',
    connectivityBn: 'ঢাকা-বগুড়া-রংপুর N5 চার লেন মহাসড়ক ও বগুড়া-সান্তাহার রেলপথ',
    connectivityEn: 'N5 Four-Lane Highway & Bogura Railway Station',
    summaryBn: 'উত্তরবঙ্গের বাণিজ্যিক প্রাণকেন্দ্র বগুড়া সদর ঐতিহাসিক নবাব প্যালেস, বিখ্যাত দই ও কৃষি-প্রকৌশল শিল্পের জন্য প্রসিদ্ধ।',
    summaryEn: 'North Bengal’s bustling commercial heart, Bogura Sadar pairs Nawab-era heritage with famed sweet curd and light engineering.',
  },
  u171: {
    famousForBn: 'যমুনা ও বাঙ্গালী নদীবেষ্টিত বগুড়ার পূর্বাঞ্চল, কালিতলা-মথুরাপাড়া গ্রোয়েন বাঁধ এবং যমুনার বিস্তীর্ণ চর',
    famousForEn: 'Eastern gateway of Bogura along the Jamuna River, Kalitola & Mathurapara groynes, and fertile Jamuna islands',
    landmarksBn: [
      'কালিতলা ও মথুরাপাড়া গ্রোয়েন বাঁধ (যমুনা নদীর প্রাকৃতিক সৌন্দর্য)',
      'প্রেম যমুনার ঘাট ও চরাঞ্চল',
      'বাঙ্গালী ও যমুনা নদী অববাহিকা',
    ],
    landmarksEn: [
      'Kalitola & Mathurapara Jamuna Riverfront Groynes',
      'Prem Jamuna Ghat',
      'Jamuna Island Charlands',
    ],
    specialtiesBn: 'লাল মরিচ, ভুট্টা, মিষ্টিকুমড়া, বোরো ধান ও যমুনার ইলিশ-বোয়াল মাছ',
    specialtiesEn: 'Red chilies, char maize, pumpkins, Boro rice, and Jamuna river fish',
    connectivityBn: 'বগুড়া-সারিয়াকান্দি মহাসড়ক ও জামালপুর-সারিয়াকান্দি নদী রুট',
    connectivityEn: 'Bogura–Sariakandi Highway & Jamuna Waterway',
    summaryBn: 'যমুনা নদীর পশ্চিম তীরে অবস্থিত সারিয়াকান্দি কালিতলা-মথুরাপাড়া গ্রোয়েন বাঁধ ও বিস্তীর্ণ চরাঞ্চলের কৃষির জন্য পরিচিত।',
    summaryEn: 'Facing the wide Jamuna channel in eastern Bogura, Sariakandi is noted for Kalitola groyne vistas and fertile char produce.',
  },
  u186: {
    famousForBn: 'দুবলহাটি রাজবাড়ি, কুসুম্বা-সন্নিহিত ঐতিহাসিক জনপদ, আত্রাই ও ছোট যমুনা নদী এবং দেশের অন্যতম শীর্ষ ধান-চাল উৎপাদন কেন্দ্র',
    famousForEn: 'Historic Dubalhati Rajbari ruins, Atrai & Little Jamuna riverfront, and Bangladesh’s premier rice-milling belt',
    landmarksBn: [
      'দুবলহাটি রাজবাড়ি (উনিশ শতকের রাজপ্রাসাদ)',
      'ছোট যমুনা নদী ও নওগাঁ লিটন সেতু তীর',
      'তেগাড়া ও মাসো বিল',
    ],
    landmarksEn: [
      'Dubalhati Rajbari Palace Ruins',
      'Little Jamuna Riverfront & Liton Bridge',
      'Tegara & Masho Beel Wetlands',
    ],
    specialtiesBn: 'জিরাশাইল-কাটারি ধান ও চাল কল, প্যারা সন্দেশ (নওগাঁর ঐতিহ্য) ও সরিষা',
    specialtiesEn: 'Aromatic rice mills, famous Naogaon Pera Sandesh, and winter mustard',
    connectivityBn: 'সান্তাহার রেলওয়ে জংশন (নিকটবর্তী) ও নওগাঁ-বগুড়া-রাজশাহী মহাসড়ক',
    connectivityEn: 'Naogaon Regional Highways & nearby Santahar Railway Junction',
    summaryBn: 'ছোট যমুনা ও আত্রাই নদীবিধৌত নওগাঁ সদর দুবলহাটি রাজবাড়ি, প্যারা সন্দেশ এবং দেশের অন্যতম বৃহৎ চাল বিপণন কেন্দ্র হিসেবে পরিচিত।',
    summaryEn: 'Watered by the Little Jamuna and Atrai rivers, Naogaon Sadar blends historic Dubalhati Rajbari with major rice mills and Pera Sandesh sweets.',
  },
  u201: {
    famousForBn: 'চাঁপাইনবাবগঞ্জের ঐতিহ্যবাহী নকশীকাঁথা, ফজলি-হিমসাগর আম, বিখ্যাত শিবগঞ্জ-নবাবগঞ্জ চমচম এবং পদ্মা-মহানন্দার সঙ্গম',
    famousForEn: 'Padma–Mahananda river confluence, GI mangoes, traditional kalai roti, and Amnura rail hub',
    landmarksBn: [
      'মহানন্দা সেতু (বীরশ্রেষ্ঠ ক্যাপ্টেন মহিউদ্দিন জাহাঙ্গীর সেতু)',
      'বারঘরিয়া ও মহানন্দা নদীর পাড়',
      'আম্নুরা রেলওয়ে জংশন ও সৌরবিদ্যুৎ কেন্দ্র',
      'নবাবগঞ্জ হর্টিকালচার ও আমবাগানসমূহ',
    ],
    landmarksEn: [
      'Mahananda Bridge (Bir Shreshtha Mohiuddin Jahangir Bridge)',
      'Padma–Mahananda Confluence Riverfront',
      'Amnura Junction & Solar Plant',
      'Mango Orchards of Chapainawabganj',
    ],
    specialtiesBn: 'ফজলি-ল্যাংড়া-ক্ষীরশাপাতি আম, কালাই রুটি, চমচম ও কাঁসা-পিতল',
    specialtiesEn: 'GI mangoes, famous Kalai Roti, sweet chomchom, and brassware',
    connectivityBn: 'রাজশাহী-চাঁপাইনবাবগঞ্জ মহাসড়ক ও আমনুরা-রহনপুর রেলপথ',
    connectivityEn: 'Rajshahi–Chapainawabganj Highway & Amnura Railway Junction',
    summaryBn: 'পদ্মা ও মহানন্দা নদীর মিলনস্থলে অবস্থিত নবাবগঞ্জ সদর আমবাগান, কালাই রুটি এবং মুক্তিযুদ্ধে বীরশ্রেষ্ঠ মহিউদ্দিন জাহাঙ্গীরের স্মৃতির জন্য স্মরণীয়।',
    summaryEn: 'Set at the Padma–Mahananda confluence, Nawabganj Sadar is famed for mango orchards, Kalai Roti, and Liberation War history.',
  },
  u204: {
    famousForBn: 'পদ্মা (নগরবাড়ি ঘাট), যমুনা ও আত্রাই-করতোয়ার সঙ্গম, বাঘাবাড়ি সংলগ্ন দুগ্ধ উৎপাদন ও ঐতিহ্যবাহী তাঁতশিল্প',
    famousForEn: 'Confluence corridor of Padma, Jamuna, and Karatoya; historic Nagarbari Ghat; dairy farming and handloom weaving',
    landmarksBn: [
      'নগরবাড়ি ঘাট (যমুনা নদী বন্দর)',
      'বেড়া-কাজিরহাট যমুনা ফেরিঘাট',
      'হুরাসাগর ও ইছামতী নদী মোহনা',
    ],
    landmarksEn: [
      'Nagarbari River Port on Jamuna',
      'Kazirhat Jamuna Ferry Terminal',
      'Padma–Jamuna Confluence Plain',
    ],
    specialtiesBn: 'গরুর দুধ ও ঘি, তাঁতের লুঙ্গি-গামছা, পেঁয়াজ ও ধান',
    specialtiesEn: 'Dairy milk & ghee, handloom textiles, onions, and paddy',
    connectivityBn: 'ঢাকা-পাবনা-নগরবাড়ি মহাসড়ক (N6) ও কাজিরহাট-আরিচা নৌরুট',
    connectivityEn: 'Nagarbari Highway (N6) & Kazirhat–Aricha River Ferry',
    summaryBn: 'পদ্মা, যমুনা ও আত্রাই-করতোয়া অববাহিকার মিলনস্থলে অবস্থিত বেড়া উপজেলা নগরবাড়ি নদীবন্দর ও দুগ্ধ-তাঁত অর্থনীতির জন্য প্রসিদ্ধ।',
    summaryEn: 'Anchored near the Padma–Jamuna confluence, Bera thrives on Nagarbari river port trade, dairy clusters, and weaving.',
  },
  u208: {
    famousForBn: 'শতবর্ষী হার্ডিঞ্জ সেতু (১৯১৫) ও লালন শাহ সেতু, রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র, ঈশ্বরদী রেলওয়ে জংশন ও বাংলাদেশ সুগারক্রপ গবেষণা ইনস্টিটিউট',
    famousForEn: 'Historic Hardinge Bridge (1915), Lalon Shah Bridge, Rooppur Nuclear Power Plant, and Paksey rail heritage',
    landmarksBn: [
      'ঐতিহাসিক হার্ডিঞ্জ রেলসেতু (১৯১৫) ও লালন শাহ সেতু (পাকশী)',
      'রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র',
      'পাকশী ব্রিটিশ আমলের রেলওয়ে বিভাগীয় শহর ও নর্থ বেঙ্গল পেপার মিল',
      'বাংলাদেশ সুগারক্রপ গবেষণা ইনস্টিটিউট ও ডাল গবেষণা কেন্দ্র',
    ],
    landmarksEn: [
      'Historic Hardinge Railway Bridge (1915) & Lalon Shah Bridge',
      'Rooppur Nuclear Power Plant (Paksey)',
      'Paksey Heritage Railway Town',
      'Bangladesh Sugarcrop Research Institute',
    ],
    specialtiesBn: 'ঈশ্বরদীর লিচু (বোম্বাই লিচু), গাজর ও কুল, ডাল ও চিনি গবেষণা',
    specialtiesEn: 'Famous Ishwardi Bombai lychees, carrots, pulses, and heavy power/rail infrastructure',
    connectivityBn: 'ঈশ্বরদী রেলওয়ে জংশন, ঈশ্বরদী বিমানবন্দর (ইপিজেড) ও লালন শাহ সেতু মহাসড়ক',
    connectivityEn: 'Ishwardi Railway Junction, Ishwardi EPZ & Lalon Shah Bridge Corridor',
    summaryBn: 'পদ্মা নদীর উত্তর তীরে পাকশীর হার্ডিঞ্জ সেতু ও দেশের প্রথম রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্রের কারণে ঈশ্বরদী জাতীয়ভাবে অত্যন্ত গুরুত্বপূর্ণ।',
    summaryEn: 'On the Padma riverbank at Paksey, Ishwardi hosts the century-old Hardinge Bridge, Ishwardi EPZ, and the Rooppur Nuclear Power Plant.',
  },
  u231: {
    famousForBn: 'যমুনা বহুমুখী সেতু ও যমুনা রেলসেতু সংযোগ, হার্ডপয়েন্ট (চায়না বাঁধ) ও সিরাজগঞ্জের তাঁত-শিল্প',
    famousForEn: 'Jamuna Bridge corridor, scenic China Embankment (Hardpoint), historic railway heritage, and handloom crafts',
    landmarksBn: [
      'সিরাজগঞ্জ হার্ডপয়েন্ট (চায়না বাঁধ ও যমুনা নদীর তীর)',
      'রাসেল পার্ক ও ইকো-পার্ক (যমুনা সেতু পশ্চিম)',
      'রায়পুর ও বাহিরগোলা ঐতিহ্যবাহী রেলস্টেশন ও ভিক্টোরিয়া হাইস্কুল',
      'নবরত্ন মন্দির ও মাওলানা ভাসানী স্মৃতিস্থল',
    ],
    landmarksEn: [
      'Sirajganj Hardpoint (China Embankment on Jamuna)',
      'Jamuna Bridge West Eco-Park',
      'Historic Sirajganj Ghat & Raipur Railway Heritage',
    ],
    specialtiesBn: 'তাঁতের শাড়ি-লুঙ্গি-গামছা, ধান-সরিষা, গম ও যমুনা নদীকেন্দ্রিক বাণিজ্য',
    specialtiesEn: 'Handloom fabrics, paddy, mustard, and Jamuna river trade',
    connectivityBn: 'যমুনা সেতু (সড়ক ও রেল), সিরাজগঞ্জ-বগুড়া-ঢাকা মহাসড়ক',
    connectivityEn: 'Bangabandhu Jamuna Bridge (Road & Rail) & Sirajganj Rail Spur',
    summaryBn: 'যমুনা নদীর পশ্চিম পাড়ে অবস্থিত সিরাজগঞ্জ সদর হার্ডপয়েন্ট বাঁধ, তাঁতশিল্প ও উত্তরবঙ্গের প্রধান যোগাযোগ করিডোর হিসেবে পরিচিত।',
    summaryEn: 'Beside the Jamuna River in northern Bangladesh, Sirajganj Sadar is famed for its scenic Hardpoint embankment and weaving legacy.',
  },
  u239: {
    famousForBn: 'ঐতিহাসিক রামসাগর দিঘি ও জাতীয় উদ্যান, রাজবাড়ি, হাবিপ্রবি (HSTU), সুগন্ধি কাটারিভোগ চাল ও দিনাজপুরের লিচু',
    famousForEn: 'Historic Ramsagar National Park, Dinajpur Rajbari, HSTU university, aromatic Kataribhog rice, and sweet lychees',
    landmarksBn: [
      'রামসাগর দিঘি ও জাতীয় উদ্যান',
      'ঐতিহাসিক দিনাজপুর রাজবাড়ি ও কান্তজিউ সংযোগ',
      'হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (হাবিপ্রবি)',
      'সুখসাগর ইকো-পার্ক ও পুনর্ভবা-আত্রাই অববাহিকা',
    ],
    landmarksEn: [
      'Ramsagar Dighi & National Park',
      'Historic Dinajpur Rajbari Palace',
      'Hajee Mohammad Danesh Science & Technology University',
      'Chehelgazi Mosque & Mazar',
    ],
    specialtiesBn: 'জিআই-স্বীকৃত কাটারিভোগ চাল, চিড়া-পাপড়, বেদানা ও চায়না-৩ লিচু',
    specialtiesEn: 'GI-tagged Kataribhog aromatic rice, crisp papad, and renowned Bedana lychees',
    connectivityBn: 'দিনাজপুর-ঢাকা আন্তঃনগর রেলপথ (কাউগাঁও/দিনাজপুর স্টেশন) ও মহাসড়ক',
    connectivityEn: 'Dinajpur–Dhaka Intercity Railway & Regional Highways',
    summaryBn: 'ঐতিহাসিক রামসাগর দিঘি, রাজবাড়ি, সুগন্ধি কাটারিভোগ চাল ও সুস্বাদু লিচুর জন্য দিনাজপুর সদর সারা দেশে সুপরিচিত।',
    summaryEn: 'Celebrated for historic Ramsagar tank, Dinajpur Rajbari, aromatic Kataribhog rice, and Bedana lychees, Dinajpur Sadar anchors northern heritage.',
  },
  u244: {
    famousForBn: 'আত্রাই ও করতোয়া নদীর তীরে সবুজ গ্রামীণ জনপদ, মালো-সিংহগীরি বিল এবং ভুট্টা, আলু ও লিচু চাষ',
    famousForEn: 'Agrarian upazila along the Atrai River featuring Malo & Singir Beel wetlands, maize, potatoes, and orchards',
    landmarksBn: [
      'আত্রাই-বেলাই নদী ও জিয়া সেতু এলাকা',
      'মালো বিল, দুলবাড়ি বিল ও সিঙ্গীর বিল',
      'পাকেরহাট ও খানসামা ঐতিহ্যবাহী বাজার',
    ],
    landmarksEn: [
      'Atrai Riverfront & Zia Bridge',
      'Malo Beel & Singir Beel Wetlands',
      'Pakerhat Historic Market',
    ],
    specialtiesBn: 'ভুট্টা, রসুন, গোল আলু, লিচু ও আমন ধান',
    specialtiesEn: 'Maize, garlic, potatoes, lychees, and aman rice',
    connectivityBn: 'দিনাজপুর-সৈয়দপুর-নীলফামারী সংযোগ আঞ্চলিক সড়ক (সৈয়দপুর বিমানবন্দর নিকটবর্তী)',
    connectivityEn: 'Dinajpur–Saidpur–Nilphamari link road near Saidpur Airport',
    summaryBn: 'আত্রাই নদীবিধৌত খানসামা দিনাজপুর জেলার উত্তর-পূর্বাংশে আলু, ভুট্টা ও রসুন উৎপাদনে সমৃদ্ধ একটি শান্তিপূর্ণ জনপদ।',
    summaryEn: 'Crossed by the Atrai–Karatoya basin in northeastern Dinajpur, Khansama excels in potato, maize, and garlic farming.',
  },
  u248: {
    famousForBn: 'বালাসী ঘাট (যমুনা তীর), বিখ্যাত রসমঞ্জরী মিষ্টি এবং আগা খান পুরস্কারপ্রাপ্ত ফ্রেন্ডশিপ সেন্টার',
    famousForEn: 'Balashi Ghat on the Jamuna, Aga Khan Award-winning Friendship Centre, and iconic Rasmanjari milk sweets',
    landmarksBn: [
      'বালাসী ঘাট ও যমুনা নদীর চর',
      'ফ্রেন্ডশিপ সেন্টার (মধুপুর, গাইবান্ধা)',
      'গাইবান্ধা পৌর পার্ক ও বাদিয়াখালী রেলওয়ে পথ',
      'আজরা ও ইটাখোলা বিল',
    ],
    landmarksEn: [
      'Balashi Ghat Jamuna Riverfront',
      'Friendship Centre (Aga Khan Architecture Award)',
      'Gaibandha Municipal Park',
      'Azrar & Itakhola Beels',
    ],
    specialtiesBn: 'গাইবান্ধার ঐতিহ্যবাহী রসমঞ্জরী মিষ্টি, ভুট্টা, মরিচ ও চরাঞ্চলের পাট',
    specialtiesEn: 'Famous Rasmanjari sweets, char maize, red chilies, and jute',
    connectivityBn: 'গাইবান্ধা-পলাশবাড়ী মহাসড়ক ও বামনডাঙ্গা-বোনারপাড়া রেলপথ',
    connectivityEn: 'Gaibandha–Palashbari Highway & Broad/Meter-Gauge Rail Corridor',
    summaryBn: 'যমুনা নদীর পশ্চিম তীরে বালাসী ঘাট, বিশ্বখ্যাত মাটির স্থাপত্য ফ্রেন্ডশিপ সেন্টার ও রসমঞ্জরী মিষ্টির জন্য গাইবান্ধা সদর প্রসিদ্ধ।',
    summaryEn: 'On the Jamuna floodplain, Gaibandha Sadar blends Balashi Ghat scenery, award-winning earthen architecture, and Rasmanjari sweets.',
  },
  u257: {
    famousForBn: 'ধরলা ও যমুনা-ব্রহ্মপুত্র নদীবেষ্টিত সীমান্ত জেলা সদর, ধরলা সেতু এবং ভাওয়াইয়া লোকসংগীতের ঐতিহ্য',
    famousForEn: 'Surrounded by the Dharla and Jamuna–Brahmaputra rivers, famed for Dharla Bridge and Bhawaiya folk songs',
    landmarksBn: [
      'ধরলা সেতু ও ধরলা নদী তীরবর্তী পার্ক',
      'কুড়িগ্রাম সরকারি কলেজ ও স্বাধীনতা বিজয় স্তম্ভ',
      'যাত্রাপুর ঘাট ও ব্রহ্মপুত্র-ধরলার চর',
      'নাগদহ বিল ও দাশেরহাটের ছড়া',
    ],
    landmarksEn: [
      'Dharla Bridge & Riverfront Promenade',
      'Jatrapur Ghat & Brahmaputra Chars',
      'Nagdaha Beel Wetland',
      'Kurigram Victory Monument',
    ],
    specialtiesBn: 'ভাওয়াইয়া সংস্কৃতি, পাট, ভুট্টা, বাদাম ও আমন-বোরো ধান',
    specialtiesEn: 'Bhawaiya folk culture, jute, char maize, groundnuts, and rice',
    connectivityBn: 'রংপুর-কুড়িগ্রাম মহাসড়ক ও কুড়িগ্রাম এক্সপ্রেস আন্তঃনগর রেলপথ',
    connectivityEn: 'Rangpur–Kurigram Highway & Kurigram Express Intercity Rail',
    summaryBn: 'ধরলা ও ব্রহ্মপুত্র-যমুনার অববাহিকায় অবস্থিত কুড়িগ্রাম সদর ভাওয়াইয়া গান, যাত্রাপুর ঘাট ও বিস্তীর্ণ চরাঞ্চলের জন্য পরিচিত।',
    summaryEn: 'Framed by the Dharla and Brahmaputra–Jamuna rivers, Kurigram Sadar is a heartland of Bhawaiya folk heritage and char farming.',
  },
  u262: {
    famousForBn: 'যমুনা-ব্রহ্মপুত্র, তিস্তা ও ধরলা নদীর ত্রিমোহনা অঞ্চল, ঐতিহাসিক উলিপুর মুন্সীবাড়ি এবং চরাঞ্চলের কৃষি',
    famousForEn: 'Confluence plains of the Jamuna, Teesta, and Dharla rivers, historic Ulipur Munshi Bari, and expansive charlands',
    landmarksBn: [
      'উলিপুর মুন্সীবাড়ি (জমিদার প্রাসাদ)',
      'দোলদিয়া মসজিদ ও কাজির চক মসজিদ',
      'তিস্তা ও যমুনা-ব্রহ্মপুত্র নদীর বিশাল চরাঞ্চল',
    ],
    landmarksEn: [
      'Historic Ulipur Munshi Bari',
      'Doldia Ancient Mosque',
      'Teesta & Brahmaputra–Jamuna Char Islands',
    ],
    specialtiesBn: 'মরিচ, তিস্তা-ব্রহ্মপুত্র চরের ভুট্টা, পাট, বাদাম ও বোরো ধান',
    specialtiesEn: 'Char-grown chilies, maize, peanuts, jute, and Boro paddy',
    connectivityBn: 'কুড়িগ্রাম-উলিপুর-চিলমারী সড়ক ও রেলপথ',
    connectivityEn: 'Kurigram–Ulipur–Chilmari Road & Railway',
    summaryBn: 'কুড়িগ্রামের সর্ববৃহৎ উপজেলা উলিপুর—যেখানে তিস্তা, ধরলা ও যমুনা-ব্রহ্মপুত্র নদীর মিলন ও ঐতিহাসিক মুন্সীবাড়ি অবস্থিত।',
    summaryEn: 'Kurigram’s largest upazila, Ulipur sits where the Teesta, Dharla, and Brahmaputra rivers converge beside heritage estates.',
  },
  u294: {
    famousForBn: 'পায়রা ও বিষখালী নদীবেষ্টিত উপকূলীয় সদর, বিবিচিনি শাহী মসজিদ-সংলগ্ন অঞ্চল এবং ইলিশ-মৎস্য অর্থনীতি',
    famousForEn: 'Estuarine heart of Barguna between the Payra and Bishkhali rivers, coastal hilsa trade, and coconut groves',
    landmarksBn: [
      'পায়রা ও বিষখালী নদীর মোহনা ও লঞ্চঘাট',
      'রাখাইন ঐতিহ্য ও বরগুনা সার্কিট হাউস উদ্যান',
      'হরিণঘাটা-সংলগ্ন উপকূলীয় বনবলয়',
    ],
    landmarksEn: [
      'Payra & Bishkhali Riverfronts',
      'Barguna Launch Terminal & Waterfront',
      'Coastal Green Belt',
    ],
    specialtiesBn: 'নদীর রূপালি ইলিশ, বোরো ও আমন ধান, নারিকেল, সুপারি ও শুঁটকি',
    specialtiesEn: 'Estuarine hilsa fish, rice, coconut, betel nut, and dried fish',
    connectivityBn: 'বরিশাল-পটুয়াখালী-বরগুনা সড়ক ও ঢাকা-বরগুনা লঞ্চ রুট',
    connectivityEn: 'Patuakhali–Barguna Highway & Dhaka–Barguna Launch Route',
    summaryBn: 'বিষখালী ও পায়রা নদীর মাঝখানে অবস্থিত বরগুনা সদর ইলিশ সম্পদ ও উপকূলীয় সবুজ বনাঞ্চলের জন্য প্রসিদ্ধ।',
    summaryEn: 'Set between the Bishkhali and Payra estuaries, Barguna Sadar anchors coastal rice cultivation and hilsa fisheries.',
    isCoastal: true,
  },
  u301: {
    famousForBn: 'কীর্তনখোলা ও আড়িয়াল খাঁ-সুগন্ধা নদীবেষ্টিত ‘বাংলার ভেনিস’, বিবির পুকুর, দুর্গাসাগর ও অক্সফোর্ড মিশন গির্জা',
    famousForEn: 'Kirtankhola riverport city ("Venice of the East"), historic Oxford Mission Church, Bibi’s Pond, and 30 Godown memorial',
    landmarksBn: [
      'কীর্তনখোলা নদী বন্দর ও ত্রিশ গোডাউন (মুক্তিযুদ্ধ বধ্যভূমি)',
      'অক্সফোর্ড মিশন গির্জা (উনিশ শতকের ইটের স্থাপত্য)',
      'বিবির পুকুর ও অশ্বিনী কুমার টাউন হল',
      'বরিশাল বিশ্ববিদ্যালয় ও শের-ই-বাংলা মেডিকেল কলেজ',
    ],
    landmarksEn: [
      'Kirtankhola River Port & 30 Godown Park',
      'Historic Oxford Mission Epiphany Church',
      'Bibir Pukur & Ashwini Kumar Hall',
      'University of Barishal Campus',
    ],
    specialtiesBn: 'বালাম চাল, কীর্তনখোলার ইলিশ, আমড়া, পেয়ারা ও শের-ই-বাংলা ঐতিহ্য',
    specialtiesEn: 'Balam rice, Kirtankhola hilsa, amra (hog-plum), guava, and rich literary heritage',
    connectivityBn: 'পদ্মা সেতু-ভাঙ্গা-বরিশাল এক্সপ্রেসওয়ে, বরিশাল বিমানবন্দর ও ঢাকা-বরিশাল নদীবন্দর',
    connectivityEn: 'Padma Bridge Expressway, Barishal Airport & Kirtankhola River Port',
    summaryBn: 'কীর্তনখোলা, আড়িয়াল খাঁ ও সুগন্ধার তীরে অবস্থিত বরিশাল সদর দক্ষিণবঙ্গের প্রধান শিক্ষা, সংস্কৃতি ও নদী বাণিজ্যের রাজধানী।',
    summaryEn: 'Flanked by the Kirtankhola and Arial Khan rivers, Barishal Sadar serves as southern Bangladesh’s historic port and cultural center.',
  },
  u324: {
    famousForBn: 'পায়রা (লোহালিয়া-লাউকাঠী) নদী তীরবর্তী প্রসিদ্ধ পটুয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়-সংলগ্ন সদর ও কাজীর হাট',
    famousForEn: 'Coastal delta hub along the Payra–Lohalia river system featuring historic Patuakhali Town and estuary ferries',
    landmarksBn: [
      'পটুয়াখালী ডিসি স্কয়ার, ঝাউতলা ও লোহালিয়া-পায়রা সেতু',
      'জৈনকাঠী ও লোহালিয়া নদীর তীর',
      'পটুয়াখালী লঞ্চ টার্মিনাল ও সার্কিট হাউস পার্ক',
    ],
    landmarksEn: [
      'Payra & Lohalia Riverfront Bridges',
      'Patuakhali DC Square & Jhautala',
      'Patuakhali River Terminal',
    ],
    specialtiesBn: 'ইলিশ, মহিষের দই, নারিকেল, সুপারি ও আমন ধান',
    specialtiesEn: 'Hilsa, buffalo curd, coconuts, betel nut, and delta rice',
    connectivityBn: 'বরিশাল-পটুয়াখালী-কুয়াকাটা মহাসড়ক (লেবুখালী পায়রা সেতু হয়ে) ও লঞ্চ রুট',
    connectivityEn: 'Barishal–Kuakata Highway via Payra Bridge & Launch Route',
    summaryBn: 'পায়রা ও লোহালিয়া নদীবেষ্টিত পটুয়াখালী সদর উপকূলীয় কৃষি ও কুয়াকাটা-পায়রা বন্দর করিডোরের প্রধান সংযোগকেন্দ্র।',
    summaryEn: 'Located along the Payra–Lohalia system, Patuakhali Sadar links coastal delta communities to Kuakata and Payra Port.',
  },
  u330: {
    famousForBn: 'বলেশ্বর ও কঁচা-মধুমতি অববাহিকার পিরোজপুর সদর, রায়েরকাঠি জমিদার বাড়ি ও নারিকেল-সুপারির বিশাল বাজার',
    famousForEn: 'Historic Rayerkathi Zamindar Estate, Baleshwar–Kacha waterways, and thriving coconut & betel nut markets',
    landmarksBn: [
      'রায়েরকাঠি জমিদার বাড়ি ও শিব মন্দির (১৭শ শতক)',
      'বলেশ্বর নদীর পাড় ও ডিসি পার্ক',
      'মধুমতি-কঁচা নদী মোহনা',
    ],
    landmarksEn: [
      '17th-Century Rayerkathi Palace & Shiva Temple',
      'Baleshwar Riverfront & DC Park',
      'Kacha–Madhumati Waterway Confluence',
    ],
    specialtiesBn: 'সুপারি, নারিকেল, পেয়ারা, আমড়া ও বলেশ্বরের ইলিশ',
    specialtiesEn: 'Betel nuts, coconuts, guavas, hog-plum, and Baleshwar hilsa',
    connectivityBn: 'খুলনা-বাগেরহাট-পিরোজপুর-বরিশাল মহাসড়ক (বেকুটিয়া ও বলেশ্বর সেতু)',
    connectivityEn: 'Khulna–Pirojpur–Barishal Highway via Bekutia & Baleshwar Bridges',
    summaryBn: 'বলেশ্বর ও কঁচা-মধুমতি নদীবেষ্টিত পিরোজপুর সদর ঐতিহাসিক রায়েরকাঠি জমিদার বাড়ি ও সুপারি-নারিকেল বাণিজ্যের জন্য বিখ্যাত।',
    summaryEn: 'Along the Baleshwar and Madhumati waterways, Pirojpur Sadar preserves Rayerkathi’s 17th-century estate and flourishing betel-nut groves.',
  },
  u341: {
    famousForBn: 'তিতাস নদী তীরবর্তী ‘বাংলার সাংস্কৃতিক রাজধানী’, ওস্তাদ আলাউদ্দিন খাঁর স্মৃতি, পুতুল নাচ ও ভাদুঘর শাহী মসজিদ',
    famousForEn: 'Cultural heartland along the Titas River, legacy of Ustad Alauddin Khan, terracotta folk arts, and Chhanamukhi sweets',
    landmarksBn: [
      'সুরসম্রাট ওস্তাদ আলাউদ্দিন খাঁ সঙ্গীতাঙ্গন ও জাদুঘর',
      'তিতাস নদী ও গোকর্ণ ঘাট',
      'ভাদুঘর শাহী মসজিদ ও জামিয়া ইউনুছিয়া',
      'শহীদ ধীরেন্দ্রনাথ দত্ত ভাষা চত্বর',
    ],
    landmarksEn: [
      'Ostad Alauddin Khan Music Academy & Museum',
      'Titas Riverfront & Gokarna Ghat',
      'Bhadughar Shahi Mosque',
      'Shaheed Dhirendranath Dutta Square',
    ],
    specialtiesBn: 'ব্রাহ্মণবাড়িয়ার জিআই-স্বীকৃত ছানামুখী মিষ্টি, তিতাসের তাজা মাছ ও প্রাকৃতিক গ্যাসক্ষেত্র',
    specialtiesEn: 'GI-tagged Chhanamukhi sweets, Titas River fisheries, and natural gas fields',
    connectivityBn: 'ঢাকা-চট্টগ্রাম-সিলেট রেলপথ (আখাউড়া সংযোগ) ও কুমিল্লা-সিলেট মহাসড়ক',
    connectivityEn: 'Dhaka–Chattogram–Sylhet Railway & Cumilla–Sylhet Highway',
    summaryBn: 'তিতাস নদীর পাড়ে অবস্থিত ব্রাহ্মণবাড়িয়া সদর শাস্ত্রীয় সঙ্গীত, ভাষা-সাহিত্য ঐতিহ্য এবং বিখ্যাত ছানামুখী মিষ্টির জন্য সমাদৃত।',
    summaryEn: 'Celebrated as a cradle of classical music and literature on the Titas River, Brahmanbaria Sadar is also home to GI Chhanamukhi sweets.',
  },
  u346: {
    famousForBn: 'পদ্মা, মেঘনা ও ডাকাতিয়া নদীর ত্রিমোহনা ‘বড় স্টেশন মোলহেড’ এবং ‘ইলিশের বাড়ি চাঁদপুর’',
    famousForEn: 'Dramatic three-river confluence of Padma, Meghna, and Dakatia at Molhead, and Bangladesh’s foremost Hilsa sanctuary ("City of Hilsa")',
    landmarksBn: [
      'বড় স্টেশন মোলহেড (পদ্মা-মেঘনা-ডাকাতিয়ার ত্রিমোহনা)',
      'চাঁদপুর বড় স্টেশন ইলিশ মাছের আড়ত',
      'রক্তধারা মুক্তিযুদ্ধ স্মৃতিস্তম্ভ ও অঙ্গীকার ভাস্কর্য',
      'লোহাগড় মঠ ও শাহরাস্তি সংযোগ ডাকাতিয়া তীর',
    ],
    landmarksEn: [
      'Boro Station Molhead (Padma–Meghna–Dakatia Confluence)',
      'Chandpur Hilsa Wholesale Market',
      'Raktodhara & Angikar 1971 Memorials',
      'Lohagarh Math Heritage',
    ],
    specialtiesBn: 'চাঁদপুরের জিআই ইলিশ, মাতৃভাণ্ডারের রসমালাই-আখনি ও ডাকাতিয়ার ধান',
    specialtiesEn: 'GI-tagged Padma–Meghna Hilsa fish, dairy sweets, and delta paddy',
    connectivityBn: 'চাঁদপুর-লাকসাম রেলপথ, ঢাকা-চাঁদপুর লঞ্চ টার্মিনাল ও কুমিল্লা-চাঁদপুর মহাসড়ক',
    connectivityEn: 'Chandpur River Terminal, Laksam Rail Link & Cumilla Highway',
    summaryBn: 'পদ্মা, মেঘনা ও ডাকাতিয়া নদীর বিশাল ত্রিমোহনায় অবস্থিত চাঁদপুর সদর বাংলাদেশের ‘ইলিশের রাজধানী’ ও অন্যতম ব্যস্ত নদীবন্দর।',
    summaryEn: 'Positioned at the confluence of the Padma, Meghna, and Dakatia rivers, Chandpur Sadar is famed as Bangladesh’s "City of Hilsa."',
  },
  u354: {
    famousForBn: 'পাহাড়ি-উপকূলীয় পারকি সমুদ্রসৈকত, বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেলের দক্ষিণ প্রান্ত এবং কেইপিজেড (KEPZ) শিল্পাঞ্চল',
    famousForEn: 'Parki Sea Beach lined with casuarina trees, southern portal of the Karnaphuli Underwater Tunnel, and Korean EPZ',
    landmarksBn: [
      'পারকি সমুদ্রসৈকত ও ঝাউবাগান',
      'কর্ণফুলী নদীর তলদেশ টানেলের দক্ষিণ প্রবেশমুখ (আনোয়ারা)',
      'মহসেন আউলিয়া (রহ.) মাজার শরীফ',
      'কেইপিজেড (Korean EPZ) ও শঙ্খ-কর্ণফুলী মোহনা',
    ],
    landmarksEn: [
      'Parki Sea Beach & Casuarina Coast',
      'Karnaphuli Tunnel Southern Portal',
      'Mohsen Aulia Shrine',
      'Sangu River Estuary',
    ],
    specialtiesBn: 'উপকূলীয় সামুদ্রিক মাছ, চিংড়ি, বোরো ধান ও রপ্তানিমুখী শিল্প',
    specialtiesEn: 'Coastal marine fish, shrimp, paddy, and KEPZ industrial manufacturing',
    connectivityBn: 'কর্ণফুলী টানেল-চট্টগ্রাম-কক্সবাজার উপকূলীয় সংযোগ সড়ক ও শঙ্খ নদী',
    connectivityEn: 'Karnaphuli Tunnel–Chattogram–Cox’s Bazar Coastal Link Road',
    summaryBn: 'শঙ্খ ও কর্ণফুলীর মোহনায় অবস্থিত আনোয়ারা উপজেলা পারকি সমুদ্রসৈকত এবং দেশের প্রথম নদীর তলদেশের টানেল সংযোগের জন্য প্রসিদ্ধ।',
    summaryEn: 'Set between the Karnaphuli and Sangu estuaries, Anowara connects Parki Beach with Bangladesh’s first underwater river tunnel.',
    isCoastal: true,
  },
  u356: {
    famousForBn: 'বঙ্গোপসাগর তীরবর্তী দীর্ঘ বাঁশখালী সমুদ্রসৈকত, বাঁশখালী ইকোপার্ক, জলদি-চম্বল সংরক্ষিত বনাঞ্চল ও গণ্ডামারা তাপবিদ্যুৎ কেন্দ্র',
    famousForEn: '37-km Banshkhali Sea Beach, Banshkhali Eco-Park, Chambal & Silkop reserved forests, and coastal salt-shrimp economy',
    landmarksBn: [
      'বাঁশখালী সমুদ্রসৈকত (খানখানাবাদ-বাহারচরা)',
      'বাঁশখালী ইকোপার্ক (বামেরছড়া ও ডানেরছড়া লেক)',
      'চম্বল ও শিলকূপ সংরক্ষিত বনাঞ্চল',
      'শঙ্খ নদী মোহনা ও লবণ মাঠ',
    ],
    landmarksEn: [
      'Banshkhali Sea Beach & Casuarina Belt',
      'Banshkhali Eco-Park & Lakes',
      'Chambal & Silkop Reserved Forests',
      'Coastal Salt Pans & Sangu Mouth',
    ],
    specialtiesBn: 'প্রাকৃতিক সামুদ্রিক লবণ, চিংড়ি ও শুঁটকি, লিচু-আম ও পাহাড়ি চা',
    specialtiesEn: 'Solar sea salt, shrimp farming, lychees, and foothill tea',
    connectivityBn: 'চট্টগ্রাম-আনোয়ারা-বাঁশখালী-পেকুয়া উপকূলীয় সড়ক (তৈলারদ্বীপ সেতু)',
    connectivityEn: 'Chattogram–Anowara–Banshkhali–Chakaria Coastal Highway',
    summaryBn: 'একদিকে পূর্বে সবুজ পাহাড় ও সংরক্ষিত বনাঞ্চল এবং পশ্চিমে বঙ্গোপসাগরের দীর্ঘ সৈকত—বাঁশখালী চট্টগ্রামের বৈচিত্র্যময় উপকূলীয় জনপদ।',
    summaryEn: 'Bounded by forested eastern hills and the Bay of Bengal on the west, Banshkhali combines Banshkhali Eco-Park, beaches, and sea-salt fields.',
    isCoastal: true,
    isHill: true,
  },
  u369: {
    famousForBn: 'মহামায়া লেক ও ইকো-পার্ক, খৈয়াছড়া ও নাপিত্তাছড়া ঝরনা, এবং দেশের বৃহত্তম জাতীয় বিশেষ অর্থনৈতিক অঞ্চল (মিরসরাই)',
    famousForEn: 'Mahamaya Lake & Eco-Park, Khoiyachhora & Napittachhora waterfalls, and the National Special Economic Zone',
    landmarksBn: [
      'মহামায়া লেক, বাঁধ ও কায়াকিং পর্যটন কেন্দ্র',
      'খৈয়াছড়া ঝরনা ও নাপিত্তাছড়া জলপ্রপাত',
      'জাতীয় বিশেষ অর্থনৈতিক অঞ্চল (বঙ্গবন্ধু শিল্পনগর/মিরসরাই)',
      'মুহুরী প্রজেক্ট সীমান্ত ও ফেনী নদী মোহনা',
    ],
    landmarksEn: [
      'Mahamaya Lake & Kayaking Reserve',
      'Khoiyachhora & Napittachhora Waterfalls',
      'Mirsharai National Special Economic Zone',
      'Muhuri Irrigation Project & Feni Estuary',
    ],
    specialtiesBn: 'ইকো-ট্যুরিজম (ঝরনা ও লেক), মৎস্য হ্যাচারি (মুহুরী), শিল্প উৎপাদন ও সবজি',
    specialtiesEn: 'Waterfall & lake eco-tourism, Muhuri aquaculture, industrial manufacturing, and produce',
    connectivityBn: 'ঢাকা-চট্টগ্রাম চার লেন মহাসড়ক (N1) ও রেলপথ (মিরসরাই-বারইয়ারহাট)',
    connectivityEn: 'Dhaka–Chattogram Highway (N1) & Railway Corridor',
    summaryBn: 'পাহাড়ি ঝরনা, স্বচ্ছ মহামায়া লেক এবং উপকূলীয় বিশাল অর্থনৈতিক অঞ্চলের সমন্বয়ে মিরসরাই চট্টগ্রামের উত্তর প্রবেশদ্বার।',
    summaryEn: 'Chattogram’s northern gateway, Mirsharai blends iconic waterfalls and Mahamaya Lake with a massive coastal industrial city.',
    isCoastal: true,
    isHill: true,
  },
  u384: {
    famousForBn: 'ঐতিহাসিক ধর্মসাগর দিঘি, কুমিল্লা ভিক্টোরিয়া কলেজ, গোমতী নদী, বিখ্যাত মাতৃভাণ্ডারের রসমালাই ও খাদি বস্ত্র',
    famousForEn: 'Historic Dharmasagar Dighi, Gumti River, Comilla Victoria College, and GI-tagged Rasmalai & Khadi handloom',
    landmarksBn: [
      'ঐতিহাসিক ধর্মসাগর দিঘি ও নগর উদ্যান',
      'কুমিল্লা ভিক্টোরিয়া সরকারি কলেজ ও রাণী কুটির',
      'গোমতী নদী ও টিক্কাচর সেতু',
      'মাতৃভাণ্ডার (কান্দিরপাড়) ও খাদি পল্লি',
    ],
    landmarksEn: [
      'Historic Dharmasagar Dighi & Municipal Park',
      'Comilla Victoria Govt. College & Rani Kutir',
      'Gumti River Embankment',
      'Kandirpar Rasmalai & Khadi Heritage Quarter',
    ],
    specialtiesBn: 'জিআই-স্বীকৃত কুমিল্লার রসমালাই, খাদি বস্ত্র, বিজয়পুরের মৃৎশিল্প ও গোমতী তীরের সবজি',
    specialtiesEn: 'GI-tagged Comilla Rasmalai, Khadi handloom cloth, terracotta crafts, and Gumti valley vegetables',
    connectivityBn: 'ঢাকা-চট্টগ্রাম মহাসড়ক (N1), কুমিল্লা-সিলেট আঞ্চলিক মহাসড়ক ও কুমিল্লা রেলস্টেশন',
    connectivityEn: 'Dhaka–Chattogram Highway (N1) & Cumilla Railway Junction',
    summaryBn: 'গোমতী নদীর তীরে অবস্থিত কুমিল্লা আদর্শ সদর ঐতিহাসিক ধর্মসাগর, শিক্ষা-সংস্কৃতি, রসমালাই ও খাদি বস্ত্রের প্রাণকেন্দ্র।',
    summaryEn: 'Centered along the Gumti River, Cumilla Adarsha Sadar preserves Dharmasagar tank, Victoria College, Khadi weaving, and Rasmalai heritage.',
  },
  u392: {
    famousForBn: 'বিদ্রোহী কবি কাজী নজরুল ইসলামের স্মৃতিবিজড়িত দৌলতপুর, তিতাস গ্যাস সংলগ্ন বাখরাবাদ ক্ষেত্র ও গোমতী নদী অববাহিকা',
    famousForEn: 'Daulatpur linked to National Poet Kazi Nazrul Islam (Nargis’s village), Bakhrabad gas basin, and Gumti River plains',
    landmarksBn: [
      'দৌলতপুর নজরুল মঞ্চ ও ঐতিহাসিক স্মৃতিকেন্দ্র',
      'গোমতী নদী ও কোম্পানীগঞ্জ বাজার',
      'বাখরাবাদ গ্যাসক্ষেত্র এলাকা',
    ],
    landmarksEn: [
      'Daulatpur Kazi Nazrul Islam Heritage Memorial',
      'Gumti River & Companyganj Commercial Hub',
      'Bakhrabad Natural Gas Field Basin',
    ],
    specialtiesBn: 'প্রাকৃতিক গ্যাস, আমন-বোরো ধান, আলু, মৃৎশিল্প ও গোমতী নদীর মাছ',
    specialtiesEn: 'Natural gas resources, paddy, winter potatoes, pottery, and river fish',
    connectivityBn: 'কুমিল্লা-সিলেট মহাসড়ক ও ঢাকা-চট্টগ্রাম সংযোগ সড়ক',
    connectivityEn: 'Cumilla–Sylhet Highway & Dhaka–Chattogram Link Road',
    summaryBn: 'গোমতী নদীবিধৌত মুরাদনগর কবি কাজী নজরুল ইসলামের দৌলতপুর স্মৃতি, প্রাকৃতিক গ্যাস সম্পদ ও সমৃদ্ধ কৃষির জন্য প্রসিদ্ধ।',
    summaryEn: 'Spanning the fertile Gumti River plains in Cumilla, Muradnagar holds Kazi Nazrul Islam’s Daulatpur heritage and vital gas fields.',
  },
  u401: {
    famousForBn: 'শতবর্ষী রামু বৌদ্ধ বিহার ও ১০০ ফুট সিংহশয্যা গৌতম বুদ্ধ মূর্তি, বাঁকখালী নদী ও রামু রাবার বাগান',
    famousForEn: 'Historic Ramu Buddhist monasteries & 100-foot reclining Buddha, Ramu Rubber Estate, and Bakkhali foothills',
    landmarksBn: [
      'রামু বৌদ্ধ বিহার (সীমা বিহার ও লালচিং-সাদাচিং)',
      '১০০ ফুট দীর্ঘ সিংহশয্যা গৌতম বুদ্ধ মূর্তি (উত্তর মিঠাছড়ি)',
      'রামু রাবার বাগান (বাংলাদেশের বৃহত্তম)',
      'হিমছড়ি-সংলগ্ন রেজু ও গর্জনিয়া সংরক্ষিত বনাঞ্চল',
    ],
    landmarksEn: [
      'Historic Ramu Buddhist Viharas (Seema Vihara)',
      '100-ft Reclining Buddha Statue (Mithachhari)',
      'Ramu Rubber Plantation',
      'Rezu & Garjania Reserved Forests',
    ],
    specialtiesBn: 'প্রাকৃতিক রাবার, সুপারি-পান, বাঁশ-কাঠের শিল্প ও বৌদ্ধ ঐতিহ্য পর্যটন',
    specialtiesEn: 'Natural rubber, betel nut & leaf, woodcraft, and Buddhist heritage tourism',
    connectivityBn: 'চট্টগ্রাম-কক্সবাজার মহাসড়ক (N1) ও ঢাকা-কক্সবাজার নতুন রেলপথ (রামু জংশন)',
    connectivityEn: 'Chattogram–Cox’s Bazar Highway (N1) & Dhaka–Cox’s Bazar Rail (Ramu Junction)',
    summaryBn: 'সবুজ পাহাড়, রাবার বাগান ও শতাব্দী প্রাচীন বৌদ্ধ বিহারসমূহের জন্য কক্সবাজারের রামু উপজেলা আন্তর্জাতিকভাবে পরিচিত।',
    summaryEn: 'Nestled among green hills just east of Cox’s Bazar, Ramu showcases centuries-old Buddhist monasteries, rubber estates, and a key rail junction.',
    isHill: true,
  },
  u454: {
    famousForBn: 'মনু ও কুশিয়ারা নদীবিধৌত মৌলভীবাজার সদর, বর্ষিজোড়া ইকোপার্ক, হাইল হাওর-সংলগ্ন জলাভূমি ও প্রবাসী অধ্যুষিত অঞ্চল',
    famousForEn: 'Manu & Kushiyara riverine center, Barshijora Eco-Park, Chatal & Hail wetlands, tea estates, and Sylheti diaspora links',
    landmarksBn: [
      'বর্ষিজোড়া ইকো-পার্ক ও টিলা বন',
      'মনু ব্যারেজ ও মনু-কুশিয়ারা নদী অববাহিকা',
      'চাতল হাওর ও বড় হাওর জলাভূমি',
      'সৈয়দ শাহ মোস্তফা (রহ.) মাজার শরীফ',
    ],
    landmarksEn: [
      'Barshijora Eco-Park & Hillocks',
      'Manu River Barrage & Kushiyara Basin',
      'Chatal Haor Wetlands',
      'Hazrat Syed Shah Mostafa Shrine',
    ],
    specialtiesBn: 'চা পাতা, সাতকড়া, জারা লেবু, হাওরের মাছ ও প্রবাসী অর্থনীতি',
    specialtiesEn: 'Tea estates, aromatic Satkara citrus, haor fish, and strong UK/diaspora ties',
    connectivityBn: 'ঢাকা-মৌলভীবাজার-সিলেট আঞ্চলিক মহাসড়ক (শমশেরনগর ও শ্রীমঙ্গল সংযোগ)',
    connectivityEn: 'Dhaka–Moulvibazar–Sylhet Highway & nearby Srimangal Rail',
    summaryBn: 'মনু নদী ও টিলাবেষ্টিত মৌলভীবাজার সদর বর্ষিজোড়া ইকোপার্ক, চা-বাগান ও প্রবাসী ঐতিহ্যের প্রাণকেন্দ্র।',
    summaryEn: 'Positioned along the Manu River and lush hillocks, Moulvibazar Sadar anchors Barshijora Eco-Park, haor wetlands, and diaspora commerce.',
    isHaor: true,
  },
  u466: {
    famousForBn: 'সুরমা নদীর তীরে অবস্থিত হাওরকন্যা সুনামগঞ্জ, মরমি কবি হাসন রাজা জাদুঘর ও নারায়ণতলা সীমান্ত',
    famousForEn: 'Banks of the Surma River, mystic poet Hason Raja Museum, and gateway to Tanguar Haor & Meghalaya vistas',
    landmarksBn: [
      'হাসন রাজা মিউজিয়াম (তেঘরিয়া)',
      'সুরমা নদী ও আব্দুজ জহুর সেতু',
      'নারায়ণতলা ও মেঘালয় পাহাড় সীমান্ত দৃশ্য',
      'বাহান্না বিল ও হালির হাওর সংযোগ',
    ],
    landmarksEn: [
      'Hason Raja Museum (Tegharia)',
      'Surma Riverfront & Abdus Zahur Bridge',
      'Narayantala Meghalaya Border Vistas',
      'Bahanna Beel Wetland',
    ],
    specialtiesBn: 'হাওরের মিঠাপানির মাছ, বোরো ধান, হাসন রাজার গান ও চুনাপাথর বাণিজ্য',
    specialtiesEn: 'Haor freshwater fish, Boro rice, mystic folk heritage, and border limestone trade',
    connectivityBn: 'সিলেট-সুনামগঞ্জ মহাসড়ক ও সুরমা নদীপথ',
    connectivityEn: 'Sylhet–Sunamganj Highway & Surma Waterway',
    summaryBn: 'সুরমা নদীর পাড়ে অবস্থিত সুনামগঞ্জ সদর মরমি কবি হাসন রাজার জন্মভূমি এবং হাওর-মেঘালয় পর্যটনের মূল প্রবেশদ্বার।',
    summaryEn: 'Sitting beside the Surma River facing the Meghalaya hills, Sunamganj Sadar preserves poet Hason Raja’s legacy and serves as the hub for haor exploration.',
    isHaor: true,
  },
  u478: {
    famousForBn: 'হযরত শাহজালাল ও শাহ পরান (রহ.)-এর মাজার, সুরমা নদীর ঐতিহাসিক ক্বীন ব্রিজ ও আলী আমজাদের ঘড়ি এবং মালনীছড়া চা-বাগান',
    famousForEn: 'Shrines of Hazrat Shahjalal & Shah Paran, iconic Keane Bridge & Ali Amjad’s Clock, and Bangladesh’s oldest tea garden (Malnicherra)',
    landmarksBn: [
      'হযরত শাহজালাল (রহ.) ও শাহ পরান (রহ.) মাজার শরীফ',
      'ঐতিহাসিক ক্বীন ব্রিজ ও আলী আমজাদের ঘড়ি (সুরমা তীর)',
      'মালনীছড়া ও লাক্কাতুরা চা-বাগান (দেশের প্রথম চা বাগান)',
      'শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (শাবিপ্রবি) ও খাদিমনগর জাতীয় উদ্যান',
    ],
    landmarksEn: [
      'Hazrat Shahjalal (R.) & Shah Paran (R.) Shrines',
      'Keane Bridge & Ali Amjad’s Clock Tower',
      'Malnicherra Tea Estate (Est. 1854) & SUST Campus',
      'Khadimnagar National Park',
    ],
    specialtiesBn: 'সিলেটের চা, সাতকড়া, মণিপুরি তাঁতশিল্প, শীতলপাটি ও আগর-আতর',
    specialtiesEn: 'Tea estates, Satkara citrus, Manipuri handloom, Shitalpati mats, and tourism',
    connectivityBn: 'ওসমানী আন্তর্জাতিক বিমানবন্দর, সিলেট রেলওয়ে স্টেশন ও ঢাকা-সিলেট মহাসড়ক (N2)',
    connectivityEn: 'Osmani International Airport, Sylhet Railway Station & N2 Highway',
    summaryBn: 'সুরমা নদী ও সবুজ চা-বাগানবেষ্টিত সিলেট সদর বাংলাদেশের আধ্যাত্মিক ঐতিহ্য, শিক্ষা (SUST) ও পর্যটনের অন্যতম প্রধান রাজধানী।',
    summaryEn: 'Surrounded by Surma riverfronts, historic shrines, and Bangladesh’s oldest tea estates, Sylhet Sadar is the cultural capital of the northeast.',
    isHill: true,
  },
  u488: {
    famousForBn: 'সুন্দরবন পূর্ব বন্যপ্রাণী অভয়ারণ্য (কটকা ও কচিখালী সৈকত), দুবলার চর (সংলগ্ন) ও বলেশ্বর-পানগুছি নদী তীর',
    famousForEn: 'Gateway to eastern Sundarbans (Katka & Kochikhali sanctuaries), Baleshwar riverfront, and mangrove honey heritage',
    landmarksBn: [
      'সুন্দরবন পূর্ব রেঞ্জ (শরণখোলা ও কটকা-কচিখালী অভয়ারণ্য)',
      'বলেশ্বর নদী ও সাউথখালী উপকূল',
      'রায়েন্দা বাজার ঐতিহ্যবাহী নদীবন্দর',
    ],
    landmarksEn: [
      'Sundarbans East Range (Katka & Kochikhali Sanctuaries)',
      'Baleshwar Riverfront & Coastal Embankment',
      'Rayenda Riverport Market',
    ],
    specialtiesBn: 'সুন্দরবনের প্রাকৃতিক মধু (খলিশা), বাগদা-গলদা চিংড়ি, নারিকেল-সুপারি ও ইলিশ',
    specialtiesEn: 'Wild Sundarbans honey, tiger prawn & lobster, coconuts, and coastal hilsa',
    connectivityBn: 'বাগেরহাট-মোড়েলগঞ্জ-শরণখোলা সড়ক ও বলেশ্বর নৌরুট',
    connectivityEn: 'Bagerhat–Sarankhola Highway & Baleshwar Riverway',
    summaryBn: 'বিশ্ব ঐতিহ্য সুন্দরবন পূর্ব বিভাগের প্রবেশদ্বার শরণখোলা—কটকা-কচিখালী অভয়ারণ্য এবং মধু-চিংড়ি-ইলিশ অর্থনীতির জন্য প্রসিদ্ধ।',
    summaryEn: 'Bordering the Sundarbans East Wildlife Sanctuary on the Baleshwar River, Sarankhola is famed for Katka trails and wild mangrove honey.',
    isCoastal: true,
  },
  u499: {
    famousForBn: 'বাংলাদেশের প্রথম ডিজিটাল জেলা সদর, যবিপ্রবি (JUST), ঐতিহাসিক কালেক্টরেট পার্ক ও যশোরের বিখ্যাত খেজুরের গুড় ও জামতলার মিষ্টি',
    famousForEn: 'Historic Jashore town, JUST university, centuries-old Collectorate & Michael Madhusudan heritage, date-palm jaggery, and Jashore airport',
    landmarksBn: [
      'যশোর কালেক্টরেট ভবন (১৮০১) ও পৌর পার্ক',
      'যশোর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (যবিপ্রবি)',
      'ভৈরব নদ ও চাঁচড়া দশমহাবিদ্যার মন্দির',
      'চাঁচড়া মৎস্য ও পোনা উৎপাদন পল্লি',
    ],
    landmarksEn: [
      'Historic Jashore Collectorate (1801) & Municipal Park',
      'Jashore University of Science & Technology (JUST)',
      'Chachra Shiva Temple & Bhairab River',
      'Jashore Fish Fry & Hatchery Hub',
    ],
    specialtiesBn: 'যশোরের খেজুরের রস ও পাটালি গুড়, নকশীকাঁথা-হাতের কাজ, মাছের রেনু পোনা ও শীতকালীন সবজি',
    specialtiesEn: 'Date-palm patali jaggery, Jashore hand-embroidery, freshwater fish hatcheries, and winter vegetables',
    connectivityBn: 'যশোর বিমানবন্দর, যশোর রেলওয়ে জংশন ও ঢাকা-খুলনা-বেনাপোল মহাসড়ক (N7)',
    connectivityEn: 'Jashore Airport, Jashore Railway Junction & Highway N7',
    summaryBn: '১৭৮১ সালে গঠিত প্রাচীন জেলা সদর যশোর ভৈরব নদের তীরে অবস্থিত—খেজুরের গুড়, নকশীকাঁথা, মৎস্য হ্যাচারি ও সবজি উৎপাদনে শীর্ষস্থানে।',
    summaryEn: 'Headquarters of Bengal’s earliest modern district (1781), Jashore Sadar leads in fish hatcheries, date-palm jaggery, and southwestern aviation/rail links.',
  },
  u509: {
    famousForBn: 'সুন্দরবনের প্রবেশপথ ও লাউডোব-ঢাংমারী ইকো-ট্যুরিজম, পশুর ও শিবসা নদী, চালনা বন্দর সংযোগ এবং বাগদা চিংড়ি-কাঁকড়া চাষ',
    famousForEn: 'Southern gateway to the Sundarbans via Dangmari & Laudobe, Pashur–Shibsa delta islands, Chalna Port heritage, and mangrove honey',
    landmarksBn: [
      'লাউডোব ও ঢাংমারী (সুন্দরবন পশ্চিম প্রবেশমুখ)',
      'পশুর ও শিবসা নদী মোহনা (চালনা)',
      'বাজুয়া ও পানখালী সুন্দরবন সংলগ্ন উপকূল',
    ],
    landmarksEn: [
      'Dangmari & Laudobe Sundarbans Eco-Gateways',
      'Chalna Port on Pashur River',
      'Shibsa Estuary Mangrove Belt',
    ],
    specialtiesBn: 'বাগদা চিংড়ি, শিলা কাঁকড়া, সুন্দরবনের প্রাকৃতিক মধু, গোলপাতা ও কাঁকড়া-তরমুজ',
    specialtiesEn: 'Brackish-water tiger shrimp, mud crabs, wild mangrove honey, and island watermelons',
    connectivityBn: 'খুলনা-বটিয়াঘাটা-দাকোপ (চালনা) সড়ক ও পশুর-শিবসা নদীপথ',
    connectivityEn: 'Khulna–Chalna–Dacope Highway & Pashur–Shibsa Waterways',
    summaryBn: 'পশুর ও শিবসা নদীর ব-দ্বীপে অবস্থিত দাকোপ সরাসরি সুন্দরবনের কোলঘেঁষা দ্বীপাঞ্চল, যেখানে কাঁকড়া, চিংড়ি ও সুন্দরবন পর্যটন অর্থনীতির মূল ভিত্তি।',
    summaryEn: 'Formed across tidal islands between the Pashur and Shibsa rivers, Dacope offers close river access to the Sundarbans along with crab and shrimp farming.',
    isCoastal: true,
  },
  u516: {
    famousForBn: 'সুন্দরবন পশ্চিম বনবিভাগের মূল কেন্দ্র (কালাবগি, কৈলাশগঞ্জ-বানিয়াশান্তা সংলগ্ন), কপোতাক্ষ-শিবসা নদী এবং কাঁকড়া-বাগদা চিংড়ি',
    famousForEn: 'Southernmost upazila of Khulna bordering the western Sundarbans along the Kopotakkho & Shibsa rivers, famed for honey and aquaculture',
    landmarksBn: [
      'কয়রা-কাশিয়াবাদ ফরেস্ট স্টেশন (সুন্দরবন পশ্চিম)',
      'মসজিদকুড় ঐতিহাসিক মসজিদ (খান জাহান আলী আমল, ১৫শ শতক)',
      'শাকবাড়িয়া, কপোতাক্ষ ও শিবসা নদীর ত্রিমোহনা',
    ],
    landmarksEn: [
      'Kashiabad Sundarbans Forest Station',
      '15th-Century Masjidkur Mosque (Khan Jahan Era)',
      'Kopotakkho–Shibsa Mangrove Confluence',
    ],
    specialtiesBn: 'সুন্দরবনের মধু ও গোলপাতা, বাগদা চিংড়ি, শিলা কাঁকড়া ও উপকূলীয় লবণসহিষ্ণু ধান',
    specialtiesEn: 'Sundarbans honey, tiger shrimp, mud crabs, and saline-tolerant coastal rice',
    connectivityBn: 'খুলনা-পাইকগাছা-কয়রা সড়ক ও সুন্দরবন জলপথ',
    connectivityEn: 'Khulna–Paikgachha–Koyra Road & Sundarbans Waterways',
    summaryBn: 'খুলনার সর্বদক্ষিণে কপোতাক্ষ ও শিবসা নদীর পাড়ে অবস্থিত কয়রা ১৫শ শতকের মসজিদকুড় মসজিদ ও বিস্তীর্ণ সুন্দরবনের প্রবেশদ্বার।',
    summaryEn: 'At Khulna’s southern edge beside the western Sundarbans, Koyra combines the 15th-century Masjidkur Mosque with mangrove and aquaculture livelihoods.',
    isCoastal: true,
  },

  // Newly formed Official Upazilas (2012–2026)
  u545: {
    famousForBn: 'বরগুনার উপকূলীয় উপজেলা (২০১২ সালে প্রতিষ্ঠিত), শুভসন্ধ্যা সমুদ্রসৈকত, টেংরাগিরি ইকোপার্ক ও রাখাইন পাড়া',
    famousForEn: 'Coastal upazila of Barguna (formed 2012) featuring Shubhosondha sea beach, Tengragiri Eco-Park, and Rakhine heritage',
    landmarksBn: ['শুভসন্ধ্যা সমুদ্রসৈকত', 'টেংরাগিরি বন্যপ্রাণী অভয়ারণ্য ও ইকোপার্ক', 'তালতলী রাখাইন পল্লি'],
    landmarksEn: ['Shubhosondha Sea Beach', 'Tengragiri Mangrove Sanctuary', 'Taltali Rakhine Village'],
    specialtiesBn: 'ইলিশ ও সামুদ্রিক মৎস্য, রাখাইন তাঁতবস্ত্র ও উপকূলীয় ধান',
    specialtiesEn: 'Hilsa fisheries, Rakhine handloom fabrics, and coastal paddy',
    summaryBn: '২০১২ সালে আমতলী থেকে পৃথক হয়ে গঠিত বরগুনার উপকূলীয় উপজেলা তালতলী; টেংরাগিরি ম্যানগ্রোভ বন ও শুভসন্ধ্যা সৈকতের জন্য পরিচিত।',
    summaryEn: 'Formed from Amtali in 2012, Taltali is a scenic coastal upazila of Barguna known for Tengragiri mangrove forest and Shubhosondha beach.',
    isCoastal: true,
  },
  u546: {
    famousForBn: 'পটুয়াখালীর দ্বীপাঞ্চলীয় উপজেলা (২০১২ সালে প্রতিষ্ঠিত), সোনার চর ও জাহাজমারা সমুদ্রসৈকত',
    famousForEn: 'Island archipelago upazila of Patuakhali (formed 2012), home to Sonar Char wildlife forest and Jahajmara beach',
    landmarksBn: ['সোনার চর বন্যপ্রাণী অভয়ারণ্য', 'জাহাজমারা ও তুফানিয়া সমুদ্রসৈকত', 'চর মোন্তাজ'],
    landmarksEn: ['Sonar Char Mangrove Island', 'Jahajmara Beach', 'Char Montaz'],
    specialtiesBn: 'ইলিশ-কাঁকড়া, তরমুজ ও ম্যানগ্রোভ চরাঞ্চলীয় কৃষি',
    specialtiesEn: 'Estuary hilsa, crabs, coastal watermelon, and island rice',
    summaryBn: '২০১২ সালে গলাচিপা থেকে পৃথক হয়ে গঠিত রাঙ্গাবালী বহু ছোট-বড় দ্বীপ ও বঙ্গোপসাগরীয় বনাঞ্চল নিয়ে গঠিত পটুয়াখালীর সর্বদক্ষিণ উপজেলা।',
    summaryEn: 'Carved out of Galachipa in 2012, Rangabali spans fertile estuary islands and coastal mangrove beaches along the Bay of Bengal.',
    isCoastal: true,
  },
  u547: {
    famousForBn: 'ময়মনসিংহ জেলার কৃষি ও মৎস্যসমৃদ্ধ উপজেলা (২০১২ সালে ফুলপুর থেকে গঠিত)',
    famousForEn: 'Agrarian and aquaculture hub in northern Mymensingh (formed from Phulpur in 2012)',
    specialtiesBn: 'বোরো-আমন ধান, মিঠাপানির মাছ ও মৌসুমি সবজি',
    specialtiesEn: 'High-yield rice, freshwater aquaculture, and vegetables',
    summaryBn: '২০১২ সালে ফুলপুর থেকে বিভক্ত হয়ে গঠিত তারাকান্দা ময়মনসিংহ-হালুয়াঘাট সড়কপথের একটি গুরুত্বপূর্ণ কৃষি ও বাণিজ্যিক উপজেলা।',
    summaryEn: 'Formed from Phulpur in 2012, Tara Khanda serves as a key agricultural and trade corridor in northern Mymensingh.',
  },
  u548: {
    famousForBn: 'আত্রাই ও বারনই নদীবিধৌত নাটোরের উপজেলা (২০১৩ সালে প্রতিষ্ঠিত) ও হালতি বিল পর্যটন',
    famousForEn: 'Riverine & wetland upazila of Natore (formed 2013), home to scenic Halti Beel and Atrai basin',
    landmarksBn: ['হালতি বিল (পাটুল পর্যটন কেন্দ্র)', 'আত্রাই ও বারনই নদী', 'নলডাঙ্গা ঐতিহ্যবাহী বাজার'],
    landmarksEn: ['Halti Beel Wetland (Patul)', 'Atrai & Barnai Rivers'],
    specialtiesBn: 'রসুন, ধান, পান ও বিলের মিঠাপানির মাছ',
    specialtiesEn: 'Garlic cultivation, boro paddy, betel leaf, and wetland fish',
    summaryBn: '২০১৩ সালে নাটোর সদর থেকে গঠিত নলডাঙ্গা উপজেলা বর্ষাকালে বিস্তীর্ণ হালতি বিলের প্রাকৃতিক সৌন্দর্যের জন্য দেশব্যাপী পরিচিত।',
    summaryEn: 'Established from Natore Sadar in 2013, Naldanga is celebrated for scenic Halti Beel wetlands and thriving agriculture.',
  },
  u549: {
    famousForBn: 'খাগড়াছড়ির পার্বত্য উপজেলা (২০১৪ সালে প্রতিষ্ঠিত); সবুজ পাহাড়ি টিলা ও আনারস-মরিচ বাগান',
    famousForEn: 'Hill-tract upazila of Khagrachhari (established 2014) known for forested hills and fruit orchards',
    specialtiesBn: 'পাহাড়ি আনারস, কাজুবাদাম, হলুদ ও আদা',
    specialtiesEn: 'Hill pineapples, cashew nuts, turmeric, and ginger',
    summaryBn: '২০১৪ সালে রামগড়, মাটিরাঙ্গা ও মানিকছড়ির অংশ নিয়ে গঠিত গুইমারা খাগড়াছড়ি জেলার নবম পার্বত্য উপজেলা।',
    summaryEn: 'Formed in 2014 in Khagrachhari Hill District, Guimara links scenic hill-tract highways, valleys, and indigenous communities.',
    isHill: true,
  },
  u550: {
    famousForBn: 'কুশিয়ারা নদী তীরবর্তী সিলেট জেলার উপজেলা (২০১৪ সালে বালাগঞ্জ থেকে গঠিত) ও তাজপুর-গোয়ালাবাজার বাণিজ্য',
    famousForEn: 'Northeastern upazila of Sylhet along the Kushiyara River (formed from Balaganj in 2014)',
    specialtiesBn: 'হাওর ধান, প্রবাসী রেমিট্যান্স ও আঞ্চলিক বাণিজ্য (গোয়ালবাজার)',
    specialtiesEn: 'Haor rice, regional trade at Goalabazar, and vibrant Sylheti diaspora links',
    summaryBn: '২০১৪ সালে বালাগঞ্জ থেকে পৃথক হয়ে গঠিত ওসমানীনগর সিলেট জেলার ১৩তম উপজেলা হিসেবে ঢাকা-সিলেট মহাসড়কের পাশে অবস্থিত।',
    summaryEn: 'Formed from Balaganj in 2014 along the Dhaka–Sylhet Highway, Osmani Nagar is Sylhet District’s 13th upazila.',
    isHaor: true,
  },
  u551: {
    famousForBn: 'কর্ণফুলী নদীর দক্ষিণ তীরে চট্টগ্রাম শহরের বিপরীতে অবস্থিত শিল্প ও টানেল সংযোগ উপজেলা (২০১৬)',
    famousForEn: 'Industrial & port-linked upazila on the south bank of the Karnaphuli River (formed 2016)',
    landmarksBn: ['কর্ণফুলী টানেল দক্ষিণ (আনোয়ারা-কর্ণফুলী) সংযোগ', 'কর্ণফুলী নদীর দক্ষিণ তীর ও শিল্পাঞ্চল'],
    landmarksEn: ['Karnaphuli River South Bank', 'Karnaphuli Tunnel Southern Corridor'],
    specialtiesBn: 'কর্ণফুলী ইপিজেড-শিল্প, সার ও চিনি পরিশোধন এবং মৎস্য বন্দর',
    specialtiesEn: 'Heavy industry, fertilizers, riverfront shipyards, and fisheries',
    summaryBn: '২০১৬ সালে পটিয়ার অংশ নিয়ে গঠিত কর্ণফুলী উপজেলা চট্টগ্রাম মহানগরীর ঠিক বিপরীতে কর্ণফুলী নদীর দক্ষিণ তীরে অবস্থিত।',
    summaryEn: 'Carved from western Patiya in 2016, Karnaphuli anchors major industrial corridors directly across from Chattogram city.',
    isCoastal: true,
  },
  u552: {
    famousForBn: 'কুমিল্লার ঐতিহাসিক লালমাই পাহাড়বেষ্টিত উপজেলা (২০১৭ সালে গঠিত) ও মৃৎশিল্প-প্রত্নতত্ত্ব',
    famousForEn: 'Upazila of Cumilla centered along the ancient Lalmai hill ridge (established 2017)',
    landmarksBn: ['লালমাই পাহাড়ের দক্ষিণাংশ', 'চণ্ডীমুড়া মন্দির ও প্রত্নতাত্ত্বিক টিলা'],
    landmarksEn: ['Southern Lalmai Hills', 'Chandimura Hilltop Temple'],
    specialtiesBn: 'লালমাটির সবজি, কাসাভা-আনারস, মৃৎশিল্প ও ধান',
    specialtiesEn: 'Red-soil hill produce, traditional pottery, and paddy',
    summaryBn: '২০১৭ সালে কুমিল্লা সদর দক্ষিণ থেকে গঠিত লালমাই ঐতিহাসিক লালমাই পাহাড় ও ঢাকা-চট্টগ্রাম রেল-সড়ক করিডোরে অবস্থিত।',
    summaryEn: 'Formed in 2017 along the scenic Lalmai Hill ridge, Lalmai connects southern Cumilla’s heritage sites and agricultural valleys.',
  },
  u553: {
    famousForBn: 'খোয়াই নদীর তীরে হবিগঞ্জ জেলার রেল-শিল্প ও যোগাযোগ কেন্দ্র (২০১৭ সালে গঠিত নবম উপজেলা)',
    famousForEn: 'Railway junction & industrial hub of Habiganj along the Khowai River (formed 2017)',
    landmarksBn: ['ঐতিহাসিক শায়েস্তাগঞ্জ রেলওয়ে জংশন', 'খোয়াই নদী ও ঢাকা-সিলেট মহাসড়ক সংযোগ'],
    landmarksEn: ['Historic Shayestaganj Railway Junction', 'Khowai Riverfront'],
    specialtiesBn: 'শিল্প কারখানা, রেল-সড়ক লজিস্টিকস ও হবিগঞ্জের বাণিজ্য',
    specialtiesEn: 'Agro-industrial complexes, railway logistics, and regional commerce',
    summaryBn: '২০১৭ সালে হবিগঞ্জ সদর থেকে গঠিত শায়েস্তাগঞ্জ ঢাকা-সিলেট মহাসড়ক ও রেলপথের অন্যতম ব্যস্ত সংযোগস্থল।',
    summaryEn: 'Created in 2017 from Habiganj Sadar, Shayestaganj is one of Sylhet Division’s busiest railway and highway junctions.',
  },
  u554: {
    famousForBn: 'মাদারীপুর জেলার সর্বকনিষ্ঠ উপজেলা (২০২১ সালে কালকিনি থেকে গঠিত)',
    famousForEn: 'Upazila of western Madaripur District (established from Kalkini in 2021)',
    specialtiesBn: 'ধান, পাট, খেজুরের গুড় ও মিঠাপানির মাছ',
    specialtiesEn: 'Rice, jute, date-palm molasses, and freshwater fish',
    summaryBn: '২০২১ সালে কালকিনি থেকে পৃথক হয়ে বাংলাদেশের ৪৯৩তম উপজেলা হিসেবে ডাসার গঠিত হয়।',
    summaryEn: 'Carved out of western Kalkini in 2021, Dasar is an agricultural upazila along Madaripur’s western wetland plains.',
  },
  u555: {
    famousForBn: 'কক্সবাজারের উত্তরাংশে অবস্থিত উপজেলা (২০২১ সালে কক্সবাজার সদর থেকে গঠিত); রাবার বাগান ও নাফ-মহেশখালী সংযোগ',
    famousForEn: 'Upazila in central-north Cox’s Bazar (established 2021) featuring lush foothills and coastal marshes',
    landmarksBn: ['ঈদগাঁও রাবার ও বনভূমি', 'ইসলামাবাদ ও ঈদগাঁও বাজার'],
    landmarksEn: ['Eidgaon Forest & Rubber Estates', 'Eidgaon Central Market'],
    specialtiesBn: 'পান, প্রাকৃতিক লবণ, শুঁটকি ও বনজ ফল',
    specialtiesEn: 'Sea salt, betel leaf, coastal fish, and upland forest produce',
    summaryBn: '২০২১ সালে কক্সবাজার সদর থেকে গঠিত ঈদগাঁও কক্সবাজার জেলার নবম উপজেলা হিসেবে পাহাড় ও উপকূলীয় সমতলের মাঝে অবস্থিত।',
    summaryEn: 'Formed from northern Cox’s Bazar Sadar in 2021, Eidgaon sits along Highway N1 between green foothills and the coastal plain.',
    isCoastal: true,
    isHill: true,
  },
  u556: {
    famousForBn: 'টাঙ্গুয়ার হাওরের পশ্চিম-উত্তর অংশ ও সুনামগঞ্জের সীমান্তবর্তী হাওর উপজেলা (২০২১ সালে ধর্মপাশা থেকে গঠিত)',
    famousForEn: 'Borderland haor upazila of northwestern Sunamganj adjacent to Tanguar Haor (formed 2021)',
    landmarksBn: ['টাঙ্গুয়ার হাওর পশ্চিম অংশ', 'বংশীকুণ্ডা ও মেঘালয় পাহাড়ের দৃশ্য'],
    landmarksEn: ['Western Tanguar Haor Wetlands', 'Bongshikunda Border Vistas'],
    specialtiesBn: 'বোরো ধান, হাওরের মিঠাপানির মাছ ও সীমান্ত কয়লা-পাথর বাণিজ্য',
    specialtiesEn: 'Boro rice, native haor fish, and borderland trade',
    summaryBn: '২০২১ সালে ধর্মপাশা থেকে বিভক্ত হয়ে বাংলাদেশের ৪৯৫তম উপজেলা হিসেবে মধ্যনগর গঠিত হয়, যা মেঘালয় সীমান্ত ও টাঙ্গুয়ার হাওরের নিকটবর্তী।',
    summaryEn: 'Created from northern Dharampasha in 2021, Madhyanagar borders Meghalaya hills and shares the western expanse of Tanguar Haor.',
    isHaor: true,
  },
  u557: {
    famousForBn: 'বগুড়ার পূর্বাঞ্চলীয় কৃষি ও আলু বাণিজ্য কেন্দ্র (২০২৬ সালে শিবগঞ্জ থেকে অনুমোদিত নতুন উপজেলা)',
    famousForEn: 'Agrarian and commercial hub in northern Bogura (newly established from eastern Shibganj in 2026)',
    specialtiesBn: 'আলু, কলা, আমন-বোরো ধান ও সবজি বিপণন',
    specialtiesEn: 'Potatoes, bananas, high-yield rice, and vegetable wholesale markets',
    summaryBn: '২০২৬ সালে শিবগঞ্জ উপজেলার পূর্বাঞ্চলীয় ইউনিয়নসমূহ নিয়ে বগুড়ার ১৩তম উপজেলা হিসেবে মোকামতলা গঠিত হয়।',
    summaryEn: 'Carved from eastern Shibganj in 2026, Mokamtola serves as Bogura District’s 13th upazila and a major potato-trading corridor.',
  },
  u558: {
    famousForBn: 'মাতামুহুরী নদীবিধৌত কক্সবাজারের উপকূলীয় উপজেলা (২০২৬ সালে চকরিয়া থেকে অনুমোদিত)',
    famousForEn: 'Coastal delta upazila along the Matamuhuri River in Cox’s Bazar (established from Chakaria in 2026)',
    specialtiesBn: 'চিংড়ি ঘের, সামুদ্রিক লবণ চাষ ও মাতামুহুরী অববাহিকার ধান-সবজি',
    specialtiesEn: 'Coastal salt pans, shrimp aquaculture, and Matamuhuri delta farming',
    summaryBn: '২০২৬ সালে চকরিয়া উপজেলার দক্ষিণ-পশ্চিমাংশের ৭টি ইউনিয়ন নিয়ে মাতামুহুরী নদীর নামে কক্সবাজারের ১০ম উপজেলা গঠিত হয়।',
    summaryEn: 'Formed from seven coastal unions of Chakaria in 2026, Matamuhuri sits along the tidal delta facing Maheshkhali Channel.',
    isCoastal: true,
  },
  u559: {
    famousForBn: 'ঠাকুরগাঁও জেলার উত্তরাঞ্চলীয় কৃষি ও সীমান্ত সংলগ্ন নতুন উপজেলা (২০২৬ সালে ঠাকুরগাঁও সদর থেকে গঠিত)',
    famousForEn: 'Northern agrarian upazila of Thakurgaon District (formed from Thakurgaon Sadar in 2026)',
    specialtiesBn: 'গোল আলু, গম, ভুট্টা, ধান ও লিচু-আম',
    specialtiesEn: 'Potatoes, wheat, maize, rice, and northern orchards',
    summaryBn: '২০২৬ সালে ঠাকুরগাঁও সদরের উত্তরাংশ নিয়ে গঠিত রুহিয়া ঠাকুরগাঁও জেলার অন্যতম নবীন উপজেলা।',
    summaryEn: 'Established from northern Thakurgaon Sadar in 2026, Ruhia is a productive grain and potato farming belt in the far north.',
  },
  u560: {
    famousForBn: 'ঠাকুরগাঁওয়ের পূর্বাঞ্চলীয় কৃষি ও বাণিজ্য কেন্দ্র (২০২৬ সালে ঠাকুরগাঁও সদর থেকে অনুমোদিত)',
    famousForEn: 'Eastern agrarian upazila of Thakurgaon District (established from Thakurgaon Sadar in 2026)',
    specialtiesBn: 'ধান, আলু, ভুট্টা ও মৌসুমি ফলমূল',
    specialtiesEn: 'Paddy, winter potatoes, maize, and seasonal fruits',
    summaryBn: '২০২৬ সালে ঠাকুরগাঁও সদরের পূর্বাংশ নিয়ে গঠিত ভুল্লী উপজেলা খাদ্যশস্য ও শাকসবজি উৎপাদনে সমৃদ্ধ।',
    summaryEn: 'Carved from eastern Thakurgaon Sadar in 2026, Bhully anchors vibrant cereal and vegetable farming in Rangpur Division.',
  },
  u561: {
    famousForBn: 'লক্ষ্মীপুর জেলার পূর্বাঞ্চলীয় শিক্ষা, বাণিজ্য ও প্রবাসী অধ্যুষিত উপজেলা (২০২৬ সালে লক্ষ্মীপুর সদর থেকে গঠিত)',
    famousForEn: 'Commercial and populous upazila of eastern Lakshmipur (formed from Lakshmipur Sadar in 2026)',
    specialtiesBn: 'সুপারি, নারিকেল, ধান ও বৃহৎ চন্দ্রগঞ্জ বাজার বাণিজ্য',
    specialtiesEn: 'Betel nut, coconut, rice, and bustling Chandraganj commercial trade',
    summaryBn: '২০২৬ সালে লক্ষ্মীপুর সদরের পূর্বাঞ্চলীয় ৯টি ইউনিয়ন নিয়ে গঠিত চন্দ্রগঞ্জ দেশের ৫০০তম উপজেলা হিসেবে পরিচিত।',
    summaryEn: 'Formed from nine eastern unions of Lakshmipur Sadar in 2026, Chandraganj marks a major milestone as Bangladesh’s 500th upazila.',
  },
  u562: {
    famousForBn: 'ফটিকছড়ির উত্তরাঞ্চলীয় পাহাড়, চা বাগান ও হালদা নদীর উৎসমুখবেষ্টিত উপজেলা (২০২৬)',
    famousForEn: 'Northern hill & tea-garden upazila of Chattogram carved from northern Fatikchhari (2026)',
    specialtiesBn: 'চা বাগান, রাবার চাষ, হালদা অববাহিকা ও পাহাড়ি ফল',
    specialtiesEn: 'Tea estates, rubber plantations, Halda headwaters, and orchard produce',
    summaryBn: '২০২৬ সালে ফটিকছড়ির উত্তরাঞ্চল (সাবেক ভূজপুর থানা এলাকা) নিয়ে গঠিত ফটিকছড়ি উত্তর চট্টগ্রামের সবুজ চা ও রাবার বাগানের অঞ্চল।',
    summaryEn: 'Formed from northern Fatikchhari (erstwhile Bhujpur area) in 2026, encompassing lush tea gardens and foothills along the Halda.',
    isHill: true,
  },
  u563: {
    famousForBn: 'পুরাতন ব্রহ্মপুত্র ও শীতলক্ষ্যার সংযোগস্থলের কাছে ময়মনসিংহের দক্ষিণাঞ্চলীয় উপজেলা (২০২৬)',
    famousForEn: 'Southern upazila of Mymensingh formed from southern Gafargaon / Pagla area (2026)',
    specialtiesBn: 'ধান, পাট, সবজি ও ব্রহ্মপুত্র চরাঞ্চলীয় কৃষি',
    specialtiesEn: 'Rice, jute, winter vegetables, and fertile riverine farming',
    summaryBn: '২০২৬ সালে গফরগাঁওয়ের দক্ষিণাংশ (সাবেক পাগলা এলাকা) নিয়ে গঠিত দক্ষিণ গফরগাঁও ময়মনসিংহ জেলার ১৪তম উপজেলা।',
    summaryEn: 'Established from southern Gafargaon in 2026, Dakshin Gafargaon becomes Mymensingh District’s 14th upazila bordering Gazipur.',
  },
  u564: {
    famousForBn: 'কুমিল্লার উত্তরাংশে মুরাদনগর থেকে বিভক্ত হয়ে গঠিত বাংলাদেশের ৫০৩তম ও সর্বশেষ গেজেটেড উপজেলা (২০২৬)',
    famousForEn: 'Northern Cumilla upazila carved out of Muradnagar (erstwhile Bangrabazar area) in 2026',
    specialtiesBn: 'প্রাকৃতিক গ্যাসক্ষেত্র সংযোগ, ধান, সবজি ও স্থানীয় বাণিজ্য',
    specialtiesEn: 'Natural gas basin proximity, paddy, vegetables, and rural trade',
    summaryBn: '২০২৬ সালে মুরাদনগরের উত্তরাংশ (বাঙ্গরাবাজার এলাকা) নিয়ে কুমিল্লা জেলার ১৮তম ও বাংলাদেশের ৫০৩তম উপজেলা হিসেবে বাঙ্গরা গঠিত হয়।',
    summaryEn: 'Carved from northern Muradnagar in 2026, Bangra becomes Cumilla District’s 18th upazila as part of the 503-upazila milestone.',
  },
};

const COASTAL_DISTRICTS = new Set(['34', '35', '36', '37', '38', '39', '43', '45', '46', '49', '55', '59', '64']);
const HAOR_UPAZILAS = new Set([
  'u73', 'u74', 'u77', 'u78', 'u82', 'u83', 'u85', // Kishoreganj
  'u129', 'u131', 'u132', 'u133', // Netrokona
  'u344', 'u345', // Brahmanbaria
  'u442', 'u444', 'u447', 'u449', // Habiganj
  'u450', 'u451', 'u454', 'u455', // Moulvibazar
  'u457', 'u458', 'u459', 'u460', 'u461', 'u462', 'u463', 'u464', 'u465', 'u466', 'u467', 'u556', // Sunamganj
  'u468', 'u469', 'u470', 'u471', 'u473', 'u474', 'u475', 'u550', // Sylhet
]);
const COASTAL_UPAZILAS = new Set([
  'u292', 'u294', 'u295', 'u296', 'u297', 'u545', // Barguna
  'u307', 'u308', 'u309', 'u310', 'u311', 'u312', 'u313', // Bhola
  'u318', 'u321', 'u322', 'u323', 'u324', 'u546', // Patuakhali
  'u327', 'u330', // Pirojpur coastal edge
  'u354', 'u356', 'u369', 'u376', 'u378', 'u551', // Chattogram coast
  'u396', 'u397', 'u398', 'u399', 'u400', 'u401', 'u402', 'u555', 'u558', // Cox's Bazar
  'u409', // Feni Sonagazi
  'u418', 'u421', // Lakshmipur Kamalnagar, Ramgati
  'u426', 'u428', 'u431', // Noakhali Hatiya, Companiganj, Subarnachar
  'u485', 'u486', 'u488', // Bagerhat Mongla, Morrelganj, Sarankhola
  'u509', 'u516', // Khulna Dacope, Koyra
  'u538', 'u542', 'u543', // Satkhira Assasuni, Kaliganj, Shyamnagar
]);
const HILL_DISTRICTS = new Set(['40', '47', '50']);
const BARIND_DISTRICTS = new Set(['18', '19', '20', '21', '22', '24', '26', '27', '33']);

function cleanGeoName(raw: string): string {
  return raw
    .replace(/[āĀ]/g, 'a')
    .replace(/[īĪ]/g, 'i')
    .replace(/[ūŪ]/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hasCuratedUpazilaDetail(id: string): boolean {
  return Boolean(CURATED_UPAZILAS[id]);
}

export function getRelativeOffsetLabel(u: GeoUpazila, d: GeoDistrict): { bn: string; en: string } {
  const w = Math.max(10, d.bbox[2] - d.bbox[0]);
  const h = Math.max(10, d.bbox[3] - d.bbox[1]);
  const dx = (u.cx - d.cx) / w;
  const dy = (u.cy - d.cy) / h;

  const ns = dy < -0.14 ? 'north' : dy > 0.14 ? 'south' : '';
  const ew = dx < -0.14 ? 'west' : dx > 0.14 ? 'east' : '';

  if (ns === 'north' && ew === 'east') return { bn: 'জেলার উত্তর-পূর্ব অংশ', en: 'Northeastern part of district' };
  if (ns === 'north' && ew === 'west') return { bn: 'জেলার উত্তর-পশ্চিম অংশ', en: 'Northwestern part of district' };
  if (ns === 'south' && ew === 'east') return { bn: 'জেলার দক্ষিণ-পূর্ব অংশ', en: 'Southeastern part of district' };
  if (ns === 'south' && ew === 'west') return { bn: 'জেলার দক্ষিণ-পশ্চিম অংশ', en: 'Southwestern part of district' };
  if (ns === 'north') return { bn: 'জেলার উত্তর অংশ', en: 'Northern part of district' };
  if (ns === 'south') return { bn: 'জেলার দক্ষিণ অংশ', en: 'Southern part of district' };
  if (ew === 'east') return { bn: 'জেলার পূর্ব অংশ', en: 'Eastern part of district' };
  if (ew === 'west') return { bn: 'জেলার পশ্চিম অংশ', en: 'Western part of district' };
  return { bn: 'জেলার মধ্যভাগ', en: 'Central part of district' };
}

export interface UpazilaDetailOptions {
  districtUpazilas?: GeoUpazila[];
  crossDistrictNamesBn?: string[];
  crossDistrictNamesEn?: string[];
}

export function getUpazilaDetail(
  upazila: GeoUpazila,
  parentDistrict: GeoDistrict,
  parentDivision: GeoDivision,
  riverNamesBn: string[],
  riverNamesEn: string[],
  options: UpazilaDetailOptions = {}
): UpazilaDetail {
  const distDetail = DISTRICT_DETAILS[parentDistrict.id];
  const divMeta = DIVISION_META[parentDivision.id];
  const curated = CURATED_UPAZILAS[upazila.id];
  const facts = UPAZILA_SOURCED_FACTS[upazila.id];

  const relPos = getRelativeOffsetLabel(upazila, parentDistrict);
  const directionLabelBn = `${distDetail?.directionLabelBn || divMeta?.directionBn || ''} · ${relPos.bn}`;
  const directionLabelEn = `${distDetail?.directionLabelEn || divMeta?.directionEn || ''} · ${relPos.en}`;

  const lowerName = upazila.name.toLowerCase();
  const isSadar = lowerName.includes('sadar') || lowerName === 'kotwali';
  const isUrbanThana = false;
  const isHill = curated?.isHill ?? (HILL_DISTRICTS.has(parentDistrict.id) || Boolean(facts?.hl?.length));
  const isHaor = curated?.isHaor ?? (HAOR_UPAZILAS.has(upazila.id) || (facts?.wt?.some((w) => /haor|hāor/i.test(w)) ?? false));
  const isCoastal =
    curated?.isCoastal ??
    (COASTAL_UPAZILAS.has(upazila.id) ||
      (COASTAL_DISTRICTS.has(parentDistrict.id) &&
        (lowerName.includes('char') ||
          lowerName.includes('dwip') ||
          lowerName.includes('hatiya') ||
          lowerName.includes('sandwip') ||
          lowerName.includes('kutubdia') ||
          lowerName.includes('monpura') ||
          lowerName.includes('patharghata') ||
          lowerName.includes('taltali') ||
          lowerName.includes('mongla') ||
          lowerName.includes('shyamnagar') ||
          lowerName.includes('kalapara') ||
          lowerName.includes('teknaf') ||
          lowerName.includes('maheshkhali') ||
          lowerName.includes('ukhiya') ||
          lowerName.includes('ramu') ||
          lowerName.includes('banskhali') ||
          lowerName.includes('anwara') ||
          lowerName.includes('mirsharai') ||
          lowerName.includes('subarnachar'))));
  const isBarind = BARIND_DISTRICTS.has(parentDistrict.id);

  // Deterministic index for phrasing variety
  const uIdx = parseInt(upazila.id.replace(/\D/g, ''), 10) || 1;

  const riversPhraseBn =
    riverNamesBn.length > 0
      ? `${riverNamesBn.join(' ও ')} নদীর অববাহিকা`
      : facts?.st?.length
      ? `${cleanGeoName(facts.st[0])} অববাহিকা`
      : `${parentDistrict.bnName} জেলার সমৃদ্ধ অববাহিকা`;
  const riversPhraseEn =
    riverNamesEn.length > 0
      ? `${riverNamesEn.join(' and ')} river basin`
      : facts?.st?.length
      ? `${cleanGeoName(facts.st[0])} basin`
      : `fertile plains of ${parentDistrict.name}`;

  const prBn = facts?.pr?.map((p) => p.bn).filter(Boolean) || [];
  const prEn = facts?.pr?.map((p) => p.n).filter(Boolean) || [];
  const unionHighlightBn =
    facts?.un?.filter((u) => u[1]).slice(0, 3).map((u) => u[1]) || [];
  const unionHighlightEn =
    facts?.un?.slice(0, 3).map((u) => u[0]) || [];

  const featureTagsBn: string[] = [];
  const featureTagsEn: string[] = [];
  if (facts?.rf?.length) {
    featureTagsBn.push(`${cleanGeoName(facts.rf[0])} সংরক্ষিত বনাঞ্চল`);
    featureTagsEn.push(cleanGeoName(facts.rf[0]));
  }
  if (facts?.wt?.length) {
    featureTagsBn.push(`${cleanGeoName(facts.wt[0])} জলাভূমি`);
    featureTagsEn.push(cleanGeoName(facts.wt[0]));
  }
  if (facts?.hl?.length) {
    featureTagsBn.push(`${cleanGeoName(facts.hl[0])} পাহাড়/টিলা`);
    featureTagsEn.push(cleanGeoName(facts.hl[0]));
  }
  if (facts?.rs?.length) {
    featureTagsBn.push(`${cleanGeoName(facts.rs[0])} রেলওয়ে সংযোগ`);
    featureTagsEn.push(`${cleanGeoName(facts.rs[0])} rail link`);
  }
  if (prBn.length > 0) {
    featureTagsBn.push(`${prBn[0]} পৌরসভা`);
    featureTagsEn.push(`${prEn[0]} Municipality`);
  }

  const defaultFamousBn = isSadar
    ? `${parentDistrict.bnName} জেলার প্রশাসনিক ও বাণিজ্যিক কেন্দ্র; ${
        riverNamesBn.length > 0 ? `${riverNamesBn.join(' ও ')} নদী এবং ` : ''
      }${distDetail?.famousForBn || ''}`
    : isHill
    ? `${parentDistrict.bnName} পার্বত্য অঞ্চলের সবুজ পাহাড়${
        featureTagsBn.length > 0 ? ` (${featureTagsBn[0]})` : ''
      }, ঝিরি ও পাহাড়ি জনগোষ্ঠীর সমৃদ্ধ সংস্কৃতি`
    : isHaor
    ? `বিস্তীর্ণ হাওর-বিল${
        facts?.wt?.length ? ` (${cleanGeoName(facts.wt[0])})` : ''
      }, বোরো ধান এবং ${riversPhraseBn}-নির্ভর মৎস্য সম্পদ`
    : isCoastal
    ? `উপকূলীয় জোয়ার-ভাটা ও ম্যানগ্রোভ বলয়, ${riversPhraseBn} এবং সামুদ্রিক-মৎস্য অর্থনীতি`
    : isBarind
    ? `বরেন্দ্র অঞ্চলের উর্বর কৃষি${
        featureTagsBn.length > 0 ? `, ${featureTagsBn.slice(0, 2).join(' ও ')}` : ''
      } এবং ${riversPhraseBn}`
    : featureTagsBn.length > 0
    ? `${featureTagsBn.slice(0, 2).join(', ')}, ${riversPhraseBn} এবং ${parentDistrict.bnName} জেলার ঐতিহ্যবাহী কৃষি-বাণিজ্য`
    : `${riversPhraseBn}, ${
        unionHighlightBn.length > 0 ? `${unionHighlightBn.slice(0, 2).join('-')} অঞ্চলের কৃষি ও ` : ''
      }${parentDistrict.bnName} জেলার আঞ্চলিক বাণিজ্য`;

  const defaultFamousEn = isSadar
    ? `Administrative headquarters and civic heart of ${parentDistrict.name} District; ${distDetail?.famousForEn || ''}`
    : isHill
    ? `Scenic hill upazila of ${parentDistrict.name}${
        featureTagsEn.length > 0 ? ` featuring ${featureTagsEn[0]}` : ''
      }, forested ridges, and indigenous heritage`
    : isHaor
    ? `Seasonal haor wetland basin${
        facts?.wt?.length ? ` (${cleanGeoName(facts.wt[0])})` : ''
      } known for winter boro rice and freshwater fisheries`
    : isCoastal
    ? `Coastal delta upazila along the ${riversPhraseEn}, shaped by tidal waterways and aquaculture`
    : isBarind
    ? `Productive Barind agricultural upazila in ${parentDistrict.name}${
        featureTagsEn.length > 0 ? ` anchored by ${featureTagsEn[0]}` : ''
      }`
    : featureTagsEn.length > 0
    ? `${featureTagsEn.slice(0, 2).join(', ')}, the ${riversPhraseEn}, and rural markets of ${parentDistrict.name}`
    : `Agrarian heartland of ${parentDistrict.name} along the ${riversPhraseEn}${
        unionHighlightEn.length > 0 ? ` encompassing ${unionHighlightEn.slice(0, 2).join(' & ')}` : ''
      }`;

  // Build unique, sourced landmarks without generic boilerplate clones
  const distLandmarksBn = distDetail?.landmarksBn.slice(0, 2) || [];
  const distLandmarksEn = distDetail?.landmarksEn.slice(0, 2) || [];

  const sourcedLandmarksBn: string[] = [];
  const sourcedLandmarksEn: string[] = [];

  const pushLm = (bn: string, en: string) => {
    if (!sourcedLandmarksBn.includes(bn)) sourcedLandmarksBn.push(bn);
    if (!sourcedLandmarksEn.includes(en)) sourcedLandmarksEn.push(en);
  };

  if (isSadar) {
    pushLm(`${parentDistrict.bnName} কেন্দ্রীয় প্রশাসনিক ও নাগরিক বলয়`, `${parentDistrict.name} Civic & Administrative Center`);
    for (let i = 0; i < distLandmarksBn.length; i++) {
      pushLm(distLandmarksBn[i], distLandmarksEn[i] || distLandmarksBn[i]);
    }
  }

  for (const rf of (facts?.rf || []).slice(0, 2)) {
    const c = cleanGeoName(rf);
    pushLm(`${c} (সংরক্ষিত বনাঞ্চল)`, c);
  }
  for (const hl of (facts?.hl || []).slice(0, 2)) {
    const c = cleanGeoName(hl);
    pushLm(`${c} (পাহাড়ি টিলা ও প্রকৃতি)`, `${c} (Hill Ridge)`);
  }
  for (const isName of (facts?.is || []).slice(0, 2)) {
    const c = cleanGeoName(isName);
    pushLm(`${c} (নদী-চরাঞ্চল ও দ্বীপ)`, `${c} (Char / River Island)`);
  }
  for (const wt of (facts?.wt || []).slice(0, 2)) {
    const c = cleanGeoName(wt);
    pushLm(`${c} (জলাভূমি ও বিল-হাওর)`, `${c} Wetland`);
  }
  if (riverNamesBn.length > 0) {
    pushLm(
      `${riverNamesBn[0]} নদীর তীর ও অববাহিকা`,
      `${riverNamesEn[0]} Riverfront & Basin`
    );
  } else if (facts?.st?.length) {
    const s = cleanGeoName(facts.st[0]);
    pushLm(`${s} অববাহিকা`, `${s} Waterway`);
  }
  for (const mk of (facts?.mk || []).slice(0, 2)) {
    const c = cleanGeoName(mk);
    pushLm(`${c} (ঐতিহ্যবাহী হাট ও জনপদ)`, `${c} Historic Market`);
  }
  for (const rs of (facts?.rs || []).slice(0, 1)) {
    const c = cleanGeoName(rs);
    pushLm(`${c} রেলওয়ে স্টেশন`, `${c} Railway Station`);
  }
  if (facts?.pr?.length) {
    const p = facts.pr[0];
    pushLm(`${p.bn} পৌরসভা শহর`, `${p.n} Paurashava Town`);
  }
  if (facts?.col?.length && sourcedLandmarksBn.length < 3) {
    const c = cleanGeoName(facts.col[0]);
    pushLm(`${c} প্রাঙ্গণ`, c);
  }
  if (sourcedLandmarksBn.length < 3 && unionHighlightBn.length > 0) {
    const u0 = unionHighlightBn[0];
    const u0En = unionHighlightEn[0] || u0;
    pushLm(`${u0} ঐতিহ্যবাহী জনপদ ও ঘাট`, `${u0En} Heritage Union & Bazaar`);
  }
  if (sourcedLandmarksBn.length < 2) {
    pushLm(`${upazila.bnName} উপজেলা পরিষদ ও কেন্দ্রীয় চত্বর`, `${upazila.name} Upazila Civic Square`);
    if (unionHighlightBn.length > 1) {
      pushLm(`${unionHighlightBn[1]} গ্রামীণ হাট ও উদ্যান`, `${unionHighlightEn[1]} Rural Market & Fields`);
    }
  }

  const defaultLandmarksBn = sourcedLandmarksBn.slice(0, 4);
  const defaultLandmarksEn = sourcedLandmarksEn.slice(0, 4);

  // Varied Specialties
  const baseCropPoolsBn = isHaor
    ? [
        'বোরো ধান, হাওরের মিঠাপানির মাছ (রুই, কাতলা, বোয়াল), শুঁটকি ও হাঁস পালন',
        'একফসলি বোরো ধান, দেশি প্রজাতির হাওর মাছ, জলজ উদ্ভিদ ও খামারি হাঁস',
      ]
    : isHill
    ? [
        'পাহাড়ি আনারস, কাজুবাদাম, আম-কলা, আদা-হলুদ এবং বাঁশ ও বেতের হস্তশিল্প',
        'জুম ফসল, কমলা-মাল্টা, তেজপাতা-মসলা ও পাহাড়ি তাঁতবস্ত্র',
      ]
    : isCoastal
    ? [
        'ইলিশ ও চিংড়ি চাষ, নারিকেল-সুপারি, লবণ সহিষ্ণু ধান ও উপকূলীয় সবজি',
        'বাগদা-গলদা চিংড়ি, সামুদ্রিক মাছ ও শুঁটকি, সুপারি ও চরাঞ্চলের তরমুজ',
      ]
    : isBarind
    ? [
        'উচ্চফলনশীল আমন-বোরো ধান, আম-লিচু, আলু, ভুট্টা ও মসলা জাতীয় ফসল',
        'বরেন্দ্র অঞ্চলের সুগন্ধি ধান, গোল আলু, ভুট্টা, আমবাগান ও সরিষা',
      ]
    : [
        'আমন ও বোরো ধান, সোনালি আঁশ পাট, শীতকালীন সবজি এবং মিঠাপানির মাছ',
        'উচ্চফলনশীল ধান, সরিষা, পেঁয়াজ-মরিচ, মৌসুমি ফল ও গ্রামীণ মৎস্য চাষ',
        'ধান, পাট, গম-ভুট্টা, দুগ্ধজাত পণ্য ও ঐতিহ্যবাহী হাট-বাজার বাণিজ্য',
      ];
  const baseCropPoolsEn = isHaor
    ? [
        'Winter boro rice, native haor freshwater fish, dried fish, and duck farming',
        'Haor-basin boro paddy, riverine fish, and seasonal wetland aquaculture',
      ]
    : isHill
    ? [
        'Hill pineapples, cashew nuts, bananas, ginger-turmeric, and bamboo crafts',
        'Upland orchards, citrus, spices, and traditional backstrap-loom textiles',
      ]
    : isCoastal
    ? [
        'Hilsa & shrimp aquaculture, coconut, betel nut, and coastal paddy',
        'Estuary shrimp, marine fisheries, dried fish, and watermelon farming',
      ]
    : isBarind
    ? [
        'High-yield rice, mangoes, winter potatoes, maize, and spices',
        'Barind rice, potatoes, maize, orchard fruits, and mustard oilseeds',
      ]
    : [
        'Aman & boro rice, golden jute, winter vegetables, and freshwater aquaculture',
        'Paddy, mustard, onions, red chilies, seasonal fruits, and pond fisheries',
        'Paddy, jute, maize, dairy farming, and vibrant agricultural market trade',
      ];

  const distSpecSliceBn =
    distDetail?.specialtiesBn && isSadar
      ? `${distDetail.specialtiesBn}`
      : baseCropPoolsBn[uIdx % baseCropPoolsBn.length];
  const distSpecSliceEn =
    distDetail?.specialtiesEn && isSadar
      ? `${distDetail.specialtiesEn}`
      : baseCropPoolsEn[uIdx % baseCropPoolsEn.length];

  const areaBn = toBnDigits(upazila.areaKm2.toLocaleString('en-US'));
  const pop = facts?.pop22 || upazila.population || 0;
  const popBn = toBnDigits(pop.toLocaleString('en-US'));
  const popEn = pop.toLocaleString('en-US');
  const density = upazila.areaKm2 > 0 ? Math.round(pop / upazila.areaKm2) : 0;
  const densityBn = toBnDigits(density.toLocaleString('en-US'));
  const unitBn = 'উপজেলা';
  const unitEn = 'upazila';

  const ucBn = facts ? toBnDigits(String(facts.uc)) : '';
  const vcBn = facts ? toBnDigits(facts.vc.toLocaleString('en-US')) : '';
  const edBn = facts?.ed ? toBnDigits(facts.ed.toLocaleString('en-US')) : '';
  const hfBn = facts?.hf ? toBnDigits(facts.hf.toLocaleString('en-US')) : '';

  const historyVariantsBn = [
    `${parentDistrict.bnName} জেলার ${relPos.bn}ে ${areaBn} বর্গকিমি জুড়ে বিস্তৃত ${upazila.bnName} ${
      facts ? `${ucBn}টি ইউনিয়ন ও ${vcBn}টি গ্রাম নিয়ে গঠিত। ` : ''
    }${
      prBn.length > 0 ? `কেন্দ্রস্থলে ${prBn.join(' ও ')} পৌরসভা নাগরিক সেবা প্রদান করে; ` : ''
    }কৃষি, মৎস্য ও ${riverNamesBn.length > 0 ? `${riverNamesBn[0]} নদীকেন্দ্রিক` : 'স্থানীয় হাট-বাজার'} অর্থনীতি জনজীবনের প্রধান ভিত্তি।`,
    `${areaBn} বর্গকিমি আয়তনের ${upazila.bnName} উপজেলা ${parentDistrict.bnName} জেলার অন্যতম কর্মচঞ্চল জনপদ${
      facts ? ` (${ucBn}টি ইউনিয়ন, ${vcBn}টি গ্রাম)` : ''
    }। ${
      facts?.ed ? `এখানে ${edBn}টি শিক্ষাপ্রতিষ্ঠান ও ` : ''
    }${
      facts?.hf ? `${hfBn}টি স্বাস্থ্যসেবা কেন্দ্র রয়েছে; ` : ''
    }${riverNamesBn.length > 0 ? `${riverNamesBn.join(' ও ')} নদীর পলিমাটি` : 'উর্বর সমতল ভূমি'} কৃষিজ উৎপাদনে সমৃদ্ধ।`,
  ];

  const historyVariantsEn = [
    `Covering ${upazila.areaKm2.toLocaleString()} km² in the ${relPos.en.toLowerCase()} of ${parentDistrict.name}${
      facts ? ` across ${facts.uc} unions and ${facts.vc.toLocaleString()} villages` : ''
    }, ${upazila.name} sustains farming, fisheries, and ${riverNamesEn.length > 0 ? `${riverNamesEn[0]}-side` : 'rural market'} commerce.`,
    `Spanning ${upazila.areaKm2.toLocaleString()} km²${
      prEn.length > 0 ? ` anchored by ${prEn.join(' & ')} Paurashava` : ''
    }, ${upazila.name} comprises ${facts ? `${facts.uc} unions` : 'several unions'} with ${
      facts?.ed ? `${facts.ed} educational institutions and ` : ''
    }${riverNamesEn.length > 0 ? `fertile ${riverNamesEn[0]} floodplains` : 'productive rural economies'}.`,
  ];

  const defaultHistoryBn = historyVariantsBn[uIdx % historyVariantsBn.length];
  const defaultHistoryEn = historyVariantsEn[uIdx % historyVariantsEn.length];

  const postCodeTextBn = facts?.po?.[0]
    ? ` (পোস্ট কোড: ${toBnDigits(facts.po[0].c)})`
    : '';
  const postCodeTextEn = facts?.po?.[0] ? ` (Postal Code: ${facts.po[0].c})` : '';

  const defaultConnectivityBn = `${
    facts?.rs?.length ? `${cleanGeoName(facts.rs[0])} রেলওয়ে স্টেশন, ` : ''
  }${parentDistrict.bnName} জেলা সদর সংযোগকারী আঞ্চলিক সড়ক${
    riverNamesBn.length > 0 ? ` এবং ${riverNamesBn.join(', ')} নদীপথ` : ''
  }${postCodeTextBn}`;

  const defaultConnectivityEn = `${
    facts?.rs?.length ? `${cleanGeoName(facts.rs[0])} railway access, ` : ''
  }Regional roads linking ${parentDistrict.name} headquarters${
    riverNamesEn.length > 0 ? ` and ${riverNamesEn.join(', ')} waterways` : ''
  }${postCodeTextEn}`;

  const defaultSummaryBn = `${parentDivision.bnName} বিভাগের ${parentDistrict.bnName} জেলার ${relPos.bn}ে অবস্থিত ${upazila.bnName} উপজেলা (${areaBn} কিমি², জনসংখ্যা ~${popBn})${
    facts ? ` ${ucBn}টি ইউনিয়ন ও ${vcBn}টি গ্রাম নিয়ে গঠিত` : ''
  }${
    riverNamesBn.length > 0 ? `; ${riverNamesBn.join(' ও ')} নদীর প্রবাহ এখানকার ভৌগোলিক বৈশিষ্ট্য` : ''
  }।`;

  const defaultSummaryEn = `Located in the ${relPos.en.toLowerCase()} of ${parentDistrict.name} District (${parentDivision.name} Division), ${upazila.name} (${upazila.areaKm2.toLocaleString()} km², pop. ~${popEn})${
    facts ? ` encompasses ${facts.uc} unions and ${facts.vc.toLocaleString()} villages` : ''
  }${riverNamesEn.length > 0 ? ` along the ${riverNamesEn.join(' and ')} river system` : ''}.`;

  // Build 3-4 accurate, non-generic Interesting Facts specific to this Upazila
  const generatedFactsBn: string[] = [];
  const generatedFactsEn: string[] = [];

  if (pop > 0) {
    generatedFactsBn.push(
      `২০২২ সালের BBS আদমশুমারি অনুযায়ী ${upazila.bnName} ${unitBn}র জনসংখ্যা ${popBn} জন${
        facts?.hh ? ` (${toBnDigits(facts.hh.toLocaleString('en-US'))}টি খানা)` : ''
      } এবং জনঘনত্ব প্রতি বর্গকিলোমিটারে প্রায় ${densityBn} জন।`
    );
    generatedFactsEn.push(
      `According to the 2022 BBS Census, ${upazila.name} ${unitEn} has ${popEn} residents${
        facts?.hh ? ` across ${facts.hh.toLocaleString()} households` : ''
      } (~${density.toLocaleString()} people/km²).`
    );
  }

  if (facts && facts.vc > 0) {
    generatedFactsBn.push(
      `${upazila.bnName} উপজেলায় মোট ${ucBn}টি ইউনিয়ন ও ${vcBn}টি তালিকাভুক্ত গ্রাম রয়েছে${
        prBn.length > 0 ? ` এবং ${prBn.join(', ')} (${facts.pr?.[0]?.cls || ''} শ্রেণি) পৌরসভা অন্তর্ভুক্ত` : ''
      }${facts.ed ? `; রয়েছে ${edBn}টি শিক্ষাপ্রতিষ্ঠান` : ''}${facts.hf ? ` ও ${hfBn}টি স্বাস্থ্যকেন্দ্র` : ''}।`
    );
    generatedFactsEn.push(
      `Administratively covers ${facts.uc} unions and ${facts.vc.toLocaleString()} documented villages${
        prEn.length > 0 ? ` alongside ${prEn.join(', ')} Paurashava` : ''
      }${facts.ed ? `, supported by ${facts.ed} educational institutions` : ''}${
        facts.hf ? ` and ${facts.hf} DGHS health facilities` : ''
      }.`
    );
  }

  const siblings = options.districtUpazilas && options.districtUpazilas.length > 0 ? options.districtUpazilas : [];
  if (siblings.length >= 2) {
    const byArea = [...siblings].sort((a, b) => b.areaKm2 - a.areaKm2);
    const areaRank = byArea.findIndex((s) => s.id === upazila.id) + 1;
    const byPop = [...siblings].sort((a, b) => (b.population || 0) - (a.population || 0));
    const popRank = byPop.findIndex((s) => s.id === upazila.id) + 1;
    const totalSibs = siblings.length;

    const toBnOrd = (n: number) => {
      if (n === 1) return '১ম';
      if (n === 2) return '২য়';
      if (n === 3) return '৩য়';
      if (n === 4) return '৪র্থ';
      if (n === 5) return '৫ম';
      if (n === 6) return '৬ষ্ঠ';
      if (n >= 7 && n <= 10) return `${toBnDigits(String(n))}ম`;
      return `${toBnDigits(String(n))}তম`;
    };

    const areaRankBn =
      areaRank === 1
        ? `আয়তনের দিক থেকে ${upazila.bnName} ${parentDistrict.bnName} জেলার বৃহত্তম ${unitBn} (${areaBn} কিমি²)`
        : areaRank === totalSibs
        ? `আয়তনের দিক থেকে ${upazila.bnName} ${parentDistrict.bnName} জেলার ক্ষুদ্রতম ${unitBn} (${areaBn} কিমি²)`
        : `আয়তনে এটি ${parentDistrict.bnName} জেলার ${toBnDigits(totalSibs)}টি ইউনিটের মধ্যে ${toBnOrd(areaRank)} (${areaBn} কিমি²)`;

    const popRankBn =
      popRank === 1
        ? `জনসংখ্যায় জেলার শীর্ষে (১ম)।`
        : popRank === totalSibs
        ? `জনসংখ্যায় জেলার সর্বনিম্ন।`
        : `জনসংখ্যার দিক থেকে জেলায় ${toBnOrd(popRank)} স্থানে রয়েছে।`;

    generatedFactsBn.push(`${areaRankBn} এবং ${popRankBn}`);

    const areaRankEn =
      areaRank === 1
        ? `largest by area (${upazila.areaKm2} km²)`
        : areaRank === totalSibs
        ? `smallest by area (${upazila.areaKm2} km²)`
        : `ranks #${areaRank} of ${totalSibs} by area (${upazila.areaKm2} km²)`;
    const popRankEn =
      popRank === 1
        ? `most populous`
        : popRank === totalSibs
        ? `least populous`
        : `ranks #${popRank} in population`;
    generatedFactsEn.push(
      `Within ${parentDistrict.name} District, ${upazila.name} is ${areaRankEn} and ${popRankEn}.`
    );
  }

  const extDistsBn = options.crossDistrictNamesBn || [];
  const extDistsEn = options.crossDistrictNamesEn || [];
  if (upazila.neighbors.length === 0) {
    generatedFactsBn.push(
      `স্থলপথে কোনো পার্শ্ববর্তী উপজেলার সাথে সরাসরি যুক্ত নয়—${upazila.bnName} একটি সম্পূর্ণ বিচ্ছিন্ন দ্বীপ জনপদ।`
    );
    generatedFactsEn.push(
      `With 0 land-bordering neighbors, ${upazila.name} is a geographically detached offshore island upazila.`
    );
  } else if (extDistsBn.length > 0) {
    generatedFactsBn.push(
      `মোট ${toBnDigits(upazila.neighbors.length)}টি পার্শ্ববর্তী উপজেলার সাথে সীমান্ত রয়েছে; নিজ জেলা ${parentDistrict.bnName} ছাড়াও ${extDistsBn.join(', ')} জেলার সাথে সরাসরি যুক্ত।`
    );
    generatedFactsEn.push(
      `Borders ${upazila.neighbors.length} neighboring units, touching external district(s) ${extDistsEn.join(', ')} beyond ${parentDistrict.name}.`
    );
  }

  if (riverNamesBn.length > 0) {
    generatedFactsBn.push(
      `বাংলাদেশের মানচিত্রের প্রধান ৩০টি নদ-নদীর মধ্যে ${riverNamesBn.join(' ও ')} সরাসরি ${upazila.bnName}-এর ওপর দিয়ে প্রবাহিত হয়েছে।`
    );
    generatedFactsEn.push(
      `Among Bangladesh’s 30 major mapped rivers, the ${riverNamesEn.join(' and ')} flow(s) directly through ${upazila.name}.`
    );
  }

  const interestingFactsBn = curated?.interestingFactsBn
    ? [...curated.interestingFactsBn.slice(0, 3), ...generatedFactsBn.slice(0, 2)].slice(0, 4)
    : generatedFactsBn.slice(0, 4);
  const interestingFactsEn = curated?.interestingFactsEn
    ? [...curated.interestingFactsEn.slice(0, 3), ...generatedFactsEn.slice(0, 2)].slice(0, 4)
    : generatedFactsEn.slice(0, 4);

  return {
    directionLabelBn,
    directionLabelEn,
    famousForBn: curated?.famousForBn || defaultFamousBn,
    famousForEn: curated?.famousForEn || defaultFamousEn,
    landmarksBn: curated?.landmarksBn || defaultLandmarksBn,
    landmarksEn: curated?.landmarksEn || defaultLandmarksEn,
    specialtiesBn: curated?.specialtiesBn || distSpecSliceBn,
    specialtiesEn: curated?.specialtiesEn || distSpecSliceEn,
    historyEconomyBn: curated?.historyEconomyBn || defaultHistoryBn,
    historyEconomyEn: curated?.historyEconomyEn || defaultHistoryEn,
    connectivityBn: curated?.connectivityBn || defaultConnectivityBn,
    connectivityEn: curated?.connectivityEn || defaultConnectivityEn,
    summaryBn: curated?.summaryBn || defaultSummaryBn,
    summaryEn: curated?.summaryEn || defaultSummaryEn,
    interestingFactsBn,
    interestingFactsEn,
    isUrbanThana,
    isCoastal,
    isHaor,
    isHill,
  };
}
