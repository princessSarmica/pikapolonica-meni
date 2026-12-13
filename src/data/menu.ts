// All menu content. To show prices, add one per price column, e.g.
// { name: 'Bela kava', slots: [0, 1], prices: ['2,00 €', '2,80 €'] }

export type Item = {
	name: string;
	note?: string;
	allergens?: number[];
	/** Brown pill (extras) instead of cream. */
	brown?: boolean;
	/** Price columns the item has (default: first only). */
	slots?: number[];
	prices?: (string | undefined)[];
};

export type Section = {
	id: string;
	title: string;
	/** Label in the category bar (defaults to title). */
	nav?: string;
	kicker?: string;
	/** A quip can be { text, cream: true } to show it in cream instead of gold. */
	quips?: (string | { text: string; cream: true })[];
	icon?: string;
	/** Without prices, label items available in only some columns ("samo topli"). */
	labelColumns?: boolean;
	columns?: string[];
	groups?: { title: string; quip?: string; items: Item[] }[];
	items?: Item[];
};

export type Menu = {
	slug: 'pijaca' | 'hrana';
	label: string;
	tagline: string[];
	logo: string;
	sections: Section[];
};

export const allergens: Record<number, string> = {
	1: 'Gluten',
	2: 'Jajca',
	3: 'Ribe',
	4: 'Soja',
	5: 'Mleko',
	6: 'Oreščki',
	7: 'Zelena',
	8: 'Gorčica',
};

export const business = {
	name: 'Lea Kapun s.p.',
	vat: 'SI 36570737',
	address: 'Gosposvetska cesta 13, 2000 Maribor',
};

const A = '/assets/svg/';

export const drinks: Menu = {
	slug: 'pijaca',
	label: 'Pijača',
	tagline: ['Spij neke.', 'Vidim, da si žejn.'],
	logo: '/assets/logos/pikapolonica-logo-drink.webp',
	sections: [
		{
			id: 'kava',
			nav: 'Kava',
			kicker: 'Ka bi ke pil?',
			title: 'Kavo?',
			icon: A + 'coffee-logo.svg',
			columns: ['S', 'L'],
			items: [
				{ name: 'Espresso' },
				{ name: 'Podaljšana' },
				{ name: 'Macchiato' },
				{ name: 'Kava z mlekom' },
				{ name: 'Cappuccino' },
				{ name: 'Kava s smetano' },
				{ name: 'Bela kava', slots: [0, 1] },
				{ name: 'Latte macchiato', slots: [0, 1] },
				{ name: 'Latte macchiato z okusom', slots: [0, 1] },
				{ name: 'Ledena kava' },
				{ name: 'Brezkofeinska', brown: true },
				{ name: 'Rastlinsko mleko', brown: true },
			],
		},
		{
			id: 'caj',
			nav: 'Čaj',
			title: 'Se mamo tut čaj',
			icon: A + 'tea-logo.svg',
			items: [
				{ name: 'Čaj (zeliščni, sadni, ...)', brown: true },
				{ name: 'Vroča čokolada', brown: true },
				{ name: 'Vroča čokolada z okusom', brown: true },
			],
		},
		{
			id: 'najmlajsi',
			nav: 'Za najmlajše',
			title: 'Za najmlajše',
			items: [{ name: 'Kakav', brown: true }, { name: 'Babyccino' }],
		},
		{
			id: 'dodatki-pijaca',
			nav: 'Dodatki',
			title: 'Dodatki',
			quips: ['Ja, dodatki!'],
			icon: A + 'coffee-beans-logo.svg',
			items: [
				{ name: 'Mleko (0,1l)', brown: true },
				{ name: 'Smetana', brown: true },
				{ name: 'Med', brown: true },
				{ name: 'Limona', brown: true },
				{ name: 'TO-GO embalaža', brown: true },
				{ name: 'Čez led', brown: true },
			],
		},
		{
			id: 'brezalkoholne',
			nav: 'Negazirano',
			kicker: 'Brez alkoholne pijače tu!',
			title: 'Negazirano',
			quips: ['Mater sn žejn'],
			columns: ['S', 'L'],
			items: [
				{ name: 'Navadna voda (0,5l)' },
				{ name: 'Voda z okusom (0,5l)' },
				{ name: 'Cedevita' },
				{ name: 'Sokovi (0,2l)' },
				{ name: 'Ledeni čaj (0,25l/0,5l)', slots: [0, 1] },
			],
		},
		{
			id: 'gazirano',
			title: 'Gazirano',
			columns: ['S', 'L'],
			items: [
				{ name: 'Coca cola free (0,25l)' },
				{ name: 'Coca cola (0,25l/0,5l)', slots: [0, 1] },
				{ name: 'Fanta (0,25l/0,5l)', slots: [0, 1] },
				{ name: 'Sprite (0,25l)' },
				{ name: 'Schwepess (0,25l)' },
				{ name: 'Cockta (0,25l)' },
				{ name: 'Cockta free (0,25l)' },
				{ name: 'Radenska (0,25l)' },
				{ name: 'Radenska z okusom (0,25l)' },
				{ name: 'Lemonish' },
				{ name: 'Orangina' },
				{ name: 'Energijski', brown: true },
			],
		},
		{
			id: 'limonada',
			nav: 'Limonada',
			title: 'Limonada je tu!',
			icon: A + 'lemonade-logo.svg',
			items: [
				{ name: 'Limonada (0,4l)', brown: true },
				{ name: 'Limonada z okusom (0,4l)', brown: true },
				{ name: 'Ledeni čaj z okusom (0,4l)', brown: true },
			],
		},
		{
			id: 'toceno',
			title: 'Točeno',
			items: [
				{ name: 'Coca cola (0,1l)' },
				{ name: 'Schweppes (0,1l)' },
				{ name: 'Sokovi (0,1l)' },
				{ name: 'Radenska (0,1l)' },
			],
		},
		{
			id: 'pivo',
			nav: 'Pivo',
			kicker: 'Boš kaj bol močnega spil? Alkoholne pijače mamo tu!',
			title: 'Če iščeš pivo, si ga našo',
			quips: ['Pivo ni pijača, ker je prehrambno dopolnilo!'],
			icon: A + 'beer-logo.svg',
			items: [
				{ name: 'Laško (0,5l)' },
				{ name: 'Laško zlatorog temno (0,5l)' },
				{ name: 'Laško Malt (0,33l)' },
				{ name: 'Union (0,33l/0,5l)', slots: [0, 1] },
				{ name: 'Union nefiltrirano (0,5l)' },
				{ name: 'Union Radler (0,5l)' },
				{ name: 'Heineken (0,33l)' },
				{ name: 'Heineken 0,0% (0,33l)' },
				{ name: 'Corona (0,33)' },
			],
		},
		{
			id: 'vincek',
			title: 'Vinček',
			items: [
				{ name: 'Hišno vino (0,1l)' },
				{ name: 'Rumeni muškat (0,1l)' },
				{ name: 'Cviček (0,1l)' },
				{ name: 'Refošk (0,1l)' },
				{ name: 'Kuhano vino (0,2l)' },
			],
		},
		{
			id: 'zganje',
			nav: 'Žganje',
			title: '0,03',
			quips: ['zakaj spit kratkega:', '- zdravje,', '- stres,', '- vse ostalo...'],
			groups: [
				{ title: 'Rum', items: [{ name: 'Bacardi' }, { name: 'Bumbu' }, { name: 'Domači' }] },
				{ title: 'Whiskey', items: [{ name: 'Jameson' }, { name: 'Jack Daniels' }] },
				{
					title: 'Grenčice',
					quip: 'En mi je reko, da je to razkužilo',
					items: [{ name: 'Pelinkovec' }, { name: 'Jägermeister' }, { name: 'Javžentroža' }],
				},
				{
					title: 'Drugo žganje',
					items: [
						{ name: 'Vodka' },
						{ name: 'Viljamovka' },
						{ name: 'Bailey´s' },
						{ name: 'Borovničevec' },
						{ name: 'Gin' },
					],
				},
			],
		},
		{
			id: 'koktajli',
			title: 'Koktajli',
			quips: ['Če te koktail nena prime te bom jaz...', '...prepričo da si naročiš še enega.'],
			icon: A + 'martini-logo.svg',
			items: [
				{ name: 'Cuba Libre', brown: true },
				{ name: 'Gin Tonic', brown: true },
				{ name: 'Viski cola', brown: true },
				{ name: 'Energy vodka', brown: true },
				{ name: 'Bambus', brown: true },
				{ name: 'Špricer', brown: true },
			],
		},
	],
};

export const food: Menu = {
	slug: 'hrana',
	label: 'Hrana',
	tagline: ['Boš jedo al boš gledo?', 'Odločitev je tvoja.'],
	logo: '/assets/logos/pikapolonica-logo-food.webp',
	sections: [
		{
			id: 'juhice',
			nav: 'Juhice',
			kicker: 'Topli obroki',
			title: 'Juhice',
			quips: ['Kaj si te naj začnem, brez juhice', 'Jaz bi mrzlo juho, prosim!', { text: 'Kaj je s tabo vse vredi?', cream: true }],
			icon: A + 'people-logo.svg',
			items: [
				{ name: 'Goveja', allergens: [1, 2, 7] },
				{ name: 'Zelenjavna', allergens: [7] },
				{ name: 'Gobova', allergens: [1, 5] },
			],
		},
		{
			id: 'malice',
			title: 'Malice',
			quips: ['Veš, da so šnicli od štajerca dobri prijatli? Skor tak dobri ko špricer!'],
			icon: A + 'cutlery-logo.svg',
			items: [
				{ name: 'Dnevna malica', note: 'Glavna jed + Solata' },
				{ name: 'Dunajski pa pomfri', allergens: [1, 2, 5] },
			],
		},
		{
			id: 'sendvici',
			title: 'Sendviči',
			quips: [
				'Za vsak dober sendvič se prvo prereže kruh. Razn če se prvo prereže žemla.',
				'Pazi sir je vroč! Jaz sn se že speko na njem.',
			],
			icon: A + 'sandwitch-logo.svg',
			columns: ['Hladni', 'Topli'],
			labelColumns: true,
			items: [
				{ name: 'Sendvič šunka', allergens: [1, 2, 5], slots: [0, 1] },
				{ name: 'Sendvič salami', allergens: [1, 2, 5], slots: [0, 1] },
				{ name: 'Sendvič piščančja prsa', allergens: [1, 2, 5], slots: [0] },
				{ name: 'Sendvič vegi', allergens: [1, 2, 5], slots: [0, 1] },
				{ name: 'Sendvič tuna', allergens: [1, 2, 3, 5], slots: [0, 1] },
				{ name: 'Sendvič sir', allergens: [1, 2, 5], slots: [1] },
			],
		},
		{
			id: 'hotdog',
			title: 'Hotdog',
			items: [{ name: 'Hotdog', allergens: [1, 5, 8] }],
		},
		{
			id: 'hamburgeri',
			nav: 'Hamburgerji',
			kicker: 'Lahko bi neke pojedo ne',
			title: 'Hamburgeri!',
			icon: A + 'hamburger-logo.svg',
			items: [
				{ name: 'Hamburger', allergens: [1, 5, 8] },
				{ name: 'Cheeseburger', allergens: [1, 5, 8] },
				{ name: 'Chickenburger', allergens: [1, 2, 5, 8] },
				{ name: 'Pikaburger', note: 'z jajčko in slanino', allergens: [1, 2, 5, 8] },
				{ name: 'Vegi-Burger', note: 'Sojin polpet', allergens: [1, 2, 4, 5] },
			],
		},
		{
			id: 'pizze',
			nav: 'Pizze',
			title: 'Pizze!',
			quips: ['Ko sn lačn, ej', 'Se ti vidi, ja'],
			icon: A + 'pizza-logo.svg',
			columns: ['Cela', 'Kos'],
			items: [
				{ name: 'Klasika', allergens: [1, 5], slots: [0, 1] },
				{ name: 'Margarita', allergens: [1, 5], slots: [0, 1] },
				{ name: 'Vegi Margarita', note: 'Veganski sir', allergens: [1, 5], slots: [0, 1] },
				{ name: 'Salami', allergens: [1, 5], slots: [0, 1] },
				{ name: 'Tuna', allergens: [1, 3, 5], slots: [0, 1] },
			],
		},
		{
			id: 'smoothie',
			title: 'Smoothie',
			icon: A + 'blender-logo.svg',
			items: [{ name: 'Smoothie (0,3l/0,5l)', slots: [0, 1] }, { name: 'Kokosovo mleko' }],
		},
		{
			id: 'bowle',
			title: 'Bowle',
			quips: ['Nevem za tebe, samo meni je zrasto drugi želodec samo za sladice'],
			items: [{ name: 'Sadna Bowla', allergens: [1, 5, 6] }],
		},
		{
			id: 'sladko',
			nav: 'Sladko',
			title: 'Nekaj sladkega',
			quips: ['V nuteli je soja??', 'Baje.'],
			icon: A + 'crepe-logo.svg',
			items: [
				{ name: 'Palačinke z nutello', allergens: [1, 2, 4, 6, 7] },
				{ name: 'Palačinke z marmelado', allergens: [1, 2, 7] },
				{ name: 'Rogljiček', allergens: [1, 2, 7] },
			],
		},
		{
			id: 'dodatki-plus',
			nav: 'Dodatki +',
			title: 'Dodatki +',
			quips: ['Še en ko sira, pa še enega.', 'Veš ke, daj še enega.'],
			items: [
				{ name: 'Krompirček' },
				{ name: 'Sladki krompirček' },
				{ name: 'Slanina' },
				{ name: 'Jajce' },
				{ name: 'Kulen' },
				{ name: 'Extra sir' },
			],
		},
		{
			id: 'dodatki-hrana',
			title: 'Dodatki',
			items: [
				{ name: 'Kečap', brown: true },
				{ name: 'Majoneza', brown: true },
				{ name: 'Gorčica', brown: true },
			],
		},
	],
};
