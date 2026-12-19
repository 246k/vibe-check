// Questions only. The answer key and scoring live in the private Google Apps Script,
// so nothing in this public repo reveals the "right" answers.
// An option written as { other: true, label } shows a text box when picked.

window.QUIZZES = {
  compat: {
    title: "Compatibility",
    blurb: "Lifestyle, values and a little flirting. About 5 minutes.",
    emoji: "🌊",
    sections: [
      {
        intro: null,
        scored: true,
        questions: [
          { id: "c1", q: "Perfect Saturday?", options: ["A paddle, a dive, then a nice dinner out", "Brunch and browsing", "Couch, takeout, a series", "Whatever you're doing"] },
          { id: "c2", q: "I suggest canyoneering in Utah next month. You:", options: ["Already packing", "Down, teach me", "Is there a spa version?", "Hard pass"] },
          { id: "c3", q: "How do you stay active?", options: ["Active hobbies like surfing, climbing or pickleball", "Gym regular", "A mix of active hobbies and the gym", "Walking to the fridge counts"] },
          { id: "c4", q: "Spontaneous trip, leaving in 3 hours:", options: ["Bag's packed", "Give me a day", "I need a month", "Planned trips only"] },
          { id: "c5", q: "Your career right now:", options: ["Building something I'm proud of", "Solid and comfortable", "Figuring it out", "A job is a job"] },
          { id: "c6", q: "Money in 5 years:", options: ["Investing, building wealth", "Comfortable", "Living for today", "Haven't thought about it"] },
          { id: "c7", q: "What are you looking for?", options: ["Something real, if it's right", "See where it goes", "Fun, nothing serious", "Not sure"] },
          { id: "c8", q: "Monogamy is:", options: ["Non-negotiable", "Usually, but it depends on the relationship", "Open to other setups", "Overrated"] },
          { id: "c9", q: "When you're into someone, you:", options: ["Tell them", "Show it and assume they know", "Wait for them to say it", "Labels aren't my thing"] },
          { id: "c10", q: "You see me laughing with a guy friend. You:", options: ["Don't think twice", "Ask about him casually", "Feel a little jealous", "Need to know who he is", "I'm not into women having guy friends"] },
          { id: "c11", q: "Kids of your own:", options: ["Have them or done", "Don't want any", "Want them someday", "Unsure"] },
          { id: "c12", q: "Dating someone with a teen and shared custody:", options: ["Love it", "Not a concern", "Fine with it", "Would take adjusting", "Not for me"] },
          { id: "c13", q: "Two dogs on the couch, maybe on you:", options: ["Best part", "Fine", "Allergic but trying", "Dogs stay off furniture"] },
          { id: "c14", q: "We disagree. You:", options: ["Talk it out same day", "Cool off, then talk", "Let it pass", "Win"] },
          { id: "c15", q: "Texting while dating:", options: ["All day", "Morning text plus check-ins", "Occasionally, no need to text all the time", "Save it for in person", "Bad texter, sorry"] },
          { id: "c16", q: "First date pick:", options: ["Something active, like paddleboarding", "Dinner somewhere dimly lit", "Drinks", "Netflix at mine"] }
        ]
      },
      {
        intro: "Now a few just for fun. These don't count toward your score.",
        scored: false,
        tag: "Just for fun",
        questions: [
          { id: "g1", q: "Best compliment to get:", options: ["You're so fun", "You're so smart", "You look incredible", "You make me feel calm"] },
          { id: "g2", q: "On a group trip you're the:", options: ["Planner", "Driver", "Hype person", "One who finds the hidden gem"] },
          { id: "g3", q: "A free Tuesday night:", options: ["Workout or a run", "Cook something new", "Out with friends", "Recharging solo"] },
          { id: "g4", q: "After a bad day you:", options: ["Sweat it out", "Talk it through", "Need some space", "Get lost in a show or game"] },
          { id: "g5", q: "Sunday morning:", options: ["Up with the sun", "Sleeping in", "Slow coffee", "Already out the door"] },
          { id: "g6", q: "Your family would call you:", options: ["The responsible one", "The wild one", "The funny one", "The one who figured it out"] },
          { id: "g7", q: "Superpower for a day:", options: ["Breathe underwater", "Teleport", "Read minds", "Freeze time"] },
          { id: "g8", q: "Where you splurge:", options: ["Travel", "Gear and toys", "Restaurants", "Your home"] },
          { id: "g9", q: "Road trip audio:", options: ["Throwbacks", "Whatever's trending", "Podcasts", "Just conversation"] }
        ]
      }
    ]
  },

  knowme: {
    title: "How well do you know Kate?",
    blurb: "Have you been paying attention? About 3 minutes.",
    emoji: "👀",
    sections: [
      {
        intro: null,
        scored: true,
        questions: [
          { id: "k1", q: "Kate's favorite food:", options: ["Sushi", "West coast oysters", "Tacos", "A good steak"] },
          { id: "k2", q: "Kate's dream setup:", options: ["Corner office", "Traveling while working remote", "Early retirement on a farm", "Running a beach bar"] },
          { id: "k3", q: "Where Kate lived until she was 12:", options: ["Florida", "Ohio", "New York", "Georgia"] },
          { id: "k4", q: "What Kate's into right now:", options: ["Surfing and yoga", "Climbing and her scuba cert", "Running and cycling", "Pickleball and tennis"] },
          { id: "k5", q: "Best concert Kate's been to:", options: ["Coldplay", "Radiohead", "Foo Fighters", "Beyoncé"] },
          { id: "k6", q: "True or false: Kate's been to Europe.", options: ["True", "False"] },
          { id: "k7", q: "True or false: Kate's been skiing.", options: ["True", "False"] },
          { id: "k8", q: "True or false: Kate's been to an EDM show.", options: ["True", "False"] },
          { id: "k9", q: "Of those three (Europe, skiing, EDM), which does Kate want to do?", options: ["Just Europe", "Europe and skiing", "All three", "None, she's good"] },
          { id: "k10", q: "Kate's spiritual side:", options: ["Religious, regular church", "Not religious, but believes in the universe and energy", "Strictly science", "Never thought about it"] }
        ]
      },
      {
        intro: "Last part: your take on Kate. These don't count toward your score, so be honest.",
        scored: false,
        tag: "Your take on Kate",
        questions: [
          { id: "p1", q: "First word that comes to mind about Kate:", options: ["Adventurous", "Driven", "Fun", "Intriguing", { other: true, label: "Other" }] },
          { id: "p2", q: "What first caught your attention about Kate:", options: ["Her looks", "Her energy", "How her mind works", "Her adventurous side", { other: true, label: "Other" }] },
          { id: "p3", q: "Kate's best quality:", options: ["Confidence", "Kindness", "Sense of adventure", "Intelligence", { other: true, label: "Other" }] },
          { id: "p4", q: "What do you think Kate's looking for?", options: ["Something fun", "Something real", "Still figuring it out", "No idea", { other: true, label: "Other" }] },
          { id: "p5", q: "What would Kate need in a partner?", options: ["Someone who keeps up", "Someone steady", "Someone who makes her laugh", "Someone who challenges her", { other: true, label: "Other" }] },
          { id: "p6", q: "How intimidating is Kate?", options: ["Not at all", "A little, in a good way", "Honestly, kind of", "Takes a lot to intimidate me"] },
          { id: "p7", q: "Where do you see this going?", options: ["Just getting to know you", "Having fun", "Hoping it turns into more", "Already think it could be something", { other: true, label: "Other" }] }
        ]
      }
    ]
  }
};
