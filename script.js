const projects = [
  { page: 8, images: ["assets/pages/page-08.jpg", "assets/projects/music-commission.png"], category: "key-visuals", categoryLabel: "Key visual", title: { en: "Poetry in a frame", ar: "قصيدة في لقطة" }, description: { en: "A theatrical visual language built around sound, light and a singular live moment.", ar: "لغة بصرية مسرحية مبنية على الصوت والضوء ولحظة حية واحدة." } },
  { page: 9, category: "key-visuals", categoryLabel: "Key visual", title: { en: "Campaign in context", ar: "الحملة داخل السياق" }, description: { en: "A visual system shown in the real world, designed to hold attention beyond the screen.", ar: "نظام بصري يظهر في العالم الحقيقي ويصنع حضوراً يتجاوز الشاشة." } },
  { page: 10, category: "key-visuals", categoryLabel: "Key visual", title: { en: "A new point of view", ar: "زاوية نظر جديدة" }, description: { en: "A confident hero composition that turns a message into a scene people want to enter.", ar: "تكوين رئيسي واثق يحول الرسالة إلى مشهد يريد الناس الدخول إليه." } },
  { page: 11, category: "key-visuals", categoryLabel: "Key visual", title: { en: "The idea, outdoors", ar: "الفكرة في الشارع" }, description: { en: "From a key visual to a believable placement — the concept keeps its character at scale.", ar: "من الـKey Visual إلى تطبيق واقعي يحافظ على شخصية الفكرة في أي حجم." } },
  { page: 12, category: "key-visuals", categoryLabel: "Key visual", title: { en: "Designed to move", ar: "تصميم قابل للحركة" }, description: { en: "A digital-first campaign direction with an energetic rhythm and a clear visual hook.", ar: "اتجاه حملة رقمية بإيقاع متحرك وHook بصري واضح." } },
  { page: 13, category: "key-visuals", categoryLabel: "Key visual", title: { en: "Built for the city", ar: "مصمم للمدينة" }, description: { en: "A strong urban application that makes the message feel part of the environment.", ar: "تطبيق حضري قوي يجعل الرسالة جزءاً من البيئة المحيطة." } },
  { page: 14, category: "key-visuals", categoryLabel: "Key visual", title: { en: "Trust, made visible", ar: "الثقة في صورة" }, description: { en: "A healthcare-facing concept balancing clarity, warmth and a modern digital point of view.", ar: "مفهوم بصري للرعاية الصحية يوازن بين الوضوح والدفء والحداثة الرقمية." } },
  { page: 15, category: "key-visuals", categoryLabel: "Key visual", title: { en: "The campaign world", ar: "عالم الحملة" }, description: { en: "A complete environmental mockup that gives one idea many places to live.", ar: "تطبيق بيئي متكامل يمنح الفكرة الواحدة أكثر من مساحة للحياة." } },
  { page: 16, category: "campaigns", categoryLabel: "Campaign", title: { en: "Master campaign", ar: "الحملة الرئيسية" }, description: { en: "A campaign identity with a recognisable hero, bold contrast and a broadcast-ready attitude.", ar: "هوية حملة بشخصية رئيسية واضحة وتباين جريء وحضور يصلح للبث." } },
  { page: 18, category: "campaigns", categoryLabel: "Campaign", title: { en: "The bigger moment", ar: "اللحظة الأكبر" }, description: { en: "A sports-led visual direction that turns anticipation, energy and personality into one frame.", ar: "اتجاه بصري رياضي يحول الحماس والطاقة والشخصية إلى لقطة واحدة." } },
  { page: 19, category: "campaigns", categoryLabel: "Campaign", title: { en: "Beyond the result", ar: "أبعد من النتيجة" }, description: { en: "Character, space and motion combine to give the campaign a human centre.", ar: "الشخصية والمساحة والحركة تجتمع لمنح الحملة مركزاً إنسانياً." } },
  { page: 20, category: "campaigns", categoryLabel: "Campaign", title: { en: "A stadium of ideas", ar: "ملعب من الأفكار" }, description: { en: "A multi-format sports campaign designed to feel immediate, energetic and ownable.", ar: "حملة رياضية متعددة الصيغ مصممة لتكون مباشرة ومليئة بالطاقة ومميزة." } },
  { page: 21, category: "campaigns", categoryLabel: "Campaign", title: { en: "Voice of the crowd", ar: "صوت الجمهور" }, description: { en: "The same campaign language re-composed for an immersive, audience-first setting.", ar: "إعادة تكوين لغة الحملة لتناسب مساحة غامرة تضع الجمهور أولاً." } },
  { page: 22, category: "campaigns", categoryLabel: "Campaign", title: { en: "Six days to go", ar: "باقي ستة أيام" }, description: { en: "A countdown visual with the tension, warmth and pace of a live sporting event.", ar: "تصميم للعد التنازلي يحمل توتر وحماس وإيقاع الحدث الرياضي الحي." } },
  { page: 23, images: ["assets/pages/page-23-replacement.jpg"], category: "key-visuals", categoryLabel: "Key visual", title: { en: "When sound becomes shape", ar: "عندما يصبح الصوت شكلاً" }, description: { en: "A music-led visual story built from atmosphere, performance and a clear Arabic art direction.", ar: "قصة بصرية موسيقية مبنية على الأجواء والأداء واتجاه فني عربي واضح." } },
  { page: 24, category: "key-visuals", categoryLabel: "Key visual", title: { en: "A complete visual world", ar: "عالم بصري متكامل" }, description: { en: "A cinematic extension of the idea, with a flexible system for story, image and type.", ar: "امتداد سينمائي للفكرة مع نظام مرن للصورة والقصة والكتابة." } },
  { page: 26, category: "campaigns", categoryLabel: "Creative direction", title: { en: "Creative ideas that stand out", ar: "أفكار إبداعية تلفت الانتباه" }, description: { en: "A lively campaign direction for Lhamim, built around playful objects and human energy.", ar: "اتجاه حملة حيوي لـ Lhamim مبني على الأشياء المرحة والطاقة الإنسانية." } },
  { page: 27, category: "campaigns", categoryLabel: "Creative direction", title: { en: "In video, your story reaches", ar: "في الفيديو تصل قصتك" }, description: { en: "A film-forward composition that makes the medium itself part of the message.", ar: "تكوين يضع الفيلم في قلب الرسالة ويجعل الوسيط جزءاً من الفكرة." } },
  { page: 28, category: "campaigns", categoryLabel: "Creative direction", title: { en: "A story with a stage", ar: "قصة لها مسرح" }, description: { en: "A campaign frame where personality, production and graphic language meet.", ar: "لقطة تجمع بين الشخصية والإنتاج واللغة الجرافيكية." } },
  { page: 30, category: "social", categoryLabel: "Social media", title: { en: "Social, with a system", ar: "سوشيال بنظام" }, description: { en: "A collection of campaign-ready social assets that stays coherent across formats.", ar: "مجموعة أصول للسوشيال تحافظ على الاتساق عبر الصيغ المختلفة." } },
  { page: 31, category: "social", categoryLabel: "Social media", title: { en: "The scroll-stopping set", ar: "مجموعة توقف التمرير" }, description: { en: "Bold colour, appetite appeal and a clear offer built for fast-moving feeds.", ar: "ألوان جريئة وشهية وعرض واضح مصمم لمنصات سريعة." } },
  { page: 32, category: "social", categoryLabel: "Social media", title: { en: "Product stories", ar: "قصص المنتج" }, description: { en: "A product-led social system that makes detail, texture and design work together.", ar: "نظام بصري للمنتج يجعل التفاصيل والخامات والتصميم يعملون معاً." } },
  { page: 33, category: "social", categoryLabel: "Social media", title: { en: "High energy, low friction", ar: "طاقة عالية ووصول أسرع" }, description: { en: "A dense social toolkit balancing information, hierarchy and a bold visual rhythm.", ar: "مجموعة سوشيال متكاملة توازن بين المعلومات والهرمية والإيقاع البصري." } },
  { page: 34, category: "social", categoryLabel: "Social media", title: { en: "Make the message easy", ar: "خلّي الرسالة أسهل" }, description: { en: "Clear layouts and visual cues designed to make a useful message more approachable.", ar: "تخطيطات واضحة وإشارات بصرية تجعل الرسالة المفيدة أسهل في الوصول." } },
  { page: 35, category: "social", categoryLabel: "Social media", title: { en: "One campaign, many voices", ar: "حملة واحدة بأصوات متعددة" }, description: { en: "A flexible editorial direction that gives people and stories room to breathe.", ar: "اتجاه تحريري مرن يمنح الأشخاص والقصص مساحة للتنفس." } },
  { page: 37, category: "social", categoryLabel: "Infographics", title: { en: "Information with a pulse", ar: "معلومات لها إيقاع" }, description: { en: "Editorial information design that turns a long read into a confident visual journey.", ar: "تصميم معلوماتي يحول المحتوى الطويل إلى رحلة بصرية واضحة." } },
  { page: 38, category: "social", categoryLabel: "Infographics", title: { en: "The useful details", ar: "التفاصيل المفيدة" }, description: { en: "A modular infographic system built to make facts easier to scan and remember.", ar: "نظام إنفوجرافيك مرن يجعل الحقائق أسهل في القراءة والتذكر." } },
  { page: 39, category: "social", categoryLabel: "Infographics", title: { en: "A clearer route", ar: "طريق أوضح" }, description: { en: "Guidance, hierarchy and visual storytelling brought together in one accessible format.", ar: "إرشاد وهرمية وقصة بصرية تجتمع في صيغة سهلة الوصول." } },
  { page: 40, category: "social", categoryLabel: "Infographics", title: { en: "Systems for complex ideas", ar: "أنظمة للأفكار المعقدة" }, description: { en: "A family of infographic compositions that gives complex subjects a consistent voice.", ar: "مجموعة تكوينات تمنح الموضوعات المعقدة صوتاً متسقاً." } },
  { page: 42, category: "branding", categoryLabel: "Brand identity", title: { en: "A brand you can hold", ar: "هوية يمكن لمسها" }, description: { en: "Brand identity translated into tactile applications, material and everyday detail.", ar: "ترجمة الهوية إلى تطبيقات ملموسة وخامات وتفاصيل يومية." } },
  { page: 43, category: "branding", categoryLabel: "Brand identity", title: { en: "Identity in the room", ar: "الهوية داخل المساحة" }, description: { en: "A brand system with enough structure to guide every touchpoint and enough character to be felt.", ar: "نظام هوية واضح ومرن يقود نقاط التواصل ويحتفظ بشخصيته." } },
  { page: 44, category: "branding", categoryLabel: "Brand identity", title: { en: "Built to travel", ar: "هوية قابلة للانتشار" }, description: { en: "A compact identity system designed to stay recognisable across digital and physical surfaces.", ar: "نظام هوية مدمج يحافظ على تميزه عبر الشاشات والمساحات المادية." } },
  { page: 46, category: "campaigns", categoryLabel: "Report design", title: { en: "Editorial appetite", ar: "شهية تحريرية" }, description: { en: "A report cover that makes the subject feel considered, premium and ready to explore.", ar: "غلاف تقرير يجعل الموضوع يبدو مدروساً ومميزاً وجاهزاً للاستكشاف." } },
  { page: 47, category: "campaigns", categoryLabel: "Report design", title: { en: "The creative journey", ar: "الرحلة الإبداعية" }, description: { en: "A long-form report direction that gives data and narrative equal visual weight.", ar: "اتجاه تقرير طويل يوازن بصرياً بين البيانات والحكاية." } },
  { page: 48, category: "campaigns", categoryLabel: "Report design", title: { en: "A place for research", ar: "مساحة للبحث" }, description: { en: "A confident institutional composition for research, policy and social impact.", ar: "تكوين مؤسسي واثق للبحث والسياسات والأثر الاجتماعي." } },
  { page: 49, category: "campaigns", categoryLabel: "Report design", title: { en: "A report with a point of view", ar: "تقرير له وجهة نظر" }, description: { en: "Editorial restraint and a cinematic object turn a report into an inviting artefact.", ar: "هدوء تحريري وعنصر سينمائي يحولان التقرير إلى قطعة جذابة." } },
  { page: 50, category: "campaigns", categoryLabel: "Report design", title: { en: "The annual outlook", ar: "نظرة العام" }, description: { en: "A clear, high-contrast cover system for a report made to be shared.", ar: "نظام غلاف واضح وعالي التباين لتقرير مصمم للمشاركة." } },
  { page: 51, category: "branding", categoryLabel: "Art direction", title: { en: "Directions 2026", ar: "اتجاهات 2026" }, description: { en: "A premium direction system where geometry, light and a sharp palette set the tone.", ar: "نظام اتجاه فاخر تتولى فيه الهندسة والضوء ولوحة الألوان تحديد النبرة." } },
  { page: 52, category: "branding", categoryLabel: "Brand identity", title: { en: "A digital brand language", ar: "لغة علامة رقمية" }, description: { en: "A flexible digital identity built from rhythm, modular surfaces and confident type.", ar: "هوية رقمية مرنة مبنية على الإيقاع والأسطح المعيارية والكتابة الواثقة." } },
  { page: 54, videos: ["assets/videos/dama-branding-final.mp4", "assets/videos/manchet-vo-mockup.mp4", "assets/videos/lhamim-video-calendar.mp4"], category: "motion", categoryLabel: "Commercial video", title: { en: "A city in motion", ar: "مدينة تتحرك" }, description: { en: "A motion campaign that gives a destination the energy of a living, breathing system.", ar: "حملة موشن تمنح الوجهة طاقة نظام حي ومتحرك." } },
  { page: 55, video: "assets/videos/real-head-real-story.mp4", category: "motion", categoryLabel: "Commercial video", title: { en: "Real head, real story", ar: "وجه حقيقي وقصة حقيقية" }, description: { en: "A clean visual treatment for a human-led story with a strong graphic spine.", ar: "معالجة بصرية بسيطة لقصة إنسانية مدعومة بعمود جرافيكي واضح." } },
  { page: 56, category: "motion", categoryLabel: "Commercial video", title: { en: "Make every frame count", ar: "كل فريم له قيمة" }, description: { en: "A fast, content-rich campaign language designed for a video-first rollout.", ar: "لغة حملة سريعة وغنية بالمحتوى مصممة لإطلاق فيديو أولاً." } },
  { page: 58, video: "assets/videos/pepsi-storyboard.mp4", category: "motion", categoryLabel: "AI video", title: { en: "Storyboard the impossible", ar: "ستوري بورد للمستحيل" }, description: { en: "AI-assisted visual development that turns a product thought into a cinematic sequence.", ar: "تطوير بصري بمساعدة AI يحول فكرة المنتج إلى تسلسل سينمائي." } },
  { page: 59, video: "assets/videos/from-frame-to-flavour.mp4", category: "motion", categoryLabel: "AI video", title: { en: "From frame to flavour", ar: "من الفريم إلى الإحساس" }, description: { en: "A storyboard system exploring texture, appetite and pacing before production begins.", ar: "نظام ستوري بورد يستكشف الخامة والشهية والإيقاع قبل بدء الإنتاج." } },
  { page: 60, video: "assets/videos/nymar-ai-hero.mp4", category: "motion", categoryLabel: "AI video", title: { en: "A new kind of hero", ar: "بطل بصري جديد" }, description: { en: "An AI video concept with a recognisable character, a strong world and a crisp visual hook.", ar: "مفهوم فيديو بالـAI بشخصية واضحة وعالم قوي وHook بصري مباشر." } },
  { page: 61, video: "assets/videos/the-product-in-its-world.mp4", category: "motion", categoryLabel: "AI video", title: { en: "The product in its world", ar: "المنتج داخل عالمه" }, description: { en: "A cinematic product moment made to feel tactile, bright and full of possibility.", ar: "لحظة سينمائية للمنتج تبدو ملموسة ومضيئة ومليئة بالإمكانيات." } },
  { page: 63, category: "branding", categoryLabel: "Visual collection", title: { en: "Character as a system", ar: "الشخصية كنظام" }, description: { en: "A visual collection exploring costume, character and world-building through a unified lens.", ar: "مجموعة بصرية تستكشف الأزياء والشخصية وبناء العالم من خلال عدسة موحدة." } },
  { page: 64, category: "motion", categoryLabel: "Visual collection", title: { en: "Culture, remixed", ar: "الثقافة بإيقاع جديد" }, description: { en: "A playful generative direction that brings a familiar public figure into a surreal world.", ar: "اتجاه توليدي مرح يضع شخصية عامة مألوفة داخل عالم سريالي." } }
];

const translations = {
  en: {
    navWork: "Selected work", navAbout: "About", navContact: "Contact", clientPortal: "Client portal", eyebrow: "Multidisciplinary creative professional",
    heroLineOne: "Creative", heroLineTwo: "designer.", heroLede: "I shape visual identities, campaigns and creative experiences with a clear point of view.", heroArabic: "أحوّل الأفكار إلى حضور بصري واضح، مؤثر، ومصمم ليصل إلى الناس.", exploreWork: "Explore the work", startProject: "Start a project", proofLine: "Trusted across brands, platforms and creative challenges.", heroCaption: "from brief to signature frame.",
    aboutEyebrow: "A little context", aboutTitle: "A visual thinker who<br /><em>builds momentum.</em>", aboutText: "With 9+ years across visual identity, advertising and creative production, Ahmed connects strategic thinking with a strong visual point of view. His practice moves from concept to execution — finding the idea, building the language and making every detail work harder.", aboutArabic: "خبرة تجمع بين التفكير الاستراتيجي، الحرفة البصرية، والتقنيات الجديدة لصناعة أعمال لها معنى وتأثير.", factYears: "years of experience", factClients: "clients & collaborators", factPosts: "social media posts", factKeyVisuals: "key visuals", capabilitiesLabel: "What I bring",
    workEyebrow: "The selected work", workTitle: "Built to be <em>remembered.</em>", approachEyebrow: "The approach", approachTitle: "Make the idea<br /><em>feel inevitable.</em>", approachText: "The best work is not decoration. It is a clear idea, translated with enough craft and character to stay with people.", stepOne: "Find the signal", stepOneText: "Start with the useful tension in the brief.", stepTwo: "Build the language", stepTwoText: "Create a visual system people can recognise.", stepThree: "Push the frame", stepThreeText: "Make the final expression feel fresh and ownable.",
    contactEyebrow: "Let’s make something land", contactTitle: "Have a brief?<br /><em>Bring it here.</em>", contactText: "Whether you need a campaign that cuts through, a visual identity with a point of view, or a creative partner for the next big idea — let’s talk.", openPortal: "Open the client portal", portalEyebrow: "For new collaborations", portalTitle: "A smoother start<br /><em>for your next brief.</em>", portalText: "Share your details and a few words about the brief. Your request goes straight to Ahmed for a quick follow-up.", benefitOne: "Share your brief securely", benefitTwo: "Keep project conversations organised", benefitThree: "Get a faster creative kickoff", nameLabel: "Full name", emailLabel: "Work email", companyLabel: "Company / brand", projectLabel: "What are you building?", messageLabel: "A quick note", submitPortal: "Request portal access", formNote: "No password required — your request goes directly to Ahmed.", footerLine: "Good ideas deserve a strong visual life."
  },
  ar: {
    navWork: "أعمال مختارة", navAbout: "نبذة", navContact: "تواصل", clientPortal: "بوابة العملاء", eyebrow: "مصمم إبداعي متعدد التخصصات",
    heroLineOne: "مصمم", heroLineTwo: "إبداعي.", heroLede: "أصنع هويات بصرية وحملات وتجارب إبداعية لها وجهة نظر واضحة.", heroArabic: "أحوّل الأفكار إلى حضور بصري واضح، مؤثر، ومصمم ليصل إلى الناس.", exploreWork: "استكشف الأعمال", startProject: "ابدأ مشروعاً", proofLine: "خبرة موثوقة عبر علامات ومنصات وتحديات إبداعية متنوعة.", heroCaption: "من الفكرة إلى التصميم النهائي.",
    aboutEyebrow: "نبذة سريعة", aboutTitle: "مصمم بصري<br /><em>يصنع الزخم.</em>", aboutText: "بخبرة تتجاوز 9 سنوات في الهويات البصرية والإعلان والإنتاج الإبداعي، يربط أحمد بين التفكير الاستراتيجي ووجهة النظر البصرية الواضحة. تبدأ ممارسته من الفكرة وتنتهي بالتنفيذ — اختيار الفكرة، وبناء اللغة، وجعل كل تفصيلة تعمل بشكل أقوى.", aboutArabic: "خبرة تجمع بين التفكير الاستراتيجي، الحرفة البصرية، والتقنيات الجديدة لصناعة أعمال لها معنى وتأثير.", factYears: "سنوات من الخبرة", factClients: "عميل ومتعاون", factPosts: "منشور سوشيال", factKeyVisuals: "Key Visual", capabilitiesLabel: "ما أقدمه",
    workEyebrow: "أعمال مختارة", workTitle: "أعمال <em>تُتذكر.</em>", approachEyebrow: "منهج العمل", approachTitle: "خلّي الفكرة<br /><em>تبدو حتمية.</em>", approachText: "أفضل عمل ليس مجرد زينة. هو فكرة واضحة، مترجمة بحرفة وشخصية كافيتين لتبقى مع الناس.", stepOne: "نجد الإشارة", stepOneText: "نبدأ بالتوتر المفيد داخل الـBrief.", stepTwo: "نبني اللغة", stepTwoText: "نصنع نظاماً بصرياً يسهل التعرف عليه.", stepThree: "نوسع الإطار", stepThreeText: "نجعل التعبير النهائي جديداً وقابلاً للامتلاك.",
    contactEyebrow: "خلّينا نطلق الفكرة", contactTitle: "عندك Brief؟<br /><em>ابدأ من هنا.</em>", contactText: "سواء كنت تحتاج حملة تلفت الانتباه، أو هوية بصرية لها شخصية، أو شريكاً إبداعياً للفكرة القادمة — خلّينا نتكلم.", openPortal: "افتح بوابة العملاء", portalEyebrow: "للتعاونات الجديدة", portalTitle: "بداية أسهل<br /><em>للمشروع القادم.</em>", portalText: "شارك بياناتك وبعض التفاصيل عن المشروع، وسيصل طلبك مباشرة إلى أحمد للمتابعة.", benefitOne: "شارك الـBrief بأمان", benefitTwo: "نظم محادثات المشروع", benefitThree: "ابدأ إبداعياً بشكل أسرع", nameLabel: "الاسم الكامل", emailLabel: "البريد المهني", companyLabel: "الشركة / العلامة", projectLabel: "ماذا تريد أن تبني؟", messageLabel: "ملاحظة سريعة", submitPortal: "اطلب دخول البوابة", formNote: "لا تحتاج إلى كلمة مرور — سيصل طلبك مباشرة إلى أحمد.", footerLine: "الأفكار الجيدة تستحق حياة بصرية قوية."
  }
};

let language = "en";
let visibleProjects = [...projects];
let activeProjectIndex = 0;
let cardImageTimers = [];
let modalImageTimer = 0;
let activeModalVideoIndex = 0;

const grid = document.querySelector("#project-grid");
const count = document.querySelector("#work-count");
const modal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#modal-image");
const modalVideo = document.querySelector("#modal-video");
const modalVideoSequence = document.querySelector("#modal-video-sequence");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalNumber = document.querySelector("#modal-number");
const modalProgress = document.querySelector("#modal-progress-bar");
const toast = document.querySelector("#toast");

const pad = (number) => String(number).padStart(2, "0");
const getProjectText = (project, key) => project[key][language];
const getProjectVideos = (project) => project.videos || (project.video ? [project.video] : []);

function renderProjects(filter = "all") {
  cardImageTimers.forEach((timer) => clearInterval(timer));
  cardImageTimers = [];
  visibleProjects = filter === "all" ? [...projects] : projects.filter((project) => project.category === filter);
  count.textContent = visibleProjects.length;
  grid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card" data-project-index="${index}" tabindex="0" role="button" aria-label="Open ${getProjectText(project, "title")}" style="animation-delay:${Math.min(index * 35, 520)}ms">
      <div class="project-card-media" data-page="${project.page}">
        ${getProjectVideos(project).length ? `<video class="project-preview-video" src="${getProjectVideos(project)[0]}" muted loop playsinline preload="metadata" ${matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : "autoplay"} aria-label="${getProjectText(project, "title")}"></video>` : project.images ? `<div class="project-image-stack">${project.images.map((source, imageIndex) => `<img class="project-cycle-image ${imageIndex === 0 ? "is-active" : ""}" src="${source}" alt="${getProjectText(project, "title")}" loading="lazy" />`).join("")}</div>` : `<img src="assets/pages/page-${pad(project.page)}.jpg" alt="${getProjectText(project, "title")}" loading="lazy" />`}
        <span class="project-index">${pad(index + 1)} / ${pad(visibleProjects.length)}</span>
        <span class="project-hover">↗</span>
      </div>
      <div class="project-card-body"><span class="project-category">${project.categoryLabel}</span><h3>${getProjectText(project, "title")}</h3><p>${getProjectText(project, "description")}</p></div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-image-stack").forEach((stack) => {
    const slides = [...stack.querySelectorAll(".project-cycle-image")];
    if (slides.length < 2) return;
    let active = 0;
    cardImageTimers.push(setInterval(() => {
      slides[active].classList.remove("is-active");
      active = (active + 1) % slides.length;
      slides[active].classList.add("is-active");
    }, 4200));
  });

  grid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openModal(Number(card.dataset.projectIndex));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
  });

  grid.querySelectorAll(".project-preview-video").forEach((video) => {
    const revealVideo = () => video.classList.add("is-ready");
    video.addEventListener("loadeddata", revealVideo, { once: true });
    video.addEventListener("playing", revealVideo, { once: true });
    if (video.readyState >= 2) revealVideo();
  });
}

function updateModal() {
  const project = visibleProjects[activeProjectIndex];
  if (!project) return;
  clearInterval(modalImageTimer);
  const videos = getProjectVideos(project);
  activeModalVideoIndex = 0;
  if (videos.length) {
    modalVideo.classList.remove("is-ready");
    modalVideo.src = videos[0];
    modalVideo.hidden = false;
    modalImage.hidden = true;
    modalVideo.load();
    modalVideoSequence.hidden = videos.length < 2;
    modalVideoSequence.textContent = videos.length > 1 ? `${pad(1)} / ${pad(videos.length)}` : "";
  } else {
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.hidden = true;
    modalVideoSequence.hidden = true;
    modalVideoSequence.textContent = "";
    modalImage.hidden = false;
    const images = project.images || [`assets/pages/page-${pad(project.page)}.jpg`];
    let activeImage = 0;
    modalImage.src = images[activeImage];
    modalImage.alt = getProjectText(project, "title");
    if (images.length > 1) modalImageTimer = setInterval(() => {
      activeImage = (activeImage + 1) % images.length;
      modalImage.src = images[activeImage];
    }, 4200);
  }
  modalCategory.textContent = project.categoryLabel;
  modalTitle.innerHTML = getProjectText(project, "title");
  modalDescription.textContent = getProjectText(project, "description");
  modalNumber.textContent = `${pad(activeProjectIndex + 1)} / ${pad(visibleProjects.length)}`;
  modalProgress.style.width = `${((activeProjectIndex + 1) / visibleProjects.length) * 100}%`;
}

modalVideo.addEventListener("ended", () => {
  const project = visibleProjects[activeProjectIndex];
  const videos = project ? getProjectVideos(project) : [];
  if (activeModalVideoIndex >= videos.length - 1) return;
  activeModalVideoIndex += 1;
  modalVideo.classList.remove("is-ready");
  modalVideo.src = videos[activeModalVideoIndex];
  modalVideo.load();
  modalVideoSequence.textContent = `${pad(activeModalVideoIndex + 1)} / ${pad(videos.length)}`;
  modalVideo.play().catch(() => {});
});

modalVideo.addEventListener("loadeddata", () => modalVideo.classList.add("is-ready"));
modalVideo.addEventListener("playing", () => modalVideo.classList.add("is-ready"));

function openModal(index) {
  activeProjectIndex = index;
  updateModal();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  if (getProjectVideos(visibleProjects[index]).length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) modalVideo.play().catch(() => {});
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalVideo.pause();
  clearInterval(modalImageTimer);
}

function moveModal(direction) {
  activeProjectIndex = (activeProjectIndex + direction + visibleProjects.length) % visibleProjects.length;
  updateModal();
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelector("[data-language-toggle]").textContent = language === "en" ? "عربي" : "EN";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  const activeFilter = document.querySelector(".filter-button.active")?.dataset.filter || "all";
  renderProjects(activeFilter);
  if (modal.classList.contains("is-open")) updateModal();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => { item.classList.remove("active"); item.setAttribute("aria-selected", "false"); });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    keepFilterVisible(button);
    renderProjects(button.dataset.filter);
  });
});

function keepFilterVisible(button) {
  if (window.innerWidth > 650) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  button.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
}

window.addEventListener("resize", () => {
  const activeFilter = document.querySelector(".filter-button.active");
  if (activeFilter) keepFilterVisible(activeFilter);
}, { passive: true });

const languageToggle = document.querySelector("[data-language-toggle]");
if (languageToggle) languageToggle.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
document.querySelectorAll("[data-close-modal]").forEach((element) => element.addEventListener("click", closeModal));
document.querySelector("#modal-prev").addEventListener("click", () => moveModal(-1));
document.querySelector("#modal-next").addEventListener("click", () => moveModal(1));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (!modal.classList.contains("is-open")) return;
  if (event.key === "ArrowRight") moveModal(1);
  if (event.key === "ArrowLeft") moveModal(-1);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    if (entry.target.matches(".about-facts")) animateFactCounters(entry.target);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function animateFactCounters(container) {
  const counters = container.querySelectorAll(".fact-number[data-count]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const suffix = counter.dataset.suffix || "";
    const render = (value) => { counter.textContent = `+${value}${suffix}`; };
    if (reducedMotion) {
      render(target);
      return;
    }
    const duration = 1450;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      render(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    render(0);
    requestAnimationFrame(tick);
  });
}

document.querySelectorAll("[data-tilt]").forEach((element) => {
  element.addEventListener("pointermove", (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    element.style.transform = `rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
  });
  element.addEventListener("pointerleave", () => { element.style.transform = ""; });
});

const portalForm = document.querySelector("#portal-form");
portalForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector("button[type=submit]");
  const originalLabel = submitButton.querySelector("[data-i18n]").textContent;
  submitButton.disabled = true;
  submitButton.querySelector("[data-i18n]").textContent = "Sending...";
  try {
    const submission = Object.fromEntries(new FormData(form).entries());
    submission._replyto = submission.email;
    const response = await fetch(form.action, { method: "POST", body: JSON.stringify(submission), headers: { "Content-Type": "application/json", Accept: "application/json" } });
    if (!response.ok) throw new Error("Request failed");
    toast.textContent = "Request sent — Ahmed will get back to you shortly.";
    toast.classList.add("is-visible");
    form.reset();
  } catch (error) {
    toast.textContent = "Could not send right now. Please use the email link below.";
    toast.classList.add("is-visible");
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("[data-i18n]").textContent = originalLabel;
    window.setTimeout(() => toast.classList.remove("is-visible"), 5200);
  }
});

renderProjects();

const cursorGlow = document.querySelector(".cursor-glow");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (cursorGlow && finePointer && !reducedMotion) {
  const interactiveSelector = "a, button, [role='button'], [data-close-modal], input, select, textarea";
  let pointerX = 0;
  let pointerY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let pointerFrame = 0;
  let clickTimer = 0;
  let hasPointerPosition = false;
  const moveRing = () => {
    const deltaX = pointerX - cursorX;
    const deltaY = pointerY - cursorY;
    cursorX += deltaX * .18;
    cursorY += deltaY * .18;
    cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    cursorGlow.classList.add("is-active");
    if (Math.abs(deltaX) > .25 || Math.abs(deltaY) > .25) pointerFrame = window.requestAnimationFrame(moveRing);
    else {
      cursorX = pointerX;
      cursorY = pointerY;
      cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      pointerFrame = 0;
    }
  };
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!hasPointerPosition) {
      cursorX = pointerX;
      cursorY = pointerY;
      hasPointerPosition = true;
    }
    const overControl = event.target instanceof Element && event.target.closest(interactiveSelector);
    cursorGlow.classList.toggle("is-over-control", Boolean(overControl));
    if (!pointerFrame) pointerFrame = window.requestAnimationFrame(moveRing);
  }, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !(event.target instanceof Element) || !event.target.closest(interactiveSelector)) return;
    cursorGlow.classList.remove("is-clicking");
    void cursorGlow.offsetWidth;
    cursorGlow.classList.add("is-clicking");
    window.clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => cursorGlow.classList.remove("is-clicking"), 780);
  });
  document.documentElement.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-active", "is-over-control", "is-clicking"));
}
