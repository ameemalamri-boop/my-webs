
// ========== LEVELS & STORIES DATA ==========

const STORIES = [

// =========================================
// ------------ LEVEL 1 (3 stories) --------
// =========================================
[
{
title: "The Foolish Donkey",
text: `A man carried salt on his donkey every day. One day, the donkey dropped the salt in water. Some salt melted, and the bag became lighter. The donkey was happy.

The donkey wanted to do it every day. The man saw this and gave him a bag of cotton. The donkey dropped it, but it became heavy.

The donkey learned his lesson and stopped. The man was happy.`,
question: "What lesson did the donkey learn?",
img: "" // ← ضع رابط صورة القصة هنا
},

{
title: "The Four Smart Students",
text: `Four students went to the park at night. They stayed up and did not study for the exam.

The next day, they told the dean they were busy. The dean gave them another exam in three days. They studied well and passed the exam.`,
question: "Why did the students fail to study at first?",
img: ""
},

{
title: "The Close Friend",
text: `Two friends walked in the desert. One slapped the other. The friend wrote in the sand:
"Today my friend hurt me."

Later, the same friend saved him from quicksand. He wrote on a rock:
"Today my friend saved my life."

He said: "Bad things go on sand and can be erased. Good things go on rock and stay forever."`,
question: "Why did the friend write the good memory on a rock?",
img: ""
}
],

// =========================================
// ------------ LEVEL 2 (3 stories) --------
// =========================================
[
{
title: "The Lost Cat",
text: `Tom had a small, fluffy cat named Max. Max loved to play in the garden every day. One sunny afternoon, Max saw a butterfly and ran after it. He ran out of the house and disappeared.

Tom looked everywhere but could not find him. Tom felt very sad. Suddenly, he heard a soft meow from the tree. Max was stuck on a branch!

Tom climbed the tree and rescued Max. They played happily together.`,
question: "Where did Tom finally find his cat?",
img: ""
},

{
title: "A Kind Friend",
text: `Lucy loved walking in the park after school. One day, she saw a little boy crying because he lost his toy car.

Lucy helped him search for it. After ten minutes, she found the toy under a big bench.

The boy hugged Lucy and said, "You are my best friend."`,
question: "What did Lucy help the boy find?",
img: ""
},

{
title: "The Little Bird",
text: `Emma found a small bird in her garden that could not fly. She took it home, made a nest, and took care of it.

After a few days, the bird became stronger. Emma released it near a tall tree.

The bird flew happily into the sky.`,
question: "Why did Emma take the bird home?",
img: ""
}
],

// =========================================
// ------------ LEVEL 3 (3 stories) --------
// =========================================
[
{
title: "The Secret Garden",
text: `Anna found a small hidden door in her grandmother’s garden. She used a key hanging from a tree to open it.

Inside, she discovered a beautiful secret garden filled with flowers and butterflies.

She visited it every day and kept it her special place.`,
question: "What did Anna find behind the hidden door?",
img: ""
},

{
title: "The Brave Little Dog",
text: `Leo was a very brave little dog. One stormy night, lightning broke a tree and trapped the neighbor’s cat.

Leo barked loudly to alert his owner. Together they freed the cat.

The neighbor gave Leo a bravery medal.`,
question: "Why did Leo receive a medal?",
img: ""
},

{
title: "The Forgotten Book",
text: `Oliver found an old dusty book in the library. Inside were maps and stories about hidden treasures.

He explored the town using the clues and learned many new things.

Every day became an adventure for him.`,
question: "What type of book did Oliver find?",
img: ""
}
],

// =========================================
// ------------ LEVEL 4 (3 stories) --------
// =========================================
[
{
title: "The Forgotten Village",
text: `Emma visited a small village in the mountains. One evening, she found a hidden cave behind a waterfall.

Inside were ancient drawings showing stories from centuries ago.

She wrote about her discovery to help preserve the village’s history.`,
question: "What did Emma find inside the cave?",
img: ""
},

{
title: "The Inventor’s Workshop",
text: `Oliver found an old workshop full of tools and machines. He discovered a strange device covered in dust.

When he cleaned it, the machine activated—it was an early flying machine!

Oliver promised to continue the inventor’s work.`,
question: "What did Oliver discover in the workshop?",
img: "image/nn.jpeg"
},

{
title: "The Lighthouse Keeper",
text: `Michael was the youngest lighthouse keeper. One foggy night, a fishing boat was lost.

Michael lit the beacon and guided the boat safely to shore.

He was proud knowing he saved lives.`,
question: "How did Michael help the fishing boat?",
img: ""
}
]

];

// Save data to localStorage
localStorage.setItem("stories", JSON.stringify(STORIES));