import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "fr" | "en" | "zh" | "ar";

export const LANGUAGES: { code: Language; label: string; native: string; dir: "ltr" | "rtl" }[] = [
  { code: "fr", label: "FR", native: "Français", dir: "ltr" },
  { code: "en", label: "EN", native: "English", dir: "ltr" },
  { code: "zh", label: "ZH-CN", native: "中文", dir: "ltr" },
  { code: "ar", label: "AR", native: "العربية", dir: "rtl" },
];

export interface SiteCopy {
  nav: {
    home: string;
    expertise: string;
    contact: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    cta: string;
  };
  trust: {
    title: string;
    paragraphs: string[];
    cta: string;
  };
  crucial: {
    title: string;
    body: string;
    cta: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: { quote: string; author: string }[];
  };
  expertise: {
    title: string;
    columns: string[][];
    servicesTitle: string;
    servicesSubtitle: string;
    services: string[];
    approachTitle: string;
    approachIntro: string;
    pillars: { number: string; title: string; description: string }[];
    corridorTitle: string;
    corridorBody: string;
    valuesTitle: string;
    values: { title: string; description: string }[];
  };
  contact: {
    title: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    hoursTitle: string;
    weekdaysLabel: string;
    weekdaysHours: string;
    saturdayLabel: string;
    saturdayHours: string;
    sundayClosed: string;
    followTitle: string;
    linkedinLabel: string;
    inclusivity: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const COPY: Record<Language, SiteCopy> = {
  fr: {
    nav: {
      home: "Accueil",
      expertise: "Expertise & Services",
      contact: "Contact",
    },
    hero: {
      headline: "AGENCE DE CONSEIL EN DÉVELOPPEMENT D’AFFAIRES ET LOBBYING",
      subtitle:
        "Nous créons des passerelles entre les personnes, les entreprises, les investisseurs, les porteurs de projets et les opportunités économiques.",
      cta: "EN SAVOIR PLUS",
    },
    trust: {
      title: "La confiance de nos clients depuis 2018",
      paragraphs: [
        "Depuis 2018, nous avons fait des rencontres, des relations et des opportunités le point de départ de notre engagement professionnel.",
        "Nous croyons au pouvoir des réseaux lorsqu’ils sont construits sur la confiance, à la force des partenariats lorsqu’ils répondent à des intérêts communs et à la valeur des idées lorsqu’elles trouvent les bons interlocuteurs pour prendre forme.",
        "C’est cette conviction qui guide notre démarche : connecter les ambitions aux ressources, les projets aux compétences et les acteurs aux opportunités qui peuvent faire la différence.",
      ],
      cta: "NOS DOMAINES D’EXPERTISE",
    },
    crucial: {
      title: "À vos côtés au moment crucial",
      body: "Nous abordons chaque dossier avec soin, clarté et une attention particulière portée à vos intérêts. Notre équipe est là pour vous guider, vous soutenir et obtenir des résultats, à chaque étape.",
      cta: "CONTACTEZ-NOUS",
    },
    testimonials: {
      title: "RETOURS CLIENTS",
      subtitle: "Pourquoi faire appel à nous ?",
      items: [
        {
          quote:
            "Ce que nous avons particulièrement apprécié chez Asopo & Co, c’est leur capacité à comprendre rapidement nos enjeux et à identifier les interlocuteurs pertinents. Au-delà du conseil, nous avons trouvé un partenaire capable de créer des passerelles et de faire avancer les choses.",
          author: "Koffi Amegah",
        },
        {
          quote:
            "Dans le développement de nos activités, les bonnes connexions sont essentielles. Asopo & Co a su nous apporter une lecture différente de nos besoins et faciliter des échanges qui auraient été difficiles à initier seuls. Une collaboration appréciable par sa pertinence et son professionnalisme.",
          author: "Aïssata Koné",
        },
        {
          quote:
            "J’ai été marqué par leur capacité à voir au-delà de la demande initiale. Asopo & Co ne se contente pas de mettre des personnes en relation : l’équipe cherche à comprendre les intérêts de chacun et à construire des collaborations qui ont du sens. C’est une approche que je recommande.",
          author: "Mawuli Adjovi",
        },
      ],
    },
    expertise: {
      title: "NOS DOMAINES D’EXPERTISE",
      columns: [
        ["BUSINESS & DÉVELOPPEMENT", "AGRICULTURE & AGRO-INDUSTRIE"],
        ["TALENTS & INDUSTRIES CRÉATIVES", "PARTENARIATS & INTERMÉDIATION"],
        ["ÉNERGIE & DIGITAL", "IMMOBILIER & PATRIMOINE", "INSTITUTIONNEL"],
      ],
      servicesTitle: "NOS SERVICES",
      servicesSubtitle:
        "Des solutions professionnelles pour accompagner votre activité et créer de la valeur",
      services: [
        "CONSEIL STRATÉGIQUE",
        "MISE EN RELATION QUALIFIÉE",
        "STRUCTURATION & FINANCEMENT DE PME",
        "RECHERCHE D’OPPORTUNITÉS",
        "COMMUNICATION & POSITIONNEMENT",
      ],
      approachTitle: "Comprendre. Connecter. Construire.",
      approachIntro:
        "Notre activité s’articule autour de trois métiers complémentaires, pensés pour transformer vos intentions en collaborations concrètes.",
      pillars: [
        {
          number: "01",
          title: "Intermédiation & Apport d’affaires",
          description:
            "Mise en relation qualifiée entre entreprises et partenaires, identification d’opportunités commerciales, recherche d’investisseurs et facilitation de transactions.",
        },
        {
          number: "02",
          title: "Conseil, Structuration & Financement des PME",
          description:
            "Analyse et qualification des opportunités, structuration de projets et d’offres commerciales, préparation des démarches de financement.",
        },
        {
          number: "03",
          title: "Facilitation de partenariats",
          description:
            "Recherche de partenaires stratégiques, facilitation de partenariats commerciaux et institutionnels, accès à de nouveaux marchés et réseaux.",
        },
      ],
      corridorTitle: "Ancrage opérationnel Abidjan – Lomé",
      corridorBody:
        "Asopò & Co. développe prioritairement ses activités entre la Côte d’Ivoire et le Togo, facilitant les échanges transfrontaliers et la circulation des opportunités sur les marchés africains.",
      valuesTitle: "Ce qui nous distingue",
      values: [
        {
          title: "La pertinence",
          description:
            "Identifier les bons interlocuteurs et les opportunités qui ont du sens.",
        },
        {
          title: "La confiance",
          description:
            "Construire des relations fondées sur la discrétion, la transparence et le respect des engagements.",
        },
        {
          title: "La concrétisation",
          description:
            "Faire passer les relations et les opportunités du stade de l’intention à celui de l’action.",
        },
      ],
    },
    contact: {
      title: "CONTACTS",
      addressLabel: "Adresse",
      address: "06 BP 228 Abidjan 06",
      phoneLabel: "Téléphone",
      phone: "+225 07 87 38 19 38",
      emailLabel: "E-mail",
      email: "asopoandco@gmail.com",
      hoursTitle: "HEURES D’OUVERTURE",
      weekdaysLabel: "Du lundi au vendredi",
      weekdaysHours: "De 8 h à 21 h",
      saturdayLabel: "Samedi",
      saturdayHours: "9 h à 12 h",
      sundayClosed: "Fermé le dimanche",
      followTitle: "SUIVEZ-NOUS EN LIGNE",
      linkedinLabel: "LinkedIn",
      inclusivity:
        "Nous sommes un milieu de travail inclusif. Veuillez nous envoyer un e-mail pour nous faire part de tout aménagement dont vous pourriez avoir besoin.",
    },
    footer: {
      tagline: "The Business Connection Company. Comprendre. Connecter. Construire.",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      home: "Home",
      expertise: "Expertise & Services",
      contact: "Contact",
    },
    hero: {
      headline: "BUSINESS DEVELOPMENT AND LOBBYING CONSULTANCY",
      subtitle:
        "We build connections among people, businesses, investors, project leaders, and economic opportunities.",
      cta: "LEARN MORE",
    },
    trust: {
      title: "Our customers’ trust since 2018",
      paragraphs: [
        "Since 2018, encounters, relationships, and opportunities have formed the foundation of our professional commitment.",
        "We believe in the power of networks built on trust, the strength of partnerships grounded in shared interests, and the value of ideas brought to life by the right people.",
        "This conviction guides our approach: connecting ambitions with resources, projects with skills, and stakeholders with opportunities capable of making a difference.",
      ],
      cta: "OUR AREAS OF EXPERTISE",
    },
    crucial: {
      title: "By your side when it matters most",
      body: "We approach every case with care, clarity, and a steadfast focus on your interests. Our team is here to guide and support you while pursuing the best possible results at every stage.",
      cta: "CONTACT US",
    },
    testimonials: {
      title: "CUSTOMER FEEDBACK",
      subtitle: "Why choose our firm?",
      items: [
        {
          quote:
            "What we particularly appreciated about Asopo & Co. was their ability to quickly understand our challenges and identify the relevant contacts. More than an advisor, they proved to be a partner capable of building bridges and delivering results.",
          author: "Koffi Amegah",
        },
        {
          quote:
            "In developing our business, strong connections are essential. Asopo & Co offered us a fresh perspective on our needs and facilitated exchanges that would have been difficult to initiate independently. We greatly valued the collaboration for its relevance and professionalism.",
          author: "Aïssata Koné",
        },
        {
          quote:
            "I was impressed by their ability to look beyond the initial request. Asopo & Co. does more than connect people; the team seeks to understand each party’s interests and foster meaningful collaborations. It is an approach I highly recommend.",
          author: "Mawuli Adjovi",
        },
      ],
    },
    expertise: {
      title: "OUR AREAS OF EXPERTISE",
      columns: [
        ["BUSINESS AND DEVELOPMENT", "AGRICULTURE & AGRIBUSINESS"],
        ["TALENT AND CREATIVE INDUSTRIES", "PARTNERSHIPS & INTERMEDIATION"],
        ["ENERGY & DIGITAL", "REAL ESTATE & HERITAGE", "INSTITUTIONAL"],
      ],
      servicesTitle: "OUR SERVICES",
      servicesSubtitle:
        "Professional solutions that support your business and create lasting value",
      services: [
        "STRATEGIC GUIDANCE",
        "QUALIFIED MATCHMAKING",
        "SME STRUCTURING AND FINANCING",
        "PURSUING OPPORTUNITIES",
        "COMMUNICATION & POSITIONING",
      ],
      approachTitle: "Understand. Connect. Build.",
      approachIntro:
        "Our work is built around three complementary pillars designed to turn intentions into concrete collaborations.",
      pillars: [
        {
          number: "01",
          title: "Intermediation & Business Introducer",
          description:
            "Qualified introductions between companies and partners, commercial opportunity sourcing, investor outreach, and deal facilitation.",
        },
        {
          number: "02",
          title: "SME Advisory, Structuring & Financing",
          description:
            "Opportunity qualification, project and commercial offer structuring, and preparation for partner and financing outreach.",
        },
        {
          number: "03",
          title: "Partnership Facilitation",
          description:
            "Strategic partner sourcing, commercial and institutional partnership facilitation, and access to new markets and networks.",
        },
      ],
      corridorTitle: "Abidjan – Lomé Operational Corridor",
      corridorBody:
        "Asopò & Co. primarily operates between Côte d’Ivoire and Togo, facilitating cross-border exchanges and connecting economic stakeholders across African markets.",
      valuesTitle: "What sets us apart",
      values: [
        {
          title: "Relevance",
          description: "Identifying the right decision-makers and meaningful opportunities.",
        },
        {
          title: "Trust",
          description:
            "Building professional relationships grounded in discretion, transparency, and commitment.",
        },
        {
          title: "Execution",
          description: "Turning introductions and opportunities from intention into concrete action.",
        },
      ],
    },
    contact: {
      title: "CONTACT",
      addressLabel: "Address",
      address: "06 BP 228 Abidjan 06",
      phoneLabel: "Phone",
      phone: "+225 07 87 38 19 38",
      emailLabel: "Email",
      email: "asopoandco@gmail.com",
      hoursTitle: "OPERATING HOURS",
      weekdaysLabel: "Monday through Friday",
      weekdaysHours: "From 8:00 a.m. to 9:00 p.m.",
      saturdayLabel: "Saturday",
      saturdayHours: "9 a.m. to 12 p.m.",
      sundayClosed: "Closed on Sundays",
      followTitle: "FOLLOW US ONLINE",
      linkedinLabel: "LinkedIn",
      inclusivity:
        "We are committed to maintaining an inclusive workplace. Please email us to let us know if you require any accommodations.",
    },
    footer: {
      tagline: "The Business Connection Company. Understand. Connect. Build.",
      rights: "All rights reserved.",
    },
  },
  zh: {
    nav: {
      home: "首页",
      expertise: "专业领域与服务",
      contact: "联系我们",
    },
    hero: {
      headline: "商业发展与游说咨询机构",
      subtitle: "我们致力于为个人、企业、投资者、项目负责人及经济机遇搭建桥梁。",
      cta: "进一步了解",
    },
    trust: {
      title: "自2018年以来，我们始终赢得客户的信任",
      paragraphs: [
        "自2018年以来，我们始终将相遇、建立关系与把握机遇视为职业承诺的起点。",
        "我们相信，建立在信任之上的网络蕴含强大力量；我们相信，回应共同利益的伙伴关系更加稳固；我们相信，当想法遇到合适的人并得以实现时，便更具价值。",
        "正是这一信念指引着我们的方法：将抱负与资源相联，将项目与技能相配，将行动者与能够促成改变的机遇相连。",
      ],
      cta: "我们的专业领域",
    },
    crucial: {
      title: "在关键时刻伴您左右",
      body: "我们认真对待每一项委托，思路清晰，始终以您的利益为核心。我们的团队将全程为您提供专业指导与支持，助您争取理想结果。",
      cta: "联系我们",
    },
    testimonials: {
      title: "客户反馈",
      subtitle: "为什么选择我们公司？",
      items: [
        {
          quote:
            "我们尤其欣赏 Asopo & Co 的一点，是他们能够迅速了解我们面临的挑战，并找到合适的联系人。除了提供建议，他们还为我们找到了一位能够搭建桥梁、推动事情进展的合作伙伴。",
          author: "科菲·阿梅加 (Koffi Amegah)",
        },
        {
          quote:
            "在业务发展过程中，良好的人脉关系至关重要。Asopo & Co 为我们提供了审视自身需求的新视角，并促成了我们难以独立开展的交流。此次合作因其务实性与专业性而广受赞誉。",
          author: "艾莎塔·科内 (Aïssata Koné)",
        },
        {
          quote:
            "我对他们超越最初需求的洞察力印象深刻。Asopo & Co 不仅负责牵线搭桥，其团队还致力于深入了解各方利益，并建立富有意义的合作关系。我高度推荐这种合作方式。",
          author: "马武利·阿乔维 (Mawuli Adjovi)",
        },
      ],
    },
    expertise: {
      title: "我们的专业领域",
      columns: [
        ["业务与发展", "农业与综合农业企业"],
        ["人才与创意产业", "合作关系与中介对接"],
        ["能源与数字技术", "房地产与资产", "机构合作"],
      ],
      servicesTitle: "我们的服务",
      servicesSubtitle: "专业解决方案助推业务发展，持续创造价值",
      services: [
        "战略建议",
        "精准商业对接",
        "中小企业架构与融资",
        "寻找商业机会",
        "沟通与品牌定位",
      ],
      approachTitle: "理解 · 连接 · 共建",
      approachIntro: "我们的业务围绕三大互补支柱展开，致力于将合作意向转化为切实成果。",
      pillars: [
        {
          number: "01",
          title: "商业中介与业务引荐",
          description: "精准对接企业与合作伙伴，发掘商业机遇，对接投资者并促成交易落地。",
        },
        {
          number: "02",
          title: "中小企业咨询、架构与融资",
          description: "机会分析与评估、项目与商业方案架构设计，以及融资与合作前期筹备。",
        },
        {
          number: "03",
          title: "战略合作伙伴促成",
          description: "寻访战略伙伴，促成商业与机构间合作，助力进入新市场与新网络。",
        },
      ],
      corridorTitle: "阿比让 – 洛美核心走廊",
      corridorBody:
        "Asopò & Co. 重点深耕科特迪瓦与多哥市场，促进跨境交流，助力非洲市场的机遇与资源高效流通。",
      valuesTitle: "我们的核心优势",
      values: [
        { title: "精准匹配", description: "识别关键决策者与真正有价值的商业机遇。" },
        { title: "值得信赖", description: "以审慎、透明与守信为基石建立长期合作关系。" },
        { title: "务实落地", description: "推动合作从意向阶段迈向实质性成果。" },
      ],
    },
    contact: {
      title: "联系我们",
      addressLabel: "地址",
      address: "06 BP 228 阿比让 06",
      phoneLabel: "电话",
      phone: "+225 07 87 38 19 38",
      emailLabel: "电子邮件",
      email: "asopoandco@gmail.com",
      hoursTitle: "营业时间",
      weekdaysLabel: "周一至周五",
      weekdaysHours: "上午8点至晚上9点",
      saturdayLabel: "星期六",
      saturdayHours: "上午9点至中午12点",
      sundayClosed: "周日休息",
      followTitle: "在线关注我们",
      linkedinLabel: "领英 (LinkedIn)",
      inclusivity:
        "我们致力于营造包容的工作环境。如需任何便利支持，请通过电子邮件与我们联系。",
    },
    footer: {
      tagline: "The Business Connection Company. 理解 · 连接 · 共建。",
      rights: "保留所有权利。",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      expertise: "مجالات الخبرة والخدمات",
      contact: "تواصل معنا",
    },
    hero: {
      headline: "وكالة استشارية متخصصة في تطوير الأعمال والتأثير في السياسات",
      subtitle:
        "نحن نبني جسوراً بين الأفراد والشركات والمستثمرين ورواد الأعمال والفرص الاقتصادية.",
      cta: "اعرف المزيد",
    },
    trust: {
      title: "ثقة عملائنا منذ عام 2018",
      paragraphs: [
        "منذ عام 2018، جعلنا اللقاءات والعلاقات والفرص منطلقاً لالتزامنا المهني.",
        "نؤمن بقوة الشبكات حين تُبنى على الثقة، وبقوة الشراكات حين تستجيب للمصالح المشتركة، وبقيمة الأفكار حين تجد الأشخاص المناسبين لتجسيدها.",
        "إن هذا اليقين هو ما يوجه نهجنا: مواءمة الطموحات مع الموارد، والمشاريع مع المهارات، والجهات الفاعلة مع الفرص القادرة على إحداث فرق.",
      ],
      cta: "مجالات خبراتنا",
    },
    crucial: {
      title: "إلى جانبك في اللحظة الحاسمة",
      body: "نتعامل مع كل ملف بعناية ووضوح، مع التركيز الكامل على مصالحكم. فريقنا موجود لإرشادكم ودعمكم وتحقيق النتائج المرجوة في كل خطوة.",
      cta: "تواصل معنا",
    },
    testimonials: {
      title: "تقييمات العملاء",
      subtitle: "لماذا تختار شركتنا؟",
      items: [
        {
          quote:
            "ما أثار إعجابنا بشكل خاص لدى شركة أسوبو وشركاه هو قدرتها على فهم تحدياتنا بسرعة وتحديد جهات الاتصال المناسبة. وإلى جانب تقديم المشورة، وجدنا فيها شريكاً قادراً على بناء جسور التواصل وإنجاز المهام.",
          author: "كوفي أميغاه",
        },
        {
          quote:
            "في تطوير أعمالنا، تُعدّ العلاقات المتينة أمراً أساسياً. وقد تمكّنت شركة أسوبو وشركاه من تقديم منظور جديد لاحتياجاتنا، وتيسير تبادل المعلومات الذي كان من الصعب علينا تحقيقه بمفردنا. إنه تعاون بالغ القيمة لما اتسم به من أهمية واحترافية.",
          author: "عائشة كونيه",
        },
        {
          quote:
            "أُعجبت بقدرتهم على تجاوز الطلب الأولي. فلا تقتصر مهمة شركة أسوبو وشركاه على ربط الأشخاص فحسب، بل يسعى فريقها إلى فهم مصالح جميع الأطراف وبناء شراكات مثمرة. إنه نهج أوصي به بشدة.",
          author: "ماولي أدجوفي",
        },
      ],
    },
    expertise: {
      title: "مجالات خبراتنا",
      columns: [
        ["الأعمال والتطوير", "الزراعة والأنشطة الزراعية"],
        ["المواهب والصناعات الإبداعية", "الشراكات والوساطة"],
        ["الطاقة والتحول الرقمي", "العقارات والتراث", "الشؤون المؤسسية"],
      ],
      servicesTitle: "خدماتنا",
      servicesSubtitle: "حلول احترافية لتعزيز أعمالك وخلق قيمة مضافة",
      services: [
        "الاستشارات الاستراتيجية",
        "التوفيق بين الشركاء المؤهلين",
        "هيكلة وتمويل المؤسسات الصغيرة والمتوسطة",
        "استكشاف الفرص",
        "الاتصال والتموضع الاستراتيجي",
      ],
      approachTitle: "نفهم. نربط. نبني.",
      approachIntro:
        "يرتكز نشاطنا على ثلاثة محاور متكاملة لتحويل النوايا إلى شراكات ملموسة ومستدامة.",
      pillars: [
        {
          number: "01",
          title: "الوساطة وتطوير الأعمال",
          description:
            "الربط المؤهل بين الشركات والشركاء، تحديد الفرص التجارية، البحث عن المستثمرين وتيسير الصفقات.",
        },
        {
          number: "02",
          title: "الاستشارة وهيكلة وتمويل المؤسسات الصغيرة والمتوسطة",
          description:
            "تحليل وتأهيل الفرص، هيكلة المشاريع والعروض التجارية، وتحضير ملفات الشراكة والتمويل.",
        },
        {
          number: "03",
          title: "تيسير الشراكات الاستراتيجية",
          description:
            "البحث عن شركاء استراتيجيين، وتسهيل الشراكات التجارية والمؤسسية والوصول إلى أسواق جديدة.",
        },
      ],
      corridorTitle: "نطاق عملنا بين أبيدجان ولومي",
      corridorBody:
        "تطور شركة أسوبو وشركاه أنشطتها بشكل أساسي بين كوت ديفوار وتوغو، لتسهيل التبادلات العابرة للحدود وربط الفاعلين الاقتصاديين في الأسواق الأفريقية.",
      valuesTitle: "ما يميزنا",
      values: [
        { title: "الملاءمة", description: "تحديد الجهات الفاعلة المناسبة والفرص ذات القيمة الحقيقية." },
        {
          title: "الثقة",
          description: "بناء علاقات مهنية قائمة على السرية والشفافية واحترام الالتزامات.",
        },
        {
          title: "التجسيد",
          description: "تحويل العلاقات والفرص من مرحلة النية إلى التنفيذ الفعلي.",
        },
      ],
    },
    contact: {
      title: "تواصل معنا",
      addressLabel: "العنوان",
      address: "06 BP 228 أبيدجان 06",
      phoneLabel: "الهاتف",
      phone: "+225 07 87 38 19 38",
      emailLabel: "البريد الإلكتروني",
      email: "asopoandco@gmail.com",
      hoursTitle: "ساعات العمل",
      weekdaysLabel: "من الاثنين إلى الجمعة",
      weekdaysHours: "من الساعة الثامنة صباحاً حتى الساعة التاسعة مساءً",
      saturdayLabel: "السبت",
      saturdayHours: "من الساعة التاسعة صباحاً حتى الساعة الثانية عشرة ظهراً",
      sundayClosed: "مغلق يوم الأحد",
      followTitle: "تابعونا عبر الإنترنت",
      linkedinLabel: "لينكد إن (LinkedIn)",
      inclusivity:
        "نحن بيئة عمل شاملة للجميع. يُرجى التواصل معنا عبر البريد الإلكتروني لإبلاغنا بأي ترتيبات قد تحتاجون إليها.",
    },
    footer: {
      tagline: "The Business Connection Company. نفهم. نربط. نبني.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};

const STORAGE_KEY = "asopo_lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  dir: "ltr" | "rtl";
  t: SiteCopy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && saved in COPY) {
      setLangState(saved);
    }
  }, []);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir, t: COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}