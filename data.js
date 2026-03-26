// Reference concepts plotted on the quadrant map
const REF_CONCEPTS = [
  { name: "Fact", x: 0.97, y: 0.95, color: "#3366cc", desc: "A claim verified by strong, converging evidence." },
  { name: "Sound Judgment", x: 0.87, y: 0.90, color: "#e67e22", desc: "A well-reasoned conclusion based on available evidence." },
  { name: "Fabrication", x: 0.05, y: 0.90, color: "#8b6914", desc: "A false claim invented or repeated without any evidence." },
  { name: "Belief (Type B: Ideological Disregard)", x: 0.12, y: 0.85, color: "#cc3333", desc: "A conviction held despite contradicting evidence." },
  { name: "Misconception", x: 0.22, y: 0.80, color: "#7b4fae", desc: "A false understanding held with confidence, often from flawed reasoning." },
  { name: "Belief (Type A: Evidence-Aligned)", x: 0.82, y: 0.75, color: "#27ae60", desc: "A conviction that aligns with evidence, even if not fully verified." },
  { name: "Genuine Skepticism", x: 0.72, y: 0.45, color: "#bfaa00", desc: "Warranted doubt toward a claim that may be true." },
  { name: "Tentative Hypothesis", x: 0.88, y: 0.40, color: "#c46eae", desc: "A plausible but unconfirmed explanation awaiting evidence." },
  { name: "Speculation", x: 0.27, y: 0.30, color: "#17c5c5", desc: "An unsupported guess with low confidence and low veracity." },
  { name: "Provisional Understanding", x: 0.80, y: 0.30, color: "#888", desc: "An accurate but incompletely justified understanding." },
  { name: "Rumor", x: 0.17, y: 0.25, color: "#3366cc", desc: "An unverified claim circulated without evidence." },
  { name: "Guess", x: 0.08, y: 0.20, color: "#e67e22", desc: "A random or intuitive answer with no evidential basis." }
];

// Quadrant helpers
function getQuadrantName(x, y) {
  if (x < 0.5 && y >= 0.5) return "Low Truth / High Confidence";
  if (x >= 0.5 && y >= 0.5) return "High Truth / High Confidence";
  if (x < 0.5 && y < 0.5) return "Low Truth / Low Confidence";
  return "High Truth / Low Confidence";
}

function getQuadrantKey(x, y) {
  if (x < 0.5 && y >= 0.5) return "LT-HC";
  if (x >= 0.5 && y >= 0.5) return "HT-HC";
  if (x < 0.5 && y < 0.5) return "LT-LC";
  return "HT-LC";
}

// ===== STATEMENT BANK =====
const STATEMENTS = [

  // ==================== SCIENCE (12) ====================
  {
    id: "sci-1", domain: "science",
    text: "Heavier objects fall faster than lighter ones.",
    category: "Misconception",
    correctX: 0.20, correctY: 0.82,
    explanation: "In a vacuum, all objects fall at the same rate regardless of mass (9.8 m/s²). Galileo demonstrated this, and it follows from Newton's second law. Students develop this misconception from everyday experience with air resistance, which disproportionately affects lighter objects.",
    citation: "Vosniadou, S. (1994). Capturing and modeling the process of conceptual change. Learning and Instruction, 4(1), 45–69.",
    showCC: true
  },
  {
    id: "sci-2", domain: "science",
    text: "Humans evolved from chimpanzees.",
    category: "Misconception",
    correctX: 0.18, correctY: 0.78,
    explanation: "Humans did not evolve from chimpanzees. Rather, humans and chimpanzees share a common ancestor that lived approximately 6–7 million years ago. Both species evolved along separate lineages from that ancestor. This misconception stems from a misunderstanding of phylogenetic branching.",
    citation: "Gregory, T. R. (2009). Understanding natural selection: Essential concepts and common misconceptions. Evolution: Education and Outreach, 2, 156–175.",
    showCC: true
  },
  {
    id: "sci-3", domain: "science",
    text: "The Earth revolves around the Sun.",
    category: "Fact",
    correctX: 0.95, correctY: 0.95,
    explanation: "This is a well-established scientific fact supported by centuries of astronomical observation, from Copernicus's heliocentric model to modern astrophysics. Earth orbits the Sun at an average distance of ~150 million km with a period of 365.25 days.",
    citation: "Kuhn, T. S. (1957). The Copernican Revolution. Harvard University Press.",
    showCC: false
  },
  {
    id: "sci-4", domain: "science",
    text: "Lightning never strikes the same place twice.",
    category: "Fabrication",
    correctX: 0.05, correctY: 0.88,
    explanation: "Lightning frequently strikes the same location multiple times. The Empire State Building, for example, is struck roughly 20–25 times per year. This is a cultural fabrication widely repeated as folk wisdom with no scientific basis whatsoever.",
    citation: "Uman, M. A. (2008). The Art and Science of Lightning Protection. Cambridge University Press.",
    showCC: false
  },
  {
    id: "sci-5", domain: "science",
    text: "Plants get their food from the soil.",
    category: "Misconception",
    correctX: 0.22, correctY: 0.80,
    explanation: "Plants produce their own food through photosynthesis, using carbon dioxide from the air and water. While plants absorb minerals and water from soil, the bulk of their mass comes from atmospheric CO₂. This is one of the most persistent and well-documented misconceptions in science education.",
    citation: "Driver, R., Squires, A., Rushworth, P., & Wood-Robinson, V. (1994). Making Sense of Secondary Science. Routledge.",
    showCC: true
  },
  {
    id: "sci-6", domain: "science",
    text: "Water always boils at 100°C.",
    category: "Misconception",
    correctX: 0.25, correctY: 0.78,
    explanation: "Water boils at 100°C only at standard atmospheric pressure (1 atm). At higher altitudes (lower pressure), water boils at lower temperatures. At the top of Mount Everest, water boils at about 70°C. This misconception arises from overgeneralization of a conditional fact.",
    citation: "Taber, K. S. (2002). Chemical Misconceptions: Prevention, Diagnosis and Cure. Royal Society of Chemistry.",
    showCC: true
  },
  {
    id: "sci-7", domain: "science",
    text: "Seasons are caused by Earth's distance from the Sun.",
    category: "Misconception",
    correctX: 0.15, correctY: 0.82,
    explanation: "Seasons are caused by the 23.5° tilt of Earth's axis, which changes the angle of sunlight and day length throughout the year. In fact, Earth is slightly closer to the Sun during the Northern Hemisphere's winter. This is among the most researched misconceptions in science education.",
    citation: "Schneps, M. H., & Sadler, P. M. (1989). A Private Universe [documentary]. Harvard-Smithsonian Center for Astrophysics.",
    showCC: true
  },
  {
    id: "sci-8", domain: "science",
    text: "Antibiotics kill viruses.",
    category: "Misconception",
    correctX: 0.20, correctY: 0.75,
    explanation: "Antibiotics are effective only against bacteria, not viruses. Viruses are fundamentally different from bacteria in structure and replication. Misuse of antibiotics for viral infections contributes to antibiotic resistance, a major public health concern.",
    citation: "World Health Organization (2020). Antibiotic Resistance Fact Sheet.",
    showCC: true
  },
  {
    id: "sci-9", domain: "science",
    text: "The Great Wall of China is visible from space.",
    category: "Fabrication",
    correctX: 0.05, correctY: 0.90,
    explanation: "Astronauts have confirmed that the Great Wall is not visible to the naked eye from low Earth orbit. At ~6 meters wide, it is far too narrow. This is a widely propagated fabrication that persists in textbooks despite being repeatedly debunked.",
    citation: "Yang, L. (2004). Interview from ISS. China National Space Administration.",
    showCC: false
  },
  {
    id: "sci-10", domain: "science",
    text: "Genetic mutations are always harmful.",
    category: "Misconception",
    correctX: 0.18, correctY: 0.76,
    explanation: "Most genetic mutations are neutral. Some are harmful, but others are beneficial and drive evolution through natural selection. For example, a mutation in the CCR5 gene provides resistance to HIV. The idea that all mutations are harmful reflects a misunderstanding of evolutionary biology.",
    citation: "Futuyma, D. J. (2013). Evolution (3rd ed.). Sinauer Associates.",
    showCC: true
  },
  // Science — Low Confidence
  {
    id: "sci-11", domain: "science",
    text: "Dark matter makes up most of the universe's mass, but we can't observe it directly.",
    category: "Provisional Understanding",
    correctX: 0.82, correctY: 0.35,
    explanation: "Extensive gravitational evidence supports dark matter (~27% of the universe), yet it has never been directly detected. Scientists hold this as provisionally true — well-supported by indirect evidence, but with low confidence in the specific mechanism. It exemplifies genuine scientific uncertainty about an evidence-backed claim.",
    citation: "Bertone, G., & Hooper, D. (2018). History of dark matter. Reviews of Modern Physics, 90(4), 045002.",
    showCC: false
  },
  {
    id: "sci-12", domain: "science",
    text: "Goldfish only have a three-second memory.",
    category: "Rumor",
    correctX: 0.10, correctY: 0.25,
    explanation: "Studies have shown goldfish can remember things for months, not seconds. Researchers trained goldfish to respond to specific cues over 5 months. This is a widely circulated rumor with no scientific foundation — a low-truth, low-confidence claim that persists through repetition.",
    citation: "Brown, C. (2015). Fish intelligence, sentience and ethics. Animal Cognition, 18, 1–17.",
    showCC: false
  },

  // ==================== MATHEMATICS (12) ====================
  {
    id: "math-1", domain: "math",
    text: "Multiplication always makes numbers bigger.",
    category: "Misconception",
    correctX: 0.20, correctY: 0.80,
    explanation: "Multiplying by a number between 0 and 1 makes the result smaller (e.g., 6 × 0.5 = 3). Multiplying by a negative number reverses the sign. This misconception is rooted in early arithmetic experience with whole numbers and is highly persistent.",
    citation: "Greer, B. (1992). Multiplication and division as models of situations. In D. Grouws (Ed.), Handbook of Research on Mathematics Teaching and Learning (pp. 276–295).",
    showCC: true
  },
  {
    id: "math-2", domain: "math",
    text: "0.35 is larger than 0.5 because 35 is larger than 5.",
    category: "Misconception",
    correctX: 0.15, correctY: 0.78,
    explanation: "Students often apply whole-number reasoning to decimals, treating digits after the decimal point as whole numbers. In reality, 0.5 = 0.50 > 0.35. This 'longest is largest' error is one of the most well-documented misconceptions in mathematics education.",
    citation: "Resnick, L. B., et al. (1989). Conceptual bases of arithmetic errors: The case of decimal fractions. Journal for Research in Mathematics Education, 20(1), 8–27.",
    showCC: true
  },
  {
    id: "math-3", domain: "math",
    text: "A square is not a rectangle.",
    category: "Misconception",
    correctX: 0.22, correctY: 0.78,
    explanation: "A square IS a rectangle — it is a special case of a rectangle where all four sides are equal. Students struggle with class inclusion in geometric hierarchies, often treating categories as mutually exclusive rather than nested.",
    citation: "Van Hiele, P. M. (1999). Developing geometric thinking through activities that begin with play. Teaching Children Mathematics, 5(6), 310–316.",
    showCC: true
  },
  {
    id: "math-4", domain: "math",
    text: "The sum of angles in any triangle is 180°.",
    category: "Fact",
    correctX: 0.93, correctY: 0.93,
    explanation: "In Euclidean geometry, the interior angles of any triangle always sum to exactly 180°. This is a provable theorem, not merely an empirical observation. (Note: In non-Euclidean geometries this does not hold, but for standard K–12 instruction this is a foundational fact.)",
    citation: "Euclid. Elements, Book I, Proposition 32.",
    showCC: false
  },
  {
    id: "math-5", domain: "math",
    text: "Dividing by a fraction makes the number smaller.",
    category: "Misconception",
    correctX: 0.18, correctY: 0.80,
    explanation: "Dividing by a proper fraction (e.g., ÷ ½) actually makes the number larger (6 ÷ ½ = 12). This misconception comes from overgeneralizing the experience that 'division makes things smaller,' which only holds when dividing by numbers greater than 1.",
    citation: "Tirosh, D. (2000). Enhancing prospective teachers' knowledge of children's conceptions: The case of division of fractions. Journal for Research in Mathematics Education, 31(1), 5–25.",
    showCC: true
  },
  {
    id: "math-6", domain: "math",
    text: "A 50% probability means it will happen half the time in any small sample.",
    category: "Misconception",
    correctX: 0.25, correctY: 0.75,
    explanation: "The law of large numbers tells us that observed frequencies converge to theoretical probabilities only over many trials. In small samples, significant deviation from expected proportions is normal. This is the 'law of small numbers' fallacy identified by Kahneman and Tversky.",
    citation: "Tversky, A., & Kahneman, D. (1971). Belief in the law of small numbers. Psychological Bulletin, 76(2), 105–110.",
    showCC: true
  },
  {
    id: "math-7", domain: "math",
    text: "A longer perimeter always means a larger area.",
    category: "Misconception",
    correctX: 0.20, correctY: 0.76,
    explanation: "Perimeter and area are independent properties. A long, thin rectangle can have a large perimeter but small area, while a circle maximizes area for a given perimeter. Students often confuse these measures because both relate to the 'size' of a shape.",
    citation: "Woodward, E., & Byrd, F. (1983). Area: Included topic, neglected concept. School Science and Mathematics, 83(4), 343–347.",
    showCC: true
  },
  {
    id: "math-8", domain: "math",
    text: "Pi is exactly 22/7.",
    category: "Misconception",
    correctX: 0.22, correctY: 0.80,
    explanation: "Pi (π) is an irrational number — its decimal representation never terminates or repeats. The fraction 22/7 ≈ 3.142857 is a useful approximation, but π ≈ 3.14159265... The two differ by about 0.04%. Students often conflate approximations with exact values.",
    citation: "Beckmann, P. (1971). A History of Pi. St. Martin's Press.",
    showCC: false
  },
  {
    id: "math-9", domain: "math",
    text: "Negative numbers don't exist on a thermometer — they're just a math trick.",
    category: "Speculation",
    correctX: 0.25, correctY: 0.30,
    explanation: "Negative numbers have concrete real-world meaning: temperatures below zero, debts, elevations below sea level. However, younger students may speculate that negatives are abstract constructs because their early math experience doesn't include them. This reflects low confidence in a claim with low veracity.",
    citation: "Vlassis, J. (2004). Making sense of the minus sign or becoming flexible in 'negativity.' Learning and Instruction, 14(5), 469–484.",
    showCC: false
  },
  {
    id: "math-10", domain: "math",
    text: "You can't take the square root of a negative number.",
    category: "Tentative Hypothesis",
    correctX: 0.58, correctY: 0.42,
    explanation: "In the real number system, negative numbers have no square root. However, the complex number system was invented precisely for this purpose (√-1 = i). This statement is context-dependent: true within reals, false in complex algebra. It represents a tentative understanding that depends on the student's mathematical framework.",
    citation: "Sfard, A. (1991). On the dual nature of mathematical conceptions. Educational Studies in Mathematics, 22(1), 1–36.",
    showCC: false
  },
  // Math — Low Confidence
  {
    id: "math-11", domain: "math",
    text: "There are probably more real numbers between 0 and 1 than there are whole numbers in existence.",
    category: "Genuine Skepticism",
    correctX: 0.90, correctY: 0.35,
    explanation: "This is actually true — Cantor proved that the set of real numbers between 0 and 1 is uncountably infinite, a 'larger' infinity than the countably infinite set of whole numbers. Students express genuine skepticism because the concept of different sizes of infinity is deeply counterintuitive.",
    citation: "Cantor, G. (1891). Über eine elementare Frage der Mannigfaltigkeitslehre. Jahresbericht der DMV, 1, 75–78.",
    showCC: false
  },
  {
    id: "math-12", domain: "math",
    text: "If you keep flipping a coin and get heads 10 times, tails is 'due' on the next flip.",
    category: "Guess",
    correctX: 0.10, correctY: 0.30,
    explanation: "This is the gambler's fallacy — each coin flip is independent, and the probability of tails remains 50% regardless of previous outcomes. The coin has no memory. People guess that 'balance' must be restored, revealing both low veracity and low epistemic justification for the claim.",
    citation: "Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131.",
    showCC: false
  },

  // ==================== ELA (6) ====================
  {
    id: "ela-1", domain: "ela",
    text: "Children learn to read naturally, just like they learn to speak.",
    category: "Misconception",
    correctX: 0.18, correctY: 0.80,
    explanation: "Unlike spoken language, reading is not a biologically natural process. The human brain is not hardwired for reading; it must repurpose neural circuits evolved for other functions. Reading requires explicit, systematic instruction. The 'natural literacy' myth has caused significant harm to reading instruction policy.",
    citation: "Dehaene, S. (2009). Reading in the Brain: The New Science of How We Read. Penguin.",
    showCC: true
  },
  {
    id: "ela-2", domain: "ela",
    text: "Phonics instruction is supported by research as effective for early reading.",
    category: "Fact",
    correctX: 0.92, correctY: 0.92,
    explanation: "The National Reading Panel (2000) and subsequent meta-analyses confirm that systematic phonics instruction significantly improves word reading and spelling for young children. This is one of the most robust findings in education research.",
    citation: "National Reading Panel (2000). Teaching children to read: An evidence-based assessment of the scientific research literature on reading. NICHD.",
    showCC: false
  },
  {
    id: "ela-3", domain: "ela",
    text: "Bilingual children are confused by learning two languages simultaneously.",
    category: "Misconception",
    correctX: 0.15, correctY: 0.78,
    explanation: "Research consistently shows that bilingual children are not confused — they develop metalinguistic awareness and cognitive flexibility. Code-switching reflects sophisticated language management, not confusion. Bilingualism confers cognitive advantages in executive function.",
    citation: "Bialystok, E. (2001). Bilingualism in Development: Language, Literacy, and Cognition. Cambridge University Press.",
    showCC: true
  },
  {
    id: "ela-4", domain: "ela",
    text: "Longer texts are always more difficult to read.",
    category: "Misconception",
    correctX: 0.22, correctY: 0.72,
    explanation: "Text difficulty depends on vocabulary complexity, sentence structure, conceptual density, and reader prior knowledge — not length alone. A short scientific abstract can be far more difficult than a longer narrative. Readability is multidimensional.",
    citation: "Graesser, A. C., et al. (2004). Coh-Metrix: Analysis of text on cohesion and language. Behavior Research Methods, 36(2), 193–202.",
    showCC: false
  },
  {
    id: "ela-5", domain: "ela",
    text: "Explicit vocabulary instruction improves reading comprehension.",
    category: "Fact",
    correctX: 0.90, correctY: 0.90,
    explanation: "Multiple meta-analyses confirm that direct, explicit vocabulary instruction has a significant positive effect on reading comprehension, particularly for struggling readers and English language learners. This is a well-established evidence-based practice.",
    citation: "Elleman, A. M., et al. (2009). The impact of vocabulary instruction on passage-level comprehension: A meta-analysis. Journal of Research on Educational Effectiveness, 2(1), 1–44.",
    showCC: false
  },
  {
    id: "ela-6", domain: "ela",
    text: "Reading more always directly improves writing ability.",
    category: "Speculation",
    correctX: 0.35, correctY: 0.28,
    explanation: "While reading exposure correlates with better writing, the causal relationship is complex and mediated by many factors (genre awareness, explicit instruction, practice). Simply reading more does not guarantee writing improvement without deliberate practice and instruction in writing.",
    citation: "Graham, S., & Hebert, M. (2011). Writing to read: A meta-analysis of the impact of writing and writing instruction on reading. Harvard Educational Review, 81(4), 710–744.",
    showCC: false
  },

  // ==================== SOCIAL STUDIES (6) ====================
  {
    id: "ss-1", domain: "social-studies",
    text: "Columbus discovered America.",
    category: "Fabrication",
    correctX: 0.05, correctY: 0.88,
    explanation: "Indigenous peoples had been living in the Americas for at least 15,000 years before Columbus arrived. Norse expeditions reached North America ~500 years earlier. The 'discovery' narrative is a Eurocentric fabrication that erases indigenous history and agency.",
    citation: "Loewen, J. W. (2007). Lies My Teacher Told Me: Everything Your American History Textbook Got Wrong. The New Press.",
    showCC: false
  },
  {
    id: "ss-2", domain: "social-studies",
    text: "Learning styles (visual, auditory, kinesthetic) determine how children should be taught.",
    category: "Belief (Type B: Ideological Disregard)",
    correctX: 0.12, correctY: 0.85,
    explanation: "Despite widespread belief among educators, there is no credible evidence that matching instruction to 'learning styles' improves outcomes. Multiple systematic reviews have debunked this claim. It persists due to its intuitive appeal and ideological entrenchment in teacher culture.",
    citation: "Pashler, H., et al. (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119.",
    showCC: false
  },
  {
    id: "ss-3", domain: "social-studies",
    text: "People only use 10% of their brains.",
    category: "Fabrication",
    correctX: 0.05, correctY: 0.90,
    explanation: "Neuroimaging shows that virtually all brain regions have a function and are active over the course of a day. No area of the brain is completely inactive. This is one of the most persistent neuromyths in education and popular culture.",
    citation: "Dekker, S., et al. (2012). Neuromyths in education: Prevalence and predictors of misconceptions among teachers. Frontiers in Psychology, 3, 429.",
    showCC: false
  },
  {
    id: "ss-4", domain: "social-studies",
    text: "Left-brained people are more logical; right-brained people are more creative.",
    category: "Fabrication",
    correctX: 0.08, correctY: 0.88,
    explanation: "While certain functions show some hemispheric lateralization, the popular left-brain/right-brain personality dichotomy has no scientific support. fMRI studies show both hemispheres contribute to all cognitive functions. This is a neuromyth with no basis in neuroscience.",
    citation: "Nielsen, J. A., et al. (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity MRI. PLoS ONE, 8(8), e71275.",
    showCC: false
  },
  {
    id: "ss-5", domain: "social-studies",
    text: "The Civil War was fought primarily over states' rights, not slavery.",
    category: "Belief (Type B: Ideological Disregard)",
    correctX: 0.10, correctY: 0.85,
    explanation: "Confederate states' own secession declarations explicitly cited the preservation of slavery as their primary motivation. The 'states' rights' framing emerged largely in the post-Reconstruction era as part of the Lost Cause narrative. Historical evidence strongly contradicts this revisionist claim.",
    citation: "McPherson, J. M. (1988). Battle Cry of Freedom: The Civil War Era. Oxford University Press.",
    showCC: false
  },
  {
    id: "ss-6", domain: "social-studies",
    text: "Historical accounts are just one perspective and may not tell the full truth.",
    category: "Genuine Skepticism",
    correctX: 0.70, correctY: 0.40,
    explanation: "This is a valid and important epistemic stance central to historical thinking. Primary sources are shaped by the biases, perspectives, and contexts of their authors. Historians must corroborate multiple sources. This represents healthy, warranted skepticism rather than cynicism.",
    citation: "Wineburg, S. (2001). Historical Thinking and Other Unnatural Acts. Temple University Press.",
    showCC: false
  },

  // ==================== MUSIC (6) ====================
  {
    id: "mus-1", domain: "music",
    text: "Mozart's music makes babies smarter (the 'Mozart Effect').",
    category: "Fabrication",
    correctX: 0.08, correctY: 0.88,
    explanation: "The original 1993 study found a small, temporary improvement in spatial reasoning in college students (not babies) after listening to Mozart. Subsequent replications failed, and the effect, if any, generalizes to any enjoyable auditory stimulation. The 'babies' version is a media fabrication with no scientific basis.",
    citation: "Pietschnig, J., Voracek, M., & Formann, A. K. (2010). Mozart effect—Shmozart effect: A meta-analysis. Intelligence, 38(3), 314–323.",
    showCC: false
  },
  {
    id: "mus-2", domain: "music",
    text: "You need to be born with 'talent' to become a good musician.",
    category: "Misconception",
    correctX: 0.20, correctY: 0.78,
    explanation: "While genetic factors can influence musical aptitude, research emphasizes that deliberate, sustained practice is the dominant factor in musical achievement. The 'talent myth' discourages students from persisting and oversimplifies the role of environment, instruction, and motivation.",
    citation: "Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3), 363–406.",
    showCC: true
  },
  {
    id: "mus-3", domain: "music",
    text: "An octave represents a 2:1 frequency ratio.",
    category: "Fact",
    correctX: 0.95, correctY: 0.93,
    explanation: "When a note is one octave higher, its frequency is exactly double. For instance, A4 = 440 Hz, A5 = 880 Hz. This is a fundamental fact of acoustics and music theory, verified by physics and universally applied in instrument tuning systems worldwide.",
    citation: "Helmholtz, H. (1863/1954). On the Sensations of Tone. Dover Publications.",
    showCC: false
  },
  {
    id: "mus-4", domain: "music",
    text: "Minor keys always sound 'sad' and major keys always sound 'happy.'",
    category: "Misconception",
    correctX: 0.25, correctY: 0.75,
    explanation: "While Western listeners often associate minor keys with sadness and major keys with happiness, this is culturally conditioned, not universal. Tempo, rhythm, dynamics, and lyrics contribute more to emotional perception than mode alone. Many upbeat songs use minor keys.",
    citation: "Balkwill, L. L., & Thompson, W. F. (1999). A cross-cultural investigation of the perception of emotion in music. Music Perception, 17(1), 43–64.",
    showCC: false
  },
  {
    id: "mus-5", domain: "music",
    text: "Playing an instrument might improve math skills, but it's hard to be sure.",
    category: "Tentative Hypothesis",
    correctX: 0.65, correctY: 0.38,
    explanation: "Correlational studies suggest a link between music training and spatial-temporal reasoning, which supports some math skills. However, establishing direct causation is difficult due to self-selection bias and confounding variables. This represents a plausible but unconfirmed hypothesis.",
    citation: "Sala, G., & Gobet, F. (2020). Cognitive and academic benefits of music training with children: A multilevel meta-analysis. Memory & Cognition, 48, 1429–1441.",
    showCC: false
  },
  {
    id: "mus-6", domain: "music",
    text: "I heard that listening to music while studying helps everyone focus better.",
    category: "Rumor",
    correctX: 0.20, correctY: 0.25,
    explanation: "Research shows highly variable effects: background music helps some people on some tasks but hinders others, especially tasks involving verbal processing. Music with lyrics is generally distracting. This claim circulates widely among students as a rumor without nuanced evidence behind it.",
    citation: "Kämpfe, J., Sedlmeier, P., & Renkewitz, F. (2011). The impact of background music on adult listeners: A meta-analysis. Psychology of Music, 39(4), 424–448.",
    showCC: false
  },

  // ==================== PE / HEALTH (6) ====================
  {
    id: "pe-1", domain: "pe",
    text: "Stretching before exercise prevents injuries.",
    category: "Misconception",
    correctX: 0.22, correctY: 0.80,
    explanation: "Static stretching before exercise does not reduce injury risk and may actually decrease muscle power and performance. Dynamic warm-ups (gradual movement-based preparation) are more effective. This misconception persists in PE instruction despite decades of contrary evidence.",
    citation: "Herbert, R. D., & Gabriel, M. (2002). Effects of stretching before and after exercising on muscle soreness and risk of injury. BMJ, 325(7362), 468.",
    showCC: true
  },
  {
    id: "pe-2", domain: "pe",
    text: "You should drink 8 glasses of water a day.",
    category: "Fabrication",
    correctX: 0.08, correctY: 0.85,
    explanation: "The '8 glasses a day' rule has no scientific origin and is not supported by medical evidence. Hydration needs vary by body size, activity level, climate, and diet. Most healthy people can rely on thirst as an adequate indicator. This is a widely repeated fabrication.",
    citation: "Valtin, H. (2002). 'Drink at least eight glasses of water a day.' Really? Is there scientific evidence for '8 × 8'? American Journal of Physiology, 283(5), R993–R1004.",
    showCC: false
  },
  {
    id: "pe-3", domain: "pe",
    text: "Regular physical activity improves both physical and mental health.",
    category: "Fact",
    correctX: 0.93, correctY: 0.95,
    explanation: "Extensive research confirms that regular physical activity reduces risk of cardiovascular disease, obesity, depression, and anxiety while improving cognitive function, sleep quality, and academic performance. This is one of the most well-supported facts in health science.",
    citation: "World Health Organization (2020). WHO Guidelines on Physical Activity and Sedentary Behaviour.",
    showCC: false
  },
  {
    id: "pe-4", domain: "pe",
    text: "Muscle can turn into fat if you stop exercising.",
    category: "Misconception",
    correctX: 0.10, correctY: 0.78,
    explanation: "Muscle tissue and fat tissue are fundamentally different cell types and cannot convert into each other. When exercise stops, muscle atrophies (gets smaller) and fat may accumulate due to unchanged calorie intake, creating the illusion of conversion. This is a common misconception in PE.",
    citation: "McArdle, W. D., Katch, F. I., & Katch, V. L. (2014). Exercise Physiology (8th ed.). Wolters Kluwer.",
    showCC: true
  },
  {
    id: "pe-5", domain: "pe",
    text: "Kids probably don't need as much sleep as doctors say — some do fine with less.",
    category: "Speculation",
    correctX: 0.20, correctY: 0.28,
    explanation: "Sleep research consistently shows children need 9–12 hours per night for optimal development. While individual variation exists, consistently insufficient sleep impairs cognitive function, emotional regulation, and physical growth. The 'some do fine' claim is unsupported speculation.",
    citation: "Paruthi, S., et al. (2016). Recommended amount of sleep for pediatric populations. Journal of Clinical Sleep Medicine, 12(6), 785–786.",
    showCC: false
  },
  {
    id: "pe-6", domain: "pe",
    text: "Cracking your knuckles causes arthritis.",
    category: "Rumor",
    correctX: 0.12, correctY: 0.22,
    explanation: "Multiple studies, including one researcher who cracked knuckles on only one hand for 60 years, found no link between knuckle cracking and arthritis. The sound comes from gas bubbles in synovial fluid, not joint damage. This is a classic example of a persistent rumor with no evidence.",
    citation: "Unger, D. L. (1998). Does knuckle cracking lead to arthritis of the fingers? Arthritis & Rheumatism, 41(5), 949–950.",
    showCC: false
  }
];

// ===== EPISTEMIC LANGUAGE PHRASES =====
const EPISTEMIC_PHRASES = [
  {
    id: "ep-1",
    phrase: "I know for a fact that…",
    scenario: "A teacher says: 'I know for a fact that water is composed of hydrogen and oxygen.'",
    correctQuadrant: "HT-HC",
    explanation: "'I know for a fact' signals high confidence backed by strong evidence. This language is appropriate when a claim is well-established with scientific consensus.",
    appropriateWhen: "The claim is well-supported by converging evidence (e.g., established scientific facts, proven theorems)."
  },
  {
    id: "ep-2",
    phrase: "I believe that…",
    scenario: "A student says: 'I believe heavier objects fall faster — that's just how gravity works.'",
    correctQuadrant: "LT-HC",
    explanation: "'I believe' with conviction about an inaccurate claim represents a misconception held with high confidence. The language signals personal certainty without epistemic justification.",
    appropriateWhen: "The speaker holds a conviction that may or may not align with evidence. The quadrant depends on whether the belief is accurate."
  },
  {
    id: "ep-3",
    phrase: "I speculate that…",
    scenario: "A student says: 'I speculate that aliens built the pyramids — it just seems impossible for ancient people.'",
    correctQuadrant: "LT-LC",
    explanation: "'I speculate' signals low confidence, and in this case the claim lacks evidence. This is an unsupported guess presented without strong conviction — classic Low Truth, Low Confidence.",
    appropriateWhen: "The speaker is guessing without evidence and acknowledges uncertainty. Appropriate when brainstorming or making casual predictions."
  },
  {
    id: "ep-4",
    phrase: "I suspect that… but I'm not sure.",
    scenario: "A student says: 'I suspect there are more microbes on Earth than stars in the galaxy, but I'm not sure.'",
    correctQuadrant: "HT-LC",
    explanation: "'I suspect… but I'm not sure' signals a provisionally held claim. This is actually true — there are far more microbes on Earth. The language appropriately reflects genuine uncertainty about a correct claim.",
    appropriateWhen: "The speaker has a hunch that may be correct but lacks full confidence in the claim. Appropriate for tentative hypotheses."
  },
  {
    id: "ep-5",
    phrase: "Research clearly shows that…",
    scenario: "A teacher explains: 'Research clearly shows that systematic phonics instruction improves early reading outcomes.'",
    correctQuadrant: "HT-HC",
    explanation: "'Research clearly shows' signals both high truth (evidence-backed) and high confidence (the speaker appeals to strong evidence). This is appropriate for well-established research findings.",
    appropriateWhen: "There is robust, replicated research evidence supporting the claim — multiple meta-analyses or systematic reviews."
  },
  {
    id: "ep-6",
    phrase: "Everyone says that…",
    scenario: "A student says: 'Everyone says that cracking your knuckles causes arthritis.'",
    correctQuadrant: "LT-LC",
    explanation: "'Everyone says' is an appeal to popular belief without evidence — a rumor. The claim is false, and using 'everyone says' signals the speaker doesn't have personal evidence, just hearsay. This is low truth with low epistemic justification.",
    appropriateWhen: "Never appropriate as evidence. This phrase signals rumor, hearsay, or unverified popular belief."
  },
  {
    id: "ep-7",
    phrase: "It's possible that… based on what we know so far.",
    scenario: "A scientist says: 'It's possible that exercise improves mathematical reasoning, based on what we know so far.'",
    correctQuadrant: "HT-LC",
    explanation: "'It's possible… based on what we know so far' signals a tentative, evidence-informed hypothesis. The claim is likely true but the evidence isn't conclusive enough for full confidence. This is appropriate epistemic humility.",
    appropriateWhen: "Correlational or emerging evidence supports the claim, but causation or certainty is not established."
  },
  {
    id: "ep-8",
    phrase: "I heard somewhere that…",
    scenario: "A student says: 'I heard somewhere that goldfish only have a three-second memory.'",
    correctQuadrant: "LT-LC",
    explanation: "'I heard somewhere' signals low confidence (uncertain source) combined with a false claim. This is how rumors spread — through unverified secondhand information. The language itself reveals the weak epistemic basis.",
    appropriateWhen: "Never ideal — this language signals the speaker is repeating unverified information. It should prompt source-checking."
  },
  {
    id: "ep-9",
    phrase: "I'm fairly confident that…",
    scenario: "A student says: 'I'm fairly confident that the Civil War was mainly about states' rights.'",
    correctQuadrant: "LT-HC",
    explanation: "'I'm fairly confident' signals moderate-to-high confidence, but the claim is historically inaccurate. Confederate declarations explicitly cited slavery. This illustrates how confident language can mask a false belief.",
    appropriateWhen: "Appropriate when the speaker has reviewed some evidence. But confidence without good evidence can signal a misconception."
  },
  {
    id: "ep-10",
    phrase: "The evidence suggests, but we need more research.",
    scenario: "A researcher says: 'The evidence suggests music training may boost executive function, but we need more research.'",
    correctQuadrant: "HT-LC",
    explanation: "This language perfectly models epistemic caution — acknowledging emerging evidence while honestly reporting insufficient certainty. It demonstrates provisional understanding with appropriate intellectual humility.",
    appropriateWhen: "When early evidence is promising but not yet conclusive. This is a model of responsible epistemic language."
  }
];
