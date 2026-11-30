export interface CityCorpDetail {
  id: string;
  districtId: string;
  divisionId: string;
  shortCodeBn: string;
  shortCodeEn: string;
  officialNameBn: string;
  officialNameEn: string;
  corporationsBn: string;
  corporationsEn: string;
  areaKm2: number;
  population: number;
  wards: number;
  thanasCount: number;
  zonesCount: number;
  founded: string;
  cityCorpYear: string;
  adjacentUpazilaIds: string[];
  riverIds: string[];
  keyThanasBn: string[];
  keyThanasEn: string[];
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
}

export const TOTAL_BD_CITY_CORPORATIONS = 12;

export const CITY_CORP_DETAILS: Record<string, CityCorpDetail> = {
  cc1: {
    id: 'cc1',
    districtId: '1',
    divisionId: '3',
    shortCodeBn: 'ডিএনসিসি · ডিএসসিসি',
    shortCodeEn: 'DNCC · DSCC',
    officialNameBn: 'ঢাকা সিটি কর্পোরেশন (উত্তর ও দক্ষিণ)',
    officialNameEn: 'Dhaka City Corporations (North & South)',
    corporationsBn: 'ঢাকা উত্তর সিটি কর্পোরেশন (৫৪ ওয়ার্ড) ও ঢাকা দক্ষিণ সিটি কর্পোরেশন (৭৫ ওয়ার্ড)',
    corporationsEn: 'Dhaka North City Corporation (54 wards) & Dhaka South City Corporation (75 wards)',
    areaKm2: 306,
    population: 10295786,
    wards: 129,
    thanasCount: 50,
    zonesCount: 20,
    founded: '1864',
    cityCorpYear: '1978 / 2011',
    adjacentUpazilaIds: ['u36', 'u21', 'u56', 'u58', 'u118', 'u117', 'u119'],
    riverIds: ['buriganga_shitalakshya', 'dhaleshwari'],
    keyThanasBn: [
      'ধানমন্ডি',
      'রমনা ও শাহবাগ',
      'মতিঝিল',
      'লালবাগ ও কোতোয়ালি',
      'ওয়ারী ও সূত্রাপুর',
      'গুলশান ও বনানী',
      'মিরপুর ও পল্লবী',
      'মোহাম্মদপুর',
      'তেজগাঁও',
      'উত্তরা ও বিমানবন্দর',
      'বাড্ডা ও খিলক্ষেত',
      'যাত্রাবাড়ী ও ডেমরা',
    ],
    keyThanasEn: [
      'Dhanmondi',
      'Ramna & Shahbagh',
      'Motijheel',
      'Lalbagh & Kotwali',
      'Wari & Sutrapur',
      'Gulshan & Banani',
      'Mirpur & Pallabi',
      'Mohammadpur',
      'Tejgaon',
      'Uttara & Airport',
      'Badda & Khilkhet',
      'Jatrabari & Demra',
    ],
    famousForBn:
      'বাংলাদেশের রাজধানী, ৪০০+ বছরের পুরান ঢাকার ঐতিহ্য, জাতীয় সংসদ ভবন, ঢাকা বিশ্ববিদ্যালয় ও দেশের প্রধান প্রশাসনিক-বাণিজ্যিক কেন্দ্র',
    famousForEn:
      'Capital of Bangladesh, 400+ year Old Dhaka heritage, National Parliament, Dhaka University, and the nation’s administrative and financial core',
    landmarksBn: [
      'জাতীয় সংসদ ভবন (শেরেবাংলা নগর)',
      'লালবাগ কেল্লা ও আহসান মঞ্জিল (পুরান ঢাকা)',
      'কেন্দ্রীয় শহীদ মিনার ও ঢাকা বিশ্ববিদ্যালয়',
      'হাতিরঝিল, বায়তুল মোকাররম ও তারা মসজিদ',
      'সদরঘাট নদীবন্দর ও ঢাকেশ্বরী জাতীয় মন্দির',
    ],
    landmarksEn: [
      'Jatiya Sangsad Bhaban (National Parliament)',
      'Lalbagh Fort & Ahsan Manzil (Old Dhaka)',
      'Central Shaheed Minar & University of Dhaka',
      'Hatirjheel, Baitul Mukarram & Star Mosque',
      'Sadarghat River Terminal & Dhakeshwari Temple',
    ],
    specialtiesBn:
      'পুরান ঢাকার বিরিয়ানি ও বাকরখানি, মতিঝিল-গুলশানের কর্পোরেট ও আর্থিক সেবা, নীলক্ষেত-বাংলাবাজার বই শিল্প এবং চকবাজারের ঐতিহ্যবাহী বাণিজ্য',
    specialtiesEn:
      'Old Dhaka biryani and bakarkhani, Motijheel–Gulshan corporate finance, Banglabazar publishing hub, and historic Chawkbazar trade',
    historyEconomyBn:
      '১৮৬৪ সালে ঢাকা মিউনিসিপ্যালিটি প্রতিষ্ঠার পর ১৯৭৮ সালে পৌর কর্পোরেশন এবং ২০১১ সালের ৪ ডিসেম্বর প্রশাসনিক সেবার সুবিধার্থে ঢাকা উত্তর (DNCC) ও ঢাকা দক্ষিণ (DSCC) নামে দুটি সিটি কর্পোরেশনে বিভক্ত হয়। দেশের জাতীয় জিডিপির এক বড় অংশ, ব্যাংকিং সদর দপ্তর, প্রযুক্তি খাত ও উচ্চশিক্ষা এই মহানগরীতে কেন্দ্রীভূত।',
    historyEconomyEn:
      'Originally founded as Dhaka Municipality in 1864, elevated to a City Corporation in 1978, and split on 4 December 2011 into Dhaka North (DNCC) and Dhaka South (DSCC). Serves as Bangladesh’s primary engine of governance, finance, higher education, and services.',
    connectivityBn:
      'ঢাকা মেট্রোরেল (MRT Line-6), হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে, কমলাপুর রেলস্টেশন এবং সদরঘাট নদীবন্দর',
    connectivityEn:
      'Dhaka Metro Rail (MRT Line-6), Hazrat Shahjalal International Airport, Dhaka Elevated Expressway, Kamalapur Rail Hub, and Sadarghat Port',
    summaryBn:
      'বুড়িগঙ্গা, তুরাগ ও বালু নদী পরিবেষ্টিত ঢাকা সিটি কর্পোরেশন এলাকাটি কোনো উপজেলা নয়; এটি ঢাকা উত্তর ও ঢাকা দক্ষিণ—দুটি স্বতন্ত্র সিটি কর্পোরেশনের ১২৯টি ওয়ার্ড নিয়ে গঠিত দেশের প্রধান মহানগরী।',
    summaryEn:
      'Ringed by the Buriganga, Turag, and Balu rivers, this polygon is a metropolitan City Corporation zone (not an upazila), jointly governed by Dhaka North (DNCC) and Dhaka South (DSCC) across 129 wards.',
    interestingFactsBn: [
      'ঢাকা জেলায় ৫টি উপজেলা থাকলেও এই মহানগর এলাকাটি উপজেলার অধীনে নয়—এখানে ঢাকা উত্তর (৫৪ ওয়ার্ড) ও ঢাকা দক্ষিণ (৭৫ ওয়ার্ড) মোট ১২৯টি ওয়ার্ড ও ডিএমপির নগর থানাগুলো পরিচালিত হয়।',
      '২০২২ সালের জনশুমারি অনুযায়ী দুই ঢাকা সিটি কর্পোরেশন মিলিয়ে জনসংখ্যা ১ কোটি ২ লাখ ৯৫ হাজারের বেশি—যা দেশের সবচেয়ে ঘনবসতিপূর্ণ নগর অঞ্চল।',
      '১৬০৮ সালে মুঘল সুবেদার ইসলাম খাঁ বুড়িগঙ্গার তীরে যে ‘জাহাঙ্গীরনগর’ প্রতিষ্ঠা করেছিলেন, তার প্রাণকেন্দ্র আজকের পুরান ঢাকা এই দক্ষিণ সিটি কর্পোরেশনে অবস্থিত।',
      'ঢাকা মহানগরের সীমানা নিজ জেলার সাভার ও কেরানীগঞ্জের পাশাপাশি গাজীপুর ও নারায়ণগঞ্জ জেলার একাধিক উপজেলাকে সরাসরি স্পর্শ করেছে।',
    ],
    interestingFactsEn: [
      'Distinct from Dhaka District’s 5 rural upazilas, this urban core is administered directly as two City Corporations (DNCC with 54 wards + DSCC with 75 wards) and DMP metropolitan thanas.',
      'Combined 2022 census population exceeds 10.29 million across ~306 km², making it one of the world’s densest urban cores.',
      'Encompasses historic Old Dhaka (founded as Jahangirnagar in 1608) alongside modern administrative hubs like Agargaon, Banani, and Motijheel.',
      'Directly borders Savar and Keraniganj in Dhaka as well as Gazipur Sadar, Kaliganj, Rupganj, Narayanganj Sadar, and Sonargaon.',
    ],
  },
  cc2: {
    id: 'cc2',
    districtId: '43',
    divisionId: '2',
    shortCodeBn: 'চসিক (CCC)',
    shortCodeEn: 'CCC',
    officialNameBn: 'চট্টগ্রাম সিটি কর্পোরেশন',
    officialNameEn: 'Chattogram City Corporation',
    corporationsBn: 'চট্টগ্রাম সিটি কর্পোরেশন (৪১টি সাধারণ ওয়ার্ড ও সিএমপি মহানগর থানা)',
    corporationsEn: 'Chattogram City Corporation (41 general wards & CMP metropolitan thanas)',
    areaKm2: 168,
    population: 3230507,
    wards: 41,
    thanasCount: 16,
    zonesCount: 6,
    founded: '1863',
    cityCorpYear: '1990',
    adjacentUpazilaIds: ['u378', 'u365', 'u375', 'u358', 'u373', 'u551', 'u354'],
    riverIds: ['karnaphuli'],
    keyThanasBn: [
      'কোতোয়ালি ও সদরঘাট',
      'পাঁচলাইশ ও চকবাজার',
      'খুলশী ও পাহাড়তলী',
      'ডবলমুরিং ও হালিশহর',
      'বন্দর ও ইপিজেড',
      'পতেঙ্গা',
      'চান্দগাঁও ও বাকলিয়া',
      'বায়েজিদ বোস্তামী ও আকবরশাহ',
    ],
    keyThanasEn: [
      'Kotwali & Sadarghat',
      'Panchlaish & Chawkbazar',
      'Khulshi & Pahartali',
      'Double Mooring & Halishahar',
      'Bandar & EPZ',
      'Patenga',
      'Chandgaon & Bakalia',
      'Bayezid Bostami & Akbar Shah',
    ],
    famousForBn:
      'বাংলাদেশের বাণিজ্যিক রাজধানী, প্রধান সমুদ্রবন্দর চট্টগ্রাম বন্দর, পতেঙ্গা সৈকত ও পাহাড়-সাগরের অনন্য বন্দরনগরী',
    famousForEn:
      'Commercial capital of Bangladesh, Chattogram Seaport, Patenga Sea Beach, and South Asia’s first underwater river tunnel gateway',
    landmarksBn: [
      'চট্টগ্রাম সমুদ্রবন্দর ও পতেঙ্গা সমুদ্রসৈকত',
      'কর্ণফুলী নদীর তলদেশ টানেল (পতেঙ্গা-আনোয়ারা)',
      'ফয়েজ লেক, বাটালি হিল ও সিআরবি (CRB)',
      'আন্দরকিল্লা শাহী জামে মসজিদ ও ওয়ার সিমেট্রি',
      'জাতিতাত্ত্বিক জাদুঘর ও চেরাগী পাহাড়',
    ],
    landmarksEn: [
      'Chattogram Seaport & Patenga Sea Beach',
      'Karnaphuli Underwater Tunnel (Patenga–Anowara)',
      'Foy’s Lake, Batali Hill & CRB Heritage Zone',
      'Anderkilla Shahi Mosque & Commonwealth War Cemetery',
      'Ethnological Museum & Cheragi Pahar',
    ],
    specialtiesBn:
      'সমুদ্রবন্দর-ভিত্তিক আমদানি-রপ্তানি বাণিজ্য, চট্টগ্রামের ঐতিহ্যবাহী মেজবানি খাবার, সিইপিজেড পোশাক-শিল্প ও শুঁটকি-সামুদ্রিক মৎস্য বাণিজ্য',
    specialtiesEn:
      'Maritime container logistics, traditional Mezbani cuisine, CEPZ industrial exports, and coastal seafood commerce',
    historyEconomyBn:
      '১৮৬৩ সালে চট্টগ্রাম মিউনিসিপ্যালিটি হিসেবে যাত্রা শুরু করে ১৯৯০ সালের ৩১ জুলাই চট্টগ্রাম সিটি কর্পোরেশনে উন্নীত হয়। বাংলাদেশের প্রায় ৯০% সমুদ্রবাণিজ্য চট্টগ্রাম বন্দর দিয়ে সম্পন্ন হয় এবং কর্ণফুলীর তীর ঘেঁষে ভারী শিল্প, ইপিজেড ও জ্বালানি শোধনাগার গড়ে উঠেছে।',
    historyEconomyEn:
      'Established as a municipality in 1863 and elevated to Chattogram City Corporation on 31 July 1990. Handles roughly 90% of Bangladesh’s seaborne cargo alongside CEPZ manufacturing, oil refining, and maritime trade.',
    connectivityBn:
      'শাহ আমানত আন্তর্জাতিক বিমানবন্দর, চট্টগ্রাম বন্দর, কর্ণফুলী টানেল, ঢাকা-চট্টগ্রাম-কক্সবাজার মহাসড়ক ও রেলওয়ে স্টেশন',
    connectivityEn:
      'Shah Amanat International Airport, Chattogram Seaport, Karnaphuli Tunnel, and Dhaka–Chattogram–Cox’s Bazar highway and rail links',
    summaryBn:
      'কর্ণফুলী নদীর উত্তর তীর ও বঙ্গোপসাগরের উপকূলে অবস্থিত চট্টগ্রাম সিটি কর্পোরেশন (চসিক) একটি স্বতন্ত্র মহানগর এলাকা—যা চট্টগ্রাম জেলার ১৬টি উপজেলার বাইরে ৪১টি ওয়ার্ডে বিভক্ত।',
    summaryEn:
      'Stretching between the Bay of Bengal and the Karnaphuli River, Chattogram City Corporation (CCC) is a standalone 41-ward metro municipality distinct from Chattogram District’s 16 upazilas.',
    interestingFactsBn: [
      '১৮৬৩ সালে গঠিত চট্টগ্রাম পৌরসভা বাংলার প্রাচীনতম পৌরসভাগুলোর একটি এবং ১৯৯০ সালে এটি সিটি কর্পোরেশনে রূপান্তরিত হয়।',
      'চট্টগ্রাম সিটি কর্পোরেশনের পতেঙ্গা প্রান্ত থেকেই দক্ষিণ এশিয়ার প্রথম নদীর তলদেশের টানেল ‘কর্ণফুলী টানেল’ আনোয়ারার সাথে যুক্ত হয়েছে।',
      'শহরের ভেতরেই পাহাড় (বাটালি হিল), হ্রদ (ফয়েজ লেক), প্রধান সমুদ্রবন্দর ও সমুদ্রসৈকত (পতেঙ্গা)—এই চারের সমন্বয় বাংলাদেশের আর কোনো সিটি কর্পোরেশনে নেই।',
      'নগর এলাকাটি সীতাকুণ্ড, হাটহাজারী, রাউজান, বোয়ালখালী, পটিয়া, কর্ণফুলী ও আনোয়ারা—মোট ৭টি উপজেলার সাথে সীমান্ত ভাগ করেছে।',
    ],
    interestingFactsEn: [
      'Originating in 1863 as one of Bengal’s earliest municipalities, it became Chattogram City Corporation in 1990.',
      'Links directly from Patenga to Anowara via South Asia’s first underwater road tunnel beneath the Karnaphuli River.',
      'Uniquely combines urban hills (Batali Hill), an artificial hill lake (Foy’s Lake), Bangladesh’s main seaport, and Patenga Beach inside one city.',
      'Borders 7 surrounding upazilas: Sitakunda, Hathazari, Raozan, Boalkhali, Patiya, Karnaphuli, and Anowara.',
    ],
  },
  cc3: {
    id: 'cc3',
    districtId: '59',
    divisionId: '4',
    shortCodeBn: 'খুসিক (KCC)',
    shortCodeEn: 'KCC',
    officialNameBn: 'খুলনা সিটি কর্পোরেশন',
    officialNameEn: 'Khulna City Corporation',
    corporationsBn: 'খুলনা সিটি কর্পোরেশন (৩১টি সাধারণ ওয়ার্ড ও কেএমপি মহানগর থানা)',
    corporationsEn: 'Khulna City Corporation (31 general wards & KMP metropolitan thanas)',
    areaKm2: 46,
    population: 719557,
    wards: 31,
    thanasCount: 8,
    zonesCount: 5,
    founded: '1884',
    cityCorpYear: '1990',
    adjacentUpazilaIds: ['u518', 'u511', 'u519', 'u508', 'u512', 'u521', 'u494'],
    riverIds: ['rupsha_pashur'],
    keyThanasBn: [
      'খুলনা সদর',
      'সোনাডাঙ্গা',
      'খালিশপুর',
      'দৌলতপুর',
      'খানজাহান আলী',
      'লবণচরা',
      'হরিণটানা ও আড়ংঘাটা',
    ],
    keyThanasEn: [
      'Khulna Sadar',
      'Sonadanga',
      'Khalishpur',
      'Daulatpur',
      'Khan Jahan Ali',
      'Labanchara',
      'Harintana & Aranghata',
    ],
    famousForBn:
      'দক্ষিণ-পশ্চিমাঞ্চলের শিল্প ও নদীবন্দর নগরী, খুলনা শিপইয়ার্ড, রূপসা-ভৈরব পাড় এবং সুন্দরবন ও মোংলা বন্দরের প্রধান প্রবেশদ্বার',
    famousForEn:
      'Industrial river-port city of southwestern Bangladesh, Khulna Shipyard, Rupsha–Bhairab waterfront, and gateway to the Sundarbans',
    landmarksBn: [
      'শহীদ হাদিস পার্ক ও জাতিসংঘ পার্ক',
      'খুলনা শিপইয়ার্ড ও রূপসা নদী ঘাট',
      'খুলনা বিশ্ববিদ্যালয় (KU) ও কুয়েট (KUET)',
      'বয়রা বিভাগীয় জাদুঘর ও গল্লামারী স্মৃতিসৌধ',
      'খালিশপুর শিল্পাঞ্চল ও বিআইডব্লিউটিএ নদীবন্দর',
    ],
    landmarksEn: [
      'Shaheed Hadis Park & Jatishongho Park',
      'Khulna Shipyard & Rupsha Riverfront',
      'Khulna University & KUET Campus',
      'Khulna Divisional Museum & Gallamari Memorial',
      'Khalishpur Industrial Belt & River Terminal',
    ],
    specialtiesBn:
      'খুলনার বিখ্যাত চুইঝাল মাংস, বাগদা ও গলদা চিংড়ি প্রক্রিয়াজাতকরণ, পাট ও জাহাজ নির্মাণ শিল্প এবং সুন্দরবনের মধু',
    specialtiesEn:
      'Chui Jhal culinary heritage, export shrimp processing, shipbuilding & jute mills, and Sundarbans honey trading',
    historyEconomyBn:
      '১৮৮৪ সালে খুলনা মিউনিসিপ্যালিটি প্রতিষ্ঠিত হয় এবং ১৯৯০ সালের ৬ আগস্ট সিটি কর্পোরেশনের মর্যাদা লাভ করে। ভৈরব ও রূপসা নদীর পশ্চিম তীরে গড়ে ওঠা এই মহানগরী বাংলাদেশের তৃতীয় বৃহত্তম শিল্প কেন্দ্র—জাহাজ নির্মাণ, হিমায়িত চিংড়ি রপ্তানি ও পদ্মা-মোংলা রেল সংযোগ একে নতুন গতি দিয়েছে।',
    historyEconomyEn:
      'Founded as a municipality in 1884 and upgraded to Khulna City Corporation on 6 August 1990. Built along the Bhairab and Rupsha rivers, it serves as Bangladesh’s southwestern hub for shipbuilding, frozen seafood exports, and higher education.',
    connectivityBn:
      'খানজাহান আলী (রূপসা) সেতু, পদ্মা সেতু-যশোর-খুলনা-মোংলা রেললাইন, খুলনা কেন্দ্রীয় বাস টার্মিনাল ও রূপসা-ভৈরব নৌপথ',
    connectivityEn:
      'Khan Jahan Ali (Rupsha) Bridge, Padma–Khulna–Mongla railway corridor, Sonadanga terminal, and Bhairab–Rupsha waterways',
    summaryBn:
      'ভৈরব ও রূপসা নদীর তীরে অবস্থিত খুলনা সিটি কর্পোরেশন (খুসিক) খুলনা জেলার ৯টি উপজেলার বাইরে ৩১টি ওয়ার্ড নিয়ে গঠিত একটি স্বতন্ত্র মহানগর এলাকা।',
    summaryEn:
      'Aligned along the Bhairab and Rupsha rivers, Khulna City Corporation (KCC) is a 31-ward metropolitan area separate from Khulna District’s 9 upazilas.',
    interestingFactsBn: [
      'খুলনা সিটি কর্পোরেশন ৩১টি ওয়ার্ড নিয়ে গঠিত; খুলনা জেলার অন্য ৯টি উপজেলার (দাকোপ, কয়রা, ডুমুরিয়া ইত্যাদি) প্রশাসনিক কাঠামো থেকে এটি সম্পূর্ণ আলাদা।',
      'মহানগরীর ভেতরে খুলনা বিশ্ববিদ্যালয়, কুয়েট (KUET) ও ঐতিহাসিক বিএল কলেজসহ দক্ষিণ-পশ্চিমাঞ্চলের শীর্ষ শিক্ষাপ্রতিষ্ঠানগুলো অবস্থিত।',
      'রূপসা ও ভৈরব নদীর তীর ঘেঁষে উত্তর-দক্ষিণে দীর্ঘাকৃতির নগর বিন্যাস খুলনার অন্যতম স্বতন্ত্র ভৌগোলিক বৈশিষ্ট্য।',
      'খুলনা জেলার ফুলতলা, দিঘলিয়া, রূপসা, বটিয়াঘাটা, ডুমুরিয়া ও তেরখাদার পাশাপাশি যশোরের অভয়নগরের সীমান্ত স্পর্শ করেছে।',
    ],
    interestingFactsEn: [
      'Administered across 31 wards outside Khulna District’s 9 upazilas (like Dumuria, Dacope, and Koyra).',
      'Elongated north–south urban corridor tracing the western banks of the Bhairab and Rupsha rivers.',
      'Houses major universities including Khulna University, KUET, and historic BL College.',
      'Touches Phultala, Dighalia, Rupsa, Batiaghata, Dumuria, and Terokhada in Khulna as well as Abhaynagar in Jashore.',
    ],
  },
  cc4: {
    id: 'cc4',
    districtId: '24',
    divisionId: '5',
    shortCodeBn: 'রাসিক (RCC)',
    shortCodeEn: 'RCC',
    officialNameBn: 'রাজশাহী সিটি কর্পোরেশন',
    officialNameEn: 'Rajshahi City Corporation',
    corporationsBn: 'রাজশাহী সিটি কর্পোরেশন (৩০টি সাধারণ ওয়ার্ড ও আরএমপি মহানগর থানা)',
    corporationsEn: 'Rajshahi City Corporation (30 general wards & RMP metropolitan thanas)',
    areaKm2: 97,
    population: 553288,
    wards: 30,
    thanasCount: 12,
    zonesCount: 4,
    founded: '1876',
    cityCorpYear: '1987',
    adjacentUpazilaIds: ['u220', 'u215'],
    riverIds: ['padma'],
    keyThanasBn: [
      'বোয়ালিয়া',
      'রাজপাড়া',
      'মতিহার',
      'শাহ মখদুম',
      'চন্দ্রিমা ও কাশিয়াডাঙ্গা',
      'কাটাখালী ও বেলপুকুর',
    ],
    keyThanasEn: [
      'Boalia',
      'Rajpara',
      'Motihar',
      'Shah Makhdum',
      'Chandrima & Kashiadanga',
      'Katakhali & Belpukur',
    ],
    famousForBn:
      'বাংলাদেশের অন্যতম পরিচ্ছন্ন সবুজ নগরী, শিক্ষানগরী ও ‘সিল্ক সিটি’, বরেন্দ্র গবেষণা জাদুঘর, রাজশাহী বিশ্ববিদ্যালয় এবং পদ্মার টি-বাঁধ',
    famousForEn:
      'Bangladesh’s celebrated ‘Education City’ & ‘Silk City’, Varendra Research Museum, University of Rajshahi, and Padma River embankment',
    landmarksBn: [
      'বরেন্দ্র গবেষণা জাদুঘর (১৯১০ — দেশের প্রথম জাদুঘর)',
      'রাজশাহী বিশ্ববিদ্যালয় (প্যারিস রোড ও সাবাশ বাংলাদেশ)',
      'পদ্মা নদীর টি-বাঁধ, আই-বাঁধ ও লালন শাহ পার্ক',
      'বড়কুঠি ঐতিহাসিক ভবন ও হযরত শাহ মখদুম (র.)-এর মাজার',
      'শহীদ এ.এইচ.এম কামারুজ্জামান কেন্দ্রীয় উদ্যান ও রুয়েট (RUET)',
    ],
    landmarksEn: [
      'Varendra Research Museum (1910 — Bangladesh’s oldest museum)',
      'University of Rajshahi (Paris Road & Sabash Bangladesh)',
      'Padma River T-Groin, I-Dam & Lalon Shah Park',
      'Historic Bara Kuthi & Hazrat Shah Makhdum Shrine',
      'Kamaruzzaman Central Park & RUET Campus',
    ],
    specialtiesBn:
      'জিআই-স্বীকৃত রাজশাহী রেশম (সিল্ক) বস্ত্র, উন্নত জাতের আম, ঐতিহ্যবাহী কালাই রুটি ও শিক্ষা-গবেষণা কেন্দ্র',
    specialtiesEn:
      'GI-recognized Rajshahi Silk weaving, signature mango trade, traditional Kalai Ruti, and academic research institutions',
    historyEconomyBn:
      '১৮৭৬ সালে রামপুর-বোয়ালিয়া মিউনিসিপ্যালিটি হিসেবে গঠিত হয় এবং ১৯৮৭ সালের ১৩ আগস্ট বাংলাদেশে ঢাকার পর প্রথম দিককার সিটি কর্পোরেশনগুলোর একটি (রাসিক) হিসেবে প্রতিষ্ঠিত হয়। সবুজায়ন, পরিচ্ছন্ন সড়ক, রেশম শিল্প, কৃষি বাণিজ্য ও শিক্ষাপ্রতিষ্ঠান শহরের অর্থনীতি ও পরিচয়ের প্রধান ভিত্তি।',
    historyEconomyEn:
      'Founded as Rampur–Boalia Municipality in 1876 and elevated to Rajshahi City Corporation on 13 August 1987—among the oldest city corporations in Bangladesh. Known nationwide for clean green boulevards, silk weaving, and top educational campuses.',
    connectivityBn:
      'শাহ মখদুম বিমানবন্দর (রাজশাহী), রাজশাহী কেন্দ্রীয় রেলওয়ে স্টেশন (সিল্কসিটি-বনলতা-পদ্মা এক্সপ্রেস) এবং ঢাকা-রাজশাহী মহাসড়ক',
    connectivityEn:
      'Shah Makhdum Airport, Rajshahi Central Railway Station (Banalata & Silk City Express), and Dhaka–Rajshahi Highway',
    summaryBn:
      'পদ্মা নদীর উত্তর তীরে অবস্থিত রাজশাহী সিটি কর্পোরেশন (রাসিক) কোনো উপজেলা নয়; এটি ৩০টি ওয়ার্ড নিয়ে গঠিত একটি স্বতন্ত্র মহানগরী, যা চারপাশে পবা ও চারঘাট উপজেলা দ্বারা বেষ্টিত।',
    summaryEn:
      'Resting along the northern bank of the Padma River, Rajshahi City Corporation (RCC) is a 30-ward independent metropolitan area encircled on land by Paba and Charghat upazilas.',
    interestingFactsBn: [
      '১৯৮৭ সালে প্রতিষ্ঠিত রাজশাহী সিটি কর্পোরেশন দেশের প্রাচীনতম সিটি কর্পোরেশনগুলোর একটি এবং পরিবেশ-পরিচ্ছন্নতার জন্য আন্তর্জাতিকভাবে প্রশংসিত।',
      '১৯১০ সালে প্রতিষ্ঠিত বাংলাদেশের সর্বপ্রথম জাদুঘর ‘বরেন্দ্র গবেষণা জাদুঘর’ এবং দেশের অন্যতম প্রাচীন কলেজ ‘রাজশাহী কলেজ’ (১৮৭৩) এখানে অবস্থিত।',
      'মানচিত্রে পবা উপজেলা প্রায় সম্পূর্ণভাবে রাজশাহী সিটি কর্পোরেশনকে উত্তর-পূর্ব-পশ্চিম দিক থেকে ঘিরে রেখেছে, আর দক্ষিণে প্রবাহিত পদ্মা নদী।',
      'বাংলাদেশে মোট ১২টি সিটি কর্পোরেশনের মধ্যে ঢাকা (উত্তর ও দক্ষিণ), চট্টগ্রাম, খুলনা ও রাজশাহী মানচিত্রে স্বতন্ত্র মেট্রোপলিটন অঞ্চল হিসেবে চিহ্নিত, আর বাকি ৭টি স্ব-স্ব সদর উপজেলার অভ্যন্তরে অবস্থিত।',
    ],
    interestingFactsEn: [
      'Established in 1987, RCC is one of Bangladesh’s earliest City Corporations and is internationally acclaimed for clean urban greenery.',
      'Houses Bangladesh’s first museum (Varendra Research Museum, 1910) and historic Rajshahi College (1873).',
      'On the map, Paba Upazila wraps around its landward sides while the Padma River traces its southern edge.',
      'Out of Bangladesh’s 12 City Corporations, Dhaka (North & South), Chattogram, Khulna, and Rajshahi appear as separate metro polygons on this atlas.',
    ],
  },
};

export function getCityCorpDetail(id: string | null | undefined): CityCorpDetail | null {
  if (!id) return null;
  return CITY_CORP_DETAILS[id] || null;
}
