const questions = [
  {
    question: `<p>A psychotherapist instructs a prisoner in a correctional facility to sit in a quiet cell and write down whatever thoughts come to mind, even if they seemed dangerous or nonsensical. The therapist is using a technique known as</p>`,
    choices: [
      "hypnosis.",
      "projection.",
      "fixation.",
      "free association."
    ],
    correctAnswer: 3,
    hint: "This method helps uncover unconscious thoughts without censorship.",
    explanation: "Free association is a technique where a patient speaks or writes freely to reveal unconscious thoughts and feelings."
  },
  {
    question: `<p>Freud called his theory of personality and the associated treatment techniques</p>`,
    choices: [
      "a humanistic perspective.",
      "a social-cognitive perspective.",
      "reciprocal determinism.",
      "psychoanalysis."
    ],
    correctAnswer: 3,
    hint: "This approach focused on the unconscious and early childhood experiences.",
    explanation: "Psychoanalysis is Freud's method for understanding personality and treating mental disorders by exploring the unconscious mind."
  },
  {
    question: `<p>According to Freud, the unconscious is</p>`,
    choices: [
      "a set of universal concepts acquired by all humans from our common past.",
      "the thoughts, wishes, feelings, and memories of which we are largely unaware.",
      "the part of personality that cannot process information.",
      "the personality structure that abides by the reality principle."
    ],
    correctAnswer: 1,
    hint: "It contains material outside of our conscious awareness.",
    explanation: "The unconscious mind stores desires and memories not readily available to awareness but still influencing behavior."
  },
  {
    question: `<p>According to Freud, thoughts that are too unsettling for people to acknowledge are</p>`,
    choices: [
      "manifest contents.",
      "repressed.",
      "inferiority complexes.",
      "self-serving biases."
    ],
    correctAnswer: 1,
    hint: "These are pushed out of awareness due to emotional discomfort.",
    explanation: "Repression involves keeping distressing thoughts buried in the unconscious."
  },
  {
    question: `<p>Freud emphasized that effective treatment of psychological disorders involves the</p>`,
    choices: [
      "fixation of repressed sexual desires.",
      "projection of repressed fears.",
      "rationalization of repressed sublimations.",
      "exploration of repressed memories."
    ],
    correctAnswer: 3,
    hint: "This process uncovers the root causes of inner conflict.",
    explanation: "Freud believed that revealing and interpreting repressed memories could help resolve mental distress."
  },
  {
    question: `<p>Raj avoids traveling through wooded areas out of fear he may accidentally encounter a snake during a hike. He has no memory of the original experience that sparked this fear. Raj's inability to recall the origin of his fear is best explained by which Freudian concept?</p>`,
    choices: [
      "fixation",
      "free association",
      "repression",
      "manifest content"
    ],
    correctAnswer: 2,
    hint: "This defense mechanism blocks painful memories from awareness.",
    explanation: "Repression causes traumatic or anxiety-producing experiences to be pushed into the unconscious mind."
  },
  {
    question: `<p>Which of the following techniques was Freud most likely to use during psychoanalysis in an attempt to discover the hidden conflicts underlying his patients' symptoms?</p>`,
    choices: [
      "unconditional positive regard",
      "free association",
      "fixation",
      "naturalistic observation"
    ],
    correctAnswer: 1,
    hint: "This approach relies on speaking freely without filtering.",
    explanation: "Freud used free association to allow unconscious material to surface through unfiltered speech."
  },
  {
    question: `<p>According to psychoanalytic theory, the part of the personality that strives for immediate gratification of basic drives is the</p>`,
    choices: [
      "superego.",
      "unconscious.",
      "id.",
      "ego."
    ],
    correctAnswer: 2,
    hint: "This part of the personality is impulsive and pleasure-seeking.",
    explanation: "The id operates on the pleasure principle and seeks instant gratification."
  },
  {
    question: `<p>When preschooler Malik was told he would not get playtime with friends until he cleaned up his mess, he kicked over his lunch tray in a tantrum. Freud would say he was driven by his</p>`,
    choices: [
      "superego.",
      "ego.",
      "id.",
      "Oedipus complex."
    ],
    correctAnswer: 2,
    hint: "This part of the psyche seeks immediate gratification, especially in children.",
    explanation: "The id drives impulsive behavior without regard for consequences or social rules."
  },
  {
    question: `<p>Jamal is a young entrepreneur who spends all his profits on luxury goods and ignores budgeting advice, risking bankruptcy for short-term thrills. Freud would suggest he is</p>`,
    choices: [
      "an id-dominated person.",
      "displacing aggressive impulses.",
      "following the superego.",
      "fixated in the oral stage."
    ],
    correctAnswer: 0,
    hint: "This reflects a lack of self-control and dominance of immediate desires.",
    explanation: "An id-dominated person seeks pleasure regardless of long-term consequences or societal expectations."
  },
  {
    question: `<p>Freud suggested that in a healthy person the</p>`,
    choices: [
      "superego and id are equally strong.",
      "ego is stronger than the id and superego.",
      "id is stronger than the ego and superego.",
      "superego is stronger than the id and ego."
    ],
    correctAnswer: 1,
    hint: "This part of the psyche mediates between desire, morality, and reality.",
    explanation: "The ego balances the id and superego, making rational decisions that consider both impulses and social norms."
  },
  {
    question: `<p>Which of the following is the correct order of Freud's psychosexual stages of development?</p>`,
    choices: [
      "oral, anal, phallic, latency, genital",
      "phallic, anal, oral, genital, latency",
      "genital, latency, phallic, anal, oral",
      "oral, genital, phallic, latency, anal"
    ],
    correctAnswer: 0,
    hint: "The sequence starts at birth and ends in adulthood.",
    explanation: "Freud outlined five psychosexual stages: oral, anal, phallic, latency, and genital."
  },
  {
    question: `<p>Infant Zuri bites anything he can reach—furniture edges and blankets included. Freud would suggest Zuri is in the ________ stage of development.</p>`,
    choices: [
      "oral",
      "anal",
      "phallic",
      "latency"
    ],
    correctAnswer: 0,
    hint: "This is the first psychosexual stage according to Freud.",
    explanation: "The oral stage involves pleasure centers on the mouth, typical in infants."
  },
  {
    question: `<p>Frank refuses to believe that he is addicted to drugs despite overwhelming evidence to the contrary. He is most clearly demonstrating the defense mechanism of</p>`,
    choices: [
      "projection.",
      "repression.",
      "denial.",
      "displacement."
    ],
    correctAnswer: 2,
    hint: "This defense mechanism blocks recognition of an uncomfortable truth.",
    explanation: "Denial involves refusing to accept reality, even when faced with strong evidence."
  },
  {
    question: `<p>When he was 8, Luis was abandoned in a shopping mall by his cousin. At 14, he panics in crowded spaces but doesn’t know the source of his reaction. A psychoanalyst would say Luis is showing signs of</p>`,
    choices: [
      "rationalization.",
      "repression.",
      "reaction formation.",
      "regression."
    ],
    correctAnswer: 1,
    hint: "This keeps traumatic memories from conscious awareness.",
    explanation: "Repression hides painful experiences deep in the unconscious, which can affect behavior later."
  },
    {
    question: `<p>Abdul mistakenly believes that his classmates are unusually hostile. In fact, Abdul is the most quarrelsome and aggressive child in the school. According to psychoanalytic theory, Abdul's belief that his classmates are hostile is a</p>`,
    choices: [
      "projection.",
      "denial.",
      "regression.",
      "reaction formation."
    ],
    correctAnswer: 0,
    hint: "This defense mechanism involves attributing your own traits to others.",
    explanation: "Projection is when someone attributes their own undesirable thoughts or behaviors to others."
  },
  {
    question: `<p>Karen Horney, a prominent neo-Freudian, disputed Freud's assumption that __ have weak superegos.</p>`,
    choices: [
      "men.",
      "infants.",
      "adolescents.",
      "women."
    ],
    correctAnswer: 3,
    hint: "This theorist challenged Freud’s views on gender.",
    explanation: "Karen Horney rejected Freud's claim that women had weaker superegos, arguing instead for a more sociocultural understanding."
  },
  {
    question: `<p>Which neo-Freudian theorist emphasized that personality development is strongly influenced by feelings of inferiority?</p>`,
    choices: [
      "Gordon Allport",
      "Karen Horney",
      "Alfred Adler",
      "Carl Jung"
    ],
    correctAnswer: 2,
    hint: "This theorist is known for introducing the concept of the inferiority complex.",
    explanation: "Alfred Adler believed that a sense of inferiority motivates many of our actions and personality traits."
  },
  {
    question: `<p>Projective tests are most closely associated with the ________ perspective.</p>`,
    choices: [
      "trait",
      "psychoanalytic",
      "humanistic",
      "social-cognitive"
    ],
    correctAnswer: 1,
    hint: "This perspective focuses on unconscious motives and conflicts.",
    explanation: "Projective tests aim to uncover unconscious thoughts and feelings, aligning with the psychoanalytic approach."
  },
  {
    question: `<p>Mr. Morales was asked by his psychotherapist to look at some ambiguous pictures and make up a story about each. Mr. Morales was most likely taking the</p>`,
    choices: [
      "MMPI.",
      "Rorschach test.",
      "TAT.",
      "Myers-Briggs Type Indicator."
    ],
    correctAnswer: 2,
    hint: "This projective test uses storytelling to reveal inner motives.",
    explanation: "The Thematic Apperception Test (TAT) asks individuals to tell stories about ambiguous scenes to explore their inner world."
  },
  {
    question: `<p>Rona was asked by her psychotherapist to describe what she saw in 10 ambiguous inkblots. Rona was most likely responding to a(n) ________ test.</p>`,
    choices: [
      "projective",
      "aptitude",
      "multiphasic personality",
      "Thematic Apperception"
    ],
    correctAnswer: 0,
    hint: "This type of test reveals unconscious feelings through interpretation of vague stimuli.",
    explanation: "Projective tests present ambiguous stimuli to allow unconscious thoughts and feelings to emerge in the person's responses."
  },
  {
    question: `<p>The famous test introduced by Hermann Rorschach asks test-takers to respond to</p>`,
    choices: [
      "ambiguous stories.",
      "incomplete sentences.",
      "meaningless inkblots.",
      "frightening pictures."
    ],
    correctAnswer: 2,
    hint: "This test uses images with no defined meaning to uncover thought patterns.",
    explanation: "The Rorschach inkblot test uses ambiguous inkblots to assess emotional functioning and detect thought disorders."
  },
{
    question: `<p>During her first open mic night at a local coffee shop, Leila's voice cracked while singing. She was convinced the entire audience noticed and judged her, even though most people didn't react at all. Her response best illustrates</p>`,
    choices: [
      "self-serving bias.",
      "the spotlight effect.",
      "the self-reference phenomenon.",
      "reciprocal determinism."
    ],
    correctAnswer: 1,
    hint: "This effect involves assuming we are the center of others' attention far more than we actually are.",
    explanation: "The spotlight effect describes the tendency to believe others are noticing and evaluating us more than they actually are."
  },
{
    question: `<p>Freud's theory of personality has been criticized because it</p>`,
    choices: [
      "overestimates the importance of biological contributions to personality development.",
      "offers few testable hypotheses that allow one to determine its validity.",
      "is overly reliant upon observations derived from Freud's use of surveys and questionnaires.",
      "relies on overly simplistic explanations of behaviors and conditioning."
    ],
    correctAnswer: 1,
    hint: "Scientific theories require clearly testable ideas.",
    explanation: "Freud's theory has been criticized for lacking falsifiability and empirical testability."
  },
  {
    question: `<p>Which perspective on personality emphasizes the importance of our capacity for healthy growth and self-realization?</p>`,
    choices: [
      "humanistic",
      "trait",
      "psychoanalytic",
      "terror-management"
    ],
    correctAnswer: 0,
    hint: "This approach focuses on personal potential and self-concept.",
    explanation: "The humanistic perspective emphasizes self-actualization and positive personal development."
  },
  {
    question: `<p>According to Maslow, the top-level needs that arise after all other needs have been met include the needs for</p>`,
    choices: [
      "self-actualization and self-transcendence.",
      "love and social acceptance.",
      "safety and self-awareness.",
      "self-efficacy and narcissism."
    ],
    correctAnswer: 0,
    hint: "These are beyond basic and psychological needs, aiming for fulfillment and purpose.",
    explanation: "Maslow's hierarchy places self-actualization and self-transcendence at the top of human motivation."
  },
  {
    question: `<p>According to Carl Rogers, someone trying to recover from trauma and live authentically should</p>`,
    choices: [
      "receive unconditional positive regard.",
      "have a strong ego.",
      "challenge your feelings of inferiority.",
      "perceive an internal locus of control."
    ],
    correctAnswer: 0,
    hint: "This refers to acceptance regardless of flaws or behavior.",
    explanation: "Rogers emphasized unconditional positive regard as key to achieving one's full potential."
  },
  {
    question: `<p>Maya has frequently been rebellious, inconsiderate, and self-centered, yet the pastor of her local church has always accepted and respected her. The pastor's attitude toward Maya is most explicitly recommended by</p>`,
    choices: [
      "Carl Rogers.",
      "Albert Bandura.",
      "Sigmund Freud.",
      "Abraham Maslow."
    ],
    correctAnswer: 0,
    hint: "This theorist believed in the power of empathy and unconditional support.",
    explanation: "Carl Rogers believed people grow best in an environment of acceptance and understanding."
  },
  {
    question: `<p>According to Carl Rogers, people nurture our growth by being genuine, accepting, and</p>`,
    choices: [
      "empathic.",
      "extraverted.",
      "sublimated.",
      "conscientious."
    ],
    correctAnswer: 0,
    hint: "This trait allows someone to feel truly understood.",
    explanation: "Empathy allows one to share and understand another’s feelings, promoting personal growth."
  },
  {
    question: `<p>An interest in describing and classifying the many ways in which individuals may differ from one another is most characteristic of the ________ perspective.</p>`,
    choices: [
      "trait",
      "humanistic",
      "psychoanalytic",
      "positive psychology"
    ],
    correctAnswer: 0,
    hint: "This perspective focuses on identifying stable patterns of behavior.",
    explanation: "The trait perspective aims to classify individual differences using measurable personality characteristics."
  },
  {
    question: `<p>A person who is careless and disorganized most clearly ranks low on the Big Five trait dimension of</p>`,
    choices: [
      "extraversion.",
      "openness.",
      "emotional stability.",
      "conscientiousness."
    ],
    correctAnswer: 3,
    hint: "This trait involves planning, discipline, and reliability.",
    explanation: "Conscientiousness reflects how organized and responsible someone is."
  },
  {
    question: `<p>A person who is helpful and trusting most clearly ranks high on the Big Five trait dimension known as</p>`,
    choices: [
      "agreeableness.",
      "extraversion.",
      "conscientiousness.",
      "openness."
    ],
    correctAnswer: 0,
    hint: "This trait involves kindness, cooperation, and trust.",
    explanation: "Agreeableness refers to being compassionate and cooperative toward others."
  },
  {
    question: `<p>Being sociable and fun-loving is most closely related to the Big Five trait dimension of</p>`,
    choices: [
      "agreeableness.",
      "extraversion.",
      "neuroticism.",
      "openness."
    ],
    correctAnswer: 1,
    hint: "This trait is about energy, sociability, and positive emotions.",
    explanation: "Extraversion is associated with outgoingness and seeking social interaction."
  },
  {
    question: `<p>Which instrument has been used for career counseling and work-team development to help identify individuals' personality types?</p>`,
    choices: [
      "the MMPI",
      "the Rorschach",
      "the hierarchy of needs",
      "the TAT"
    ],
    correctAnswer: 0,
    hint: "This test measures a wide range of psychological traits.",
    explanation: "The Minnesota Multiphasic Personality Inventory (MMPI) is used to assess personality and diagnose disorders."
  },
  {
    question: `<p>The social-cognitive perspective of personality emphasizes the interactive influences of our traits and our</p>`,
    choices: [
      "environment.",
      "fixations.",
      "genes.",
      "temperaments."
    ],
    correctAnswer: 0,
    hint: "This theory emphasizes learning and context.",
    explanation: "The social-cognitive perspective focuses on how personality develops through interactions between individual traits and environmental situations."
  },
  {
    question: `<p>Because DeShawn is often criticized by his parents, he assumes coworkers are out to get him and acts cold and defensive at meetings, which causes them to exclude him from team discussions. This cycle illustrates what is meant by</p>`,
    choices: [
      "reciprocal determinism.",
      "reaction formation.",
      "the spotlight effect.",
      "an external locus of control."
    ],
    correctAnswer: 0,
    hint: "This concept explains how behavior, cognition, and environment influence each other.",
    explanation: "Reciprocal determinism refers to the dynamic interaction of a person's behavior, thoughts, and environment."
  },
  {
    question: `<p>Because Coach Rivera trusts his athletes on the soccer team, he treats them very kindly. His kindness leads them to work diligently on his behalf, which in turn increases his confidence in their ability to lead themselves. This pattern illustrates what is meant by</p>`,
    choices: [
      "reaction formation.",
      "reciprocal determinism.",
      "external locus of control.",
      "displacement."
    ],
    correctAnswer: 1,
    hint: "This theory describes mutual feedback loops between actions and expectations.",
    explanation: "Reciprocal determinism explains how our behaviors shape, and are shaped by, our environment and beliefs."
  },
  {
    question: `<p>The behavior patterns that people learn as a result of their sense of personal control or personal helplessness has been most strongly emphasized by the</p>`,
    choices: [
      "trait perspective.",
      "humanistic perspective.",
      "social-cognitive perspective.",
      "psychoanalytic perspective."
    ],
    correctAnswer: 2,
    hint: "This view highlights how environment and perceived control affect behavior.",
    explanation: "The social-cognitive perspective explores how beliefs about control influence personality development and behavior."
  },
     {
    question: `<p>Which theory would be most helpful for explaining why people are motivated to watch horror movies?</p>`,
    choices: [
      "drive-reduction theory",
      "homeostasis",
      "hierarchy of needs theory",
      "arousal theory"
    ],
    correctAnswer: 3,
    hint: "This theory explains behavior that seeks optimal excitement or stimulation.",
    explanation: "Arousal theory suggests that people are motivated to maintain an optimal level of excitement, explaining thrill-seeking behaviors like watching horror movies."
  },
  {
    question: `<p>For a thirsty person, drinking water serves to reduce</p>`,
    choices: [
      "an instinct.",
      "a drive.",
      "homeostasis.",
      "the set point."
    ],
    correctAnswer: 1,
    hint: "This internal state motivates actions that satisfy a biological need.",
    explanation: "Drinking reduces a drive — an aroused tension state triggered by a physiological need."
  },
  {
    question: `<p>The arousal theory of motivation would be most useful for understanding the aversive effects of</p>`,
    choices: [
      "refractory periods.",
      "boredom.",
      "anorexia nervosa.",
      "set points."
    ],
    correctAnswer: 1,
    hint: "This state results from too little stimulation.",
    explanation: "According to arousal theory, boredom arises when we are under-stimulated and seek activities to increase arousal."
  },
  {
    question: `<p>The recipes commonly used in countries with hot climates are more likely to include ________ than those in countries with colder climates.</p>`,
    choices: [
      "spices",
      "carbohydrates",
      "fats",
      "proteins"
    ],
    correctAnswer: 0,
    hint: "These ingredients help reduce harmful microbes in warm environments.",
    explanation: "Spices have antimicrobial properties, making them more common in hotter regions to help preserve food."
  },
  {
    question: `<p>It is characteristic of bears to hibernate. This behavior is an example of</p>`,
    choices: [
      "an instinct.",
      "a drive.",
      "an incentive.",
      "homeostasis."
    ],
    correctAnswer: 0,
    hint: "This is a fixed pattern of behavior common across a species.",
    explanation: "Instincts are innate, unlearned behaviors that are universal within a species, like hibernation in bears."
  },
  {
    question: `<p>The role of learning in motivation is most obvious from the influence of</p>`,
    choices: [
      "incentives.",
      "instincts.",
      "arousal.",
      "set points."
    ],
    correctAnswer: 0,
    hint: "These are external cues that pull us toward specific actions.",
    explanation: "Incentives are learned environmental stimuli that motivate behavior, showing the role of experience in motivation."
  },
  {
    question: `<p>Which of the following events would most likely cause an animal to overheat and become obese?</p>`,
    choices: [
      "stimulation of its ventromedial hypothalamus",
      "destruction of its ventromedial hypothalamus",
      "destruction of its lateral hypothalamus",
      "daily injections of glucose"
    ],
    correctAnswer: 1,
    hint: "This part of the brain signals satiety — damage prevents the animal from knowing it's full.",
    explanation: "Destruction of the ventromedial hypothalamus eliminates the 'stop eating' signal, leading to overeating and obesity."
  },
  {
    question: `<p>Obestatin is a hunger-suppressing hormone secreted by</p>`,
    choices: [
      "the stomach.",
      "fat cells.",
      "the lateral hypothalamus.",
      "the reticular formation."
    ],
    correctAnswer: 0,
    hint: "This organ also produces ghrelin, a hunger-arousing hormone.",
    explanation: "The stomach secretes obestatin to signal fullness, helping to regulate appetite."
  },
  {
    question: `<p>Positive and negative environmental stimuli that motivate behavior are called</p>`,
    choices: [
      "incentives.",
      "needs.",
      "drives.",
      "instincts."
    ],
    correctAnswer: 0,
    hint: "These external forces pull us toward or away from certain actions.",
    explanation: "Incentives are external cues that influence motivated behavior by attracting or repelling us."
  },
{
    question: `<p>Jordan, a competitive ballet dancer, has dramatically restricted her eating and doubled her training hours, dropping to a dangerously low weight in the past six months. She is determined not to gain weight and ignores her coach’s advice to eat more. Jordan suffers from</p>`,
    choices: [
      "bulimia nervosa.",
      "hyper-metabolism.",
      "anorexia nervosa.",
      "obesity."
    ],
    correctAnswer: 2,
    hint: "This condition is marked by extreme weight loss and fear of gaining weight.",
    explanation: "Anorexia nervosa involves self-starvation and an intense fear of gaining weight, even when underweight."
  },
  {
    question: `<p>Volunteers in a psychological study on extreme fasting were placed on a monitored, ultra-low-calorie diet. These individuals tend to</p>`,
    choices: [
      "dream about objects that symbolize food (latent content).",
      "stop consciously experiencing thoughts about hunger.",
      "spend a great deal of time daydreaming about food.",
      "lose half their original body weight."
    ],
    correctAnswer: 2,
    hint: "Food restriction often results in intense mental preoccupation with eating.",
    explanation: "Participants focused heavily on food, illustrating the psychological impact of caloric deprivation."
  },
  {
    question: `<p>Lena is a professional skateboarder who seeks out the tallest ramps to attempt risky stunts. The more intense the trick, the more exhilarated she feels. Which theory best explains Lena's motivation to skateboard?</p>`,
    choices: [
      "drive-reduction theory",
      "instinct theory",
      "hierarchy of needs theory",
      "optimum arousal theory"
    ],
    correctAnswer: 3,
    hint: "This theory suggests people are motivated to maintain a preferred level of excitement.",
    explanation: "Optimum arousal theory explains thrill-seeking behavior as a desire to maintain or increase arousal levels."
  },
  {
    question: `<p>After being mugged late at night in a parking garage, Tyler developed anxiety about his safety. Tyler began carrying pepper spray and avoiding walking alone after dark. Abraham Maslow would suggest that Tyler is trying to satisfy his</p>`,
    choices: [
      "esteem needs.",
      "safety needs.",
      "self-actualization needs.",
      "physiological needs."
    ],
    correctAnswer: 1,
    hint: "This level in Maslow’s hierarchy is concerned with protection and security.",
    explanation: "Tyler’s behavior reflects a need to restore personal safety after a threatening experience."
  },
  {
    question: `<p>“Fat is stored energy to carry us through periods of famine.” Which of the following psychological perspectives is most likely to emphasize this argument?</p>`,
    choices: [
      "social-cultural",
      "behavioral",
      "biological",
      "evolutionary"
    ],
    correctAnswer: 3,
    hint: "This perspective focuses on inherited traits that helped our ancestors survive.",
    explanation: "The evolutionary perspective explains traits like fat storage as adaptive behaviors shaped by natural selection."
  },
  {
    question: `<p>An explanation of motivation in terms of homeostasis is best illustrated by the concept of</p>`,
    choices: [
      "set point.",
      "the hierarchy of needs.",
      "instinct.",
      "incentive."
    ],
    correctAnswer: 0,
    hint: "This term refers to the body's natural weight regulation mechanism.",
    explanation: "The set point theory explains how homeostasis regulates body weight through hunger and metabolism."
  },
  {
    question: `<p>Which of the following is most clearly NOT an example of an incentive?</p>`,
    choices: [
      "a low blood glucose level",
      "social disapproval",
      "a romantic movie",
      "a day of vacation"
    ],
    correctAnswer: 0,
    hint: "This example describes an internal physical state, not an external motivator.",
    explanation: "A low glucose level is a biological need, not an incentive. Incentives are external stimuli that influence behavior."
  },
  {
    question: `<p>When people with severe obesity undergo bypass surgery that seals off part of the stomach, the remaining stomach then produces much less</p>`,
    choices: [
      "glucose.",
      "ghrelin.",
      "orexin.",
      "PYY."
    ],
    correctAnswer: 1,
    hint: "This hormone is known to stimulate hunger and appetite.",
    explanation: "Ghrelin is secreted by the stomach and promotes hunger; bypass surgery reduces its production."
  },
  {
    question: `<p>When we are too hot, we perspire in order to lower our body temperature and thereby</p>`,
    choices: [
      "maintain homeostasis.",
      "preserve body warmth.",
      "lower the set point.",
      "regain incentives."
    ],
    correctAnswer: 0,
    hint: "This term describes the body's ability to maintain internal stability.",
    explanation: "Homeostasis is the process of maintaining a balanced internal environment, such as temperature regulation."
  },
  {
    question: `<p>Leptin, a hunger-dampening protein, is secreted by</p>`,
    choices: [
      "the stomach.",
      "fat cells.",
      "endocrine glands.",
      "the hypothalamus."
    ],
    correctAnswer: 1,
    hint: "This hormone is released from body tissue that stores energy.",
    explanation: "Leptin is secreted by fat cells and signals the brain to suppress appetite."
  },
  {
    question: `<p>The specific body weight maintained automatically by most adults over long periods of time is known as the</p>`,
    choices: [
      "basal metabolic rate.",
      "set point.",
      "homeostatic weight.",
      "refractory period."
    ],
    correctAnswer: 1,
    hint: "This term describes the body's tendency to stay at a particular weight level.",
    explanation: "The set point is the weight range that the body naturally maintains through regulation of hunger and metabolism."
  },
  {
    question: `<p>Motivation is defined by psychologists as</p>`,
    choices: [
      "a need or desire that energizes and directs behavior toward a goal.",
      "an impulse to accomplish something of significance.",
      "rigidly patterned behavior characteristic of all people.",
      "the cause of behavior."
    ],
    correctAnswer: 0,
    hint: "This definition includes both the drive and direction of behavior.",
    explanation: "Motivation involves an internal state that activates and guides behavior toward achieving a goal."
  },
  {
    question: `<p>The body's tendency to maintain a constant internal state is known as</p>`,
    choices: [
      "homeostasis.",
      "instinct.",
      "refractory period.",
      "metabolism."
    ],
    correctAnswer: 0,
    hint: "This is the foundation of many biological regulation theories.",
    explanation: "Homeostasis refers to the process through which the body maintains internal balance, such as temperature or hunger levels."
  },
  {
    question: `<p>Some researchers prefer the term settling point to set point because the typical body weight of an adult is influenced by</p>`,
    choices: [
      "environmental and biological factors.",
      "several appetite hormones.",
      "basal metabolic rate.",
      "the brainstem and the cerebral cortex."
    ],
    correctAnswer: 0,
    hint: "This explanation includes both nature and nurture.",
    explanation: "Settling point emphasizes how behavior, environment, and biology interact in determining body weight."
  },
{
    question: `<p>According to Maslow, our need for</p>`,
    choices: [
      "adequate clothing must be met before we are preoccupied with satisfying our need for self-esteem.",
      "religious fulfillment must be met before we are preoccupied with satisfying our need for adequate housing.",
      "love must be met before we are preoccupied with satisfying our need for food.",
      "self-actualization must be met before we are preoccupied with satisfying our need for friendship."
    ],
    correctAnswer: 0,
    hint: "This reflects Maslow's hierarchy from basic physical needs to psychological growth.",
    explanation: "According to Maslow, basic physiological and safety needs, like clothing, must be met before higher-order needs like self-esteem."
  },
  {
    question: `<p>Which theory would be most likely to predict that rats are motivated to explore precisely those areas of an experimental maze where they receive mild electrical shocks?</p>`,
    choices: [
      "instinct theory",
      "two-factor theory",
      "hierarchy of needs theory",
      "arousal theory"
    ],
    correctAnswer: 3,
    hint: "This theory explains why individuals seek stimulation—even unpleasant forms.",
    explanation: "Arousal theory predicts that behavior may be driven by a desire for optimal levels of excitement or stimulation."
  },
  {
    question: `<p>Lack of body fluids is to thirst as ________ is to ________.</p>`,
    choices: [
      "need; drive",
      "drive; incentive",
      "incentive; instinct",
      "motivation; emotion"
    ],
    correctAnswer: 0,
    hint: "The first is a biological requirement, the second is a motivational response.",
    explanation: "A physiological need like lack of fluids leads to a psychological drive like thirst."
  },
  {
    question: `<p>Like evolutionary psychology, instinct theory most clearly assumed that behavior is influenced by</p>`,
    choices: [
      "genetic predispositions.",
      "homeostasis.",
      "hierarchy of needs.",
      "incentives."
    ],
    correctAnswer: 0,
    hint: "This approach attributes behavior to inherited traits.",
    explanation: "Instinct theory, like evolutionary psychology, explains behavior through biologically inherited tendencies."
  },
  {
    question: `<p>A complex, unlearned, and fixed pattern of behavior common to all members of a species is called a(n)</p>`,
    choices: [
      "incentive.",
      "need.",
      "instinct.",
      "drive."
    ],
    correctAnswer: 2,
    hint: "This is a built-in behavioral program shared across a species.",
    explanation: "Instincts are innate behaviors that do not need to be learned and are exhibited by all members of a species."
  },
  {
    question: `<p>Dr. Milosz electrically stimulates the lateral hypothalamus of a well-fed laboratory rat. This procedure is likely to</p>`,
    choices: [
      "cause the rat to begin eating.",
      "facilitate conversion of the rat's blood glucose to fat.",
      "permanently lower the rat's set point.",
      "decrease the rat's basal metabolic rate."
    ],
    correctAnswer: 0,
    hint: "This brain region is known to trigger the desire to eat.",
    explanation: "Stimulation of the lateral hypothalamus increases hunger and prompts eating, even in well-fed animals."
  },
  {
    question: `<p>The most basic or lowest-level need in Maslow's hierarchy of human motives includes the need for</p>`,
    choices: [
      "achievement.",
      "food and drink.",
      "self-esteem.",
      "love and friendship."
    ],
    correctAnswer: 1,
    hint: "These needs must be met before any psychological or self-fulfillment goals.",
    explanation: "Physiological needs like food and drink form the foundation of Maslow’s hierarchy."
  },
  {
    question: `<p>Which of the following is clearly NOT an example of an incentive?</p>`,
    choices: [
      "$1000",
      "dehydration",
      "smell of popcorn",
      "threat of punishment"
    ],
    correctAnswer: 1,
    hint: "This is a biological state, not an external cue.",
    explanation: "Dehydration is a physiological need, not an incentive. Incentives are external stimuli that motivate behavior."
  },
  {
    question: `<p>A need refers to</p>`,
    choices: [
      "a physiological state that usually triggers motivational arousal.",
      "a desire to perform a behavior as a result of rewards or threats of punishment.",
      "an aroused or activated state that is often triggered by a psychological need.",
      "a rigidly patterned behavioral urge characteristic of all people."
    ],
    correctAnswer: 0,
    hint: "This state comes before a drive in motivational processes.",
    explanation: "A need is a biological requirement, such as hunger, which can lead to a drive to reduce the discomfort."
  },
  {
    question: `<p>A drive refers to</p>`,
    choices: [
      "an aroused, motivated state that is often triggered by a physiological need.",
      "an unconscious, repressed desire for pleasure.",
      "a rigidly patterned and unlearned behavior characteristic of a species.",
      "the body's resting rate of energy expenditure."
    ],
    correctAnswer: 0,
    hint: "This follows from a biological imbalance and prompts action.",
    explanation: "A drive is the psychological response to a physiological need, such as thirst or hunger."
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