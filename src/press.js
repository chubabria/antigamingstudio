// პრესკიტის ტექსტები (/press/ და /en/press/). ფაქტები Steam-ის გვერდიდანაა.
// ენების რაოდენობა განზრახ არ წერია: პლეიტესტის ბილდში თარგმანები ჯერ არ არის.
export const pressEmail = 'press@antigamingstudio.ge';
export const supportEmail = 'support@antigamingstudio.ge';

// დიდი ფაილები GitHub Release-ზეა, რომ რეპო და საიტი მსუბუქი დარჩეს.
const release = 'https://github.com/chubabria/antigamingstudio/releases/download/press-kit/';
export const files = {
  kit: { href: release + 'PlagueDoctor_PressKit.zip', size: '88 MB' },
  trailer: { href: release + 'PlagueDoctor_Gameplay_Trailer_1080p60.mp4', size: '167 MB' },
};

export const shots = [
  ['01_orc_in_blast', 'Orc Warlord form caught in the Lich’s blast', 'ორკების ბელადის ფორმა ლიჩის აფეთქებაში'],
  ['02_boss_fight_brute', 'Boss fight: the Orc Warlord', 'ბოსთან ბრძოლა: ორკების ბელადი'],
  ['03_become_the_boss', 'Taking the form of the dead boss', 'მკვდარი ბოსის ფორმის მიღება'],
  ['04_orc_hits_lich_112', 'Hitting the Lich in the Orc Warlord’s body', 'ლიჩთან ბრძოლა ორკების ბელადის სხეულით'],
  ['05_crossbow_horde', 'Alchemical crossbow against a horde in the village', 'ალქიმიური არბალეტი ურდოს წინააღმდეგ სოფელში'],
  ['06_lich_cross_blast', 'The Lich’s rune explosion', 'ლიჩის რუნების აფეთქება'],
  ['07_boss_form_bridge', 'Orc Warlord form on the cave bridge', 'ორკების ბელადის ფორმა გამოქვაბულის ხიდზე'],
  ['08_claws_camp', 'Clawed gauntlets in a goblin camp', 'კლანჭებიანი ხელთათმანები გობლინების ბანაკში'],
  ['09_lich_duel_crossbow', 'Crossbow duel with the Lich', 'არბალეტით დუელი ლიჩთან'],
  ['10_claws_crypt', 'Clawed gauntlets in the catacombs', 'კლანჭებიანი ხელთათმანები კატაკომბებში'],
];

export const art = [
  ['keyart_wide.webp', 'Key art, no text · 3840×1240', 'მთავარი არტი, ტექსტის გარეშე · 3840×1240', 'wide'],
  ['keyart_header.webp', 'Header with logo · 920×430', 'ჰედერი ლოგოთი · 920×430', ''],
  ['keyart_vertical.webp', 'Vertical key art · 748×896', 'ვერტიკალური არტი · 748×896', 'tall'],
  ['logo_white.png', 'Logo, white, transparent PNG', 'ლოგო, თეთრი, გამჭვირვალე PNG', 'lockup'],
];

export const press = {
  en: {
    title: 'Press kit: Plague Doctor VS The Profane | Anti-Gaming Studio',
    description: 'Press kit for Plague Doctor VS The Profane: fact sheet, trailer, screenshots, key art, logo and press contact.',
    nav: 'Press',
    kicker: 'Press kit',
    lead: 'Kill a boss. Become it. An isometric dark fantasy hack-and-slash where every power poisons you.',
    getKit: 'Download everything', getTrailer: 'Download the trailer', kitNote: 'Screenshots, key art, logos, gameplay GIFs and a fact sheet. The trailer is a separate file.',
    facts: 'Fact sheet',
    rows: [
      ['Game', 'Plague Doctor VS The Profane'],
      ['Developer', 'Anti-Gaming Studio, Georgia (the country)'],
      ['Publisher', 'Self-published'],
      ['Genre', 'Isometric hack-and-slash'],
      ['Players', 'Single-player'],
      ['Platform', 'Windows PC (Steam)'],
      ['Engine', 'Unreal Engine 5'],
      ['Release date', 'To be announced'],
      ['Price', 'To be announced'],
      ['Playtest', 'Open now on Steam'],
    ],
    about: 'About the game',
    text: [
      'The plague has swallowed a dying medieval world, and ordinary weapons are no longer enough. You play the Plague Doctor, who hunts the plague’s monstrous leaders and takes their bodies.',
      'As the Doctor you fight with clawed gauntlets, a crossbow that fires like a machine gun, and fast dashes. As the Orc Warlord you crush hordes with a giant hammer. As the Lich you cast necrotic magic and explosive runes. As a Plague Rat you squeeze through narrow gaps to reach hidden healing.',
      'Transforming and firing the crossbow both fill your Toxin gauge. When it fills up in a boss’s body, you snap back to the Doctor, often in the middle of the fight.',
    ],
    features: 'Key features',
    list: [
      'Every boss you kill becomes a form you can take',
      'One Toxin gauge limits both your forms and your strongest weapon',
      'Fast melee, a full-auto alchemical crossbow and dashes',
      'Three areas: a cursed village, ancient catacombs and a rotting swamp',
    ],
    origin: 'How it started',
    originText: 'Plague Doctor began as a 48-hour game jam prototype. The jam entry took second place, and the team kept working on it.',
    originLink: 'Source: Marketer interview, 2024 (in Georgian)', originHref: 'https://www.marketer.ge/anti-gaming-danatovari/',
    trailer: 'Trailer', shots: 'Screenshots', shotsNote: 'Click for 1920×1080. Some were captured with the camera closer than in normal play, and some are brightened. PNG originals are in the download.',
    art: 'Key art and logo',
    use: 'Using this material',
    useText: [
      'You can use everything on this page in articles, videos and streams about the game, monetised ones included.',
      'There is no AI-generated content in the game itself. AI was used only to help write promotional text, such as trailer captions and announcements.',
    ],
    contact: 'Press contact', contactText: 'Questions, interviews, key requests:',
    studio: 'About the studio', studioText: 'Anti-Gaming Studio is an independent team from Georgia, founded by game designer David Chubabria. Plague Doctor VS The Profane will be its first game on Steam. Its smaller games are free on itch.io.',
    studioMore: 'More about the studio',
  },
  ka: {
    title: 'პრესკიტი: Plague Doctor VS The Profane | Anti-Gaming Studio',
    description: 'Plague Doctor VS The Profane-ის პრესკიტი: ფაქტები, ტრეილერი, სქრინშოტები, არტი, ლოგო და პრესის კონტაქტი.',
    nav: 'პრესა',
    kicker: 'პრესკიტი',
    lead: 'მოკალი ბოსი. გახდი ის. იზომეტრიული ბნელი ფენტეზის hack-and-slash, სადაც ყოველი ძალა გწამლავს.',
    getKit: 'ჩამოტვირთე ყველაფერი', getTrailer: 'ჩამოტვირთე ტრეილერი', kitNote: 'სქრინშოტები, არტი, ლოგოები, გეიმპლეის GIF-ები და ფაქტების ფურცელი. ტრეილერი ცალკე ფაილია.',
    facts: 'ფაქტები',
    rows: [
      ['თამაში', 'Plague Doctor VS The Profane'],
      ['დეველოპერი', 'Anti-Gaming Studio, საქართველო'],
      ['გამომცემელი', 'თავად სტუდია'],
      ['ჟანრი', 'იზომეტრიული hack-and-slash'],
      ['მოთამაშეები', 'ერთი'],
      ['პლატფორმა', 'Windows PC (Steam)'],
      ['ძრავა', 'Unreal Engine 5'],
      ['გამოსვლის თარიღი', 'ჯერ არ გამოცხადებულა'],
      ['ფასი', 'ჯერ არ გამოცხადებულა'],
      ['ფლეიტესტი', 'ღიაა Steam-ზე'],
    ],
    about: 'თამაშის შესახებ',
    text: [
      'ჭირმა მომაკვდავი შუასაუკუნეების სამყარო ჩაყლაპა და ჩვეულებრივი იარაღი აღარ კმარა. შენ ჭირის ექიმი ხარ: ნადირობ ჭირის ურჩხულ ბელადებზე და მათ სხეულებს ითვისებ.',
      'ექიმი კლანჭებიანი ხელთათმანებით, ტყვიამფრქვევივით სწრაფი არბალეტითა და დეშებით იბრძვის. ორკების ბელადი ურდოებს გიგანტური უროთი ანადგურებს. ლიჩი ნეკროტულ მაგიასა და ფეთქებად რუნებს იყენებს. ჭირის ვირთხა ვიწრო ხვრელებში ძვრება და დამალულ სამკურნალოს პოულობს.',
      'ტრანსფორმაციაც და არბალეტიც ტოქსინის მაჩვენებელს ავსებს. თუ ბოსის სხეულში ყოფნისას გაივსო, ისევ ექიმად იქცევი, ხშირად ბრძოლის შუაგულში.',
    ],
    features: 'მთავარი',
    list: [
      'ყოველი მოკლული ბოსი ახალი ფორმაა, რომელსაც მიიღებ',
      'ტოქსინის ერთი მაჩვენებელი ზღუდავს ფორმებსაც და ყველაზე ძლიერ იარაღსაც',
      'სწრაფი ახლო ბრძოლა, ავტომატური ალქიმიური არბალეტი და დეშები',
      'სამი ლოკაცია: დაწყევლილი სოფელი, უძველესი კატაკომბები და დამპალი ჭაობი',
    ],
    origin: 'როგორ დაიწყო',
    originText: 'Plague Doctor 48-საათიან გეიმ-ჯემზე დაიწყო. ჯემზე პროტოტიპმა მეორე ადგილი აიღო და გუნდმა მუშაობა გააგრძელა.',
    originLink: 'წყარო: ინტერვიუ „მარკეტერში“, 2024', originHref: 'https://www.marketer.ge/anti-gaming-danatovari/',
    trailer: 'ტრეილერი', shots: 'სქრინშოტები', shotsNote: 'დააჭირე და 1920×1080 გაიხსნება. ზოგი კადრი თამაშთან შედარებით ახლო კამერითაა გადაღებული, ზოგიც გაღიავებულია. PNG ორიგინალები არქივშია.',
    art: 'არტი და ლოგო',
    use: 'მასალის გამოყენება',
    useText: [
      'ამ გვერდის ყველა მასალა შეგიძლია გამოიყენო თამაშზე დაწერილ სტატიაში, ვიდეოსა და სტრიმში, მონეტიზებულშიც.',
      'თავად თამაშში AI-ით შექმნილი არაფერია. AI მხოლოდ სარეკლამო ტექსტების დაწერაში დაგვეხმარა, მაგალითად ტრეილერის წარწერებსა და განცხადებებში.',
    ],
    contact: 'პრესის კონტაქტი', contactText: 'კითხვები, ინტერვიუ, გასაღების მოთხოვნა:',
    studio: 'სტუდიის შესახებ', studioText: 'Anti-Gaming Studio დამოუკიდებელი ქართული გუნდია, რომელიც გეიმდიზაინერმა დავით ჭუბაბრიამ დააარსა. Plague Doctor VS The Profane მისი პირველი თამაში იქნება Steam-ზე. პატარა თამაშები itch.io-ზე უფასოა.',
    studioMore: 'მეტი სტუდიაზე',
  },
};
