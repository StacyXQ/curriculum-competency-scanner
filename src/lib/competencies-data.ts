export interface Competency {
  id: string;
  name: string;
  shortDescription: string;
  definition: string;
  domain: string;
}

/**
 * Full XQ Competency Framework — 37 competencies across 6 domains.
 * Source: XQ Reframe / Learning Commons Knowledge Graph
 */
export const XQ_COMPETENCIES: Competency[] = [
  // Foundational Knowledge: Arts & Culture
  { id: "FK.AC.1", name: "Artistic Expression", shortDescription: "Express myself artistically", definition: "Students explore, create, and appreciate art as a powerful tool for personal and community expression and connection. They develop their own artistic abilities, analyze how art reflects lived experiences, and collaborate to support and produce works that drive social change.", domain: "Foundational Knowledge" },
  { id: "FK.AC.2", name: "Art Analysis", shortDescription: "Appreciate art and art history", definition: "Students recognize the deep connections between art, history, and society. By analyzing artistic movements, techniques, and trends through multiple lenses—cultural, political, mathematical, scientific, and social—students uncover how art shapes and reflects communities.", domain: "Foundational Knowledge" },

  // Foundational Knowledge: Social Studies
  { id: "FK.SS.1", name: "Governments", shortDescription: "Understand governments", definition: "Students explore why governments came to exist, how they function, how individual rights are defined, and how policies shape societies. They understand the historic, philosophical and legal precedents of different government institutions, analyze diverse perspectives, evaluate policy impacts, and advocate for equitable change.", domain: "Foundational Knowledge" },
  { id: "FK.SS.2", name: "Politics", shortDescription: "Understand political and social power", definition: "Students learn to understand and navigate governmental structures, social structures, and economic systems. They analyze power dynamics, differences and similarities among groups, and strategies that drive meaningful change.", domain: "Foundational Knowledge" },
  { id: "FK.SS.3", name: "Economics", shortDescription: "Understand economic forces", definition: "Students gain a deep understanding of how economic forces, resource access, and competition shape the world. They explore how individual choices, institutions, and policies impact individual behaviors that, in turn, influence markets, societies, and the environment.", domain: "Foundational Knowledge" },
  { id: "FK.SS.4", name: "Cultures", shortDescription: "Understand different cultures", definition: "Students explore the world's cultures, learning about different cultures' historical and global connections. They apply formal methods of inquiry to analyze both the historical origins and present-day function of cultures.", domain: "Foundational Knowledge" },

  // Fundamental Literacies: Ideas & Discourse
  { id: "FL.ID.1", name: "Making Meaning", shortDescription: "Interpret information from many sources", definition: "In order to make meaning, students gather and synthesize information from multiple sources and disciplines, sorting and focusing on relevant content. They assess information generated in response to their own probing questions, and refine their questions accordingly.", domain: "Fundamental Literacies" },
  { id: "FL.ID.2", name: "Persuasive Communication", shortDescription: "Inform and persuade others", definition: "Persuasive communication is the strategic blend of logic, credibility, and emotion. More than choosing the right words, it involves connecting deeply with your audience to turn information into influence and ideas into action.", domain: "Fundamental Literacies" },
  { id: "FL.ID.3", name: "Critical Dialogue", shortDescription: "Make and support arguments", definition: "Learners question their own and others' reasoning with curiosity and kindness to explore different perspectives. They concisely explain their thought processes and respond to clarifying questions to deepen understanding. Using evidence and reasoning, learners design and justify claims.", domain: "Fundamental Literacies" },

  // Fundamental Literacies: Math, Science & Technology
  { id: "FL.MST.1", name: "Computational Thinking", shortDescription: "Use math to solve problems", definition: "Students think critically and solve problems creatively by understanding and leveraging computational tools. They express quantities in multiple ways, break down complex problems into simpler forms, analyze patterns for shortcuts and precision, and verify their results with different methods.", domain: "Fundamental Literacies" },
  { id: "FL.MST.2", name: "Mathematical Modeling", shortDescription: "Use math to make predictions", definition: "Students understand, develop, and refine models that represent real-world situations. They identify key quantities, define variables, and parse the relationships among them, assessing the models' accuracy and reliability.", domain: "Fundamental Literacies" },
  { id: "FL.MST.3", name: "Interpreting Data", shortDescription: "Use data to explain relationships", definition: "Students analyze, interpret, apply, and communicate data effectively while recognizing and addressing data limitations. They leverage various data tools and techniques to uncover patterns, make predictions, and support scientific claims.", domain: "Fundamental Literacies" },
  { id: "FL.MST.4", name: "Scientific Investigation", shortDescription: "Explore questions using scientific concepts", definition: "Students master the scientific method, from identifying key variables and testing hypotheses to collecting and analyzing high-quality data. They evaluate relationships between variables, distinguishing correlation from causation, and use this knowledge to model complex systems.", domain: "Fundamental Literacies" },

  // Generative Citizenship: Interpersonal Skills
  { id: "GC.IS.1", name: "Healthy Relationships", shortDescription: "Build and maintain healthy relationships", definition: "Students balance their own needs and boundaries with those of others, making thoughtful choices to nurture and sustain relationships. By continually refining their communication and social skills, students build strong, positive connections.", domain: "Generative Citizenship" },
  { id: "GC.IS.2", name: "Negotiating Conflict", shortDescription: "Negotiate solutions to conflict", definition: "Students learn to transform disagreements into opportunities for growth by mastering effective conflict negotiation. Students identify core issues and listen actively to all perspectives. They share their viewpoints respectfully, and work toward collaboration and compromise.", domain: "Generative Citizenship" },
  { id: "GC.IS.3", name: "Building Empathy", shortDescription: "Cultivate my understanding of others", definition: "Students actively consider and question their own assumptions, showing care for others' emotions and perspectives, and building meaningful connections across different identities.", domain: "Generative Citizenship" },
  { id: "GC.IS.4", name: "Productive Collaboration", shortDescription: "Work productively with a group", definition: "Productive collaborators set shared goals, communicate well, and ensure everyone knows their responsibilities. Trust is key. Team members should respect others' viewpoints and feel comfortable sharing ideas.", domain: "Generative Citizenship" },

  // Generative Citizenship: Social Awareness
  { id: "GC.SA.1", name: "Diverse Perspectives", shortDescription: "Recognize the value of differences", definition: "Collaborating with individuals from different backgrounds enriches the learning experience, strengthens students' ability to tackle complex challenges, and leads to better outcomes. By seeking out people with varied viewpoints and critically challenging their own biases, students become more inclusive thinkers.", domain: "Generative Citizenship" },
  { id: "GC.SA.2", name: "Navigating Power", shortDescription: "Read and manage social dynamics", definition: "Learners are able to identify those who hold power in social, political, cultural, and economic contexts, and can explain how that power impacts individual experiences and institutional relationships.", domain: "Generative Citizenship" },

  // Generative Citizenship: Social Agency
  { id: "GC.SAg.1", name: "Community Advocacy", shortDescription: "Advocate for myself and others", definition: "Students understand power dynamics and choose effective ways to advocate for change. Students also learn to communicate their ideas clearly across mediums, refining their message to better expose unfair practices and beliefs.", domain: "Generative Citizenship" },
  { id: "GC.SAg.2", name: "Community Mobilization", shortDescription: "Inspire and organize others", definition: "Students can create meaningful improvements in their communities, pursuing efforts that are both effective and inclusive. They explore the skills and mindsets necessary to develop, evaluate, and refine their advocacy efforts.", domain: "Generative Citizenship" },

  // Learning to Learn: Self-Awareness
  { id: "LL.SAw.1", name: "Wellness", shortDescription: "Understand my physical and emotional health", definition: "Students can understand and manage their emotions, thoughts, and physical reactions, helping them navigate challenges and grow from new experiences.", domain: "Learning to Learn" },
  { id: "LL.SAw.2", name: "Managing Conflict", shortDescription: "Cope constructively with conflict", definition: "Students manage conflicts by thoughtfully addressing tension and constructively navigating differences. They become aware of their own and others' physical, mental, and emotional reactions during a conflict.", domain: "Learning to Learn" },
  { id: "LL.SAw.3", name: "Understanding Self", shortDescription: "Know my strengths and areas for growth", definition: "Students reflect on their strengths and difficulties, using this awareness to confidently learn new material, navigate new tasks, and overcome obstacles.", domain: "Learning to Learn" },

  // Learning to Learn: Self-Direction
  { id: "LL.SD.1", name: "Self-Motivation", shortDescription: "Nurture a sense of purpose", definition: "Students take control of their learning by creating conditions that boost their engagement and success. By aligning their work with personal interests and goals, they make learning relevant and meaningful.", domain: "Learning to Learn" },
  { id: "LL.SD.2", name: "Wayfinding", shortDescription: "Navigate my learning path", definition: "Wayfinders are self-reliant, resilient, and can adapt to life's ups and downs. They know how to set personal goals, identify key resources, make decisions based on real-time feedback, and uncover hidden opportunities.", domain: "Learning to Learn" },
  { id: "LL.SD.3", name: "Self-Advocacy", shortDescription: "Seek out the support I need", definition: "Students identify and connect with key allies who can support their success. By learning to communicate persuasively and seek mentorship, students build a strong network around their personal and professional goals.", domain: "Learning to Learn" },

  // Learning to Learn: Self-Management
  { id: "LL.SM.1", name: "Receiving Feedback", shortDescription: "Seek and act on feedback from others", definition: "Whether it's for assignments, work, or relationships, feedback is crucial for learning and growth. To benefit from feedback, we need to listen, reflect, and take action.", domain: "Learning to Learn" },
  { id: "LL.SM.2", name: "Pursuing Goals", shortDescription: "Set goals and work to achieve them", definition: "Students effectively manage resources, create actionable plans, and adapt their strategies when faced with challenges. They take ownership of their goals, ensuring they are well-prepared for postsecondary life.", domain: "Learning to Learn" },
  { id: "LL.SM.3", name: "Self-Regulation", shortDescription: "Manage emotions and behavior", definition: "Students effectively manage their emotions and reactions in challenging situations. Through self-monitoring, they apply mindful strategies to stay focused and process their emotions.", domain: "Learning to Learn" },

  // Original Thinking: Creativity
  { id: "OT.Creat.1", name: "Creative Process", shortDescription: "Seek and develop new concepts", definition: "An effective creative process begins with seeking answers and identifying complex new questions. It requires identifying, considering, and generating new ideas or combining existing ones to create something novel.", domain: "Original Thinking" },
  { id: "OT.Creat.2", name: "Sharing Ideas", shortDescription: "Put forward new concepts", definition: "Intentionally seeking and embracing feedback with curiosity and sensitivity is vital to effective idea sharing. Actively engaging diverse groups, processing their input with an open mind, and thoughtfully considering the broader implications of ideas.", domain: "Original Thinking" },

  // Original Thinking: Critical Thinking
  { id: "OT.Crit.1", name: "Interpreting Information", shortDescription: "Understand and assess evidence", definition: "Today, access to information is almost unlimited. But that information only becomes useful when it is analyzed, evaluated, and related to what you already know. Effective information interpretation reveals what's true and relevant.", domain: "Original Thinking" },
  { id: "OT.Crit.2", name: "Logical Thinking", shortDescription: "Analyze assumptions and reasoning", definition: "Logical thinkers critically analyze assumptions, recognize patterns, and use reason to make effective decisions. They identify and evaluate what beliefs or biases may be informing an idea and support their reasoning with evidence.", domain: "Original Thinking" },
  { id: "OT.Crit.3", name: "Synthesis", shortDescription: "See and make connections", definition: "Think of synthesis as the art of weaving together strands of information to form a rich tapestry of understanding. It's not just about gathering facts; it's about using varied information threads to create a vibrant, more colorful expression.", domain: "Original Thinking" },

  // Original Thinking: Problem Solving
  { id: "OT.PS.1", name: "Problem Seeking", shortDescription: "Identify and define a problem", definition: "Effective problem seeking begins with the ability to diagnose a problem and to differentiate between symptoms and root causes. The opinions and perspectives of anyone impacted by the problem are a primary consideration.", domain: "Original Thinking" },
  { id: "OT.PS.2", name: "Problem Solving", shortDescription: "Generate creative solutions", definition: "Problem solving is the ability to identify, analyze, and overcome obstacles. Critical thinking, creativity, and knowing how to put a solution into practice are all key aspects of problem solving.", domain: "Original Thinking" },
];

/** Group competencies by domain */
export const XQ_DOMAINS = [
  "Foundational Knowledge",
  "Fundamental Literacies",
  "Generative Citizenship",
  "Learning to Learn",
  "Original Thinking",
] as const;

export function getCompetenciesByDomain(domain: string): Competency[] {
  return XQ_COMPETENCIES.filter((c) => c.domain === domain);
}

export function getCompetencyById(id: string): Competency | undefined {
  return XQ_COMPETENCIES.find((c) => c.id === id);
}

/** Find a competency by name (case-insensitive) or ID. */
export function findCompetency(nameOrId: string): Competency | undefined {
  return XQ_COMPETENCIES.find(
    (c) => c.id === nameOrId || c.name.toLowerCase() === nameOrId.toLowerCase()
  );
}
