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
    salutation: 'Finally,',
    paragraphs: [
      'It has been 4, 4 whole yesssssss for our relationship, 4 years of love, 4 years of happiness, 4 years of sorrow, 4 years of smiling, 4 years of laughing, 4 years of crying, 4 years of fighting, 4 years of you scolding me, 4 years of me irritating you, 4 years of me teasing you for your height, 4 years of video calls, 4 years of night calls where you talk and I text, 4 years of calls where I talk and you text, 4 years of pain, 4 years of struggle, 4 years of non stop blabbering from both of us, 4 years of fear of losing eachother, 4 years of my stupidity, 4 years of sharing our feelings, 4 years filled with a rollercoaster of emotions and 4 years and probably even more of waiting for that one day when we both can finnally be together forever....',
      'I am veryy sorry, grateful, lucky to have you in my life kanna, and I am genuinely surprised that you have handled and lasted these 4 years with me in this struggling relationship. But I am happy that you were there for me in every part of it, without every leaving my side.',
      'I love you soooooooooooooo soooooooooooooo muchhhhhhhhhhhh myyyyy chotuuuuuuuuu saaaaaaaaaaaaa babbyyyy girlllllllll ❤️',
      'Happy 4 year anniversary kannaluu ❤️',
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
    title: 'The first women!',
    date: '8 July 2025',
    location: '3 km Apart',
    caption: 'The two times when I picked you up in scooty!!',
    image: './photos/05-same-sky.jpg',
    orientation: 'landscape',
    rotation: -2.2,
    size: 'md',
    tape: 'right',
    side: 'bridge',
    letter: {
      greeting: 'Meri jaan,',
      body: [
        'Then in this 4 years there was a phase where you started doing long-term in PW. That is where we took that opportunity, the opportunity for us to be able to meet!!!!! I remember the 2 times when you got down the bus near Vijetha and I took gunjans ola to come there, picked you up and took you near cineplanet so that noooo one from your colony would be able to see us together. There i bought you icecream, in thatttt coldddd weatherrr🤦 while you were wearing my shirt😁',
        'You know a fun fact, you are the first girl to have ever gotten on a scooty that I was driving, which is veryyyyy special to me and youuu being the firstttt girl to have sat with me whilst i drive a 2 wheeler of any sort 😁😁😁',
      ],
      closing: 'Under the same moon,',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'caucasus-mist',
    title: 'Our Haven',
    date: 'April 2025',
    location: 'Vijetha, Kompally',
    caption: 'The one place where we can be ourselves, the one place where we can be together.',
    image: './photos/08-caucasus-mist.jpg',
    orientation: 'portrait',
    rotation: 2.9,
    size: 'md',
    tape: 'blush',
    side: 'georgia',
    letter: {
      greeting: 'My jalebi,',
      body: [
        'Vijetha, it was probably our haven during the difficult short but long distance relationship. The place where we had no worries about the outside world, the place where we do not have to fear about anybody spying on us or looking at us, it was the place where we could be ourselves, probably on of theee mosttt special place in our relationship!!',
        'Everytime your parents leave you alone, you would call me up tell me to come near Vijetha, then as soon as I get close to cineplanet, I would call you and tell you to start from your house.',
        'Near Vijetha was me waiting for you and then you would suddenly appear in my vision running on the road towards me, with joy and happiness filled in your eyes, as soon as you came close, we always had that first contact after a loong looong wait, you would hold my hand drag me to the building, to the staircase of the first floor, theere we always had that one special looongg huggg, which let out our emotion, made us feel eachother, a hug sooo special that let us forget about all the sorrows and problems we had...!!!',
      ],
      closing: 'Wishing for that one longg hugg again,',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'above-the-clouds',
    title: 'Homecoming',
    date: 'Jan 2023 - Aug 2025',
    location: 'KKG and Green Park',
    caption: 'Everytime you visit, home feels a little more like home.',
    image: './photos/06-above-the-clouds.jpg',
    orientation: 'portrait',
    rotation: -3.1,
    size: 'md',
    tape: 'left',
    side: 'bridge',
    letter: {
      greeting: 'Babe,',
      body: [
        'Till date as far as I can remember, you came to my house 5 times and it is quite funny how i remember that number, I know what all outfits you wore each time you came to visit me.',
        'The first time was a black sweatshirt with blue jeans, the second time you were wearing my favourite kurti the white and blue one, the one you were wearing when we had our first kiss, the third time it was before your neets first attempt, you came from college a little pissed in a maroon sweatshirt and black jeans, the fourth time you were wearing a pista-blueish kurti and that was the last time you came to my house in krishna kunj, the fifth and the final time you came to my house was in Green Park.',
        'That day you were veryyyyy sick, but you still came, you did not worry about your health but u put meeting us as your top priority, but that day was just soooo sooooo special.',
        'Everytime you came to my house, I used to feel like we were a couple and we were spending time with each other as husband and wife. I would always lift you and then put you on the bed, we would spend timee, i would be feeding you lunch and just be with each other not caring about anything else in this world. I would do anything to be able to have that every single day of me life!!',
      ],
      closing: 'In the hope of actually living together,',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'table-for-two',
    title: 'The First Date',
    date: '27 July 2025',
    location: 'The Forest Arabian Mandi',
    caption: '30 months into our relationship, and we finally had our first date.',
    image: './photos/07-table-for-two.jpg',
    orientation: 'square',
    rotation: 2.1,
    size: 'md',
    tape: 'top',
    side: 'georgia',
    letter: {
      greeting: 'My Paglu,',
      body: [
        'Our first date, it is just hilarious how we had our first proper date after 2 and half years into our relationship, nevertheless it was still very special to us. We met opposite naryana college, then we both walked towards the mandi spot, and you know I picked that cuz the last time I went there I noticed that there were separate cabins for everyone, that is when I realised that these private cabins would give us the privacy in the restaurant we need, and in the end we did get the privacy. Also the first date was the place where i officially finally proposed to you with a ring 💍',
        'Even though it took us a while to come to our first date, in the end it was still out first and the besttt oneee!!',
      ],
      closing: 'Keeping the seat beside me,',
      signature: 'Happy 4 year anniversary kannaluu ❤️',
    },
  },
  {
    id: 'waiting-suitcases',
    title: 'Georgia',
    date: 'December 2026',
    location: 'India & Georgia',
    caption: 'The day we definetely come when we clpse the distance and be together',
    image: './photos/09-waiting-suitcases.jpg',
    orientation: 'square',
    rotation: -1.8,
    size: 'md',
    tape: 'blush',
    side: 'india',
    letter: {
      greeting: 'Kannaluu,',
      body: [
        'The day had finally come, when you had to leave india, and go to another country which created a distance of nearly 4,196 kms between us. I have to be veryy honest even though the distance was supposed to be in a way good for us, cuz we could talk to each other whenever we want(when I get free, which is bad), without worrying if your parents are there or not, but that distance just kept on causing problems for us, one of the major reasons for that has to be my carelessness, not that I dont love you or my love for you had decreased, because my love for you will always just keep on increasing, its just that I am dumb and keep doing the most stupid stuff and just keep on hurting you.',
        'So really these few months had to be one of the most toughest times in our entire 4 years of relationship, probably I am the one to be blamed for most of it.',
        'I cannot apologise enough, to have made this tough time for you even tougher....',
      ],
      closing: 'Happy 4 year anniversary kannaluu ❤️',
      signature: 'Forever yours',
    },
  },
];
