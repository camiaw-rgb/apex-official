const questions = [
  {
    question: `<p>Identical twins typically begin walking on nearly the same day. This best illustrates the importance of ________ to motor skills.</p>`,
    choices: [
      "responsive parenting",
      "habituation",
      "accommodation",
      "genes"
    ],
    correctAnswer: 3,
    hint: "Genetic factors influence the timing of physical developmental milestones.",
    explanation: "Genes play a crucial role in determining the onset of motor skills, as seen with identical twins developing similarly."
  },
  {
    question: `<p>Nutrients and oxygen are transferred from a mother to a fetus through the ________.</p>`,
    choices: [
      "neural networks",
      "teratogens",
      "embryo",
      "placenta"
    ],
    correctAnswer: 3,
    hint: "Essential supplies reach the fetus through a specialized structure attached to the uterine wall.",
    explanation: "The placenta enables the exchange of nutrients and oxygen between the mother and fetus."
  },
  {
    question: `<p>A mother who consistently responds supportively to her infant's cries for care and protection is most likely to encourage ________.</p>`,
    choices: [
      "stranger anxiety",
      "egocentrism",
      "conservation",
      "secure attachment"
    ],
    correctAnswer: 3,
    hint: "Responsive caregiving promotes emotional bonds between infant and caregiver.",
    explanation: "Consistent support and comfort encourage secure attachment in infants."
  },
  {
    question: `<p>Already at 15 months of age, Justin strongly senses that he can rely on his father to comfort and protect him. This most clearly contributes to ________.</p>`,
    choices: [
      "habituation",
      "object permanence",
      "egocentrism",
      "basic trust"
    ],
    correctAnswer: 3,
    hint: "A strong caregiver relationship fosters a sense of security in early development.",
    explanation: "Basic trust is developed when infants learn that caregivers are dependable and reliable."
  },
  {
    question: `<p>Three-month-old Mia startles at the first ring of the doorbell but becomes less reactive with each subsequent ring. This best illustrates the process of ________.</p>`,
    choices: [
      "habituation",
      "attachment",
      "conservation",
      "accommodation"
    ],
    correctAnswer: 0,
    hint: "Decreased responsiveness to repeated stimulation is a basic learning process.",
    explanation: "Habituation is when an organism stops responding as strongly to a repeated stimulus."
  },
  {
    question: `<p>When his sister asked him to play 'restaurant,' Marco protested, “That's a girl's game!” His response best illustrates the impact of ________.</p>`,
    choices: [
      "preoperational reasoning",
      "gender schemas",
      "the pruning process",
      "permissive parenting"
    ],
    correctAnswer: 1,
    hint: "Cognitive frameworks influence understanding of gender roles early in development.",
    explanation: "Gender schemas are mental concepts that children form about what behaviors are appropriate for each gender."
  },
  {
    question: `<p>Mr. and Mrs. Robinson are preparing to toilet train their 7-month-old daughter. They should be informed about the importance of ________.</p>`,
    choices: [
      "imprinting",
      "maturation",
      "fluid intelligence",
      "object permanence"
    ],
    correctAnswer: 1,
    hint: "Development must reach a biological readiness before certain behaviors can occur.",
    explanation: "Maturation refers to the biological growth processes that enable orderly changes in behavior."
  },
  {
    question: `<p>When Carla, an 18-month-old, sees a sticker placed on her head in a mirror, she touches the sticker on herself. This behavior best demonstrates ________.</p>`,
    choices: [
      "trying to give the sticker to the mirror image",
      "recognizing herself and touching the sticker",
      "thinking her image is another child",
      "being confused by the mirror"
    ],
    correctAnswer: 1,
    hint: "Self-recognition typically emerges around 18 months of age.",
    explanation: "Recognizing oneself in a mirror is an early sign of self-awareness."
  },
  {
    question: `<p>Eleven-year-old Julia insists on dressing in very feminine clothing to appear ladylike. This best illustrates the impact of ________.</p>`,
    choices: [
      "maturation",
      "personal space",
      "collectivism",
      "gender typing"
    ],
    correctAnswer: 3,
    hint: "Cultural expectations influence children's behavior regarding gender roles.",
    explanation: "Gender typing is the acquisition of traditional masculine or feminine roles."
  },
  {
    question: `<p>Judy’s doctor notes that she is no longer able to become pregnant. It is most likely that Judy is experiencing ________.</p>`,
    choices: [
      "dementia",
      "autism",
      "a critical period",
      "menopause"
    ],
    correctAnswer: 3,
    hint: "A natural biological transition marks the end of reproductive capability in women.",
    explanation: "Menopause refers to the cessation of menstrual cycles, signaling the end of a woman's reproductive years."
  },
  {
    question: `<p>A baby girl receives a(n) ________ from her father and mother.</p>`,
    choices: [
      "Y chromosome from her father",
      "Y chromosome from her mother",
      "Y chromosome from her father and mother",
      "X chromosome from her father and mother"
    ],
    correctAnswer: 3,
    hint: "The combination of parental genetic material determines the sex of the baby.",
    explanation: "A baby girl inherits an X chromosome from each parent."
  },
  {
    question: `<p>Beginning after puberty, excess neural connections in the brain’s association areas are reduced through a process of ________.</p>`,
    choices: [
      "accommodation",
      "pruning",
      "imprinting",
      "assimilation"
    ],
    correctAnswer: 1,
    hint: "Neural connections are streamlined for more efficient brain functioning during adolescence.",
    explanation: "Pruning is the process where unused neural connections are eliminated."
  },
  {
    question: `<p>Older adults performing better than younger adults on vocabulary tests best illustrates the value of ________.</p>`,
    choices: [
      "crystallized intelligence",
      "conservation",
      "habituation",
      "fluid intelligence"
    ],
    correctAnswer: 0,
    hint: "Knowledge accumulated over a lifetime enhances certain cognitive abilities.",
    explanation: "Crystallized intelligence involves accumulated knowledge and verbal skills."
  },
  {
    question: `<p>At age 12, Sean is happy, self-reliant, and confident. This suggests that Sean’s parents are likely ________.</p>`,
    choices: [
      "permissive",
      "conservative",
      "postconventional",
      "authoritative"
    ],
    correctAnswer: 3,
    hint: "Balanced parenting styles tend to foster independence and social competence.",
    explanation: "Authoritative parents are both demanding and responsive, leading to positive child outcomes."
  },
  {
    question: `<p>After overhearing his parents laugh at his brother's messy haircut, Liam starts teasing his brother too. This reaction would most interest ________.</p>`,
    choices: [
      "Freudian psychologists",
      "evolutionary psychologists",
      "social learning theorists",
      "humanistic psychologists"
    ],
    correctAnswer: 2,
    hint: "Observing and imitating others' behaviors is a key part of social development.",
    explanation: "Social learning theory emphasizes how behaviors are learned through observation and imitation."
  },
  {
    question: `<p>Three-year-old Leo calls all small, furry animals “puppies.” This tendency illustrates the process of ________.</p>`,
    choices: [
      "accommodation",
      "habituation",
      "egocentrism",
      "assimilation"
    ],
    correctAnswer: 3,
    hint: "Children often fit new experiences into existing mental categories.",
    explanation: "Assimilation occurs when children incorporate new information into their existing schemas."
  },
  {
    question: `<p>Marriage bonds are especially likely to endure when couples ________.</p>`,
    choices: [
      "live together before marriage",
      "engage in more positive than negative interactions",
      "avoid disagreements",
      "have no children"
    ],
    correctAnswer: 1,
    hint: "Strong, positive communication helps maintain long-term relationships.",
    explanation: "Couples who have more positive than negative interactions tend to have stronger, longer-lasting marriages."
  },
  {
    question: `<p>The McDougals use harsh discipline on their children and demand unquestioning obedience. Psychologists are likely to characterize them as ________ parents.</p>`,
    choices: [
      "authoritative",
      "authoritarian",
      "permissive",
      "preconventional"
    ],
    correctAnswer: 1,
    hint: "Strict rules with little flexibility or warmth characterize this parenting style.",
    explanation: "Authoritarian parents impose strict rules and expect obedience without discussion."
  },
  {
    question: `<p>The heart begins to beat during the ________ period of prenatal development.</p>`,
    choices: [
      "zygotic",
      "embryonic",
      "fetal",
      "ovular"
    ],
    correctAnswer: 1,
    hint: "This early developmental stage includes the formation of vital organs.",
    explanation: "The embryonic stage includes the development of basic body structures, including the heart."
  },
{
    question: `<p>Nonreproductive sexual characteristics such as a deepened male voice and facial hair are called ________.</p>`,
    choices: [
      "secondary sex characteristics",
      "primary sex characteristics",
      "schema",
      "teratogens"
    ],
    correctAnswer: 0,
    hint: "These features emerge during puberty but are not directly involved in reproduction.",
    explanation: "Secondary sex characteristics develop during puberty but are not involved in reproduction itself."
  },
  {
    question: `<p>If research suggested that a pregnant mother’s use of an artificial sweetener caused harm to the fetus, the sweetener would be considered a(n) ________.</p>`,
    choices: [
      "neurotransmitter",
      "depressant",
      "FAS",
      "teratogen"
    ],
    correctAnswer: 3,
    hint: "Any harmful agent that can affect prenatal development falls under this category.",
    explanation: "Teratogens are harmful substances that can cause defects in an embryo or fetus."
  },
  {
    question: `<p>Lacking exposure to language before adolescence, a person will struggle to master language due to ________ of unused neural connections.</p>`,
    choices: [
      "imprinting",
      "maturation",
      "pruning",
      "temperament"
    ],
    correctAnswer: 2,
    hint: "Unused brain pathways are eliminated over time.",
    explanation: "Pruning reduces the number of synaptic connections that are not reinforced through experience."
  },
  {
    question: `<p>Lilianne is starting to develop a fear of strangers and clings to her mother when meeting unfamiliar people. She is likely in the ________ stage of development.</p>`,
    choices: [
      "formal operational",
      "postconventional",
      "conventional",
      "sensorimotor"
    ],
    correctAnswer: 3,
    hint: "Early stages of cognitive development involve sensory experiences and actions.",
    explanation: "During the sensorimotor stage, infants develop object permanence and show stranger anxiety."
  },
  {
    question: `<p>According to Erikson, having our needs dependably met during infancy is part of resolving which issue?</p>`,
    choices: [
      "Integrity vs. Despair",
      "Industry vs. Inferiority",
      "Trust vs. Mistrust",
      "Identity vs. Role Confusion"
    ],
    correctAnswer: 2,
    hint: "Developing faith in caregivers is critical during early infancy.",
    explanation: "Trust vs. Mistrust is the first stage of Erikson's psychosocial development."
  },
  {
    question: `<p>Henry won’t steal candy because he fears punishment from his mother. Henry best represents ________ morality.</p>`,
    choices: [
      "postconventional",
      "formal operational",
      "preconventional",
      "concrete operational"
    ],
    correctAnswer: 2,
    hint: "Moral reasoning based on consequences rather than internal principles.",
    explanation: "Preconventional morality is motivated by consequences like rewards and punishments."
  },
  {
    question: `<p>The body structures like ovaries that enable reproduction are called ________.</p>`,
    choices: [
      "secondary sex characteristics",
      "schemas",
      "teratogens",
      "primary sex characteristics"
    ],
    correctAnswer: 3,
    hint: "These biological features are necessary for reproduction.",
    explanation: "Primary sex characteristics refer to the reproductive organs and external genitalia."
  },
  {
    question: `<p>Lisa attempts to retrieve her toy after her father hides it under a blanket. This suggests Lisa has developed ________.</p>`,
    choices: [
      "accommodation",
      "egocentrism",
      "object permanence",
      "secure attachment"
    ],
    correctAnswer: 2,
    hint: "Understanding that things continue to exist even when not visible.",
    explanation: "Object permanence is the understanding that objects still exist even when they cannot be seen."
  },
  {
    question: `<p>Four-year-old Jennifer mistakenly believes her mother would like to receive a toy doll as a gift. This best illustrates Piaget’s concept of ________.</p>`,
    choices: [
      "attachment",
      "egocentrism",
      "accommodation",
      "object permanence"
    ],
    correctAnswer: 1,
    hint: "Young children have difficulty taking another person’s perspective.",
    explanation: "Egocentrism refers to a child's inability to see a situation from another's point of view."
  },
  {
    question: `<p>A student who avoids cheating because he doesn't want to violate rules is showing Kohlberg’s ________ stage.</p>`,
    choices: [
      "operational",
      "postconventional",
      "preconventional",
      "conventional"
    ],
    correctAnswer: 3,
    hint: "Moral reasoning focused on maintaining social order and gaining approval.",
    explanation: "Conventional morality is based on conformity to social rules."
  },
  {
    question: `<p>Marie feels socially useful as a financial advisor. According to Erikson, she experiences a sense of ________.</p>`,
    choices: [
      "conventional morality",
      "generativity",
      "integrity",
      "secure attachment"
    ],
    correctAnswer: 1,
    hint: "Middle adulthood focuses on contributing to society and helping future generations.",
    explanation: "Generativity is about feeling productive and contributing to society."
  },
  {
    question: `<p>During prenatal development, a human organism begins as a ________.</p>`,
    choices: [
      "fetus then develops into an embryo",
      "zygote then becomes an embryo, then a fetus",
      "embryo then develops into a zygote",
      "embryo and fetus develop simultaneously"
    ],
    correctAnswer: 1,
    hint: "Fertilization creates the earliest stage of a developing human.",
    explanation: "The zygote forms first, then develops into an embryo, and finally into a fetus."
  },
  {
    question: `<p>Five-year-old Tammy believes her short, wide glass contains less soda than her brother's tall glass. This shows Tammy lacks ________.</p>`,
    choices: [
      "conservation",
      "egocentrism",
      "assimilation",
      "accommodation"
    ],
    correctAnswer: 0,
    hint: "Children struggle with understanding that quantity remains the same despite shape changes.",
    explanation: "Conservation refers to understanding that quantity remains constant despite changes in shape or appearance."
  },
  {
    question: `<p>Compared to many Asian and Middle Eastern parents, today's Westernized parents in the United States are more likely to value ________.</p>`,
    choices: [
      "civil obedience",
      "personal independence",
      "group belongingness",
      "family traditions"
    ],
    correctAnswer: 1,
    hint: "Cultural differences influence whether independence or group loyalty is emphasized.",
    explanation: "Western cultures often emphasize personal independence over group identity."
  },
  {
    question: `<p>Mary’s grandmother often tells stories of her struggles during the Great Depression. According to Erikson, she is dealing with ________.</p>`,
    choices: [
      "Industry vs. Inferiority",
      "Identity vs. Role Confusion",
      "Integrity vs. Despair",
      "Trust vs. Mistrust"
    ],
    correctAnswer: 2,
    hint: "Late adulthood involves reflecting on life’s accomplishments and failures.",
    explanation: "Integrity vs. Despair involves reflecting on whether one’s life has been meaningful."
  },
  {
    question: `<p>Sixteen-year-old Brenda is questioning her parents' and friends' values. According to Erikson, she is struggling with ________.</p>`,
    choices: [
      "competence",
      "identity",
      "integrity",
      "initiative"
    ],
    correctAnswer: 1,
    hint: "Adolescence is a critical time for developing a sense of self.",
    explanation: "Identity vs. Role Confusion is Erikson’s stage describing teenage exploration of personal values and goals."
  },
  {
    question: `<p>Three-year-old Bert, who lives near a desert where camels roam, visits a zoo and calls llamas 'camels.' Bert is demonstrating ________.</p>`,
    choices: [
      "habituation",
      "maturation",
      "conservation",
      "assimilation"
    ],
    correctAnswer: 3,
    hint: "Children incorporate new information into existing mental categories.",
    explanation: "Assimilation is when a child interprets new experiences based on existing schemas."
  },
  {
    question: `<p>According to Piaget, children develop the ability to perform mental operations like conservation during the ________ stage.</p>`,
    choices: [
      "preoperational",
      "formal operational",
      "concrete operational",
      "sensorimotor"
    ],
    correctAnswer: 2,
    hint: "Logical thinking about concrete objects emerges at this stage.",
    explanation: "Concrete operational thinkers can logically understand conservation and classification."
  },
  {
    question: `<p>Kristen is a normal, healthy newborn. Research indicates that ________.</p>`,
    choices: [
      "she has most of the brain cells she is ever going to have",
      "her neural connections are already fully formed",
      "she can form lifelong permanent memories",
      "her medulla and limbic system are mature at birth"
    ],
    correctAnswer: 0,
    hint: "Infants are born with an abundance of brain cells that later form connections.",
    explanation: "Although neural networks are not yet fully connected, most neurons are already present at birth."
  },
  {
    question: `<p>According to Piaget, a child who can represent things with words and images but cannot yet reason logically is in the ________ stage.</p>`,
    choices: [
      "concrete operational",
      "postconventional",
      "sensorimotor",
      "preoperational"
    ],
    correctAnswer: 3,
    hint: "This stage involves imagination but not yet logical thought.",
    explanation: "During the preoperational stage, children can use language and imagery but lack logical operations."
  },
{
    question: `<p>Researchers condition a flatworm to contract when exposed to light by repeatedly pairing the light with electric shock. The electric shock is a(n):</p>`,
    choices: [
      "conditioned stimulus",
      "negative reinforcer",
      "conditioned reinforcer",
      "unconditioned stimulus"
    ],
    correctAnswer: 3,
    hint: "This stimulus naturally triggers a response without prior learning.",
    explanation: "The electric shock is an unconditioned stimulus because it automatically triggers a response without prior conditioning."
  },
  {
    question: `<p>Blinking in response to a puff of air directed to your eye is a(n):</p>`,
    choices: [
      "CS",
      "US",
      "UR",
      "CR"
    ],
    correctAnswer: 2,
    hint: "It’s a natural, unlearned reflex to an unconditioned stimulus.",
    explanation: "Blinking to an air puff is an unlearned, automatic response known as an unconditioned response (UR)."
  },
  {
    question: `<p>Pavlov noticed that dogs began salivating at the mere sight of the person who regularly brought them food. For the dogs, the sight of this person was a(n):</p>`,
    choices: [
      "conditioned stimulus",
      "primary reinforcer",
      "immediate reinforcer",
      "unconditioned stimulus"
    ],
    correctAnswer: 0,
    hint: "It’s a stimulus that triggers a response after being associated with another stimulus.",
    explanation: "The person became a conditioned stimulus because the dogs associated them with food."
  },
  {
    question: `<p>Conditioning seldom occurs when a(n) ________ comes after a(n) ________.</p>`,
    choices: [
      "secondary reinforcer; operant behavior",
      "UR; CS",
      "CS; US",
      "negative reinforcer; operant behavior"
    ],
    correctAnswer: 2,
    hint: "Successful conditioning relies on the correct timing of stimulus presentation.",
    explanation: "Conditioning occurs best when a conditioned stimulus (CS) precedes an unconditioned stimulus (US)."
  },
  {
    question: `<p>The predictability of an association between a conditioned stimulus and a unconditioned stimulus facilitates an organism's ability to anticipate the occurrence of the unconditioned stimulus. This fact is best highlighted by a(n) ________ perspective.</p>`,
    choices: [
      "cognitive",
      "evolutionary",
      "behaviorist",
      "neuroscience"
    ],
    correctAnswer: 0,
    hint: "This perspective emphasizes the role of mental processes.",
    explanation: "Cognitive psychology emphasizes how organisms mentally anticipate outcomes based on associations."
  },
  {
    question: `<p>If the onset of a light reliably signals the onset of food, a rat in a Skinner box will work to turn on the light. In this case, the light is a ________ reinforcer.</p>`,
    choices: [
      "primary",
      "partial",
      "delayed",
      "conditioned"
    ],
    correctAnswer: 3,
    hint: "This reinforcer is learned through association with a primary reinforcer.",
    explanation: "The light is a conditioned reinforcer because it gains its reinforcing power through its association with food."
  },
  {
    question: `<p>After being stung by a bee in the garden, Miguel experienced fear when seeing bees but not when seeing butterflies. This best illustrates the process of:</p>`,
    choices: [
      "shaping",
      "latent learning",
      "discrimination",
      "conditioned reinforcement"
    ],
    correctAnswer: 2,
    hint: "It involves distinguishing between similar but different stimuli.",
    explanation: "Discrimination refers to the learned ability to distinguish between a conditioned stimulus and other irrelevant stimuli."
  },
  {
    question: `<p>To reduce the self-injurious behavior of some children, therapists squirt water in their faces whenever they bite themselves. The squirt of water is a:</p>`,
    choices: [
      "negative reinforcer",
      "positive punishment",
      "conditioned reinforcer",
      "negative punishment"
    ],
    correctAnswer: 1,
    hint: "This is an example of adding something unpleasant to reduce a behavior.",
    explanation: "Positive punishment involves introducing an unpleasant stimulus to decrease a behavior."
  },
  {
    question: `<p>If one chimpanzee watches another solve a puzzle for food and then solves the puzzle, this best illustrates:</p>`,
    choices: [
      "operant conditioning",
      "observational learning",
      "respondent behavior",
      "classical conditioning"
    ],
    correctAnswer: 1,
    hint: "Learning by watching others perform a behavior.",
    explanation: "Observational learning occurs when an organism learns by observing the actions of others."
  },
  {
    question: `<p>A year after surviving a hurricane, Lisa still reacts with fear at the sight of dark clouds. This reaction best illustrates:</p>`,
    choices: [
      "operant conditioning",
      "an unconditioned response",
      "latent learning",
      "generalization"
    ],
    correctAnswer: 3,
    hint: "This process occurs when a response spreads to stimuli similar to the original trigger.",
    explanation: "Generalization is the tendency to respond similarly to stimuli that resemble the conditioned stimulus."
  },
  {
    question: `<p>Because Rhonda often checks her phone for updates, and the notifications come at unpredictable times, her checking behavior is reinforced on a ________ schedule.</p>`,
    choices: [
      "variable-interval",
      "fixed-interval",
      "variable-ratio",
      "fixed-ratio"
    ],
    correctAnswer: 0,
    hint: "This reinforcement schedule involves unpredictable timing.",
    explanation: "A variable-interval schedule reinforces a response after varying time intervals."
  },
  {
    question: `<p>For professional baseball players, swinging at a pitched ball is reinforced with a home run on a ________ schedule.</p>`,
    choices: [
      "variable-interval",
      "fixed-interval",
      "variable-ratio",
      "fixed-ratio"
    ],
    correctAnswer: 2,
    hint: "This reinforcement depends on an unpredictable number of responses.",
    explanation: "Variable-ratio schedules reinforce after a varying number of responses, which maintains high and steady response rates."
  },
  {
    question: `<p>John B. Watson believed that psychology should be the science of:</p>`,
    choices: [
      "observable behavior",
      "unconscious motives",
      "genetic predispositions",
      "cognitive processes"
    ],
    correctAnswer: 0,
    hint: "Focuses only on what can be directly seen and measured.",
    explanation: "Watson emphasized the study of observable behavior, rejecting introspection."
  },
  {
    question: `<p>After surviving a car accident, Angie still experiences terror at the sound of screeching tires. This reaction best illustrates:</p>`,
    choices: [
      "operant conditioning",
      "an unconditioned response",
      "latent learning",
      "generalization"
    ],
    correctAnswer: 3,
    hint: "The learned fear has extended to similar stimuli.",
    explanation: "Generalization occurs when a conditioned response is triggered by stimuli similar to the conditioned stimulus."
  },
  {
    question: `<p>Because Marcus frequently calls the restaurant to check on his food delivery during unpredictable preparation times, his checking behavior is reinforced on a ________ schedule.</p>`,
    choices: [
      "variable-interval",
      "fixed-interval",
      "variable-ratio",
      "fixed-ratio"
    ],
    correctAnswer: 0,
    hint: "Reinforcement occurs after varying time intervals, not a set number of actions.",
    explanation: "A variable-interval schedule reinforces a response after unpredictable time intervals, like Marcus calling at random times."
  },
  {
    question: `<p>For professional soccer players, scoring a goal after varying numbers of shots exemplifies reinforcement on a ________ schedule.</p>`,
    choices: [
      "variable-interval",
      "fixed-interval",
      "variable-ratio",
      "fixed-ratio"
    ],
    correctAnswer: 2,
    hint: "The reinforcement depends on a varying number of attempts, not on time.",
    explanation: "Variable-ratio schedules reward behaviors after an unpredictable number of attempts, which maintains high rates of responding."
  },
  {
    question: `<p>John B. Watson argued that psychology should focus only on:</p>`,
    choices: [
      "observable behavior",
      "unconscious motives",
      "genetic predispositions",
      "cognitive processes"
    ],
    correctAnswer: 0,
    hint: "He rejected the study of inner thoughts and feelings.",
    explanation: "Watson emphasized that psychology should study only observable behaviors."
  },
  {
    question: `<p>In teaching her daughter to paint, Mrs. Sanders first praises her for holding a paintbrush, then for dipping it in paint, and eventually for making strokes on paper. This procedure is called:</p>`,
    choices: [
      "generalization",
      "secondary reinforcement",
      "shaping",
      "partial reinforcement"
    ],
    correctAnswer: 2,
    hint: "It involves reinforcing small steps toward a complex behavior.",
    explanation: "Shaping involves reinforcing successive steps that lead to a desired behavior."
  },
  {
    question: `<p>Which researcher is most associated with studying the effects of observing aggression on behavior?</p>`,
    choices: [
      "Bandura",
      "Loftus",
      "Watson",
      "Pavlov"
    ],
    correctAnswer: 0,
    hint: "He conducted the famous Bobo doll experiment.",
    explanation: "Albert Bandura demonstrated the impact of observational learning on aggressive behavior."
  },
  {
    question: `<p>Through direct experience with pets, children learn that dogs bark and cats meow. This best illustrates:</p>`,
    choices: [
      "respondent behavior",
      "spontaneous recovery",
      "associative learning",
      "the law of effect"
    ],
    correctAnswer: 2,
    hint: "Learning the connection between two events through experience.",
    explanation: "Associative learning involves connecting two events, such as a dog's bark and a cat's meow with the animals themselves."
  },
  {
    question: `<p>Matt regularly fastens his seat belt to stop the car's annoying beeping. This is an example of:</p>`,
    choices: [
      "secondary reinforcement",
      "generalization",
      "spontaneous recovery",
      "negative reinforcement"
    ],
    correctAnswer: 3,
    hint: "Behavior is strengthened by the removal of an unpleasant stimulus.",
    explanation: "Negative reinforcement occurs when a response is strengthened by removing an unpleasant event, like an annoying car alarm."
  },
{
  question: `<p>Storage decay that causes us to forget information is illustrated by the famous Ebbinghaus forgetting curve that shows how well we remember information depends on</p>`,
  choices: [
    "how long ago we learned that information.",
    "whether the information was acoustically or visually encoded.",
    "whether the information is part of our implicit or explicit memory.",
    "whether proactive interference occurred."
  ],
  correctAnswer: 0,
  hint: "Forgetting tends to happen over time, even without other interfering information.",
  explanation: "Choice A is correct. The Ebbinghaus forgetting curve shows that the amount of time since learning is a major factor in memory decay."
},
{
  question: `<p>By shrinking the hippocampus, prolonged stress is most likely to corrode neural connections and interfere with the process of</p>`,
  choices: [
    "repressing childhood memories.",
    "processing implicit memories.",
    "forming long-term explicit memories.",
    "retrieving memories stored in the amygdala."
  ],
  correctAnswer: 2,
  hint: "Think about what part of memory relies heavily on the hippocampus for long-term storage.",
  explanation: "Choice C is correct. The hippocampus plays a critical role in forming long-term explicit memories, and stress can disrupt this process."
},
{
  question: `<p>A social media researcher found that the language people use in comments can affect how others think about a post. This finding best reflects the relationship between thinking and language because</p>`,
  choices: [
    "Thinking affects language, which then affects our thoughts.",
    "All thinking must be language-based.",
    "Cognition and language are processed in the amygdala.",
    "Thought and language are unrelated."
  ],
  correctAnswer: 0,
  hint: "Consider how language and thinking influence each other back and forth.",
  explanation: "Choice A is correct. Current understanding in psychology suggests that thinking and language have a bidirectional relationship, where each influences the other."
},
{
  question: `<p>After learning that her two best friends had lost their jobs, Megan began to grossly overestimate the national unemployment rate. Megan's reaction best illustrates the consequences of</p>`,
  choices: [
    "insight.",
    "using algorithms.",
    "intrinsic motivation.",
    "the availability heuristic."
  ],
  correctAnswer: 3,
  hint: "The availability of recent examples can skew our perception of reality.",
  explanation: "Choice D is correct. Megan’s judgment was affected because recent personal experiences made examples of unemployment readily available in her mind, leading her to overestimate its frequency."
},
{
  question: `<p>As he attempted to spell the word “perceive,” Tom reminded himself “i before e except after c.” Tom's self-reminder best illustrates the use of</p>`,
  choices: [
    "insight.",
    "trial and error.",
    "a heuristic.",
    "an algorithm."
  ],
  correctAnswer: 2,
  hint: "Shortcuts or simple rules we apply to make decisions or solve problems fall under this concept.",
  explanation: "Choice C is correct. Heuristics are simple thinking strategies that often speed up problem-solving, such as mnemonic rules like 'i before e except after c.'"
},
{
  question: `<p>The inability to remember how Lincoln's head appears on a penny is most likely due to a failure in</p>`,
  choices: [
    "storage.",
    "implicit memory.",
    "iconic memory.",
    "encoding."
  ],
  correctAnswer: 3,
  hint: "It's not about forgetting something once learned, but never really learning the details properly in the first place.",
  explanation: "Choice D is correct. Encoding failure happens when information is never properly stored in long-term memory."
},
{
  question: `<p>After a witness misidentifies a customer in a robbery case, the attorney concludes the error likely happened because the witness focused only on the first person they saw and ignored others. The error here is most likely an example of</p>`,
  choices: [
    "the availability heuristic.",
    "functional fixedness.",
    "the representativeness heuristic.",
    "algorithms."
  ],
  correctAnswer: 2,
  hint: "People often make quick judgments based on stereotypes rather than full information.",
  explanation: "Choice C is correct. The representativeness heuristic leads people to judge based on how much someone matches a prototype, rather than actual evidence."
},
{
  question: `<p>Visually associating five items needed from the grocery store with mental images of a sun, a hat, a pizza, a bridge, and a tree best illustrates the use of</p>`,
  choices: [
    "the peg-word system.",
    "rosy retrospection.",
    "the spacing effect.",
    "serial position effect."
  ],
  correctAnswer: 0,
  hint: "This technique connects new information with vivid imagery to help memory.",
  explanation: "Choice A is correct. The peg-word system involves associating items with mental images linked to a pre-memorized list to improve recall."
},
 {
    question: `<p>In studies of stages of development, why is it important to include participants that represent a diverse range of cultural backgrounds?</p>`,
    choices: [
      "This will make it more likely that the results will be statistically significant.",
      "Culture can influence when and how individuals experience developmental changes in their lives.",
      "Including more diverse participants will make it easier to randomly assign subjects to groups.",
      "Including more diverse participants makes it possible to use double-blind procedures."
    ],
    correctAnswer: 1,
    hint: "Culture plays a role in shaping experiences related to development.",
    explanation: "Correct. Cultural background can impact results of studies that examine when and how individuals experience developmental stages."
  },
  {
    question: `<p>In an experiment, a researcher showed children a video of a person interacting with a doll. Half of the children watched a video of a person behaving violently toward a doll, and the other half saw a video of a person playing nicely with a doll. The researcher also looked at whether the gender and age of the child made a difference in how they interacted with the doll. In this study, the dependent variable was</p>`,
    choices: [
      "the age at which children begin engaging in parallel play",
      "the gender of the children",
      "the way children interact with a doll",
      "watching a video in which a person exhibits violent behavior toward a doll or plays nicely with a doll"
    ],
    correctAnswer: 2,
    hint: "Focus on what the researcher is measuring in response to the conditions shown.",
    explanation: "Correct. The dependent variable of Albert Bandura’s famous study was whether children mimicked the violent behavior they witnessed in the video toward the doll."
  },
  {
    question: `<p>When a person behaves in ways that conform to commonly accepted social roles for males or females, which of the following is the person displaying?</p>`,
    choices: [
      "Gender identity",
      "Social development",
      "Social reciprocity",
      "Sex"
    ],
    correctAnswer: 0,
    hint: "This refers to an individual’s internal sense and outward expression of being male or female.",
    explanation: "Correct. Gender identity is typically reflected in the ways one behaves according to social expectations for being male or female."
  },
  {
    question: `<img src="https://i.ibb.co/Fbn3ZD3S/Screen-Shot-2025-04-28-at-7-01-07-PM.png" alt="Exposure Therapy Graph" class="question-image"/>
    <p>Dr. Abrams treats patients with anxiety by using a form of counterconditioning called exposure therapy. To test the effectiveness of this technique, Dr. Abrams had each patient report their level of anxiety while repeatedly exposing each person to an anxiety-inducing situation for one hour using a virtual reality headset. Patients rated their anxiety from 0–8, with 0 being no anxiety to 8 being extreme anxiety. The results are presented in the graph.</p>
    <p>Which of the following concepts describes the learning process experienced by Dr. Abram’s patients?</p>`,
    choices: [
      "Stimulus generalization",
      "Biological preparedness",
      "Primary reinforcement",
      "Habituation"
    ],
    correctAnswer: 3,
    hint: "The repeated exposure led to a reduced anxiety response over time.",
    explanation: "Correct. The patients have a diminished response of anxiety due to repeated exposure."
  },
  {
    question: `<img src="https://i.ibb.co/hRdYWX4q/Screen-Shot-2025-04-28-at-7-02-38-PM.png" alt="Cognitive and Physical Abilities Graph" class="question-image"/>
    <p>The information presented in the graph best represents which of the following aspects of developmental psychology research?</p>`,
    choices: [
      "The amount of time it takes for a child to learn the visual cliff",
      "The progression of cognitive and physical abilities throughout the lifespan",
      "An infant’s interest in gazing at human faces",
      "The number of friends people accumulate throughout the lifespan"
    ],
    correctAnswer: 1,
    hint: "This graph reflects broad developmental changes over the course of a lifetime.",
    explanation: "Correct. There is typically rapid development followed by slow and steady decline after the peak abilities."
  }
]; 

let current = 0;
let userAnswers = {}; // Tracks user selections

window.onload = () => {
  const questionEl = document.querySelector(".quiz h2");
  const choicesContainer = document.querySelector(".choice-group");
  const checkBtn = document.querySelector(".check");
  const skipBtn = document.querySelector(".skip");
  const footer = document.querySelector(".footer");
  const progressEl = document.getElementById("progress");

  const feedbackEl = document.createElement("div");
  feedbackEl.id = "feedback";
  feedbackEl.style.marginTop = "20px";
  feedbackEl.style.fontSize = "16px";
  footer.insertAdjacentElement("beforebegin", feedbackEl);

  const savedProgress = localStorage.getItem("quizProgress");
  const savedAnswers = localStorage.getItem("quizAnswers");
  if (savedProgress) current = parseInt(savedProgress);
  if (savedAnswers) userAnswers = JSON.parse(savedAnswers);

  const nextBtn = document.createElement("button");
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Next";
  nextBtn.classList.add("check");
  nextBtn.style.display = "none";
  footer.appendChild(nextBtn);

  const backBtn = document.createElement("button");
  backBtn.id = "backBtn";
  backBtn.textContent = "Back";
  backBtn.classList.add("check");
  footer.insertBefore(backBtn, checkBtn);
  backBtn.style.display = "none";

  function loadQuestion(index) {
    const q = questions[index];
    questionEl.innerHTML = q.question;
    feedbackEl.innerHTML = "";
    progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
    choicesContainer.innerHTML = "";
    nextBtn.style.display = "none";

    q.choices.forEach((choice, i) => {
      const label = document.createElement("label");
      label.classList.add("choice");
      const checked = userAnswers[index] === i ? 'checked' : '';
      label.innerHTML = `
        <input type="radio" name="answer" value="${i}" ${checked} />
        <div class="choice-circle">${String.fromCharCode(65 + i)}</div>
        <div class="choice-text">${choice}</div>
      `;
      choicesContainer.appendChild(label);
    });

    backBtn.style.display = index === 0 ? "none" : "inline-block";
    nextBtn.textContent = index === questions.length - 1 ? "Finish" : "Next";

    // update current question number display
    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
  }

  checkBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      feedbackEl.innerHTML = "⚠️ Please select an answer.";
      feedbackEl.style.color = "#d9534f";
      return;
    }

    const selectedIndex = parseInt(selected.value);
    userAnswers[current] = selectedIndex;
    const correctIndex = questions[current].correctAnswer;

    if (selectedIndex === correctIndex) {
      feedbackEl.innerHTML = `✅ Correct!<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
      feedbackEl.style.color = "#28a745";
      nextBtn.style.display = "inline-block";
    } else {
      feedbackEl.innerHTML = `❌ Incorrect.<br><br><strong>Hint:</strong> ${questions[current].hint}`;
      feedbackEl.style.color = "#d9534f";
      nextBtn.style.display = "none";
    }

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";
    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  nextBtn.addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    } else {
      showCompletion();
    }
  });

  backBtn.addEventListener("click", () => {
    if (current > 0) {
      current--;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    }
  });

  function showCompletion() {
    const score = Object.entries(userAnswers).filter(([i, ans]) => parseInt(ans) === questions[i].correctAnswer).length;

    questionEl.innerHTML = `✅ Quiz Complete!`;
    progressEl.innerHTML = `<strong>Score: ${score} / ${questions.length}</strong>`;
    choicesContainer.innerHTML = "";
    feedbackEl.innerHTML = `<p>Great job! You're done ✅</p>`;

    skipBtn.style.display = "none";
    checkBtn.style.display = "none";
    nextBtn.style.display = "none";
    backBtn.style.display = "none";
    localStorage.removeItem("quizProgress");
    localStorage.removeItem("quizAnswers");
  }

  // 🟦 Dropdown Navigation Logic
  function goToQuestion(index) {
    current = index;
    localStorage.setItem("quizProgress", current);
    loadQuestion(current);
  }

  function updateDropdownUI() {
    const buttons = document.querySelectorAll("#question-buttons button");
    buttons.forEach((btn, i) => {
      btn.classList.toggle("active", i === current);
    });
  }

  function generateQuestionButtons() {
    const container = document.getElementById("question-buttons");
    container.innerHTML = ""; // clear previous
    for (let i = 0; i < questions.length; i++) {
      const btn = document.createElement("button");
      btn.textContent = i + 1;
      btn.onclick = () => goToQuestion(i);
      container.appendChild(btn);
    }
    updateDropdownUI();
    document.getElementById("total-q").textContent = questions.length;
  }

  generateQuestionButtons();
  loadQuestion(current);
};

// Toggle dropdown
function toggleDropdown() {
  document.getElementById("dropdown-menu").classList.toggle("hidden");
}

// For lesson sidebar
const lessonBtns = document.querySelectorAll(".lesson-btn");
lessonBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const subtopics = btn.nextElementSibling;
    const isVisible = subtopics.style.display === "block" || getComputedStyle(subtopics).display === "block";
    subtopics.style.display = isVisible ? "none" : "block";
    btn.innerHTML = isVisible
      ? btn.innerHTML.replace("▾", "▸")
      : btn.innerHTML.replace("▸", "▾");
  });
});