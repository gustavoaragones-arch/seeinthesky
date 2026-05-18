export const CAN_YOU_SEE_SATURN_WITH_A_TELESCOPE = {
  slug: 'can-you-see-saturn-with-a-telescope',
  path: '/en/can-you-see-saturn-with-a-telescope',
  metaTitle: 'Can You See Saturn With a Telescope? | See in the Sky',
  metaDescription:
    'Learn whether Saturn can be observed with a telescope and what beginners should expect.',
  title: 'Can you see Saturn with a telescope?',
  answer:
    'Yes. Saturn is often one of the most rewarding objects for beginners because its rings can become visible even with modest equipment.',
  sections: [
    {
      heading: 'What to expect',
      items: [
        'Rings are usually the main attraction once the view steadies',
        'Larger telescopes reveal more detail on a calm night',
        'How satisfying it looks can change from week to week',
      ],
    },
  ],
  faq: [
    {
      question: 'Can beginners observe Saturn?',
      answer:
        'Yes. Saturn is a classic first-telescope moment. You do not need expert skill — a clear night, a little patience, and a steady view are what matter most.',
    },
    {
      question: 'Do you need a large telescope?',
      answer:
        'Not necessarily. Many people catch a hint of the rings with a modest scope. A larger telescope can show more, but tonight’s comfort matters more than perfect gear.',
    },
    {
      question: 'Why does Saturn look different sometimes?',
      answer:
        'Saturn’s angle and distance change over time, so it can look brighter, softer, or more ring-like from one month to the next. The tool below reflects how your sky feels right now.',
    },
  ],
  discoveryExcludeObjectId: 'saturn',
};

export const CAN_YOU_SEE_JUPITER_TONIGHT = {
  slug: 'can-you-see-jupiter-tonight',
  path: '/en/can-you-see-jupiter-tonight',
  metaTitle: 'Can You See Jupiter Tonight? | See in the Sky',
  metaDescription:
    'Find out whether Jupiter may be visible tonight and what to look for in the evening sky.',
  title: 'Can you see Jupiter tonight?',
  answer:
    'Jupiter is often one of the easiest planets to notice when it is well placed in the sky.',
  sections: [
    {
      heading: 'What to look for',
      items: [
        'A bright, steady point that does not twinkle like most stars',
        'Higher in the sky usually feels easier than low on the horizon',
        'A small telescope may show the disk and nearby moons',
      ],
    },
  ],
  faq: [
    {
      question: 'Can you see Jupiter without a telescope?',
      answer:
        'Yes, when Jupiter is up and well placed. It stands out as a bright, steady light. Moons and cloud bands need optics.',
    },
    {
      question: 'Does Jupiter change night to night?',
      answer:
        'Its position and height shift gradually. The tool below reflects how favorable tonight feels for your sky and telescope.',
    },
    {
      question: 'Is Jupiter good for beginners?',
      answer:
        'Often, yes. It is one of the most forgiving planets to find and enjoy, even with modest equipment.',
    },
  ],
  discoveryExcludeObjectId: 'jupiter',
};

export const WHAT_CAN_YOU_SEE_WITH_A_70MM_TELESCOPE = {
  slug: 'what-can-you-see-with-a-70mm-telescope',
  path: '/en/what-can-you-see-with-a-70mm-telescope',
  metaTitle: 'What Can You See With a 70mm Telescope? | See in the Sky',
  metaDescription:
    'Learn what planets and objects a small 70mm telescope can reveal on a clear night.',
  title: 'What can you see with a 70mm telescope?',
  answer: 'A small telescope can reveal more than many beginners expect.',
  sections: [
    {
      heading: 'Often within reach',
      items: [
        'The Moon’s craters and shadows along the terminator',
        'Jupiter as a disk, sometimes with moons nearby',
        'Saturn as a golden point — rings on steadier nights',
        'Bright planets and familiar deep-sky objects when the sky is dark enough',
      ],
    },
  ],
  faq: [
    {
      question: 'Is 70mm enough for planets?',
      answer:
        'Yes for a satisfying start. Steady air and a clear night matter more than aperture alone. Jupiter and Saturn are classic first views.',
    },
    {
      question: 'Can a 70mm scope show galaxies?',
      answer:
        'Sometimes, from darker skies. Andromeda and the Orion Nebula are common targets — expect a soft glow, not a bold photo.',
    },
    {
      question: 'What helps most on a small scope?',
      answer:
        'Let your eyes adapt, choose objects that are well up tonight, and give each view a minute to settle. The tool below matches picks to your sky.',
    },
  ],
};

export const BEST_TIME_TO_SEE_JUPITER = {
  slug: 'best-time-to-see-jupiter',
  path: '/en/best-time-to-see-jupiter',
  metaTitle: 'Best Time to See Jupiter | See in the Sky',
  metaDescription:
    'Learn when Jupiter is often easiest to observe and how height in the sky affects your view.',
  title: 'Best time to see Jupiter?',
  answer:
    'Jupiter often becomes easier to observe once it climbs higher in the evening sky.',
  sections: [
    {
      heading: 'Practical timing',
      items: [
        'Higher altitude usually means steadier, clearer views',
        'Early evening can work when Jupiter is well placed for your season',
        'Give the view a minute to settle — patience beats rushing',
      ],
    },
  ],
  faq: [
    {
      question: 'Is there one perfect hour?',
      answer:
        'No single clock time fits everyone. What matters is how high Jupiter sits for you tonight and whether the air feels steady.',
    },
    {
      question: 'Why does height in the sky matter?',
      answer:
        'Objects low on the horizon look through more atmosphere, which can blur and dim the view. Higher often feels calmer and sharper.',
    },
    {
      question: 'How do I know about tonight?',
      answer:
        'Use the tool below with your location and telescope size. It reflects how favorable Jupiter looks for your sky right now.',
    },
  ],
  discoveryExcludeObjectId: 'jupiter',
};

/** Lookup by slug for future question routes. */
export const QUESTION_PAGES_BY_SLUG = {
  [CAN_YOU_SEE_SATURN_WITH_A_TELESCOPE.slug]: CAN_YOU_SEE_SATURN_WITH_A_TELESCOPE,
  [CAN_YOU_SEE_JUPITER_TONIGHT.slug]: CAN_YOU_SEE_JUPITER_TONIGHT,
  [WHAT_CAN_YOU_SEE_WITH_A_70MM_TELESCOPE.slug]: WHAT_CAN_YOU_SEE_WITH_A_70MM_TELESCOPE,
  [BEST_TIME_TO_SEE_JUPITER.slug]: BEST_TIME_TO_SEE_JUPITER,
};
