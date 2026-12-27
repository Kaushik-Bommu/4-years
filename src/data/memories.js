/**
 * ============================================================================
 *  OUR LITTLE UNIVERSE — Memories & Letters Data
 * ============================================================================
 *  Replace any placeholder photo inside `/public/photos/` with your own photo
 *  (keep the same filename or update `image` below), then personalize the
 *  titles, dates, captions, and heartfelt letters for her.
 */

export const SITE_COPY = {
  intro: {
    greeting: 'Hey, you.',
    line: 'I made a little world out of our memories. Come explore it.',
    cta: 'Open our little world',
  },
  hero: {
    eyebrow: 'Somewhere between India and Georgia...',
    title: 'Our Little Universe',
    subtitle: 'Different countries. Different skies. One heart, always.',
    concept: 'Two Countries. One Story.',
  },
  mapLabels: {
    left: {
      name: 'India',
      city: 'New Delhi',
      coords: '28.6° N · 77.2° E',
    },
    right: {
      name: 'Georgia',
      city: 'Tbilisi',
      coords: '41.7° N · 44.8° E',
    },
    distanceNote: 'Four years · ~4,196 km · One thread',
  },
  closing: {
    eyebrow: 'A Final Note',
    date: 'Four Years of Us',
    salutation: 'My dearest,',
    paragraphs: [
      'People sometimes ask how two people can build a home across two countries, two clocks, and thousands of quiet miles of sky. If only they knew what I know — that home stopped being a place on a map the very moment you became mine.',
      'Four years of waiting for your name to light up my screen, of saving small stories just to tell you first, of carrying Georgia in one corner of my chest and India in the other. Every ordinary morning felt softer because somewhere beyond the horizon, you were waking up under the same sun.',
      'Thank you for choosing me through the time zones, the static on late calls, and the long stretches between hellos. Thank you for turning distance into proof that love doesn’t need proximity to feel permanent.',
      'One day soon, the dotted line between these two maps won’t be a distance anymore. Until then, keep this little world close whenever you miss me — because every memory inside it leads right back to you.',
    ],
    signOff: 'Always yours,',
    signature: 'Me, from across the sky',
    postscript: 'P.S. Look up tonight. I’ll be looking at the same moon.',
  },
};

/**
 * Each memory drives both its Polaroid card in the scrapbook collage
 * and the expanded photo + handwritten letter view when clicked.
 *
 * `orientation`: 'landscape' | 'portrait' | 'square'
 * `rotation`: subtle resting tilt angle in degrees
 * `tape`: 'none' | 'top' | 'left' | 'right' | 'blush'
 * `columnGroup`: helps position the card artistically on desktop over the map
 */
export const MEMORIES = [
  {
    id: 'late-night-call',
    title: 'The Call That Never Ended',
    date: 'December 2022',
    location: 'India — Georgia & India',
    caption: '1:30 AM here, 12:00 AM there, and neither of us wanted to hang up.',
    image: './photos/01-late-night-call.jpg',
    orientation: 'landscape',
    rotation: -2.8,
    size: 'lg',
    tape: 'top',
    side: 'india',
    letter: {
      greeting: 'Kanna,',
      body: [
        'You waiting every single day at 10pm, which is my 11:30pm just so that thisss stupid idiot gets free and will be able to text youu...!!! Kanna i really am lucky to get you, a person who can wait for me no matter what the situation is without ever complaining about it. I get busy sometimes and I text extremely late, but you are always there waiting for me 🥺',
        'I am just sooo sooo lucky to get someone like you', 
        'There were times when even after waiting soo muchh, I just go to sleep without even telling you, not cuz I dont want to but just because I am an idiot who just sleeps without even realising. The patience you have to deal with me is something that is commendable',
        'For alll the longgg nights, nights filled with fights, tears, long rantss, waiting for that one text and sleeping on calls that continued for 4 years, to have something like that with someone soo special, i truly am veryyyy happyy lucky and grateful kannaa',
      ],
      closing: 'Forever listening,',
      signature: 'Happy 4 year anniversary kannaluu❤️',
    },
  },
  {
    id: 'tbilisi-morning',
    title: 'The Video Calls',
    date: '',
    location: 'Tbilisi, Hyderabad',
    caption: 'The one thing that helped our relationship, The Video Calls',
    image: './photos/02-tbilisi-morning.jpg',
    orientation: 'portrait',
    rotation: 2.4,
    size: 'md',
    tape: 'blush',
    side: 'georgia',
    letter: {
      greeting: 'Sweetest,',
      body: [
        'In these 4 years I dont think we can even count the number of times we have spoken to each other on video calls...',
        'To be able to atleast seee you in this distance, to be able to see your smile, see you laugh, see your anger, see your nakhre, see the kid in you, see you get sad, see you cry, see you ranting about everything happening in your University, your life in Georgia and even about your family when you were in India',
        'Back when you were in India the idea of video call was sooo farfetched, but now that you have gone to Georgia it is possible whenever we can(but now the problem is from my side 🥲), sooo this increased distance did also bring us manyyy Goodd thingssss...!!!!!',
        'The happiness that sprouts in me every single time you turn on your camera and show me that smile of yours is something that is very genuine and something that I always wish to experience, video calls is just one of the things that is kept us close even tho the boundaries have split us apart',
      ],
      closing: '',
      signature: 'Happy 4 year anniversary kannaluu❤️',
    },
  },
  {
    id: 'monsoon-chai',
    title: 'My Comfort and Solace',
    date: '',
    location: 'India, Georgia',
    caption: 'The smile that gives me my happiness and the presence that gives me the comfort',
    image: './photos/03-monsoon-chai.jpg',
    orientation: 'landscape',
    rotation: 1.9,
    size: 'md',
    tape: 'left',
    side: 'india',
    letter: {
      greeting: 'Baby,',
      body: [
        'You are that one person, that one person with whom I can be my complete self, who has seen every side of me, who loves me for who I am, who loves me even after knowing everything about me.',
        'The sense of comfort that I get with you, nobody in this world could ever give it. In the span of these 4 years, you have changed this broken and introverted man, a man who lost trust in friendship, a man who stopped sharing his feelings and emotions, a man who did not have the confidence to talk to people, into a person who I am now, into a confident man who can share his feelings completely with you.',
        'You might not have realised what you have done kanna, but for me it is a veryyy biggg thing to be able to open up with someone and finnally be able to not hide myself or any side of myself. All of this was possible because you saw all of my sides and yet chose to love all of them, thank you soo much kanna for coming into my life and accepting me for who I am',
      ],
      closing: 'Warmly, always,',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'letters-kept',
    title: 'The time that passed too quick...',
    date: 'December 2022',
    location: 'Between Both Worlds',
    caption: 'The best phase of our relationship!!',
    image: './photos/04-letters-kept.jpg',
    orientation: 'square',
    rotation: -1.6,
    size: 'lg',
    tape: 'top',
    side: 'bridge',
    letter: {
      greeting: 'Ganggg,',
      body: [
        'Our inter life probably had to be the besttttt part in the 4 years of our relationship. Everysingle day excited to come to college(which I never thought I would be), just so that I can meet you, see you, talk to you, hug you and kiss you. One of the most special things in college was those everyday lunch talks we have in the corridor. at the start of the day as soon as I enter the college I would be searching for you, to check if you had come before, and then finally being able to see that beautiful smile, the smile that would bring this huggeeee happiness in me. After that, when the classes start, I would be waiting for when the lunch time would come so that I could meet you as soon as possible, and then when the time did come I would come to meet you and all my friends would be teasing me. That 6 months in college with you was genuinely life changing for me, there is justtt one small wish, if only that 6 months was more than just the 6...',
      ],
      closing: 'To my gang💗',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'same-sky',
    title: 'Under the Same Evening Sky',
    date: 'January 2024',
    location: '3,700 km Apart',
    caption: 'Proof that even when the clocks disagree, the moon stays ours.',
    image: './photos/05-same-sky.jpg',
    orientation: 'landscape',
    rotation: -2.2,
    size: 'md',
    tape: 'right',
    side: 'bridge',
    letter: {
      greeting: 'Hey, my love,',
      body: [
        'There’s a small stretch of evening when the sky softens into blush and cream over both our roofs. Whenever I catch that exact color, I stop whatever I’m doing and just stand still for a minute.',
        'It comforts me more than I can explain to know that the very same crescent moon drifts from my window toward yours. It is the oldest, simplest promise we have.',
        'Whenever distance feels heavy, step outside and look straight up. I’m probably standing beneath the exact same patch of dusk, thinking fondly of you.',
      ],
      closing: 'Under the same moon,',
      signature: 'Always yours',
    },
  },
  {
    id: 'caucasus-mist',
    title: 'Roads Toward Your Mountains',
    date: 'May 2024',
    location: 'Caucasus, Georgia',
    caption: 'Soft fog over the hills I dream of driving through with you.',
    image: './photos/08-caucasus-mist.jpg',
    orientation: 'portrait',
    rotation: 2.9,
    size: 'md',
    tape: 'blush',
    side: 'georgia',
    letter: {
      greeting: 'My love,',
      body: [
        'Whenever you tell me about the mountains in Georgia, your whole voice lights up — softer, steadier, somehow wider. I love hearing how proud and peaceful they make you feel.',
        'I picture us on a quiet winding road early in the morning, windows down just enough for the cool air to come through, soft music playing while clouds drift lazily along the valleys.',
        'No rush, no countdown timer, no boarding pass tucked into a bag. Just miles of calm road and your hand resting near mine.',
      ],
      closing: 'Counting down to that drive,',
      signature: 'Yours completely',
    },
  },
  {
    id: 'above-the-clouds',
    title: 'Somewhere Above the Clouds',
    date: 'September 2024',
    location: 'In Between',
    caption: 'Every flight feels shorter when it’s taking me closer to you.',
    image: './photos/06-above-the-clouds.jpg',
    orientation: 'portrait',
    rotation: -3.1,
    size: 'md',
    tape: 'left',
    side: 'bridge',
    letter: {
      greeting: 'My dearest,',
      body: [
        'I used to dislike long flights — the endless hours, the tiny windows, the hum of engines in the dark. Then loving you changed what the sky meant to me.',
        'Now every border crossed and every cloud glowing amber at sunset feels like the quiet prelude to hearing your voice without any delay, without any screen, without a single kilometer left between us.',
        'The world looks impossibly calm from up there — almost as calm as I feel the second I think of coming home to you.',
      ],
      closing: 'Chasing the horizon to you,',
      signature: 'Always on my way',
    },
  },
  {
    id: 'table-for-two',
    title: 'The Table Waiting for Us',
    date: 'November 2025',
    location: 'Anywhere With You',
    caption: 'A candle, two warm cups, and nowhere else we need to be.',
    image: './photos/07-table-for-two.jpg',
    orientation: 'square',
    rotation: 2.1,
    size: 'md',
    tape: 'top',
    side: 'georgia',
    letter: {
      greeting: 'Sweetheart,',
      body: [
        'Funny how small the things I dream about most really are. Not grand gestures or crowded places — just a corner wooden table, a single candle flickering against plaster walls, and two coffees cooling slowly because we’re too busy smiling.',
        'I want to learn how you take your coffee in person, which seat near the window you always pick, and how your fingers curl around a warm ceramic mug.',
        'Every year we wait makes that ordinary afternoon feel a little more sacred. And when it finally arrives, I promise I’ll never take a single minute of it for granted.',
      ],
      closing: 'Keeping the seat beside me,',
      signature: 'Endlessly yours',
    },
  },
  {
    id: 'waiting-suitcases',
    title: 'Year Four & Still Choosing You',
    date: 'December 2026',
    location: 'India & Georgia',
    caption: 'Four years packed lightly — because the best part is still ahead.',
    image: './photos/09-waiting-suitcases.jpg',
    orientation: 'square',
    rotation: -1.8,
    size: 'md',
    tape: 'blush',
    side: 'india',
    letter: {
      greeting: 'My love,',
      body: [
        'Four years. When I say it out loud, it still amazes me how gently and surely we built this — patiently, faithfully, across two whole countries.',
        'If anyone asked me whether I would choose all the time zones, the long airport goodbyes, and the endless waiting again just to end up with you, my answer wouldn’t take half a second. Yes. Every single time.',
        'Thank you for four unforgettable years of grace, laughter, and quiet devotion. Pack light for what’s next — our favorite chapter hasn’t even started yet.',
      ],
      closing: 'Happy Anniversary, my love.',
      signature: 'Forever yours',
    },
  },
];
