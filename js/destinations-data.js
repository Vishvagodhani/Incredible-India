/**
 * Incredible India — Curated Editorial Destination Data
 * All images use verified local assets from ./images/ for fast,
 * reliable loading on GitHub Pages with zero external hotlink issues.
 */

window.INDIA_DATA = {
    heroSlides: [
        {
            id: 'taj-mahal',
            image: 'images/113.jpg',
            location: 'Taj Mahal',
            state: 'Agra, Uttar Pradesh',
            coords: '27.1751° N, 78.0421° E',
            note: 'A marble ode carved in morning light',
            target: '#explorer',
            stateKey: 'uttar-pradesh'
        },
        {
            id: 'ladakh',
            image: 'images/138.jpg',
            location: 'Pangong Lake',
            state: 'Leh, Ladakh',
            coords: '33.7595° N, 78.6674° E',
            note: 'Sapphire waters between silent Himalayan peaks',
            target: '#explorer',
            stateKey: 'kashmir-ladakh'
        },
        {
            id: 'udaipur',
            image: 'images/42.jpg',
            location: 'Lake Pichola',
            state: 'Udaipur, Rajasthan',
            coords: '24.5720° N, 73.6790° E',
            note: 'Where palaces float on mirror-calm gold',
            target: './rajasthan.html',
            stateKey: 'rajasthan'
        },
        {
            id: 'meghalaya',
            image: 'images/112.jpg',
            location: 'Krang Suri Falls',
            state: 'Meghalaya',
            coords: '25.2529° N, 92.2016° E',
            note: 'Emerald pools beneath cloud-draped cliffs',
            target: '#explorer',
            stateKey: 'meghalaya'
        },
        {
            id: 'alleppey',
            image: 'images/109.jpeg',
            location: 'Alleppey Backwaters',
            state: 'Kerala',
            coords: '9.4981° N, 76.3388° E',
            note: 'Slow voyages beneath arched banyan canopies',
            target: '#explorer',
            stateKey: 'kerala'
        }
    ],

    regions: {
        north: {
            id: 'north',
            name: 'North India',
            tagline: 'Royal Citadels & High Himalayan Valleys',
            states: 'Chandigarh, Delhi, Haryana, Himachal Pradesh, Jammu & Kashmir, Ladakh, Punjab, Rajasthan, Uttar Pradesh, Uttarakhand',
            summary: 'From the golden sandstone forts of Rajputana and the ivory symmetry of the Taj Mahal to the sacred ghats of Varanasi and snow-crowned passes of Ladakh, North India holds the subcontinent’s most storied horizon.',
            image: 'images/113.jpg',
            bestSeason: 'Oct – Mar',
            defaultState: 'rajasthan'
        },
        'north-east': {
            id: 'north-east',
            name: 'North East',
            tagline: 'Abode of Clouds & Living Heritage',
            states: 'Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura',
            summary: 'Cradled by misty valleys, living root bridges, one-horned rhinos in Kaziranga, and ancient Buddhist monasteries perched above emerald rivers, the Seven Sisters and Sikkim remain India’s quietest marvel.',
            image: 'images/112.jpg',
            bestSeason: 'Oct – Apr',
            defaultState: 'meghalaya'
        },
        east: {
            id: 'east',
            name: 'East India',
            tagline: 'Literature, Mangroves & Sacred Shores',
            states: 'Andaman & Nicobar Islands, Bihar, Jharkhand, Odisha, West Bengal',
            summary: 'Home to Kolkata’s grand Durga Puja artistry, Darjeeling’s misty tea slopes, Odisha’s sculpted stone chariots, the Sundarbans mangroves, and the turquoise coral reefs of the Andaman archipelago.',
            image: 'images/124.jpg',
            bestSeason: 'Oct – Mar',
            defaultState: 'west-bengal'
        },
        central: {
            id: 'central',
            name: 'Central India',
            tagline: 'The Wild & Sculpted Heart of India',
            states: 'Chhattisgarh, Madhya Pradesh',
            summary: 'Known lovingly as the Heart of India, Central India weaves together UNESCO-listed Khajuraho temples, sandstone hill forts, regal lake cities, classical dance traditions, and legendary tiger reserves.',
            image: 'images/58.jpg',
            bestSeason: 'Oct – Mar',
            defaultState: 'madhya-pradesh'
        },
        west: {
            id: 'west',
            name: 'West India',
            tagline: 'Salt Deserts, Sea Links & Sunlit Coasts',
            states: 'Dadra & Nagar Haveli and Daman & Diu, Goa, Gujarat, Maharashtra',
            summary: 'Stretching from the luminous white salt flats of the Rann of Kutch to Mumbai’s iconic skyline, Ajanta’s rock-cut caves, and Goa’s palm-fringed shoreline, West India pulses with bold contrast.',
            image: 'images/172.jpg',
            bestSeason: 'Nov – Feb',
            defaultState: 'gujarat'
        },
        south: {
            id: 'south',
            name: 'South India',
            tagline: 'Backwaters, Spice Hills & Temple Towers',
            states: 'Andhra Pradesh, Karnataka, Kerala, Lakshadweep, Puducherry, Tamil Nadu, Telangana',
            summary: 'Towering Dravidian gopurams, drifting Kerala houseboats, coffee-scented hills of Coorg, sculpted granite ruins of Hampi, and sun-washed coastlines define the serene grace of South India.',
            image: 'images/101.jpg',
            bestSeason: 'Nov – Mar',
            defaultState: 'kerala'
        }
    },

    states: {
        rajasthan: {
            key: 'rajasthan',
            name: 'Rajasthan',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'Land of Royals & Amber Sunsets',
            image: 'images/42.jpg',
            bestSeason: 'October – March',
            highlight: 'UNESCO Forts & Palaces',
            description: 'From Jaipur’s rose-pink avenues and Udaipur’s shimmering lake palaces to the golden dunes of Jaisalmer and the vibrant Pushkar Camel Fair, Rajasthan turns history into living theatre.',
            destinations: ['Jaipur (Amber Fort & Hawa Mahal)', 'Udaipur (Lake Pichola)', 'Jaisalmer (Thar Desert)', 'Mount Abu (Dilwara Temples)', 'Pushkar Camel Fair', 'Ranthambore National Park'],
            pageUrl: './rajasthan.html',
            pageLabel: 'Explore Rajasthan Guide'
        },
        kerala: {
            key: 'kerala',
            name: 'Kerala',
            region: 'south',
            regionLabel: 'South India',
            tagline: 'God’s Own Country',
            image: 'images/109.jpeg',
            bestSeason: 'September – March',
            highlight: 'Backwaters & Tea Highlands',
            description: 'Drift lazily along palm-lined Alleppey lagoons aboard traditional kettuvallams, awaken above Munnar’s emerald tea estates, and watch Arabian Sea tides break beneath Varkala’s red cliffs.',
            destinations: ['Alleppey Backwaters', 'Munnar Tea Gardens', 'Varkala Cliff Beach', 'Kovalam Coastline', 'Periyar Wildlife Sanctuary'],
            pageUrl: './gallery.html?filter=nature',
            pageLabel: 'View Kerala & Nature'
        },
        'kashmir-ladakh': {
            key: 'kashmir-ladakh',
            name: 'Kashmir & Ladakh',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'High Passes & Alpine Mirrors',
            image: 'images/138.jpg',
            bestSeason: 'April – October',
            highlight: 'Himalayan Valleys & Lakes',
            description: 'Framed by towering Himalayan ridges, the shimmering waters of Dal Lake and Pangong Tso, stark monastery-crowned valleys, and high-altitude Hemis meadows offer India’s most breathtaking alpine drama.',
            destinations: ['Dal Lake (Srinagar)', 'Pangong Lake (Leh)', 'Nubra & Leh Monasteries', 'Hemis National Park'],
            pageUrl: './gallery.html?filter=mountains',
            pageLabel: 'View Mountain Gallery'
        },
        gujarat: {
            key: 'gujarat',
            name: 'Gujarat',
            region: 'west',
            regionLabel: 'West India',
            tagline: 'Jewel of the West',
            image: 'images/172.jpg',
            bestSeason: 'November – February',
            highlight: 'White Rann & Asiatic Lions',
            description: 'Walk across the infinite silver expanse of the Rann of Kutch under full-moon skies, spot the last wild Asiatic lions in Gir Forest, and savour Ahmedabad’s storied stepwells and street kitchens.',
            destinations: ['White Rann of Kutch', 'Gir National Park', 'Ahmedabad Heritage City', 'Somnath & Dwarka Coast'],
            pageUrl: './gallery.html?filter=culture',
            pageLabel: 'View Culture Gallery'
        },
        maharashtra: {
            key: 'maharashtra',
            name: 'Maharashtra',
            region: 'west',
            regionLabel: 'West India',
            tagline: 'Caves, Coastlines & Cosmopolitan Pulse',
            image: 'images/185.jpg',
            bestSeason: 'October – March',
            highlight: 'Rock-Cut UNESCO Marvels',
            description: 'Maharashtra pairs Mumbai’s electric Arabian Sea skyline and Bandra-Worli Sea Link with millennia-old painted sanctuaries at Ajanta, monolithic stone artistry at Ellora, and serene Konkan bays.',
            destinations: ['Mumbai (Gateway of India & Sea Link)', 'Ajanta Caves', 'Ellora Caves', 'Tarkarli Beach', 'Alibaug & Pune', 'Tadoba Tiger Reserve'],
            pageUrl: './gallery.html?filter=historical',
            pageLabel: 'View Heritage Gallery'
        },
        goa: {
            key: 'goa',
            name: 'Goa',
            region: 'west',
            regionLabel: 'West India',
            tagline: 'Golden Sands & Coastal Grace',
            image: 'images/125.jpg',
            bestSeason: 'November – February',
            highlight: 'Beaches & Portuguese Quarters',
            description: 'Where turquoise Arabian swells meet sunlit palms, lime-washed heritage lanes, vibrant spice plantations, and unhurried twilight markets, Goa embodies India’s most joyful coastal rhythm.',
            destinations: ['Palolem & South Goa Bays', 'Baga & Calangute Coast', 'Old Goa Heritage Precinct', 'Spice Plantations & Dudhsagar'],
            pageUrl: './gallery.html?filter=beaches',
            pageLabel: 'View Beach Gallery'
        },
        meghalaya: {
            key: 'meghalaya',
            name: 'Meghalaya',
            region: 'north-east',
            regionLabel: 'North East',
            tagline: 'The Abode of Clouds',
            image: 'images/112.jpg',
            bestSeason: 'October – April',
            highlight: 'Waterfalls & Living Root Bridges',
            description: 'Rain-sculpted canyons, luminous jade waterfalls, cloud-swept meadows around Cherrapunji, and centuries-old bridges woven from living fig roots make Meghalaya an unforgettable natural sanctuary.',
            destinations: ['Cherrapunji (Sohra)', 'Krang Suri Falls', 'Dawki River', 'Shillong & Mawlynnong'],
            pageUrl: './gallery.html?filter=nature',
            pageLabel: 'View Nature Gallery'
        },
        'tamil-nadu': {
            key: 'tamil-nadu',
            name: 'Tamil Nadu',
            region: 'south',
            regionLabel: 'South India',
            tagline: 'The Sacred Temple State',
            image: 'images/25.jpg',
            bestSeason: 'November – February',
            highlight: 'Dravidian Architecture & Hills',
            description: 'Home to towering polychrome gopurams at Madurai’s Meenakshi Amman Temple, UNESCO Shore Temples at Mahabalipuram, mist-cooled Nilgiri hills of Ooty, and luminous Carnatic music traditions.',
            destinations: ['Chennai & Marina Beach', 'Madurai (Meenakshi Temple)', 'Ooty & Nilgiris', 'Mahabalipuram', 'Kodaikanal'],
            pageUrl: './tamilnadu.html',
            pageLabel: 'Explore Tamil Nadu Guide'
        },
        'madhya-pradesh': {
            key: 'madhya-pradesh',
            name: 'Madhya Pradesh',
            region: 'central',
            regionLabel: 'Central India',
            tagline: 'The Heart of India',
            image: 'images/58.jpg',
            bestSeason: 'October – March',
            highlight: 'Ancient Temples & Tiger Reserves',
            description: 'Discover the poetic sandstone carvings of Khajuraho, the commanding ramparts of Gwalior Fort, Bhopal’s tranquil Bhojtal lakes, Indore’s midnight food lanes, and renowned wild sanctuaries.',
            destinations: ['Khajuraho Group of Monuments', 'Gwalior Fort', 'Bhopal & Upper Lake', 'Kanha & Bandhavgarh Parks', 'Indore Food Streets'],
            pageUrl: './madhyapradesh.html',
            pageLabel: 'Explore Madhya Pradesh Guide'
        },
        'west-bengal': {
            key: 'west-bengal',
            name: 'West Bengal',
            region: 'east',
            regionLabel: 'East India',
            tagline: 'Cultural Capital of India',
            image: 'images/34.jpg',
            bestSeason: 'October – March',
            highlight: 'Art, Tea Hills & Sundarbans',
            description: 'Kolkata’s timeless literary warmth and UNESCO-recognised Durga Puja splendour sit alongside Darjeeling’s Himalayan tea slopes and the vast tidal mangrove kingdom of the Sundarbans.',
            destinations: ['Kolkata (Victoria Memorial & Howrah)', 'Darjeeling Tea Estates', 'Sundarbans Mangrove Reserve', 'Dakshineswar Temple', 'Digha & Mandarmani'],
            pageUrl: './westbengal.html',
            pageLabel: 'Explore West Bengal Guide'
        },
        'uttar-pradesh': {
            key: 'uttar-pradesh',
            name: 'Uttar Pradesh',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'Timeless Devotion & Mughal Grace',
            image: 'images/161.jpg',
            bestSeason: 'October – March',
            highlight: 'Taj Mahal & Varanasi Ghats',
            description: 'Stand before the luminous marble perfection of Agra’s Taj Mahal at sunrise, then witness a thousand floating lamps illuminate the ancient river steps of Varanasi at dusk.',
            destinations: ['Taj Mahal (Agra)', 'Varanasi River Ghats', 'Lucknow Heritage Quarter'],
            pageUrl: './gallery.html?filter=historical',
            pageLabel: 'View Historical Gallery'
        },
        karnataka: {
            key: 'karnataka',
            name: 'Karnataka',
            region: 'south',
            regionLabel: 'South India',
            tagline: 'One State, Many Worlds',
            image: 'images/119.jpg',
            bestSeason: 'October – March',
            highlight: 'Hampi Ruins & Coffee Hills',
            description: 'Wander through the surreal boulder-strewn empire of Hampi, marvel at Mysore Palace aglow under a hundred thousand bulbs, sip estate coffee in Coorg, and unwind along Gokarna’s cliffs.',
            destinations: ['Hampi (UNESCO Ruins)', 'Mysuru Palace', 'Coorg Coffee Highlands', 'Gokarna Beaches', 'Nagarhole National Park'],
            pageUrl: './gallery.html?filter=historical',
            pageLabel: 'View Heritage Gallery'
        },
        assam: {
            key: 'assam',
            name: 'Assam',
            region: 'north-east',
            regionLabel: 'North East',
            tagline: 'Wild Rivers & Emerald Estates',
            image: 'images/175.jpg',
            bestSeason: 'November – April',
            highlight: 'Kaziranga & Manas Sanctuaries',
            description: 'Across the sweeping floodplains of the Brahmaputra, Kaziranga and Manas protect the majestic one-horned rhinoceros amid golden elephant grass, woven silk villages, and fragrant tea gardens.',
            destinations: ['Kaziranga National Park', 'Manas National Park', 'Brahmaputra River Cruises'],
            pageUrl: './gallery.html?filter=wildlife',
            pageLabel: 'View Wildlife Gallery'
        },
        himachal: {
            key: 'himachal',
            name: 'Himachal Pradesh',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'Cedar Ridges & Skyward Valleys',
            image: 'images/150.webp',
            bestSeason: 'March – June, Oct – Dec',
            highlight: 'Spiti, Manali & Paragliding',
            description: 'Whether soaring above Bir Billing’s pine slopes, crossing Spiti’s stark lunar canyon roads, or waking to cedar-scented mist in McLeodganj and Manali, Himachal captures the pure spirit of mountain wandering.',
            destinations: ['Spiti Valley', 'Bir Billing', 'Manali & Shimla', 'McLeodganj'],
            pageUrl: './gallery.html?filter=mountains',
            pageLabel: 'View Mountain Gallery'
        },
        uttarakhand: {
            key: 'uttarakhand',
            name: 'Uttarakhand',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'Land of Peaks & Sacred Rivers',
            image: 'images/149.jpg',
            bestSeason: 'March – June, Sep – Nov',
            highlight: 'Rishikesh, Corbett & Alpine Blooms',
            description: 'From exhilarating white-water rapids and evening Ganga aarti in Rishikesh to the rare wildflowers of the Valley of Flowers and Jim Corbett’s historic tiger trails, Uttarakhand balances thrill and serenity.',
            destinations: ['Rishikesh', 'Valley of Flowers', 'Jim Corbett National Park', 'Nainital & Auli'],
            pageUrl: './gallery.html?filter=adventure',
            pageLabel: 'View Adventure Gallery'
        },
        delhi: {
            key: 'delhi',
            name: 'Delhi',
            region: 'north',
            regionLabel: 'North India',
            tagline: 'Seven Empires in One Capital',
            image: 'images/117.jpeg',
            bestSeason: 'October – March',
            highlight: 'Red Fort & Qutub Minar',
            description: 'Centuries collide effortlessly across Delhi’s sandstone ramparts, Lutyens boulevards, Sufi courtyards, and the aromatic lanes of Chandni Chowk — forming the beating gateway to the Golden Triangle.',
            destinations: ['Qutub Minar', 'Red Fort', 'Chandni Chowk', 'India Gate & Connaught Place'],
            pageUrl: './gallery.html?filter=cities',
            pageLabel: 'View Cities Gallery'
        },
        odisha: {
            key: 'odisha',
            name: 'Odisha',
            region: 'east',
            regionLabel: 'East India',
            tagline: 'Sculpted Stone & Golden Coast',
            image: 'images/118.avif',
            bestSeason: 'October – March',
            highlight: 'Konark Sun Temple & Puri',
            description: 'Odisha enchants travellers with the intricate sandstone wheels of the Konark Sun Temple, the sacred coastal devotion of Puri, shimmering lagoons, and centuries-old classical Odissi art.',
            destinations: ['Konark Sun Temple', 'Puri Beach & Jagannath Temple', 'Chilika Coastal Belt'],
            pageUrl: './gallery.html?filter=historical',
            pageLabel: 'View Historical Gallery'
        },
        sikkim: {
            key: 'sikkim',
            name: 'Sikkim & Arunachal',
            region: 'north-east',
            regionLabel: 'North East',
            tagline: 'Monasteries in the Mist',
            image: 'images/147.jpg',
            bestSeason: 'March – May, Oct – Dec',
            highlight: 'Tawang, Ziro & Gangtok',
            description: 'Perched high in the Eastern Himalayas, fluttering prayer flags frame Gangtok’s mountain vistas, Tawang’s monumental monastery, and the terraced emerald rice bowls of Ziro Valley.',
            destinations: ['Gangtok', 'Tawang Monastery', 'Ziro Valley', 'Dzongri Trek'],
            pageUrl: './gallery.html?filter=mountains',
            pageLabel: 'View Mountain Gallery'
        },
        andaman: {
            key: 'andaman',
            name: 'Andaman & Nicobar',
            region: 'east',
            regionLabel: 'East India',
            tagline: 'Emerald Islands of the Bay',
            image: 'images/126.webp',
            bestSeason: 'November – April',
            highlight: 'Radhanagar Beach & Reefs',
            description: 'Powdery ivory sand meets glass-clear turquoise lagoons along Radhanagar Beach, surrounded by protected marine reefs, bioluminescent coves, and dense rainforest canopy.',
            destinations: ['Radhanagar Beach', 'Havelock Island', 'Coral Reef Diving'],
            pageUrl: './gallery.html?filter=beaches',
            pageLabel: 'View Beach Gallery'
        }
    },

    featuredCards: [
        { key: 'rajasthan', span: 'featured-wide' },
        { key: 'kerala', span: 'featured-tall' },
        { key: 'kashmir-ladakh', span: 'featured-std' },
        { key: 'gujarat', span: 'featured-std' },
        { key: 'meghalaya', span: 'featured-wide' },
        { key: 'maharashtra', span: 'featured-std' },
        { key: 'goa', span: 'featured-std' },
        { key: 'tamil-nadu', span: 'featured-std' },
        { key: 'madhya-pradesh', span: 'featured-std' },
        { key: 'west-bengal', span: 'featured-wide' }
    ],

    discoveryCategories: [
        { id: 'mountains', label: 'Mountains', tagline: 'Cloud-crowned ridges, tea estates & alpine lakes' },
        { id: 'beaches', label: 'Beaches', tagline: 'Red cliffs, island lagoons & Arabian Sea sunsets' },
        { id: 'historical', label: 'Historical Places', tagline: 'Marble odes, carved caves & royal stone forts' },
        { id: 'spiritual', label: 'Spiritual Journeys', tagline: 'Sacred ghats, gilded shrines & timeless bells' },
        { id: 'wildlife', label: 'Wildlife', tagline: 'Tigers, Asiatic lions, rhinos & tidal mangroves' },
        { id: 'adventure', label: 'Adventure', tagline: 'White-water rapids, high passes & desert safaris' },
        { id: 'culture', label: 'Food & Culture', tagline: 'Festivals, midnight bazaars & heirloom recipes' }
    ],

    discoveryItems: [
        // Mountains
        { cat: 'mountains', title: 'Pangong Lake, Leh', state: 'Ladakh', image: 'images/138.jpg', desc: 'A shifting ribbon of cobalt blue set at 4,350 metres amid stark Himalayan ranges.', url: './gallery.html?filter=mountains' },
        { cat: 'mountains', title: 'Munnar Tea Highlands', state: 'Kerala', image: 'images/101.jpg', desc: 'Velvety tea-carpeted valleys rolling softly into morning cloud mist.', url: './gallery.html?filter=nature' },
        { cat: 'mountains', title: 'Tawang Monastery', state: 'Arunachal Pradesh', image: 'images/147.jpg', desc: 'One of Asia’s grandest Himalayan monasteries perched above deep eastern valleys.', url: './gallery.html?filter=mountains' },
        { cat: 'mountains', title: 'Darjeeling Tea Slopes', state: 'West Bengal', image: 'images/35.jpg', desc: 'Fragrant heritage gardens facing the golden sunrise over Kanchenjunga.', url: './westbengal.html' },

        // Beaches
        { cat: 'beaches', title: 'Varkala Red Cliffs', state: 'Kerala', image: 'images/130.jpg', desc: 'Dramatic laterite cliffs plunging gently to wide golden Arabian Sea sands.', url: './gallery.html?filter=beaches' },
        { cat: 'beaches', title: 'Kovalam Shoreline', state: 'Kerala', image: 'images/127.jpg', desc: 'Crescent palm-lined coves kissed by warm surf and quiet evening light.', url: './gallery.html?filter=beaches' },
        { cat: 'beaches', title: 'Radhanagar Beach', state: 'Andaman Islands', image: 'images/126.webp', desc: 'Sugar-soft shoreline framed by jungle canopy and luminous emerald waves.', url: './gallery.html?filter=beaches' },
        { cat: 'beaches', title: 'Tarkarli Coast', state: 'Maharashtra', image: 'images/132.jpg', desc: 'Crystalline Konkan backwaters meeting quiet, unhurried coastal sands.', url: './gallery.html?filter=beaches' },

        // Historical Places
        { cat: 'historical', title: 'Taj Mahal', state: 'Agra, Uttar Pradesh', image: 'images/113.jpg', desc: 'Luminous white marble reflected seamlessly down tranquil charbagh pools.', url: './gallery.html?filter=historical' },
        { cat: 'historical', title: 'Hampi Stone Empire', state: 'Karnataka', image: 'images/119.jpg', desc: 'Sculpted chariots and ruined pavilions scattered across sunlit boulders.', url: './gallery.html?filter=historical' },
        { cat: 'historical', title: 'Ellora Rock-Cut Caves', state: 'Maharashtra', image: 'images/122.jpg', desc: 'Monumental sanctuaries carved directly downward from solid basalt cliff.', url: './gallery.html?filter=historical' },
        { cat: 'historical', title: 'Amer Fort', state: 'Jaipur, Rajasthan', image: 'images/116.jpeg', desc: 'Honey-hued Rajput ramparts crowned above Maota Lake and mirrored halls.', url: './rajasthan.html' },

        // Spiritual Journeys
        { cat: 'spiritual', title: 'Varanasi Ghats', state: 'Uttar Pradesh', image: 'images/161.jpg', desc: 'Thousands of earthen lamps drift across the Ganges in timeless twilight ritual.', url: './gallery.html?filter=culture' },
        { cat: 'spiritual', title: 'Meenakshi Amman Temple', state: 'Madurai, Tamil Nadu', image: 'images/25.jpg', desc: 'Fourteen richly sculpted gopurams glowing against southern evening skies.', url: './tamilnadu.html' },
        { cat: 'spiritual', title: 'Golden Temple', state: 'Amritsar, Punjab', image: 'images/165.avif', desc: 'A gilded sanctum resting gently on serene nectar waters, open to all.', url: './gallery.html?filter=culture' },
        { cat: 'spiritual', title: 'Dakshineswar Kali Temple', state: 'West Bengal', image: 'images/65.jpg', desc: 'Nine-spired Navaratna sanctuary rising calmly beside the Hooghly River.', url: './westbengal.html' },

        // Wildlife
        { cat: 'wildlife', title: 'Kaziranga National Park', state: 'Assam', image: 'images/175.jpg', desc: 'Golden grasslands home to the iconic greater one-horned rhinoceros.', url: './gallery.html?filter=wildlife' },
        { cat: 'wildlife', title: 'Ranthambore Reserve', state: 'Rajasthan', image: 'images/174.jpg', desc: 'Royal Bengal tigers stalking quietly past crumbling sandstone lake forts.', url: './gallery.html?filter=wildlife' },
        { cat: 'wildlife', title: 'Gir National Park', state: 'Gujarat', image: 'images/176.jpeg', desc: 'The world’s sole remaining wild sanctuary of the majestic Asiatic lion.', url: './gallery.html?filter=wildlife' },
        { cat: 'wildlife', title: 'Sundarbans Mangroves', state: 'West Bengal', image: 'images/104.jpg', desc: 'The planet’s largest tidal mangrove labyrinth woven across emerald channels.', url: './westbengal.html' },

        // Adventure
        { cat: 'adventure', title: 'Rishikesh Rapids', state: 'Uttarakhand', image: 'images/149.jpg', desc: 'Turquoise Himalayan currents built for thrilling white-water rafting.', url: './gallery.html?filter=adventure' },
        { cat: 'adventure', title: 'Jaisalmer Desert Safari', state: 'Rajasthan', image: 'images/156.jpg', desc: 'Camel caravans and dune drives across sweeping golden Thar horizons.', url: './rajasthan.html' },
        { cat: 'adventure', title: 'Bir Billing Sky Valley', state: 'Himachal Pradesh', image: 'images/150.webp', desc: 'Soar effortlessly on mountain thermals above misty Dhauladhar pine ridges.', url: './gallery.html?filter=adventure' },
        { cat: 'adventure', title: 'Spiti High Roads', state: 'Himachal Pradesh', image: 'images/148.jpg', desc: 'Dramatic cliffside mountain expeditions through cold-desert canyons.', url: './gallery.html?filter=mountains' },

        // Food & Culture
        { cat: 'culture', title: 'Rann Utsav', state: 'Kutch, Gujarat', image: 'images/172.jpg', desc: 'Lantern-lit desert pavilions, folk rhythms and Kutchi craft beneath starlight.', url: './gallery.html?filter=culture' },
        { cat: 'culture', title: 'Durga Puja Artistry', state: 'Kolkata, West Bengal', image: 'images/67.webp', desc: 'A city transformed into an incandescent open-air museum of devotion and art.', url: './westbengal.html' },
        { cat: 'culture', title: 'Dal Baati Churma', state: 'Rajasthan', image: 'images/47.jpg', desc: 'Ghee-kissed baked wheat spheres paired with spiced lentils and sweet churma.', url: './rajasthan.html' },
        { cat: 'culture', title: 'Pushkar Camel Fair', state: 'Rajasthan', image: 'images/46.jpg', desc: 'A kaleidoscope of desert caravans, folk dancers and dawn balloon flights.', url: './rajasthan.html' }
    ],

    storyChapters: [
        {
            num: '01',
            eyebrow: 'Uttar Pradesh · Dawn',
            title: 'Silence Before Sunrise at the Taj',
            excerpt: 'When cool mist still hugs the Yamuna gardens, white marble shifts from pale rose to liquid gold.',
            image: 'images/113.jpg',
            url: './gallery.html?filter=historical'
        },
        {
            num: '02',
            eyebrow: 'Gujarat · Twilight',
            title: 'Lanterns Across the White Rann',
            excerpt: 'On endless salt flats glowing pale violet under dusk, music and mirrored embroidery light the desert.',
            image: 'images/172.jpg',
            url: './gallery.html?filter=culture'
        },
        {
            num: '03',
            eyebrow: 'Kerala · Afternoon',
            title: 'Slow Water Through Alleppey',
            excerpt: 'Wooden houseboats glide quietly beneath arching rain trees while kingfishers skim emerald channels.',
            image: 'images/109.jpeg',
            url: './gallery.html?filter=nature'
        },
        {
            num: '04',
            eyebrow: 'Meghalaya · Monsoon',
            title: 'Where Rivers Fall From Clouds',
            excerpt: 'Sunset paints skyward cliffs peach above jade plunge pools hidden deep inside the Khasi hills.',
            image: 'images/112.jpg',
            url: './gallery.html?filter=nature'
        },
        {
            num: '05',
            eyebrow: 'Ladakh · High Altitude',
            title: 'The Edge of Sky at Pangong',
            excerpt: 'Forty miles of luminous glacial blue cradled between ochre summits where air turns crystalline.',
            image: 'images/138.jpg',
            url: './gallery.html?filter=mountains'
        },
        {
            num: '06',
            eyebrow: 'Rajasthan · Golden Hour',
            title: 'Palaces Adrift on Lake Pichola',
            excerpt: 'Painted wooden boats slice rippled amber water toward marble domes glowing softly inside dusk.',
            image: 'images/42.jpg',
            url: './rajasthan.html'
        }
    ],

    inspirationQuotes: [
        {
            text: 'India is the cradle of the human race, the birthplace of human speech, the mother of history, the grandmother of legend, and the great grandmother of tradition.',
            author: 'Mark Twain',
            role: 'Author & Traveller'
        },
        {
            text: 'To travel through India is not merely to cross geography — it is to walk through living centuries where colour, devotion, and hospitality welcome every stranger home.',
            author: 'Incredible India Journal',
            role: 'Editorial Edition · 2026'
        },
        {
            text: 'So far as I am able to judge, nothing has been left undone, either by man or nature, to make India the most extraordinary country that the sun visits on his rounds.',
            author: 'Mark Twain',
            role: 'Following the Equator'
        }
    ]
};
