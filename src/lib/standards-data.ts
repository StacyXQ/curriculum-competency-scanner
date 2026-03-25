export interface StandardOption {
  code: string;
  statement: string;
  domain: string;
}

export interface FrameworkGroup {
  label: string;
  standards: StandardOption[];
}

export const FRAMEWORKS: Record<string, FrameworkGroup[]> = {
  "Common Core ELA": [
    {
      label: "Reading: Literature",
      standards: [
        { code: "RL.9-10.1", statement: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly as well as inferences drawn from the text.", domain: "Reading: Literature" },
        { code: "RL.9-10.2", statement: "Determine a theme or central idea of a text and analyze in detail its development over the course of the text, including how it emerges and is shaped and refined by specific details; provide an objective summary of the text.", domain: "Reading: Literature" },
        { code: "RL.9-10.4", statement: "Determine the meaning of words and phrases as they are used in the text, including figurative and connotative meanings; analyze the cumulative impact of specific word choices on meaning and tone.", domain: "Reading: Literature" },
        { code: "RL.11-12.1", statement: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly as well as inferences drawn from the text, including determining where the text leaves matters uncertain.", domain: "Reading: Literature" },
        { code: "RL.11-12.3", statement: "Analyze the impact of the author's choices regarding how to develop and relate elements of a story or drama.", domain: "Reading: Literature" },
      ],
    },
    {
      label: "Reading: Informational Text",
      standards: [
        { code: "RI.9-10.1", statement: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly as well as inferences drawn from the text.", domain: "Reading: Informational Text" },
        { code: "RI.9-10.2", statement: "Determine a central idea of a text and analyze its development over the course of the text, including how it emerges and is shaped and refined by specific details; provide an objective summary of the text.", domain: "Reading: Informational Text" },
        { code: "RI.9-10.6", statement: "Determine an author's point of view or purpose in a text and analyze how an author uses rhetoric to advance that point of view or purpose.", domain: "Reading: Informational Text" },
        { code: "RI.9-10.8", statement: "Delineate and evaluate the argument and specific claims in a text, assessing whether the reasoning is valid and the evidence is relevant and sufficient; identify false statements and fallacious reasoning.", domain: "Reading: Informational Text" },
        { code: "RI.11-12.7", statement: "Integrate and evaluate multiple sources of information presented in different media or formats as well as in words in order to address a question or solve a problem.", domain: "Reading: Informational Text" },
      ],
    },
    {
      label: "Writing",
      standards: [
        { code: "W.9-10.1", statement: "Write arguments to support claims in an analysis of substantive topics or texts, using valid reasoning and relevant and sufficient evidence.", domain: "Writing" },
        { code: "W.9-10.2", statement: "Write informative/explanatory texts to examine and convey complex ideas, concepts, and information clearly and accurately through the effective selection, organization, and analysis of content.", domain: "Writing" },
        { code: "W.9-10.4", statement: "Produce clear and coherent writing in which the development, organization, and style are appropriate to task, purpose, and audience.", domain: "Writing" },
        { code: "W.9-10.7", statement: "Conduct short as well as more sustained research projects to answer a question or solve a problem; narrow or broaden the inquiry when appropriate; synthesize multiple sources on the subject.", domain: "Writing" },
        { code: "W.11-12.1", statement: "Write arguments to support claims in an analysis of substantive topics or texts, using valid reasoning and relevant and sufficient evidence.", domain: "Writing" },
      ],
    },
    {
      label: "Speaking & Listening",
      standards: [
        { code: "SL.9-10.1", statement: "Initiate and participate effectively in a range of collaborative discussions with diverse partners on grades 9-10 topics, texts, and issues, building on others' ideas and expressing their own clearly and persuasively.", domain: "Speaking & Listening" },
        { code: "SL.9-10.2", statement: "Integrate multiple sources of information presented in diverse media or formats, evaluating the credibility and accuracy of each source.", domain: "Speaking & Listening" },
        { code: "SL.9-10.4", statement: "Present information, findings, and supporting evidence clearly, concisely, and logically such that listeners can follow the line of reasoning.", domain: "Speaking & Listening" },
        { code: "SL.11-12.1", statement: "Initiate and participate effectively in a range of collaborative discussions with diverse partners on grades 11-12 topics, texts, and issues, building on others' ideas and expressing their own clearly and persuasively.", domain: "Speaking & Listening" },
      ],
    },
  ],
  "Common Core Math": [
    {
      label: "Number & Quantity",
      standards: [
        { code: "HSN-RN.A.1", statement: "Explain how the definition of the meaning of rational exponents follows from extending the properties of integer exponents to those values, allowing for a notation for radicals in terms of rational exponents.", domain: "Number & Quantity" },
      ],
    },
    {
      label: "Algebra",
      standards: [
        { code: "HSA-SSE.A.1", statement: "Interpret expressions that represent a quantity in terms of its context.", domain: "Algebra" },
        { code: "HSA-SSE.A.2", statement: "Use the structure of an expression to identify ways to rewrite it.", domain: "Algebra" },
        { code: "HSA-APR.A.1", statement: "Understand that polynomials form a system analogous to the integers; add, subtract, and multiply polynomials.", domain: "Algebra" },
        { code: "HSA-CED.A.1", statement: "Create equations and inequalities in one variable and use them to solve problems.", domain: "Algebra" },
        { code: "HSA-REI.B.3", statement: "Solve linear equations and inequalities in one variable, including equations with coefficients represented by letters.", domain: "Algebra" },
      ],
    },
    {
      label: "Functions",
      standards: [
        { code: "HSF-IF.A.1", statement: "Understand that a function from one set (the domain) to another set (the range) assigns to each element of the domain exactly one element of the range.", domain: "Functions" },
        { code: "HSF-IF.B.4", statement: "For a function that models a relationship between two quantities, interpret key features of graphs and tables in terms of the quantities.", domain: "Functions" },
        { code: "HSF-IF.C.7", statement: "Graph functions expressed symbolically and show key features of the graph.", domain: "Functions" },
        { code: "HSF-BF.A.1", statement: "Write a function that describes a relationship between two quantities.", domain: "Functions" },
        { code: "HSF-LE.A.1", statement: "Distinguish between situations that can be modeled with linear functions and with exponential functions.", domain: "Functions" },
      ],
    },
    {
      label: "Geometry",
      standards: [
        { code: "HSG-CO.A.1", statement: "Know precise definitions of angle, circle, perpendicular line, parallel line, and line segment.", domain: "Geometry" },
        { code: "HSG-SRT.B.5", statement: "Use congruence and similarity criteria for triangles to solve problems and to prove relationships in geometric figures.", domain: "Geometry" },
        { code: "HSG-GPE.B.4", statement: "Use coordinates to prove simple geometric theorems algebraically.", domain: "Geometry" },
      ],
    },
    {
      label: "Statistics & Probability",
      standards: [
        { code: "HSS-ID.A.1", statement: "Represent data with plots on the real number line (dot plots, histograms, and box plots).", domain: "Statistics & Probability" },
        { code: "HSS-ID.B.6", statement: "Represent data on two quantitative variables on a scatter plot, and describe how the variables are related.", domain: "Statistics & Probability" },
        { code: "HSS-IC.A.1", statement: "Understand statistics as a process for making inferences about population parameters based on a random sample from that population.", domain: "Statistics & Probability" },
      ],
    },
  ],
  "NGSS": [
    {
      label: "Physical Science: Matter and Its Interactions",
      standards: [
        { code: "HS-PS1-1", statement: "Use the periodic table as a model to predict the relative properties of elements based on the patterns of electrons in the outermost energy level of atoms.", domain: "Physical Science" },
        { code: "HS-PS1-2", statement: "Construct and revise an explanation for the outcome of a simple chemical reaction based on the outermost electron states of atoms, trends in the periodic table, and knowledge of the patterns of chemical properties.", domain: "Physical Science" },
      ],
    },
    {
      label: "Physical Science: Motion, Energy & Waves",
      standards: [
        { code: "HS-PS2-1", statement: "Analyze data to support the claim that Newton's second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration.", domain: "Physical Science" },
        { code: "HS-PS3-1", statement: "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.", domain: "Physical Science" },
        { code: "HS-PS4-1", statement: "Use mathematical representations to support a claim regarding relationships among the frequency, wavelength, and speed of waves traveling in various media.", domain: "Physical Science" },
      ],
    },
    {
      label: "Life Science: Structure & Function (LS1)",
      standards: [
        { code: "HS-LS1-1", statement: "Construct an explanation based on evidence for how the structure of DNA determines the structure of proteins, which carry out the essential functions of life through systems of specialized cells.", domain: "Life Science" },
        { code: "HS-LS1-2", statement: "Develop and use a model to illustrate the hierarchical organization of interacting systems that provide specific functions within multicellular organisms.", domain: "Life Science" },
        { code: "HS-LS1-3", statement: "Plan and conduct an investigation to provide evidence that feedback mechanisms maintain homeostasis.", domain: "Life Science" },
        { code: "HS-LS1-4", statement: "Use a model to illustrate the role of cellular division (mitosis) and differentiation in producing and maintaining complex organisms.", domain: "Life Science" },
        { code: "HS-LS1-5", statement: "Use a model to illustrate how photosynthesis transforms light energy into stored chemical energy.", domain: "Life Science" },
        { code: "HS-LS1-6", statement: "Construct and revise an explanation based on evidence for how carbon, hydrogen, and oxygen from sugar molecules may combine with other elements to form amino acids and/or other large carbon-based molecules.", domain: "Life Science" },
        { code: "HS-LS1-7", statement: "Use a model to illustrate that cellular respiration is a chemical process whereby the bonds of food molecules and oxygen molecules are broken and the bonds in new compounds are formed, resulting in a net transfer of energy.", domain: "Life Science" },
      ],
    },
    {
      label: "Life Science: Ecosystems (LS2)",
      standards: [
        { code: "HS-LS2-1", statement: "Use mathematical and/or computational representations to support explanations of factors that affect carrying capacity of ecosystems at different scales.", domain: "Life Science" },
        { code: "HS-LS2-2", statement: "Use mathematical representations to support and revise explanations based on evidence about factors affecting biodiversity and populations in ecosystems of different scales.", domain: "Life Science" },
        { code: "HS-LS2-3", statement: "Construct and revise an explanation based on evidence for the cycling of matter and flow of energy in aerobic and anaerobic conditions.", domain: "Life Science" },
        { code: "HS-LS2-4", statement: "Use mathematical representations to support claims for the cycling of matter and flow of energy among organisms in an ecosystem.", domain: "Life Science" },
        { code: "HS-LS2-5", statement: "Develop a model to illustrate the role of photosynthesis and cellular respiration in the cycling of carbon among the biosphere, atmosphere, hydrosphere, and geosphere.", domain: "Life Science" },
        { code: "HS-LS2-6", statement: "Evaluate claims, evidence, and reasoning that the complex interactions in ecosystems maintain relatively consistent numbers and types of organisms in stable conditions, but changing conditions may result in a new ecosystem.", domain: "Life Science" },
        { code: "HS-LS2-7", statement: "Design, evaluate, and refine a solution for reducing the impacts of human activities on the environment and biodiversity.", domain: "Life Science" },
        { code: "HS-LS2-8", statement: "Evaluate evidence for the role of group behavior on individual and species' chances to survive and reproduce.", domain: "Life Science" },
      ],
    },
    {
      label: "Life Science: Heredity (LS3)",
      standards: [
        { code: "HS-LS3-1", statement: "Ask questions to clarify relationships about the role of DNA and chromosomes in coding the instructions for characteristic traits passed from parents to offspring.", domain: "Life Science" },
        { code: "HS-LS3-2", statement: "Make and defend a claim based on evidence that inheritable genetic variations may result from new genetic combinations through meiosis, viable errors occurring during replication, and/or mutations caused by environmental factors.", domain: "Life Science" },
        { code: "HS-LS3-3", statement: "Apply concepts of statistics and probability to explain the variation and distribution of expressed traits in a population.", domain: "Life Science" },
      ],
    },
    {
      label: "Life Science: Biological Evolution (LS4)",
      standards: [
        { code: "HS-LS4-1", statement: "Communicate scientific information that common ancestry and biological evolution are supported by multiple lines of empirical evidence.", domain: "Life Science" },
        { code: "HS-LS4-2", statement: "Construct an explanation based on evidence that the process of evolution primarily results from four factors: the potential for a species to increase in number, the heritable genetic variation of individuals due to mutation and sexual reproduction, competition for limited resources, and the proliferation of those organisms that are better able to survive and reproduce.", domain: "Life Science" },
        { code: "HS-LS4-3", statement: "Apply concepts of statistics and probability to support explanations that organisms with an advantageous heritable trait tend to increase in proportion to organisms lacking this trait.", domain: "Life Science" },
        { code: "HS-LS4-4", statement: "Construct an explanation based on evidence for how natural selection leads to adaptation of populations.", domain: "Life Science" },
        { code: "HS-LS4-5", statement: "Evaluate the evidence supporting claims that changes in environmental conditions may result in increases in the number of individuals of some species, the emergence of new species over time, and the extinction of other species.", domain: "Life Science" },
        { code: "HS-LS4-6", statement: "Create or revise a simulation to test a solution to mitigate adverse impacts of human activity on biodiversity.", domain: "Life Science" },
      ],
    },
    {
      label: "Earth & Space Science",
      standards: [
        { code: "HS-ESS1-1", statement: "Develop a model based on evidence to illustrate the life span of the sun and the role of nuclear fusion in the sun's core to release energy that eventually reaches Earth in the form of radiation.", domain: "Earth & Space Science" },
        { code: "HS-ESS2-1", statement: "Develop a model to illustrate how Earth's internal and surface processes operate at different spatial and temporal scales to form continental and ocean-floor features.", domain: "Earth & Space Science" },
        { code: "HS-ESS2-7", statement: "Construct an argument based on evidence about the simultaneous coevolution of Earth's systems and life on Earth.", domain: "Earth & Space Science" },
        { code: "HS-ESS3-1", statement: "Construct an explanation based on evidence for how the availability of natural resources, occurrence of natural hazards, and changes in climate have influenced human activity.", domain: "Earth & Space Science" },
        { code: "HS-ESS3-3", statement: "Create a computational simulation to illustrate the relationships among the management of natural resources, the sustainability of human populations, and biodiversity.", domain: "Earth & Space Science" },
      ],
    },
    {
      label: "Engineering, Technology & Applications of Science",
      standards: [
        { code: "HS-ETS1-1", statement: "Analyze a major global challenge to specify qualitative and quantitative criteria and constraints for solutions that account for societal needs and wants.", domain: "Engineering & Technology" },
      ],
    },
  ],
  "NCSS C3 Framework": [
    {
      label: "Dimension 1: Developing Questions and Planning Inquiries",
      standards: [
        { code: "D1.1.9-12", statement: "Explain how a question reflects an enduring issue in the field.", domain: "Inquiry Arc" },
        { code: "D1.2.9-12", statement: "Explain points of agreement and disagreement experts have about interpretations and applications of disciplinary concepts and ideas associated with a compelling question.", domain: "Inquiry Arc" },
        { code: "D1.5.9-12", statement: "Determine the kinds of sources that will be helpful in answering compelling and supporting questions, taking into consideration multiple points of view.", domain: "Inquiry Arc" },
      ],
    },
    {
      label: "Dimension 2: Civics",
      standards: [
        { code: "D2.Civ.1.9-12", statement: "Distinguish the powers and responsibilities of local, state, tribal, national, and international civic and political institutions.", domain: "Civics" },
        { code: "D2.Civ.3.9-12", statement: "Analyze the impact of constitutions, laws, treaties, and international agreements on the maintenance of national and international order.", domain: "Civics" },
        { code: "D2.Civ.6.9-12", statement: "Critique relationships among governments, civil societies, and economic markets.", domain: "Civics" },
        { code: "D2.Civ.10.9-12", statement: "Analyze the impact and the appropriate roles of personal interests and perspectives on the application of civic virtues, democratic principles, constitutional rights, and human rights.", domain: "Civics" },
      ],
    },
    {
      label: "Dimension 2: Economics",
      standards: [
        { code: "D2.Eco.1.9-12", statement: "Analyze how incentives influence choices that may result in policies with a range of costs and benefits for different groups.", domain: "Economics" },
        { code: "D2.Eco.2.9-12", statement: "Use marginal benefits and marginal costs to construct an argument for or against an approach or solution to an economic issue.", domain: "Economics" },
      ],
    },
    {
      label: "Dimension 2: Geography",
      standards: [
        { code: "D2.Geo.2.9-12", statement: "Use maps, satellite images, photographs, and other representations to explain relationships between the locations of places and regions and their political, cultural, and economic dynamics.", domain: "Geography" },
        { code: "D2.Geo.4.9-12", statement: "Analyze relationships and interactions within and between human and physical systems to explain reciprocal influences that occur among them.", domain: "Geography" },
      ],
    },
    {
      label: "Dimension 2: History",
      standards: [
        { code: "D2.His.1.9-12", statement: "Evaluate how historical events and developments were shaped by unique circumstances of time and place as well as broader historical contexts.", domain: "History" },
        { code: "D2.His.2.9-12", statement: "Analyze change and continuity in historical eras.", domain: "History" },
        { code: "D2.His.3.9-12", statement: "Use questions generated about individuals and groups to assess how the significance of their actions changes over time and is shaped by the historical context.", domain: "History" },
        { code: "D2.His.14.9-12", statement: "Analyze multiple and complex causes and effects of events in the past.", domain: "History" },
      ],
    },
    {
      label: "Dimension 3: Evaluating Sources and Using Evidence",
      standards: [
        { code: "D3.1.9-12", statement: "Gather relevant information from multiple sources representing a wide range of views while using the origin, authority, structure, context, and corroborative value of the sources to guide the selection.", domain: "Evaluating Sources" },
        { code: "D3.3.9-12", statement: "Identify evidence that draws information directly and substantively from multiple sources to detect inconsistencies in evidence in order to revise or strengthen claims.", domain: "Evaluating Sources" },
      ],
    },
    {
      label: "Dimension 4: Communicating Conclusions and Taking Informed Action",
      standards: [
        { code: "D4.1.9-12", statement: "Construct arguments using precise and knowledgeable claims, with evidence from multiple sources, while acknowledging counterclaims and evidentiary weaknesses.", domain: "Taking Informed Action" },
        { code: "D4.2.9-12", statement: "Construct explanations using sound reasoning, correct sequence, examples, and details with significant and pertinent information and data.", domain: "Taking Informed Action" },
        { code: "D4.6.9-12", statement: "Use disciplinary and interdisciplinary lenses to understand the characteristics and causes of local, regional, and global problems.", domain: "Taking Informed Action" },
      ],
    },
  ],
};

export const FRAMEWORK_NAMES = Object.keys(FRAMEWORKS);

export function getAllStandardsFlat(): StandardOption[] {
  return Object.values(FRAMEWORKS).flatMap((groups) =>
    groups.flatMap((g) => g.standards)
  );
}

// ---------------------------------------------------------------------------
// Course presets — typical full-year course bundles a teacher would cover
// ---------------------------------------------------------------------------

export interface CoursePreset {
  name: string;
  framework: string;
  description: string;
  /** Standard codes to include. Must match codes in FRAMEWORKS. */
  codes: string[];
}

export const COURSE_PRESETS: CoursePreset[] = [
  {
    name: "ELA 9-10",
    framework: "Common Core ELA",
    description: "Full-year English Language Arts for grades 9-10",
    codes: [
      "RL.9-10.1", "RL.9-10.2", "RL.9-10.4",
      "RI.9-10.1", "RI.9-10.2", "RI.9-10.6", "RI.9-10.8",
      "W.9-10.1", "W.9-10.2", "W.9-10.4", "W.9-10.7",
      "SL.9-10.1", "SL.9-10.2", "SL.9-10.4",
    ],
  },
  {
    name: "ELA 11-12",
    framework: "Common Core ELA",
    description: "Full-year English Language Arts for grades 11-12",
    codes: [
      "RL.11-12.1", "RL.11-12.3",
      "RI.11-12.7",
      "W.11-12.1", "W.9-10.2", "W.9-10.4", "W.9-10.7",
      "SL.11-12.1", "SL.9-10.4",
    ],
  },
  {
    name: "Algebra I",
    framework: "Common Core Math",
    description: "Expressions, equations, and intro to functions",
    codes: [
      "HSN-RN.A.1",
      "HSA-SSE.A.1", "HSA-SSE.A.2",
      "HSA-CED.A.1", "HSA-REI.B.3",
      "HSF-IF.A.1", "HSF-IF.B.4", "HSF-IF.C.7",
      "HSF-BF.A.1", "HSF-LE.A.1",
      "HSS-ID.A.1", "HSS-ID.B.6",
    ],
  },
  {
    name: "Geometry",
    framework: "Common Core Math",
    description: "Congruence, similarity, coordinate geometry, and proof",
    codes: [
      "HSG-CO.A.1", "HSG-SRT.B.5", "HSG-GPE.B.4",
      "HSA-SSE.A.1", "HSA-CED.A.1", "HSA-REI.B.3",
      "HSS-IC.A.1",
    ],
  },
  {
    name: "Algebra II / Pre-Calc",
    framework: "Common Core Math",
    description: "Polynomials, advanced functions, and statistics",
    codes: [
      "HSA-SSE.A.1", "HSA-SSE.A.2", "HSA-APR.A.1",
      "HSA-CED.A.1", "HSA-REI.B.3",
      "HSF-IF.A.1", "HSF-IF.B.4", "HSF-IF.C.7",
      "HSF-BF.A.1", "HSF-LE.A.1",
      "HSS-ID.B.6", "HSS-IC.A.1",
    ],
  },
  {
    name: "Biology",
    framework: "NGSS",
    description: "All 24 HS Life Science performance expectations",
    codes: [
      "HS-LS1-1", "HS-LS1-2", "HS-LS1-3", "HS-LS1-4", "HS-LS1-5", "HS-LS1-6", "HS-LS1-7",
      "HS-LS2-1", "HS-LS2-2", "HS-LS2-3", "HS-LS2-4", "HS-LS2-5", "HS-LS2-6", "HS-LS2-7", "HS-LS2-8",
      "HS-LS3-1", "HS-LS3-2", "HS-LS3-3",
      "HS-LS4-1", "HS-LS4-2", "HS-LS4-3", "HS-LS4-4", "HS-LS4-5", "HS-LS4-6",
    ],
  },
  {
    name: "Chemistry",
    framework: "NGSS",
    description: "Matter, reactions, energy, and waves",
    codes: [
      "HS-PS1-1", "HS-PS1-2",
      "HS-PS3-1",
      "HS-PS4-1",
      "HS-LS1-6",
      "HS-ETS1-1",
    ],
  },
  {
    name: "Physics",
    framework: "NGSS",
    description: "Forces, energy, and waves",
    codes: [
      "HS-PS2-1",
      "HS-PS3-1",
      "HS-PS4-1",
      "HS-ETS1-1",
    ],
  },
  {
    name: "Earth & Space Science",
    framework: "NGSS",
    description: "Earth systems, space, and human impact",
    codes: [
      "HS-ESS1-1",
      "HS-ESS2-1", "HS-ESS2-7",
      "HS-ESS3-1", "HS-ESS3-3",
      "HS-ETS1-1",
    ],
  },
  {
    name: "US History / Government",
    framework: "NCSS C3 Framework",
    description: "Inquiry, civics, history, and evidence evaluation",
    codes: [
      "D1.1.9-12", "D1.2.9-12", "D1.5.9-12",
      "D2.Civ.1.9-12", "D2.Civ.3.9-12", "D2.Civ.6.9-12", "D2.Civ.10.9-12",
      "D2.His.1.9-12", "D2.His.2.9-12", "D2.His.3.9-12", "D2.His.14.9-12",
      "D3.1.9-12", "D3.3.9-12",
      "D4.1.9-12", "D4.2.9-12",
    ],
  },
  {
    name: "Economics",
    framework: "NCSS C3 Framework",
    description: "Inquiry, economics, geography, and informed action",
    codes: [
      "D1.1.9-12", "D1.2.9-12", "D1.5.9-12",
      "D2.Eco.1.9-12", "D2.Eco.2.9-12",
      "D2.Geo.2.9-12", "D2.Geo.4.9-12",
      "D3.1.9-12", "D3.3.9-12",
      "D4.1.9-12", "D4.2.9-12", "D4.6.9-12",
    ],
  },
  {
    name: "World History / Geography",
    framework: "NCSS C3 Framework",
    description: "Inquiry, history, geography, and evidence",
    codes: [
      "D1.1.9-12", "D1.2.9-12", "D1.5.9-12",
      "D2.Geo.2.9-12", "D2.Geo.4.9-12",
      "D2.His.1.9-12", "D2.His.2.9-12", "D2.His.3.9-12", "D2.His.14.9-12",
      "D3.1.9-12", "D3.3.9-12",
      "D4.1.9-12", "D4.2.9-12", "D4.6.9-12",
    ],
  },
];

/** Resolve a preset's codes into full StandardOption objects. */
export function resolvePreset(preset: CoursePreset): StandardOption[] {
  const groups = FRAMEWORKS[preset.framework] ?? [];
  const allStandards = groups.flatMap((g) => g.standards);
  return preset.codes
    .map((code) => allStandards.find((s) => s.code === code))
    .filter((s): s is StandardOption => s !== undefined);
}
