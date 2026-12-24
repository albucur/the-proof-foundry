/* The Proof Foundry · Chapter I stage data (M3). Panels and captions carried over from the four chapters/ch1 story.js files,
   Forge Job prompts and answer keys from the matching field.js files. {{PLAYER}} is filled in at render time. */
(function (g) {
  'use strict';
  g.TPF_STAGE_CH1 = {
 "opening": {
  "img": "assets/art/ch1/ch1-opening.jpg",
  "alt": "{{PLAYER}} steps into the bright forge-observatory where the empty round vault waits; Iris leans by the vault door.",
  "kicker": "Chapter I opens",
  "title": "The Liar’s Workshop",
  "claim": "Patterns lie. Only a proof goes on a shelf."
 },
 "closing": {
  "img": "assets/art/ch1/ch1-closing.jpg",
  "alt": "{{PLAYER}}, Iris and Kit beside the vault shelf at the close of Chapter I.",
  "kicker": "Chapter I closes",
  "title": "What survived the hammer",
  "lines": [
   [
    "console",
    "",
    "SHELF I · THE LIAR’S WORKSHOP. Claims broken, reasons kept."
   ],
   [
    "iris",
    "Iris",
    "Four liars. What did they teach you?"
   ],
   [
    "player",
    "{{PLAYER}}",
    "Forty checks are not a proof. One counterexample is enough."
   ],
   [
    "kit",
    "Kit",
    "And a count can beat a million attempts."
   ],
   [
    "iris",
    "Iris",
    "Next shelf, formulas. Spells, or pictures?"
   ]
  ]
 },
 "lessons": {
  "1": {
   "k": 1,
   "code": "I.1",
   "title": "The Prime Machine Lies",
   "plate": {
    "title": "The Machine Is Mortal",
    "stmt": "<span data-tex=\"n^{2} + n + 41\">n² + n + 41</span> is composite at <span data-tex=\"n = 40\">n = 40</span> and at every positive multiple of 41."
   },
   "panels": [
    {
     "id": "ch1/f1/p1",
     "img": "assets/art/ch1/f1/p1.jpg",
     "alt": "{{PLAYER}} enters a dusk forge-observatory with an empty round vault of nine brass shelves; Iris leans on the vault door beside a large hammer.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "SHELF I · THE LIAR’S WORKSHOP. Vault status: 0 of 9 shelves."
      ],
      [
       "iris",
       "Iris",
       "Nothing goes on a shelf until it can’t be broken."
      ],
      [
       "player",
       "{{PLAYER}}",
       "And who does the breaking?"
      ],
      [
       "iris",
       "Iris",
       "Guess."
      ]
     ]
    },
    {
     "id": "ch1/f1/p2",
     "img": "assets/art/ch1/f1/p2.jpg",
     "alt": "Kit wheels in a brass hand-cranked machine with the Pattern-Jumper perched on top; {{PLAYER}} looks sceptical.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "Behold! Feed it any number, it prints a prime. Every time."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Every time, or every time you tried?"
      ],
      [
       "kit",
       "Kit",
       "Is there a difference?"
      ]
     ]
    },
    {
     "id": "ch1/f1/p3",
     "img": "assets/art/ch1/f1/p3.jpg",
     "alt": "{{PLAYER}} cranks the machine as a long paper ribbon spills out; Kit counts outputs on his fingers.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "RULE: n² + n + 41. Outputs n = 0 to 39: prime, prime, prime. Forty in a row."
      ],
      [
       "kit",
       "Kit",
       "Forty! That’s basically forever."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Goalies stop forty straight and still lose the shootout."
      ]
     ]
    },
    {
     "id": "ch1/f1/p4",
     "img": "assets/art/ch1/f1/p4.jpg",
     "alt": "Kit proudly slots a gold plate onto the first vault shelf while Iris raises an eyebrow and the Pattern-Jumper leaps.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "Vaulting it. “The Prime Machine: always prime.”"
      ],
      [
       "iris",
       "Iris",
       "Did you prove it, or did you count it?"
      ],
      [
       "kit",
       "Kit",
       "I counted it really hard."
      ]
     ]
    },
    {
     "id": "ch1/f1/p5",
     "img": "assets/art/ch1/f1/p5.jpg",
     "alt": "The machine shudders and glows amber as {{PLAYER}} stares at its output; Kit freezes.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "n = 40. That’s 40 · 41 + 41."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Which is 41 · 41."
      ],
      [
       "console",
       "",
       "OUTPUT 1,681 = 41². STATUS: NOT PRIME."
      ]
     ]
    },
    {
     "id": "ch1/f1/p6",
     "img": "assets/art/ch1/f1/p6.jpg",
     "alt": "The gold plate on the first shelf cracks with a flash; Kit clutches his head while Iris's hammer stays on the floor.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "VAULT ALERT: plate cracked. Cause: one counterexample."
      ],
      [
       "kit",
       "Kit",
       "It worked forty times!"
      ],
      [
       "iris",
       "Iris",
       "It failed once. That’s the number that counts."
      ]
     ]
    },
    {
     "id": "ch1/f1/p7",
     "img": "assets/art/ch1/f1/p7.jpg",
     "alt": "Iris hands {{PLAYER}} a brass pin in front of a tall wall of pinned tags and cracked plates beside the vault.",
     "cup": false,
     "lines": [
      [
       "iris",
       "Iris",
       "The Scrap Heap. Every broken conjecture gets pinned here, with its killer."
      ],
      [
       "player",
       "{{PLAYER}}",
       "A trophy wall for losing?"
      ],
      [
       "iris",
       "Iris",
       "For learning which wins were fake."
      ]
     ]
    },
    {
     "id": "ch1/f1/p8",
     "img": "assets/art/ch1/f1/p8.jpg",
     "alt": "{{PLAYER}} pins the cracked plate to the Scrap Heap while the Pattern-Jumper sulks on a beam above.",
     "cup": true,
     "lines": [
      [
       "console",
       "",
       "SCRAP HEAP · PIN #1: n² + n + 41 is always prime. Killer: n = 40."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Rest in pieces."
      ],
      [
       "kit",
       "Kit",
       "Too soon."
      ]
     ]
    },
    {
     "id": "ch1/f1/p9",
     "img": "assets/art/ch1/f1/p9.jpg",
     "alt": "The Pattern-Jumper presents a round disc with pins on its rim joined by glowing chords; Kit is dazzled, {{PLAYER}} unconvinced.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "NEW CLAIM. Points on a circle, every pair joined. Regions: 1, 2, 4, 8, 16…"
      ],
      [
       "kit",
       "Kit",
       "Doubling! Six points makes 32. Obviously."
      ],
      [
       "player",
       "{{PLAYER}}",
       "You said “obviously” about the last one."
      ]
     ]
    },
    {
     "id": "ch1/f1/p10",
     "img": "assets/art/ch1/f1/p10.jpg",
     "alt": "{{PLAYER}} counts glowing regions on a six-pin disc while Iris watches and Kit loses count on his fingers.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "…29, 30, 31. Thirty-one."
      ],
      [
       "console",
       "",
       "SCRAP HEAP · PIN #2: regions double. Killer: 6 points → 31."
      ],
      [
       "iris",
       "Iris",
       "Two pins before lunch. Now vault something true."
      ]
     ]
    }
   ],
   "forge": {
    "title": "The Stained-Glass Window",
    "hint": "Count with the toy: one region, plus one per chord, plus one per crossing.",
    "brief": "A glazier is quoting a round window for a hockey arena lobby. Six brass pins sit on the rim, lead lines join every pair, and each region is one pane at $18. Her apprentice quoted from the pattern 1, 2, 4, 8, 16.",
    "tasks": [
     {
      "q": "What pane count did the doubling pattern forecast, and what quote did it give?",
      "parts": [
       {
        "type": "num",
        "id": "f1_fc",
        "label": "Forecast (panes)",
        "answer": 32
       },
       {
        "type": "num",
        "id": "f1_fq",
        "label": "Forecast quote ($)",
        "answer": 576
       }
      ]
     },
     {
      "q": "Count the panes on the irregular window. What is the correct quote, and the overcharge?",
      "parts": [
       {
        "type": "num",
        "id": "f1_c",
        "label": "True pane count",
        "answer": 31
       },
       {
        "type": "num",
        "id": "f1_q",
        "label": "Correct quote ($)",
        "answer": 558
       },
       {
        "type": "num",
        "id": "f1_o",
        "label": "Overcharge ($)",
        "answer": 18
       }
      ]
     },
     {
      "q": "The architect wants the six pins evenly spaced. New count, new quote, and why?",
      "parts": [
       {
        "type": "num",
        "id": "f1_ec",
        "label": "Evenly spaced panes",
        "answer": 30
       },
       {
        "type": "num",
        "id": "f1_eq",
        "label": "New quote ($)",
        "answer": 540
       },
       {
        "type": "tiles",
        "id": "f1_why3",
        "label": "Why one pane fewer?",
        "bank": [
         [
          "c",
          "so three crossings merge into one point"
         ],
         [
          "x",
          "and the glass shrinks."
         ],
         [
          "a",
          "With even spacing,"
         ],
         [
          "d",
          "and one pane disappears."
         ],
         [
          "b",
          "three long lead lines meet at the center,"
         ]
        ],
        "answer": [
         "a",
         "b",
         "c",
         "d"
        ]
       }
      ]
     },
     {
      "q": "Why was “doubling” never safe to quote?",
      "parts": [
       {
        "type": "tiles",
        "id": "f1_why",
        "label": "Build the sentence",
        "bank": [
         [
          "x1",
          "Doubling is always safe,"
         ],
         [
          "b",
          "nobody proved the doubling rule,"
         ],
         [
          "c",
          "and the sixth case breaks it."
         ],
         [
          "x2",
          "because the pattern looked obvious."
         ],
         [
          "a",
          "Five matching cases are evidence,"
         ]
        ],
        "answer": [
         "a",
         "b",
         "c"
        ]
       }
      ]
     }
    ],
    "stars": [
     [
      "f1_fc",
      "f1_fq",
      "f1_c"
     ],
     [
      "f1_q",
      "f1_o"
     ],
     [
      "f1_ec",
      "f1_eq",
      "f1_why3",
      "f1_why"
     ]
    ]
   }
  },
  "2": {
   "k": 2,
   "code": "I.2",
   "title": "Euclid’s Endless Primes",
   "plate": {
    "title": "Infinitely Many Primes",
    "stmt": "There is no largest prime."
   },
   "panels": [
    {
     "id": "ch1/f2/p1",
     "img": "assets/art/ch1/f2/p1.jpg",
     "alt": "Iris stands at a long chalk wall with a trailing column of marks; {{PLAYER}} and Kit watch from a workbench.",
     "cup": false,
     "lines": [
      [
       "iris",
       "Iris",
       "New job. List every prime."
      ],
      [
       "kit",
       "Kit",
       "Easy. 2, 3, 5, 7, 11, 13… I’ll need a bigger wall."
      ],
      [
       "player",
       "{{PLAYER}}",
       "How much bigger?"
      ],
      [
       "iris",
       "Iris",
       "That’s the job."
      ]
     ]
    },
    {
     "id": "ch1/f2/p2",
     "img": "assets/art/ch1/f2/p2.jpg",
     "alt": "Kit lies exhausted under a huge scroll while the Pattern-Jumper lounges on it; {{PLAYER}} leans on a pillar spinning a puck.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "There must be a last prime. Everything ends."
      ],
      [
       "player",
       "{{PLAYER}}",
       "A scoreboard can always show one more goal."
      ],
      [
       "iris",
       "Iris",
       "Prove there’s no last one, or it’s just a vibe."
      ]
     ]
    },
    {
     "id": "ch1/f2/p3",
     "img": "assets/art/ch1/f2/p3.jpg",
     "alt": "Euclid unrolls a scroll at a sunlit table in an Alexandrian colonnade while two students listen.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "ALEXANDRIA · c. 300 BCE. Euclid, Elements, Book IX."
      ],
      [
       "console",
       "",
       "His move: hand me any list of primes, and I’ll find a prime that isn’t on it."
      ]
     ]
    },
    {
     "id": "ch1/f2/p4",
     "img": "assets/art/ch1/f2/p4.jpg",
     "alt": "{{PLAYER}} draws a big sweeping stroke across the column of marks on the chalk wall while Iris and Kit watch.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Pretend your list is complete. Multiply every prime on it. Call it P."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Then add 1. N = P + 1."
      ],
      [
       "kit",
       "Kit",
       "Why plus one?"
      ],
      [
       "player",
       "{{PLAYER}}",
       "Watch the remainders."
      ]
     ]
    },
    {
     "id": "ch1/f2/p5",
     "img": "assets/art/ch1/f2/p5.jpg",
     "alt": "{{PLAYER}} taps marks on the chalk wall with a drumstick, each glowing; Kit leans in with a finger raised.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Divide N by any prime on the list: remainder 1. Every time."
      ],
      [
       "kit",
       "Kit",
       "So none of them divides N!"
      ],
      [
       "player",
       "{{PLAYER}}",
       "Kit. Correct."
      ]
     ]
    },
    {
     "id": "ch1/f2/p6",
     "img": "assets/art/ch1/f2/p6.jpg",
     "alt": "{{PLAYER}} points to a glowing mark that floats beyond the end of the list; Kit gasps and Iris lifts an eyebrow.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "But every number above 1 has a prime factor. That prime isn’t on your list."
      ],
      [
       "player",
       "{{PLAYER}}",
       "So the list wasn’t complete. Ever."
      ],
      [
       "iris",
       "Iris",
       "Contradiction. Keep going."
      ]
     ]
    },
    {
     "id": "ch1/f2/p7",
     "img": "assets/art/ch1/f2/p7.jpg",
     "alt": "Ouro, a coiled brass serpent, offers {{PLAYER}} a scroll on the workbench; {{PLAYER}} leans back suspiciously.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "OURO submits a shorter proof: “Primes never run out, so there is always another prime.”"
      ],
      [
       "player",
       "{{PLAYER}}",
       "That’s the claim in a fake moustache."
      ],
      [
       "iris",
       "Iris",
       "Circular. Next."
      ]
     ]
    },
    {
     "id": "ch1/f2/p8",
     "img": "assets/art/ch1/f2/p8.jpg",
     "alt": "The Pattern-Jumper juggles glowing orbs while Kit cheers; {{PLAYER}} stands ready at a chalkboard.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "2 + 1, 2·3 + 1, 2·3·5 + 1: 3, 7, 31. Euclid numbers are always prime!"
      ],
      [
       "player",
       "{{PLAYER}}",
       "Try 2·3·5·7·11·13 + 1."
      ],
      [
       "console",
       "",
       "30,031 = 59 × 509. NOT PRIME."
      ]
     ]
    },
    {
     "id": "ch1/f2/p9",
     "img": "assets/art/ch1/f2/p9.jpg",
     "alt": "{{PLAYER}} pins a tag to the Scrap Heap wall as Kit brightens; Iris watches.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "So Euclid’s proof is broken?"
      ],
      [
       "player",
       "{{PLAYER}}",
       "No. 59 and 509 aren’t on the list. That’s all it needed."
      ],
      [
       "console",
       "",
       "SCRAP HEAP · PIN #3: Euclid’s number is always prime."
      ]
     ]
    },
    {
     "id": "ch1/f2/p10",
     "img": "assets/art/ch1/f2/p10.jpg",
     "alt": "Iris strikes a new gold plate on the first shelf with her hammer; it rings unbroken as {{PLAYER}} grins and Kit stares.",
     "cup": false,
     "lines": [
      [
       "iris",
       "Iris",
       "Hm. Holds."
      ],
      [
       "console",
       "",
       "THEOREM VAULTED · There are infinitely many primes."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Two plates. Zero cracks."
      ],
      [
       "iris",
       "Iris",
       "Don’t get attached."
      ]
     ]
    }
   ],
   "forge": {
    "title": "The Prime-Sieve Code Audit",
    "hint": "Multiply the list, add 1, then factor.",
    "brief": "A junior developer’s lock-code module hard-codes a list of primes, and a comment calls it “complete, so codes built from it can’t collide.” Audit three versions of the list.",
    "tasks": [
     {
      "q": "For each list compute N = (product of the list) + 1.",
      "parts": [
       {
        "type": "num",
        "id": "f2_na",
        "label": "List A: N",
        "answer": 31
       },
       {
        "type": "num",
        "id": "f2_nb",
        "label": "List B: N",
        "answer": 106
       },
       {
        "type": "num",
        "id": "f2_nc",
        "label": "List C: N",
        "answer": 30031
       }
      ]
     },
     {
      "q": "For each list, give one prime that is not on it and divides N.",
      "parts": [
       {
        "type": "num",
        "id": "f2_ma",
        "label": "A: missing prime",
        "answer": [
         31
        ]
       },
       {
        "type": "num",
        "id": "f2_mb",
        "label": "B: missing prime",
        "answer": [
         2,
         53
        ]
       },
       {
        "type": "num",
        "id": "f2_mc",
        "label": "C: missing prime",
        "answer": [
         59,
         509
        ]
       }
      ]
     },
     {
      "q": "List C: enter the remainder of N = 30,031 divided by each listed prime.",
      "parts": [
       {
        "type": "num",
        "id": "f2_r2",
        "label": "N mod 2",
        "answer": 1
       },
       {
        "type": "num",
        "id": "f2_r3",
        "label": "N mod 3",
        "answer": 1
       },
       {
        "type": "num",
        "id": "f2_r5",
        "label": "N mod 5",
        "answer": 1
       },
       {
        "type": "num",
        "id": "f2_r7",
        "label": "N mod 7",
        "answer": 1
       },
       {
        "type": "num",
        "id": "f2_r11",
        "label": "N mod 11",
        "answer": 1
       },
       {
        "type": "num",
        "id": "f2_r13",
        "label": "N mod 13",
        "answer": 1
       }
      ]
     },
     {
      "q": "Write the one-line bug report.",
      "parts": [
       {
        "type": "tiles",
        "id": "f2_bug",
        "label": "Build the sentence",
        "bank": [
         [
          "x1",
          "The list just needs a few more primes,"
         ],
         [
          "b",
          "N leaves remainder 1 for every listed prime,"
         ],
         [
          "x2",
          "so N must be prime."
         ],
         [
          "a",
          "No finite list of primes is complete:"
         ],
         [
          "c",
          "so its prime factors are missing from the list."
         ]
        ],
        "answer": [
         "a",
         "b",
         "c"
        ]
       }
      ]
     }
    ],
    "stars": [
     [
      "f2_na",
      "f2_nb",
      "f2_nc"
     ],
     [
      "f2_ma",
      "f2_mb",
      "f2_mc"
     ],
     [
      "f2_r2",
      "f2_r3",
      "f2_r5",
      "f2_r7",
      "f2_r11",
      "f2_r13",
      "f2_bug"
     ]
    ]
   }
  },
  "3": {
   "k": 3,
   "code": "I.3",
   "title": "The Drowned Number",
   "plate": {
    "title": "√2 Is Irrational",
    "stmt": "No fraction of whole numbers squares to exactly 2."
   },
   "panels": [
    {
     "id": "ch1/f3/p1",
     "img": "assets/art/ch1/f3/p1.jpg",
     "alt": "Robed Pythagoreans gather on a starlit terrace around a one-string instrument and pebble patterns.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "SOUTHERN ITALY · c. 500 BCE. The Pythagoreans."
      ],
      [
       "console",
       "",
       "Their creed: everything is whole numbers and their ratios. Music, stars, all of it."
      ]
     ]
    },
    {
     "id": "ch1/f3/p2",
     "img": "assets/art/ch1/f3/p2.jpg",
     "alt": "A young man kneels drawing a square and its diagonal in sand by lamplight, frowning.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "A member named Hippasus studies a square and its diagonal."
      ],
      [
       "console",
       "",
       "Side 1. Diagonal d, with d² = 2. Which ratio of whole numbers is d?"
      ]
     ]
    },
    {
     "id": "ch1/f3/p3",
     "img": "assets/art/ch1/f3/p3.jpg",
     "alt": "Kit holds a square brass frame with a diagonal brace and a tape measure while {{PLAYER}} inspects it and Iris looks on.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "Diagonal’s 1.414. Ish. I’ll have the exact fraction by Friday."
      ],
      [
       "iris",
       "Iris",
       "Which Friday?"
      ],
      [
       "player",
       "{{PLAYER}}",
       "Try 7/5. Squared, 49/25. Just short of 2."
      ]
     ]
    },
    {
     "id": "ch1/f3/p4",
     "img": "assets/art/ch1/f3/p4.jpg",
     "alt": "Kit scribbles across the chalk wall and circles one result proudly while {{PLAYER}} studies it.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "99/70! Squared: 9,801/4,900. That’s 2!"
      ],
      [
       "player",
       "{{PLAYER}}",
       "9,801 versus 9,800. Off by one. Off the post isn’t a goal."
      ],
      [
       "iris",
       "Iris",
       "Hippasus’s question: is anything equal?"
      ]
     ]
    },
    {
     "id": "ch1/f3/p5",
     "img": "assets/art/ch1/f3/p5.jpg",
     "alt": "{{PLAYER}} draws a fraction inside a chalk box while Iris silently hands him fresh chalk.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Suppose √2 = a/b, fully reduced. a and b aren’t both even."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Square it: a² = 2b². So a² is even."
      ],
      [
       "iris",
       "Iris",
       "And?"
      ]
     ]
    },
    {
     "id": "ch1/f3/p6",
     "img": "assets/art/ch1/f3/p6.jpg",
     "alt": "{{PLAYER}} reasons aloud, tapping a rhythm on the bench beside a hockey glove; Kit nods along.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Odd times odd is odd. So if a² is even, a is even: a = 2k."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Then 4k² = 2b², so b² = 2k². b is even too."
      ]
     ]
    },
    {
     "id": "ch1/f3/p7",
     "img": "assets/art/ch1/f3/p7.jpg",
     "alt": "The chalk box on the wall cracks with red light as {{PLAYER}} celebrates, Kit gapes and Iris raises an eyebrow.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Both even. But we said fully reduced."
      ],
      [
       "console",
       "",
       "CONTRADICTION. Assumption √2 = a/b rejected."
      ],
      [
       "iris",
       "Iris",
       "So √2 is…"
      ],
      [
       "player",
       "{{PLAYER}}",
       "Not any fraction. Ever."
      ]
     ]
    },
    {
     "id": "ch1/f3/p8",
     "img": "assets/art/ch1/f3/p8.jpg",
     "alt": "A brass stamp slams onto an old plaque by the Scrap Heap as Kit holds his frame sheepishly and {{PLAYER}} pins a tag.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "DEPRECATED: all lengths are whole-number ratios. PIN #4: √2 = 99/70. Killer: 9,801 ≠ 9,800."
      ],
      [
       "kit",
       "Kit",
       "My Friday plan is cancelled."
      ],
      [
       "iris",
       "Iris",
       "It was cancelled 2,500 years ago."
      ]
     ]
    },
    {
     "id": "ch1/f3/p9",
     "img": "assets/art/ch1/f3/p9.jpg",
     "alt": "A small ancient ship sails a dark sea under storm clouds, one robed figure alone at the rail.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "LEGEND · The story says Hippasus was drowned at sea for this."
      ],
      [
       "console",
       "",
       "It was written down centuries later and can’t be verified. Stamped LEGEND, not fact."
      ]
     ]
    },
    {
     "id": "ch1/f3/p10",
     "img": "assets/art/ch1/f3/p10.jpg",
     "alt": "Iris swings her hammer at a third gold plate, which rings unbroken; {{PLAYER}} watches calmly and Kit covers his ears.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "THEOREM VAULTED · √2 is irrational."
      ],
      [
       "iris",
       "Iris",
       "Still there."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Some numbers just refuse to be fractions."
      ],
      [
       "kit",
       "Kit",
       "Relatable."
      ]
     ]
    }
   ],
   "forge": {
    "title": "The Rink Carpenter’s Brace & the √4 Test",
    "hint": "The diagonal of a square with side s is s√2.",
    "brief": "The rink’s carpenter builds a square 70 cm × 70 cm frame for the team bench and wants the diagonal brace cut to a whole number of centimeters. Then the apprentice tries Hippasus’s proof on other roots.",
    "tasks": [
     {
      "q": "The exact diagonal, and its value to 0.01 cm.",
      "parts": [
       {
        "type": "num",
        "id": "f3_exact",
        "label": "Exact length (cm)",
        "answer": "70√2",
        "expr": true
       },
       {
        "type": "num",
        "id": "f3_dec",
        "label": "To 0.01 cm",
        "answer": 98.99,
        "tol": 0.0051
       }
      ]
     },
     {
      "q": "Is 99 cm exact? Compare the two squares.",
      "parts": [
       {
        "type": "num",
        "id": "f3_99sq",
        "label": "99²",
        "answer": 9801
       },
       {
        "type": "num",
        "id": "f3_2x70",
        "label": "2 · 70²",
        "answer": 9800
       },
       {
        "type": "num",
        "id": "f3_over",
        "label": "Overshoot (cm)",
        "answer": 0.005,
        "tol": 0.0011
       }
      ]
     },
     {
      "q": "Can a whole-number side ever give a whole-number diagonal?",
      "parts": [
       {
        "type": "tiles",
        "id": "f3_t3",
        "label": "Build the answer",
        "bank": [
         [
          "c",
          "would make √2 a fraction,"
         ],
         [
          "x",
          "if you measure carefully enough."
         ],
         [
          "a",
          "No:"
         ],
         [
          "d",
          "which Plate I.3 forbids."
         ],
         [
          "b",
          "a whole-number diagonal over a whole-number side"
         ]
        ],
        "answer": [
         "a",
         "b",
         "c",
         "d"
        ]
       }
      ]
     },
     {
      "q": "Run the proof on √3. From a = 3k you get b² = ? · k². What replaces “even”?",
      "parts": [
       {
        "type": "num",
        "id": "f3_coef",
        "label": "Coefficient of k²",
        "answer": 3
       },
       {
        "type": "tiles",
        "id": "f3_t4",
        "label": "Build the sentence",
        "bank": [
         [
          "b",
          "a = 3k gives b² = 3k²,"
         ],
         [
          "x",
          "“Even” stays “even”."
         ],
         [
          "c",
          "so b is a multiple of 3 too: contradiction."
         ],
         [
          "a",
          "“Even” becomes “multiple of 3”:"
         ]
        ],
        "answer": [
         "a",
         "b",
         "c"
        ]
       }
      ]
     },
     {
      "q": "Kit runs the proof on √4. Tap the exact line that fails.",
      "parts": [
       {
        "type": "tap",
        "id": "f3_tap",
        "label": "Kit’s √4 run",
        "lines": [
         "Suppose √4 = a/b in lowest terms.",
         "Then a² = 4b².",
         "So a² is even, so a is even.",
         "Write a = 2k: 4k² = 4b², so b² = k².",
         "So b is even.",
         "Both even: contradiction, so √4 is irrational."
        ],
        "answer": 4
       }
      ]
     }
    ],
    "stars": [
     [
      "f3_exact",
      "f3_dec",
      "f3_99sq",
      "f3_2x70",
      "f3_over"
     ],
     [
      "f3_t3"
     ],
     [
      "f3_coef",
      "f3_t4",
      "f3_tap"
     ]
    ]
   }
  },
  "4": {
   "k": 4,
   "code": "I.4",
   "title": "The Mutilated Chessboard",
   "plate": {
    "title": "The Mutilated Board Cannot Be Tiled",
    "stmt": "An <span data-tex=\"8\\times 8\">8×8</span> board missing two opposite corners cannot be covered by 31 dominoes."
   },
   "panels": [
    {
     "id": "ch1/f4/p1",
     "img": "assets/art/ch1/f4/p1.jpg",
     "alt": "Kit carries in a checkered board with two opposite corners cut off and a crate of dominoes; Iris watches from a bench.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "Board minus two corners: 62 squares. I’ve got 31 dominoes. Each covers 2."
      ],
      [
       "kit",
       "Kit",
       "31 × 2 = 62. Done before dinner."
      ],
      [
       "iris",
       "Iris",
       "Whose dinner?"
      ]
     ]
    },
    {
     "id": "ch1/f4/p2",
     "img": "assets/art/ch1/f4/p2.jpg",
     "alt": "Kit kneels among scattered dominoes in failed layouts while the Pattern-Jumper cheers from a domino stack.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "ATTEMPT 1: two squares left. ATTEMPT 2: two squares left. ATTEMPT 47: …"
      ],
      [
       "kit",
       "Kit",
       "I just need to try harder."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Or count."
      ]
     ]
    },
    {
     "id": "ch1/f4/p3",
     "img": "assets/art/ch1/f4/p3.jpg",
     "alt": "{{PLAYER}} crouches by the board holding one domino over a dark and a light square.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Every domino covers one dark square and one light one. Always."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Like a line change: one off, one on. The count on the ice never budges."
      ]
     ]
    },
    {
     "id": "ch1/f4/p4",
     "img": "assets/art/ch1/f4/p4.jpg",
     "alt": "{{PLAYER}} counts the board's squares with a stylus as dark squares glow gold; Iris leans in.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "Both missing corners are dark. So 30 dark, 32 light."
      ],
      [
       "player",
       "{{PLAYER}}",
       "31 dominoes need 31 dark squares. There are only 30."
      ]
     ]
    },
    {
     "id": "ch1/f4/p5",
     "img": "assets/art/ch1/f4/p5.jpg",
     "alt": "A brass balance scale tips beside the glowing board as Kit sits down hard, stunned.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "INVARIANT: each domino covers 1 dark + 1 light. The 2-square gap can never close."
      ],
      [
       "iris",
       "Iris",
       "So how many more attempts, Kit?"
      ],
      [
       "kit",
       "Kit",
       "…Zero?"
      ]
     ]
    },
    {
     "id": "ch1/f4/p6",
     "img": "assets/art/ch1/f4/p6.jpg",
     "alt": "The Pattern-Jumper presents a clattering domino-shuffling machine; {{PLAYER}} waves it off.",
     "cup": false,
     "lines": [
      [
       "kit",
       "Kit",
       "What if the machine tries a million layouts?"
      ],
      [
       "player",
       "{{PLAYER}}",
       "A million tries can’t beat one count."
      ],
      [
       "console",
       "",
       "DEPRECATED: try harder and it’ll fit."
      ]
     ]
    },
    {
     "id": "ch1/f4/p7",
     "img": "assets/art/ch1/f4/p7.jpg",
     "alt": "The Zero-Divider pushes in a chalkboard of neat working, leaving cracks behind him; Kit leans in.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "THE ZERO-DIVIDER submits: proof that 1 = 2."
      ],
      [
       "console",
       "",
       "Let a = b. Then a² − b² = ab − b², so (a + b)(a − b) = b(a − b)…"
      ],
      [
       "kit",
       "Kit",
       "Every line looks legal!"
      ]
     ]
    },
    {
     "id": "ch1/f4/p8",
     "img": "assets/art/ch1/f4/p8.jpg",
     "alt": "{{PLAYER}} points at one line on the chalkboard as the Zero-Divider shrinks back and Iris readies her hammer.",
     "cup": false,
     "lines": [
      [
       "player",
       "{{PLAYER}}",
       "You divided both sides by a − b. But a = b. That’s dividing by zero."
      ],
      [
       "iris",
       "Iris",
       "Legal moves keep true things true. That one didn’t."
      ],
      [
       "console",
       "",
       "ILLEGAL STEP · ÷ 0."
      ]
     ]
    },
    {
     "id": "ch1/f4/p9",
     "img": "assets/art/ch1/f4/p9.jpg",
     "alt": "{{PLAYER}} and Kit pin a scroll and a crumpled note to the crowded Scrap Heap wall, grinning.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "PIN #5: try harder. PIN #6: 1 = 2. Killer: ÷ (a − b) = ÷ 0."
      ],
      [
       "kit",
       "Kit",
       "I pinned my own note. For honesty."
      ],
      [
       "player",
       "{{PLAYER}}",
       "Growth."
      ]
     ]
    },
    {
     "id": "ch1/f4/p10",
     "img": "assets/art/ch1/f4/p10.jpg",
     "alt": "Four gold plates glow on the first shelf; Iris gives a rare half-smile beside {{PLAYER}} and Kit.",
     "cup": false,
     "lines": [
      [
       "console",
       "",
       "THEOREM VAULTED · The mutilated board can’t be tiled by dominoes."
      ],
      [
       "console",
       "",
       "SHELF I: 4 plates. The Assay is next."
      ],
      [
       "iris",
       "Iris",
       "Not bad. For a workshop full of liars."
      ]
     ]
    }
   ],
   "forge": {
    "title": "The Damaged Bathroom Floor",
    "hint": "Count dark and light first; then look for a tile with no free neighbor.",
    "brief": "A 6×6 floor of dark and light tiles (the owner’s kid calls it the rink floor). Damaged tiles are cut out. The fitter stocks only 1×2 panels, each covering two neighboring tiles, at $14 a panel. Can each map be repaired?",
    "tasks": [
     {
      "q": "Map A: two opposite corners are cut. Count the colors and give a verdict.",
      "parts": [
       {
        "type": "num",
        "id": "f4_ad",
        "label": "Map A dark",
        "answer": 16
       },
       {
        "type": "num",
        "id": "f4_al",
        "label": "Map A light",
        "answer": 18
       },
       {
        "type": "pick",
        "id": "f4_va",
        "label": "Map A verdict",
        "options": [
         [
          "tileable",
          "Can be tiled"
         ],
         [
          "impossible",
          "Impossible"
         ]
        ],
        "answer": "impossible"
       }
      ]
     },
     {
      "q": "Map B: two corners on the same side are cut. Verdict, panels and cost.",
      "parts": [
       {
        "type": "pick",
        "id": "f4_vb",
        "label": "Map B verdict",
        "options": [
         [
          "tileable",
          "Can be tiled"
         ],
         [
          "impossible",
          "Impossible"
         ]
        ],
        "answer": "tileable"
       },
       {
        "type": "num",
        "id": "f4_bp",
        "label": "Panels needed",
        "answer": 17
       },
       {
        "type": "num",
        "id": "f4_bc",
        "label": "Cost ($)",
        "answer": 238
       }
      ]
     },
     {
      "q": "Map C: four tiles cut near two corners. Count, judge, and find the trapped tile.",
      "parts": [
       {
        "type": "num",
        "id": "f4_cd",
        "label": "Map C dark",
        "answer": 16
       },
       {
        "type": "num",
        "id": "f4_cl",
        "label": "Map C light",
        "answer": 16
       },
       {
        "type": "pick",
        "id": "f4_vc",
        "label": "Map C verdict",
        "options": [
         [
          "tileable",
          "Can be tiled"
         ],
         [
          "impossible",
          "Impossible"
         ]
        ],
        "answer": "impossible"
       },
       {
        "type": "pick",
        "id": "f4_trap",
        "label": "Trapped tile (row, column)",
        "options": [
         [
          "3,3",
          "(3, 3)"
         ],
         [
          "1,1",
          "(1, 1)"
         ],
         [
          "6,1",
          "(6, 1)"
         ]
        ],
        "answer": "1,1"
       }
      ]
     },
     {
      "q": "What does color balance prove, and what does it not?",
      "parts": [
       {
        "type": "tiles",
        "id": "f4_why",
        "label": "Build the sentence",
        "bank": [
         [
          "x1",
          "Balanced colors guarantee a tiling;"
         ],
         [
          "b",
          "balanced colors don’t prove one exists."
         ],
         [
          "x2",
          "colors never matter."
         ],
         [
          "a",
          "Unbalanced colors prove a tiling is impossible;"
         ]
        ],
        "answer": [
         "a",
         "b"
        ]
       }
      ]
     }
    ],
    "stars": [
     [
      "f4_va",
      "f4_vb"
     ],
     [
      "f4_ad",
      "f4_al",
      "f4_bp",
      "f4_bc"
     ],
     [
      "f4_cd",
      "f4_cl",
      "f4_vc",
      "f4_trap",
      "f4_why"
     ]
    ]
   }
  }
 }
};
})(window);
