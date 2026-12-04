export interface SupplierItem {
  id: string;
  supplier: string;
  shortName: string;
  categoryGroup:
    | "Small Molecules & Natural Products"
    | "Antibodies & ELISA"
    | "Cell Culture & Proteins"
    | "Genomics, PCR & Enzymes";
  coreFocus: string;
  keyStrengths: string;
  primaryApplications: string;
}

export const BRAND_INFO = {
  name: "NEXGENE BIOTECH",
  shortName: "NexGene",
  tagline: "Advancing Science. Enabling Discovery.",
  whoWeAre:
    "A dynamic biotech consultancy firm and direct sourcing partner connecting Indian research institutions with global life science manufacturers.",
  whatWeDo:
    "Supply high-purity antibodies, small molecules, cell culture media, and molecular diagnostics directly from original manufacturers (OEMs).",
  ourPromise:
    "100% authentic products, cost-effective pricing, strict cold-chain integrity, and dedicated technical support.",
  aboutUs: [
    "NEXGENE BIOTECH is an integrated life science and biotechnology solutions provider dedicated to supporting scientific research, innovation, and technological advancement. We offer a comprehensive range of research products, advanced scientific services, and customized solutions to meet the evolving needs of academic institutions, research laboratories, hospitals, biotechnology companies, and pharmaceutical industries.",
    "Our product portfolio covers a wide range of life science research areas, including molecular biology, cell culture, genomics, proteomics, immunology, biochemistry, and other advanced research technologies.",
    "Beyond product distribution, we provide specialized scientific services, including Next-Generation Sequencing (NGS), NGS bioinformatics and data analysis, and patent-related services to support researchers and innovators throughout their research and development journey.",
    "Through collaborations with specialized research organizations and technology partners, we also facilitate access to advanced wet-lab facilities, experimental research infrastructure, and customized laboratory services, enabling researchers and students to transform their scientific concepts into meaningful outcomes and academic projects.",
    "At NEXGENE BIOTECH, we combine scientific expertise, global technology partnerships, and customer-focused support to bridge the gap between research requirements and practical scientific solutions.",
  ],
  vision:
    "To become a trusted partner in life sciences and biotechnology by enabling scientific innovation, advancing research capabilities, and supporting discoveries that make a difference.",
  mission:
    "To deliver quality research products, innovative scientific services, and accessible research infrastructure through strong partnerships, technical expertise, and a commitment to scientific excellence.",
  contact: {
    mobile: "8078008692",
    mobileFormatted: "8078008692",
    email: "nexgeneb@gmail.com",
    region: "India",
  },
} as const;

export const SUPPLIERS: SupplierItem[] = [
  {
    id: "mce",
    supplier: "MedChemExpress (MCE)",
    shortName: "MCE",
    categoryGroup: "Small Molecules & Natural Products",
    coreFocus:
      "Bioactive Small Molecules, Screening Libraries, ADCs, Isotope Standards",
    keyStrengths:
      ">50,000 target-specific inhibitors/agonists, DEL libraries, high-purity tool molecules",
    primaryApplications:
      "High-Throughput Screening (HTS), Signal Transduction, Preclinical Drug Discovery",
  },
  {
    id: "cayman",
    supplier: "Cayman Chemical",
    shortName: "Cayman",
    categoryGroup: "Small Molecules & Natural Products",
    coreFocus:
      "Bioactive Lipids, Reference Materials, LNPs, Biochemical Assays",
    keyStrengths:
      "World leader in eicosanoids & prostaglandins, Certified Reference Materials (CRMs), LNP delivery kits",
    primaryApplications:
      "Lipidomics, Forensic Toxicology, Drug Metabolism (DMPK), Assay Development",
  },
  {
    id: "chemfaces",
    supplier: "ChemFaces",
    shortName: "ChemFaces",
    categoryGroup: "Small Molecules & Natural Products",
    coreFocus: "Natural Products, TCM Monomers, Botanical Phytochemicals",
    keyStrengths:
      ">98% HPLC-purified plant phytochemicals (Flavonoids, Alkaloids, Saponins, Steroids)",
    primaryApplications:
      "Herbal Quality Control, Phytomedicine Lead Discovery, Natural Product HTS",
  },
  {
    id: "dojindo",
    supplier: "Dojindo Molecular Technologies",
    shortName: "Dojindo",
    categoryGroup: "Small Molecules & Natural Products",
    coreFocus: "Live-Cell Imaging Dyes, Metabolic Assays, Redox & Ion Probes",
    keyStrengths:
      "Flagship CCK-8 assay, organelle-specific dyes (MitoMP, LysoPrime), FerroOrange, ExoSparkler series",
    primaryApplications:
      "Live-Cell Toxicity, ROS/Sulfur Biology, Organelle Tracking, Extracellular Vesicle Research",
  },
  {
    id: "proteintech",
    supplier: "Proteintech",
    shortName: "Proteintech",
    categoryGroup: "Antibodies & ELISA",
    coreFocus: "Antibodies, Nanobodies, Recombinant Proteins, CoraLite Dyes",
    keyStrengths:
      "100% KO-validated antibodies, ChromoTek Nanobodies/Traps, HumanKine human-expressed proteins",
    primaryApplications:
      "Western Blotting, IHC/IF, Flow Cytometry, Multiplex Imaging, Immunoprecipitation",
  },
  {
    id: "elabscience",
    supplier: "Elabscience",
    shortName: "Elabscience",
    categoryGroup: "Antibodies & ELISA",
    coreFocus: "ELISA/CLIA Kits, Flow Cytometry Antibodies, Metabolism Kits",
    keyStrengths:
      "High-sensitivity sandwich ELISA kits, multi-color flow cytometry conjugated antibodies",
    primaryApplications:
      "Biomarker Quantification, Immunophenotyping, Apoptosis & Metabolic Profiling",
  },
  {
    id: "finetest",
    supplier: "FineTest",
    shortName: "FineTest",
    categoryGroup: "Antibodies & ELISA",
    coreFocus: "Multi-Species ELISA Kits, Antibody-Drug (ADA) Kits, Proteins",
    keyStrengths:
      "Broad cross-species coverage (20+ species), specialized PK and immunogenicity testing kits",
    primaryApplications:
      "Pharmacokinetics (PK), Biosimilar Research, Multi-Species Biomarker Screening",
  },
  {
    id: "elk",
    supplier: "ELK Biotechnology",
    shortName: "ELK Biotech",
    categoryGroup: "Antibodies & ELISA",
    coreFocus:
      "Molecular Biology Reagents, Easy Step ELISA Kits, Extraction Kits",
    keyStrengths:
      "Streamlined single-step ELISA protocols, cost-effective qPCR master mixes and DNA/RNA extraction",
    primaryApplications:
      "High-Throughput ELISA Screening, Routine PCR/qPCR, Epigenetic Assays",
  },
  {
    id: "mybiosource",
    supplier: "MyBioSource",
    shortName: "MyBioSource",
    categoryGroup: "Antibodies & ELISA",
    coreFocus: "Multi-Species ELISA Kits, Custom Antibody Production, Proteins",
    keyStrengths:
      "Massive catalog size covering thousands of rare targets across agricultural, domestic, and plant species",
    primaryApplications:
      "Niche Target Quantification, Agricultural/Veterinary Diagnostics, Biomarker Discovery",
  },
  {
    id: "gibco",
    supplier: "Gibco (Thermo Fisher)",
    shortName: "Gibco",
    categoryGroup: "Cell Culture & Proteins",
    coreFocus: "Cell Culture Media, Sera, Cell Therapy Systems (CTS), Transfection",
    keyStrengths:
      "Gold-standard media (DMEM, GlutaMAX, StemFlex), ISIA-traceable FBS, Expi293/ExpiCHO systems",
    primaryApplications:
      "Primary & Stem Cell Culture, Cell & Gene Therapy (CGT), Bioprocessing Scale-up",
  },
  {
    id: "prospec",
    supplier: "ProSpec",
    shortName: "ProSpec",
    categoryGroup: "Cell Culture & Proteins",
    coreFocus: "Recombinant Cytokines, Growth Factors, Chemokines, Hormones",
    keyStrengths:
      "Highly cost-effective bulk recombinant proteins, purified viral antigens, bacterial expression",
    primaryApplications:
      "Cell Differentiation/Proliferation, Cytokine Assays, Diagnostic Kit Development",
  },
  {
    id: "invitrogen",
    supplier: "Invitrogen (Thermo Fisher)",
    shortName: "Invitrogen",
    categoryGroup: "Genomics, PCR & Enzymes",
    coreFocus: "PCR/qPCR, Reverse Transcriptases, Cloning, Gel Systems, Qubit",
    keyStrengths:
      "SuperScript™ RT, Platinum™ Taq, TOPO® cloning, Qubit™ fluorometers, E-Gel/NuPAGE systems",
    primaryApplications:
      "Gene Expression, cDNA Synthesis, Molecular Vector Construction, DNA/RNA Quantification",
  },
  {
    id: "zymo",
    supplier: "Zymo Research",
    shortName: "Zymo Research",
    categoryGroup: "Genomics, PCR & Enzymes",
    coreFocus:
      "Epigenetics (Bisulfite), Direct-zol RNA, DNA/RNA Shield, Microbiomics",
    keyStrengths:
      "Gold-standard EZ DNA Methylation™ kits, phase-separation-free RNA extraction, ZymoBIOMICS",
    primaryApplications:
      "Methylation/ATAC-Seq Profiling, Biobanking/Sample Stabilization, Microbiome Sequencing",
  },
  {
    id: "topogen",
    supplier: "TopoGen",
    shortName: "TopoGen",
    categoryGroup: "Genomics, PCR & Enzymes",
    coreFocus: "Topoisomerase Assays, Purified Enzymes, Drug Screening Kits",
    keyStrengths:
      "Specialized ICE assay kits, kDNA/cleavage substrates, purified Topo I, II, IV, and Bacterial Gyrase",
    primaryApplications:
      "Anti-Cancer & Antibacterial Lead Screening, DNA Unwinding Assays, Enzymology",
  },
];

export const SUPPLIER_CATEGORIES = [
  "All",
  "Small Molecules & Natural Products",
  "Antibodies & ELISA",
  "Cell Culture & Proteins",
  "Genomics, PCR & Enzymes",
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Direct OEM Sourcing & Authenticity",
    description:
      "We supply high-purity antibodies, bioactive small molecules, cell culture media, and molecular diagnostics directly from 14+ original manufacturers (OEMs)—guaranteeing 100% authentic, batch-traceable reagents.",
    tag: "OEM Direct",
  },
  {
    number: "02",
    title: "Strict Cold-Chain Integrity",
    description:
      "Temperature-sensitive biologics, sera, antibodies, and enzymes are transported under validated cold-chain logistics from global manufacturers directly to Indian research laboratories.",
    tag: "Cold-Chain",
  },
  {
    number: "03",
    title: "NGS & Bioinformatics Analysis",
    description:
      "Beyond product distribution, our scientific team provides specialized Next-Generation Sequencing (NGS) workflows, pipeline execution, and comprehensive bioinformatics data interpretation.",
    tag: "Genomics",
  },
  {
    number: "04",
    title: "Patent & IP Advisory Services",
    description:
      "End-to-end patent-related services supporting academic researchers, biotech startups, and pharmaceutical innovators in protecting novel discoveries throughout their R&D journey.",
    tag: "IP Support",
  },
  {
    number: "05",
    title: "Wet-Lab & Infrastructure Access",
    description:
      "Through collaborations with specialized research organizations and technology partners, we connect researchers and students to advanced wet-lab facilities and customized experimental infrastructure.",
    tag: "Infrastructure",
  },
];

export const CAPABILITY_TABS = [
  {
    id: "oem",
    label: "OEM Portfolio",
    eyebrow: "Direct Global Manufacturing Partners",
    heading: "14+ Global OEM Leaders Under One Trusted Partner",
    badges: ["Bioactive Molecules", "KO-Validated Antibodies", "Cell Culture & NGS"],
    description:
      "From MedChemExpress screening libraries and Proteintech KO-validated antibodies to Gibco CTS media, Invitrogen PCR systems, and Zymo epigenetics—every reagent is sourced OEM-direct with cost-effective institutional pricing.",
    metrics: [
      { value: "14+", label: "Global OEM Brands" },
      { value: "100%", label: "OEM Authenticity" },
    ],
  },
  {
    id: "ngs",
    label: "Scientific Services",
    eyebrow: "Next-Generation Sequencing & IP",
    heading: "Specialized NGS, Bioinformatics & Patent Services",
    badges: ["NGS Workflows", "Bioinformatics Data", "Patent Advisory"],
    description:
      "We support researchers and innovators throughout the entire R&D lifecycle with Next-Generation Sequencing (NGS), downstream NGS bioinformatics and data analysis, and dedicated patent-related intellectual property services.",
    metrics: [
      { value: "End-to-End", label: "NGS to Publication" },
      { value: "Dedicated", label: "Technical Support" },
    ],
  },
  {
    id: "wetlab",
    label: "Wet-Lab Access",
    eyebrow: "Collaborative Research Infrastructure",
    heading: "Accessible Wet-Lab Facilities & Customized Lab Services",
    badges: ["Wet-Lab Facilities", "Academic Projects", "Technology Partners"],
    description:
      "Through collaborations with specialized research organizations and technology partners, we facilitate access to advanced wet-lab facilities, experimental research infrastructure, and customized laboratory services for researchers and students.",
    metrics: [
      { value: "Turnkey", label: "Lab Infrastructure" },
      { value: "Academic", label: "& Pharma Ready" },
    ],
  },
];

export const RESEARCH_DOMAINS = [
  {
    code: "01",
    title: "Molecular Biology",
    subtitle: "Invitrogen • Zymo Research • ELK",
    description:
      "SuperScript™ reverse transcriptases, Platinum™ Taq, TOPO® cloning, Qubit™ quantification, and phase-free Direct-zol RNA extraction.",
  },
  {
    code: "02",
    title: "Cell Culture & CGT",
    subtitle: "Gibco • ProSpec • Dojindo",
    description:
      "Gold-standard DMEM, GlutaMAX, StemFlex, ISIA-traceable FBS, Expi293/ExpiCHO systems, recombinant cytokines, and CCK-8 viability probes.",
  },
  {
    code: "03",
    title: "Genomics & Epigenetics",
    subtitle: "Zymo Research • NGS • Bioinformatics",
    description:
      "EZ DNA Methylation™ kits, ZymoBIOMICS microbiomics, Next-Generation Sequencing (NGS), and full bioinformatics data analysis.",
  },
  {
    code: "04",
    title: "Proteomics & Immunology",
    subtitle: "Proteintech • Elabscience • FineTest",
    description:
      "100% KO-validated antibodies, ChromoTek Nanobodies, HumanKine proteins, multi-species ELISA/CLIA kits, and flow cytometry panels.",
  },
  {
    code: "05",
    title: "Drug Discovery & HTS",
    subtitle: "MedChemExpress • Cayman • TopoGen",
    description:
      ">50,000 target-specific inhibitors, DEL libraries, eicosanoid CRMs, LNP delivery kits, and specialized Topoisomerase I/II/IV assays.",
  },
  {
    code: "06",
    title: "Biochemistry & Natural Products",
    subtitle: "ChemFaces • Dojindo • MyBioSource",
    description:
      ">98% HPLC-purified phytochemical monomers, organelle-tracking redox probes (MitoMP, FerroOrange), and niche agricultural/vet targets.",
  },
];

export const FAQS = [
  {
    question: "How does NEXGENE BIOTECH guarantee 100% authentic OEM products?",
    answer:
      "NEXGENE BIOTECH operates as a direct sourcing partner connecting Indian research institutions with original manufacturers (OEMs) including MedChemExpress, Proteintech, Gibco, Invitrogen, Cayman Chemical, Zymo Research, and more. Every shipment includes original manufacturer batch documentation and Certificates of Analysis (CoA).",
  },
  {
    question: "How do you maintain cold-chain integrity for sensitive reagents?",
    answer:
      "We enforce strict temperature-controlled logistics—spanning dry ice, -20°C, and 2–8°C validated cold-chain handling—from the global manufacturer facility straight to your laboratory doorstep across India, protecting antibody specificity, enzyme activity, and cell culture media stability.",
  },
  {
    question: "Which institutions and sectors do you serve across India?",
    answer:
      "We support academic institutions, universities, research laboratories, hospitals, biotechnology startups, and pharmaceutical industries with both OEM research reagents and customized scientific services.",
  },
  {
    question: "What specialized scientific services do you offer beyond reagent supply?",
    answer:
      "In addition to product distribution, NEXGENE BIOTECH provides Next-Generation Sequencing (NGS), NGS bioinformatics and data analysis, and patent-related services to guide researchers and innovators from discovery through intellectual property protection.",
  },
  {
    question: "Can students and researchers access wet-lab infrastructure through NexGene?",
    answer:
      "Yes. Through collaborations with specialized research organizations and technology partners, we facilitate access to advanced wet-lab facilities, experimental research infrastructure, and customized laboratory services so researchers and students can turn scientific concepts into real outcomes.",
  },
  {
    question: "How can I request pricing, technical datasheets, or place an institutional order?",
    answer:
      "You can submit an inquiry through our Contact page with your target supplier or catalog requirement, call or WhatsApp us directly at 8078008692, or email nexgeneb@gmail.com for cost-effective institutional quotes and technical support.",
  },
];
