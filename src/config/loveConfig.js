/**
 * ============================================================================
 *  💖 CENTRAL PERSONALIZATION CONFIG — "A Little Universe Made for You ❤️"
 * ============================================================================
 *  Edit ONLY this file to personalize the entire website for your girlfriend!
 *  Every field marked with `PLACEHOLDER` contains attractive sample content
 *  that you should replace with your own names, dates, photos, and messages.
 * ============================================================================
 */

export const loveConfig = {
  // --------------------------------------------------------------------------
  // 1. BASIC DETAILS (PLACEHOLDERS — Replace with your own!)
  // --------------------------------------------------------------------------
  girlfriendName: 'My Love', // PLACEHOLDER: Replace with her name or nickname, e.g. "Aria"
  yourName: 'Your Boyfriend', // PLACEHOLDER: Replace with your name, e.g. "Liam"
  anniversaryDate: '2024-02-14T18:00:00', // PLACEHOLDER: Replace with your special date (YYYY-MM-DDTHH:mm:ss)

  // --------------------------------------------------------------------------
  // 2. WELCOME SCREEN
  // --------------------------------------------------------------------------
  welcome: {
    title: 'Hey Beautiful ❤️',
    subtitle: 'Someone has created a little world just for you.',
    buttonText: 'Open Your Surprise',
    hintText: 'Best experienced with sound on — tap the music button anytime ✨',
  },

  // --------------------------------------------------------------------------
  // 3. ROMANTIC INTRODUCTION (PLACEHOLDER messages — customize freely!)
  // --------------------------------------------------------------------------
  intro: {
    eyebrow: 'A little universe made just for',
    headline: 'Every star in this sky reminds me of how lucky I am to have you.',
    messages: [
      // PLACEHOLDER: Write 2–3 short heartfelt paragraphs about what she means to you.
      'Before you, days were just hours passing by. With you, even the quietest moments—a shared laugh, a late-night text, a sleepy good morning—feel like my favorite memories in the making.',
      'I built this little corner of the internet so whenever you miss me, or whenever you need a reminder of how deeply you are adored, you can open it and feel my arms around you.',
    ],
    milestoneTitle: 'Time Since Our Story Began',
    milestoneSubtitle: 'And counting every single second with you',
  },

  // --------------------------------------------------------------------------
  // 4. OUR MEMORIES (Polaroid Gallery)
  // --------------------------------------------------------------------------
  // HOW TO ADD YOUR REAL PHOTOS:
  // 1. Put your photos inside `public/memories/` (e.g. `public/memories/photo-1.jpg`).
  // 2. Change `image` below to `'/memories/photo-1.jpg'` (or a valid image URL).
  // 3. Set `isSamplePlaceholder: false` once you replace each sample illustration.
  // 4. Update `caption`, `date`, `location`, and `note` with your real memory!
  memoriesSection: {
    eyebrow: 'Polaroids From Our Universe',
    title: 'Little Moments, Forever Favorites',
    subtitle:
      'Tap any Polaroid to zoom in and flip it over for a secret note. (Replace these sample illustrations in src/config/loveConfig.js with your real photos!)',
  },
  memories: [
    {
      id: 'memory-1',
      image: '/memories/memory-1.svg', // PLACEHOLDER: Replace with '/memories/your-photo-1.jpg'
      isSamplePlaceholder: true, // Set to false after replacing with your real photo
      caption: 'Sample Memory #1 — The Day Everything Sparked ✨', // PLACEHOLDER
      date: 'Replace with your date', // PLACEHOLDER: e.g. 'Feb 14, 2024'
      location: 'Where we first met', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Write what you felt the very first time you saw her or went out together.',
    },
    {
      id: 'memory-2',
      image: '/memories/memory-2.svg', // PLACEHOLDER: Replace with '/memories/your-photo-2.jpg'
      isSamplePlaceholder: true,
      caption: 'Sample Memory #2 — Coffee, Rain & Endless Talking ☕', // PLACEHOLDER
      date: 'Replace with your date', // PLACEHOLDER
      location: 'Our favorite cozy spot', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Describe a cozy date where you lost track of time talking.',
    },
    {
      id: 'memory-3',
      image: '/memories/memory-3.svg', // PLACEHOLDER: Replace with '/memories/your-photo-3.jpg'
      isSamplePlaceholder: true,
      caption: 'Sample Memory #3 — Golden Hour Walks 🌅', // PLACEHOLDER
      date: 'Replace with your date', // PLACEHOLDER
      location: 'By the sunset view', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Add a memory from a sunset walk, road trip, or golden afternoon.',
    },
    {
      id: 'memory-4',
      image: '/memories/memory-4.svg', // PLACEHOLDER: Replace with '/memories/your-photo-4.jpg'
      isSamplePlaceholder: true,
      caption: 'Sample Memory #4 — Stargazing & Late-Night Laughs 🌙', // PLACEHOLDER
      date: 'Replace with your date', // PLACEHOLDER
      location: 'Under a quiet night sky', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Write about a late-night talk or stargazing moment you never want to forget.',
    },
    {
      id: 'memory-5',
      image: '/memories/memory-5.svg', // PLACEHOLDER: Replace with '/memories/your-photo-5.jpg'
      isSamplePlaceholder: true,
      caption: 'Sample Memory #5 — Dancing in the Kitchen 🎶', // PLACEHOLDER
      date: 'Replace with your date', // PLACEHOLDER
      location: 'Right at home', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Mention a silly, ordinary moment that felt pure magic with her.',
    },
    {
      id: 'memory-6',
      image: '/memories/memory-6.svg', // PLACEHOLDER: Replace with '/memories/your-photo-6.jpg'
      isSamplePlaceholder: true,
      caption: 'Sample Memory #6 — Us Against the World 💖', // PLACEHOLDER
      date: 'Today & Always', // PLACEHOLDER
      location: 'Wherever you are', // PLACEHOLDER
      note: 'PLACEHOLDER NOTE: Leave room for all the adventures still waiting for both of you.',
    },
  ],

  // --------------------------------------------------------------------------
  // 5. LOVE LETTER (Animated Wax-Sealed Envelope)
  // --------------------------------------------------------------------------
  loveLetterSection: {
    eyebrow: 'Sealed With Love',
    title: 'A Letter Waiting Just for You',
    subtitle: 'Tap the wax seal to open your envelope.',
  },
  loveLetter: {
    // PLACEHOLDER: Personalize every line of this letter!
    salutation: 'Dearest Love,',
    paragraphs: [
      'If I could gather every quiet smile you have given me and turn them into stars, there would not be enough sky to hold them all.',
      'Thank you for being my safest place, my favorite notification, and the gentlest part of every single day. You make ordinary afternoons feel warm and make hard days feel lighter just by being in my life.',
      'I hope whenever you look at this little page, you feel how deeply, endlessly, and proudly you are loved—not just on big occasions, but on every random Tuesday too.',
    ],
    closing: 'Forever and a little longer,',
    signature: 'Your Person ❤️', // PLACEHOLDER: Replace with your name/nickname
  },

  // --------------------------------------------------------------------------
  // 6. INTERACTIVE LOVE QUIZ (5 Cute Relationship Questions)
  // --------------------------------------------------------------------------
  quiz: {
    eyebrow: 'Playful Little Test',
    title: 'How Well Do You Know Us?',
    subtitle:
      '5 sweet questions—customize them in loveConfig.js with your real inside jokes and milestones!',
    questions: [
      {
        id: 'q1',
        // PLACEHOLDER QUESTION 1
        question: 'What always happens within five minutes of us hanging out?',
        options: [
          'We end up laughing over something ridiculous',
          'We pretend to be super serious adults',
          'We forget where we parked',
          'We immediately argue about what to eat',
        ],
        correctIndex: 0,
        correctMessage:
          'Yes! Your laugh is still my favorite sound in the entire universe. 💕',
        wrongMessage:
          'Haha okay, maybe that happens too—but honestly, laughing with you always wins! 🥰',
      },
      {
        id: 'q2',
        // PLACEHOLDER QUESTION 2
        question: 'What is my favorite part of any day with you?',
        options: [
          'Sharing our favorite food together',
          'Holding your hand while walking anywhere',
          'Late-night talks when the world is quiet',
          'Literally all of the above (because it’s you)',
        ],
        correctIndex: 3,
        correctMessage:
          'Trick question—everything becomes my favorite the second you are there. ✨',
        wrongMessage:
          'Close! That one is definitely top tier, though honestly it’s ALL of them with you. 💖',
      },
      {
        id: 'q3',
        // PLACEHOLDER QUESTION 3
        question: 'What do I secretly do whenever you send me a photo or smile at me?',
        options: [
          'Play it completely cool',
          'Smile at my screen like an idiot',
          'Forget what I was doing',
          'Both B and C immediately',
        ],
        correctIndex: 3,
        correctMessage:
          'Caught red-handed. Every single time, without fail. 😊💘',
        wrongMessage:
          'Oh, I definitely cannot play it cool—I smile at my screen every single time! 💓',
      },
      {
        id: 'q4',
        // PLACEHOLDER QUESTION 4
        question: 'Which cozy date night fits our vibe best?',
        options: [
          'Warm blankets, snacks, and a movie marathon',
          'Midnight drive with our favorite playlist on repeat',
          'Dressing up for dinner and stealing bites of dessert',
          'Any of these as long as we’re side by side',
        ],
        correctIndex: 3,
        correctMessage:
          '100%! You turn any plan into the best night ever. 🌙✨',
        wrongMessage:
          'Ooh, yes! Honestly, put you next to me and even waiting in traffic feels like a date. 💞',
      },
      {
        id: 'q5',
        // PLACEHOLDER QUESTION 5
        question: 'How much do I love you?',
        options: [
          'More than yesterday, less than tomorrow',
          'To the moon and back',
          'More than words on a screen could ever hold',
          'All of the above × infinity',
        ],
        correctIndex: 3,
        correctMessage:
          'Infinity doesn’t even come close, beautiful. ❤️🌌',
        wrongMessage:
          'True—and multiply that by infinity, and you’re still just getting started! ❤️',
      },
    ],
    completionTitle: 'You Scored 100% in My Heart 💖',
    completionMessage:
      // PLACEHOLDER: Personalize this sweet wrap-up note!
      'No matter what number popped up, you already know every piece of my heart belongs to you. Thank you for being my favorite adventure.',
  },

  // --------------------------------------------------------------------------
  // 7. REASONS WHY I LOVE YOU
  // --------------------------------------------------------------------------
  reasons: {
    eyebrow: 'Tap Each Star to Reveal',
    title: 'Reasons Why I Love You',
    subtitle:
      'There are a million more where these came from, but here are a few I keep close.',
    items: [
      // PLACEHOLDER: Edit or add as many personal reasons as you'd like!
      {
        title: 'Your Smile',
        text: 'The way your whole face lights up when you’re genuinely happy—it fixes my worst days in half a second.',
      },
      {
        title: 'Your Kind Heart',
        text: 'How gently you care about the people around you, and how safe it feels to be loved by you.',
      },
      {
        title: 'Your Laugh',
        text: 'Even when a joke makes zero sense, your laugh makes everything in the room brighter.',
      },
      {
        title: 'The Little Details',
        text: 'How you remember tiny things I mentioned once and somehow make me feel truly seen.',
      },
      {
        title: 'Your Warmth',
        text: 'Just leaning into you or holding your hand feels like coming home after a long day.',
      },
      {
        title: 'Being Yourself',
        text: 'You never have to pretend around me—every quirky, sleepy, brilliant side of you is my favorite.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. SPECIAL FINAL SURPRISE
  // --------------------------------------------------------------------------
  finalSurprise: {
    eyebrow: 'One Last Thing…',
    headline: 'You Are My Favorite Universe ❤️',
    message:
      // PLACEHOLDER: Personalize your final romantic message!
      'Thank you for walking into my life and filling it with warmth, laughter, and magic. Wherever life takes us next, I want to be right there holding your hand.',
    question: 'Will you keep making endless memories with me?',
    options: [
      { id: 'yes-always', label: 'Yes, Always ❤️', primary: true },
      { id: 'million-times', label: 'A Million Times Yes ✨', primary: false },
    ],
    celebrationTitle: 'You Just Made Me the Happiest Person Alive 💖',
    celebrationMessage:
      // PLACEHOLDER: Shown after she clicks her answer!
      'Screenshot this or text me right now—I owe you the biggest hug and your favorite treat the next time I see you!',
  },

  // --------------------------------------------------------------------------
  // 9. OPTIONAL BACKGROUND MUSIC
  // --------------------------------------------------------------------------
  // HOW TO ADD YOUR OWN SONG (Legal Sources):
  // Option A (Recommended): Put an MP3/M4A file in `public/music/our-song.mp3`
  //   and set `audioUrl: '/music/our-song.mp3'`.
  // Option B: Leave `audioUrl: ''` to use the built-in gentle romantic
  //   music-box melody synthesized right in the browser (no external files needed!).
  // Option C: Add a Spotify/SoundCloud embed URL to `embedUrl` (optional) so she
  //   can also open your chosen playlist/track player inside the widget.
  music: {
    songTitle: 'Our Little Melody', // PLACEHOLDER: Replace with your song's title
    artist: 'Made for You ✨', // PLACEHOLDER: Replace with the artist name
    audioUrl: '', // PLACEHOLDER: e.g. '/music/our-song.mp3'
    embedUrl: '', // OPTIONAL: e.g. 'https://open.spotify.com/embed/track/...'
    useBuiltInMelodyIfEmpty: true,
  },
};
