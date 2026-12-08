// საიტის ყველა ტექსტი ერთ ადგილას.
export const steam = 'https://store.steampowered.com/app/3713680/Plague_Doctor_VS_The_Profane/';
export const itch = 'https://chubabria.itch.io';

export const links = [
  { name: 'Steam', href: steam },
  { name: 'itch.io', href: itch },
  { name: 'Facebook', href: 'https://www.facebook.com/antigamingstudio' },
  { name: 'YouTube', href: 'https://www.youtube.com/@anti-gamingstudio' },
];

export const games = [
  {
    name: 'Scrap Inspector',
    img: '/img/scrap-inspector.webp',
    href: 'https://chubabria.itch.io/scrap-inspector',
    wide: true,
    ka: {
      badge: 'უფასო ფლეიტესტი',
      tag: 'პირველი პირის ინსპექცია და ვაჭრობა · Windows',
      text: 'იყიდე ჯართი უცნობებისგან. გამოიჭირე მატყუარები. დატოვე პლანეტა. დაასკანერე, გაბურღე, გააბლეფე გამყიდველი — სანამ ქარიშხალი და რადიაცია დაგეწევა.',
      cta: 'ჩამოტვირთე უფასოდ →',
    },
    en: {
      badge: 'Free playtest',
      tag: 'First-person inspection & trading · Windows',
      text: 'Buy salvage from strangers. Catch the liars. Get off the planet. Scan it, drill it, bluff the seller — before the storm and the radiation catch up with you.',
      cta: 'Download free →',
    },
  },
  {
    name: 'Hellven',
    img: '/img/hellven.webp',
    href: 'https://chubabria.itch.io/hellven-dual-world-puzzle',
    ka: {
      tag: '2D თავსატეხი-პლატფორმერი · Windows',
      text: 'გადაერთე სამოთხესა და ჯოჯოხეთს შორის, რომ შეუძლებელი გაიარო. ჰარდკორია — და ბოლოს ღმერთი გელოდება.',
    },
    en: {
      tag: '2D puzzle-platformer · Windows',
      text: 'Shift between Heaven and Hell to get past the impossible. Hardcore — and God waits at the end.',
    },
  },
  {
    name: 'Sunrise',
    img: '/img/sunrise.webp',
    href: 'https://chubabria.itch.io/sunrise',
    ka: {
      tag: 'Stealth / თავსატეხი დემო · Windows',
      text: 'სინათლე ლავაა. დაალაგე ნანგრევები მაგნიტური ხელთათმანით და ააშენე საკუთარი ჩრდილები, რომ გადარჩე.',
    },
    en: {
      tag: 'Stealth / puzzle demo · Windows',
      text: 'Light is lava. Stack the ruins with a magnetic glove and build your own shadows to survive.',
    },
  },
  {
    name: 'They',
    img: '/img/they.webp',
    href: 'https://chubabria.itch.io/theyshowcase',
    ka: {
      tag: '3D ჰორორ-თავსატეხი · 20–30 წთ',
      text: 'უცხოპლანეტელთა ხომალდზე ხარ გამომწყვდეული და რაღაც გნადირობს. ჩართე რეაქტორი. გააღწიე.',
    },
    en: {
      tag: '3D horror-puzzle · 20–30 min',
      text: 'Trapped aboard an alien ship with something hunting you. Start the reactor. Get out.',
    },
  },
  {
    name: 'Laundry Defender',
    img: '/img/laundry-defender.webp',
    href: 'https://chubabria.itch.io/agslaundry-defender',
    ka: {
      tag: 'არკადული შუტერი · Windows',
      text: 'დაიცავი სარეცხი, დაამარცხე მეზობლები. გახეთქე ყველა ბუშტი, სანამ ტანსაცმელი დაგისველდება.',
    },
    en: {
      tag: 'Arcade shooter · Windows',
      text: 'Defend the laundry, defeat the neighbors. Pop every bubble before your clothes get soaked.',
    },
  },
];

export const t = {
  ka: {
    htmlLang: 'ka',
    home: '/',
    title: 'Anti-Gaming Studio — ინდი თამაშების სტუდია საქართველოდან',
    description: 'Anti-Gaming Studio — ინდი თამაშების სტუდია საქართველოდან. Plague Doctor VS The Profane მალე Steam-ზე.',
    nav: { games: 'თამაშები', about: 'სტუდია', contact: 'კონტაქტი', wishlist: 'Wishlist' },
    switchLabel: 'EN',
    switchHref: '/en/',
    hero: {
      kicker: 'მალე Steam-ზე · თარიღი გამოცხადდება',
      lead: 'სწრაფი იზომეტრიული hack-and-slash. გაანადგურე ჭირის ჩემპიონები — და მერე მათი სხეულები მოირგე. ორკების ბელადი, ლიჩი, ჭირის ვირთხა: ყველა ფორმა სხვანაირად იბრძვის და ყველა შენს ტოქსინის მაჩვენებელს ავსებს.',
      primary: 'დაამატე Wishlist-ში',
      secondary: 'ყველა თამაში',
      tags: ['Hack & Slash', 'იზომეტრიული', 'Dark Fantasy', 'ერთი მოთამაშე'],
      area: 'ლოკაცია',
      areas: ['დაწყევლილი სოფელი', 'უძველესი კატაკომბები', 'დამპალი ჭაობი'],
    },
    games: {
      kicker: 'ითამაშე ახლავე itch.io-ზე',
      heading: 'პატარა თამაშები. უცნაური იდეები.',
      all: 'სრული itch.io გვერდი',
      cta: 'ნახე itch-ზე →',
    },
    about: {
      kicker: 'სტუდია',
      heading: 'ინდი გუნდი საქართველოდან',
      body: [
        'Anti-Gaming Studio აკეთებს მოკლე, უცნაურ თამაშებს და სათამაშო ვერსიებს ადრევე უშვებს — უფასოდ, itch.io-ზე — რომ მოთამაშეებმა რელიზამდე მოასწრონ მათი გატეხვა.',
        'ჩვენი პირველი Steam რელიზი, Plague Doctor VS The Profane, ახლა მზადდება. Wishlist-ში დამატება ყველაზე დიდი დახმარებაა, რაც პატარა გუნდს შეგიძლია გაუწიო.',
      ],
    },
    contact: {
      heading: 'ითამაშე. გატეხე. გვითხარი.',
      text: 'დაგვიტოვე გულწრფელი კომენტარი itch-ზე ან მოგვწერე Facebook-ზე.',
    },
  },
  en: {
    htmlLang: 'en',
    home: '/en/',
    title: 'Anti-Gaming Studio — Indie game studio from Georgia',
    description: 'Anti-Gaming Studio is an indie game team from Georgia. Plague Doctor VS The Profane is coming to Steam.',
    nav: { games: 'Games', about: 'Studio', contact: 'Contact', wishlist: 'Wishlist' },
    switchLabel: 'ქარ',
    switchHref: '/',
    hero: {
      kicker: 'Coming to Steam · Release date TBA',
      lead: 'A fast isometric hack-and-slash. Cut down the plague’s champions — then wear their bodies. Orc Warlord, Lich, Plague Rat: every form fights differently, and every one feeds your Toxin gauge.',
      primary: 'Wishlist on Steam',
      secondary: 'All our games',
      tags: ['Hack & Slash', 'Isometric', 'Dark Fantasy', 'Singleplayer'],
      area: 'Area',
      areas: ['Cursed Village', 'Ancient Catacombs', 'Rotting Swamp'],
    },
    games: {
      kicker: 'Play now on itch.io',
      heading: 'Small games. Strange ideas.',
      all: 'Full itch.io page',
      cta: 'Get it on itch →',
    },
    about: {
      kicker: 'The studio',
      heading: 'Indie team from Georgia',
      body: [
        'Anti-Gaming Studio makes short, strange games and puts the playable ones out early — free on itch.io — so players can break them before they ship.',
        'Our first Steam release, Plague Doctor VS The Profane, is in production now. A wishlist is the single biggest thing you can do to help a small team get there.',
      ],
    },
    contact: {
      heading: 'Play it. Break it. Tell us.',
      text: 'Leave an honest comment on itch, or message us on Facebook.',
    },
  },
};
