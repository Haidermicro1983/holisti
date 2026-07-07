export const CATEGORIES = [
  "General Health",
  "Heart Health",
  "Diabetes & Metabolic",
  "Hormones",
  "Thyroid",
  "Men's Health",
  "Women's Health",
  "Fertility",
  "Gut Health",
  "Kidney Health",
  "Liver Health",
  "Vitamins & Nutrition",
  "Inflammation",
  "Autoimmune",
  "Allergy",
  "Infectious Disease",
  "STD Testing",
  "Cancer Screening",
  "Performance & Longevity",
  "Heavy Metals",
  "Toxicology"
];


export const PHYSICIAN_FEE = 6;

export const addPhysicianFee = (price) =>
  Number(price) + PHYSICIAN_FEE;

// --- Allergy Test Generator (UPDATED WITH SUBCATEGORIES) ---
const createAllergyTest = (name) => {
  let subcategory = "other";

  if (
    name.match(
      /milk|egg|peanut|wheat|soy|shrimp|beef|chicken|pork|almond|cashew|walnut|hazelnut|apple|banana|strawberry|orange|tomato|garlic|onion/i
    )
  ) {
    subcategory = "food";
  } else if (
    name.match(/dust|mold|ragweed|mite|dander|pollen/i)
  ) {
    subcategory = "environmental";
  } else if (
    name.match(/penicillin|drug|antibiotic|aspirin|sulfa/i)
  ) {
    subcategory = "drug";
  }

  return {
    id: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),

    name,

    price: 35,

    category: "allergy",

    subcategory,

    description:
      "Measures allergen-specific IgE antibodies to evaluate allergic sensitization.",

    turnaroundTime: "2-5 Business Days",

    specimen: "Blood",

    fasting: false,

    biomarkers: [
      {
        name: "Specific IgE",
        description:
          "Measures immune response to a specific allergen."
      },
      {
        name: "Allergen Reactivity",
        description:
          "Determines sensitivity level to the tested allergen."
      }
    ],

    symptoms: [
      "Sneezing",
      "Runny Nose",
      "Congestion",
      "Itchy Eyes",
      "Skin Rash",
      "Hives"
    ],

    recommendedFor: [
      "Seasonal allergies",
      "Food reactions",
      "Unknown allergic symptoms",
      "Asthma evaluation"
    ],

    interpretation: {
      low: "No significant allergic sensitization detected.",
      moderate:
        "Possible allergic sensitivity requiring clinical correlation.",
      high:
        "Strong allergic sensitization likely present."
    }
  };
};

// --- Allergy Test Names (EXPANDED CLINICAL + FUNCTIONAL COVERAGE) ---
const allergyTestsRaw = [
  // 🔬 Core immune / general allergy
  "Histamine Determination Blood Test",
  "Tryptase Blood Test",
  "Immunoglobulin E Blood Test, Total",
  "Celiac Disease Profile Blood Test",

  // 🥛 FOOD ALLERGENS (expanded)
  "Milk Allergy IgE Blood Test",
  "Egg White Allergy IgE Blood Test",
  "Egg Yolk Allergy IgE Blood Test",
  "Peanut Allergy IgE Blood Test",
  "Soy Allergy IgE Blood Test",
  "Wheat Allergy IgE Blood Test",
  "Gluten Allergy IgE Blood Test",
  "Corn Allergy IgE Blood Test",
  "Rice Allergy IgE Blood Test",
  "Sesame Seed Allergy IgE Blood Test",
  "Shrimp Allergy IgE Blood Test",
  "Crab Allergy IgE Blood Test",
  "Lobster Allergy IgE Blood Test",
  "Salmon Allergy IgE Blood Test",
  "Tuna Allergy IgE Blood Test",
  "Beef Allergy IgE Blood Test",
  "Chicken Allergy IgE Blood Test",
  "Pork Allergy IgE Blood Test",

  // 🌰 NUT ALLERGENS (expanded)
  "Almond Allergy IgE Blood Test",
  "Cashew Allergy IgE Blood Test",
  "Walnut Allergy IgE Blood Test",
  "Hazelnut Allergy IgE Blood Test",
  "Pecan Allergy IgE Blood Test",
  "Pistachio Allergy IgE Blood Test",
  "Brazil Nut Allergy IgE Blood Test",

  // 🍓 FRUITS & VEGETABLES (expanded)
  "Apple Allergy IgE Blood Test",
  "Banana Allergy IgE Blood Test",
  "Strawberry Allergy IgE Blood Test",
  "Orange Allergy IgE Blood Test",
  "Peach Allergy IgE Blood Test",
  "Kiwi Allergy IgE Blood Test",
  "Tomato Allergy IgE Blood Test",
  "Potato Allergy IgE Blood Test",
  "Carrot Allergy IgE Blood Test",
  "Celery Allergy IgE Blood Test",

  // 🌿 ENVIRONMENTAL ALLERGENS (expanded)
  "Dust Mite Allergy IgE Blood Test",
  "House Dust Allergy IgE Blood Test",
  "Cat Dander Allergy IgE Blood Test",
  "Dog Dander Allergy IgE Blood Test",
  "Bird Feather Allergy IgE Blood Test",
  "Cockroach Allergy IgE Blood Test",
  "Ragweed Allergy IgE Blood Test",
  "Grass Pollen Allergy IgE Blood Test",
  "Tree Pollen Allergy IgE Blood Test",
  "Birch Pollen Allergy IgE Blood Test",
  "Oak Pollen Allergy IgE Blood Test",
  "Mold Allergen Profile Blood Test",
  "Alternaria Mold Allergy IgE Blood Test",
  "Aspergillus Mold Allergy IgE Blood Test",

  // 💊 DRUG ALLERGIES
  "Penicillin G Allergy IgE Blood Test",
  "Penicillin V Allergy IgE Blood Test",
  "Amoxicillin Allergy IgE Blood Test",
  "Aspirin Allergy IgE Blood Test",
  "Sulfa Drug Allergy IgE Blood Test",

  // 🐝 INSECT VENOM ALLERGIES (BIG UPGRADE)
  "Bee Venom Allergy IgE Blood Test",
  "Wasp Venom Allergy IgE Blood Test",
  "Hornet Venom Allergy IgE Blood Test",
  "Fire Ant Allergy IgE Blood Test",

  // 🧴 CHEMICAL / CONTACT ALLERGY (HIGH VALUE CLINICAL GAP)
  "Latex Allergy IgE Blood Test",
  "Nickel Allergy Blood Test",
  "Fragrance Mix Allergy Test",
  "Formaldehyde Allergy Test",
];

// --- MAIN EXPORT ---
export const tests = [
  // --- Basic Tests ---
  {
    id: "abo-rh",
    name: "ABO Grouping and RH Typing Blood Test",
    price: 36,
    category: "general",
    description:
      "Determines blood type and Rh factor.",
    biomarkers: [
      { name: "ABO Blood Group", description: "Blood typing" },
      { name: "Rh Factor", description: "Positive or negative Rh status" }
    ]
  },
  {
    id: "ldh",
    name: "Lactic Acid Dehydrogenase (LD) Blood Test",
    price: 38,
    category: "general",
    description:
      "Measures LDH enzyme levels to detect tissue damage.",
    biomarkers: [
      { name: "LDH", description: "Cellular injury marker" }
    ]
  },
  {
    id: "magnesium-serum",
    name: "Magnesium Serum Test",
    price: 29,
    category: "general",
    subcategory: "minerals",
    description:
      "Measures magnesium levels in the bloodstream to evaluate magnesium deficiency.",
    biomarkers: [
      {
        name: "Serum Magnesium",
        description: "Circulating magnesium level",
      },
    ],
  },
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    price: 25,
    category: "general",
    description: "Measures overall blood health",
    biomarkers: [
      { name: "WBC", description: "White blood cells (immune system)" },
      { name: "RBC", description: "Red blood cells (oxygen transport)" },
      { name: "Hemoglobin", description: "Oxygen-carrying protein" },
      { name: "Platelets", description: "Clotting function" },
    ],
  },

  {
    id: "pt-inr",
    name: "Prothrombin Time (PT/INR)",
    price: 30,
    category: "cardio",
    description: "Evaluates blood clotting",
    biomarkers: [
      { name: "PT", description: "Clotting time" },
      { name: "INR", description: "Standardized clotting ratio" },
    ],
  },
  {
    id: "nt-pro-bnp",
    name: "NT-pro BNP Blood Test",
    category: "Heart Health",
    subcategory: "Heart Failure",
    description:
      "Helps diagnose congestive heart failure (CHF) by measuring cardiac stress markers.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 149,
    biomarkers: [
      {
        name: "NT-proBNP",
        description:
          "Hormone released by the heart under stress or strain."
      }
    ],
    symptoms: ["Shortness of breath", "Fatigue", "Swelling"]
  },

  {
    id: "vldl-cholesterol",
    name: "VLDL Cholesterol Blood Test",
    category: "Heart Health",
    subcategory: "Lipid Panel",
    description:
      "Assesses cardiovascular risk by measuring very-low-density lipoprotein cholesterol.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 69,
    biomarkers: [
      {
        name: "VLDL Cholesterol",
        description:
          "Type of cholesterol linked to triglyceride transport and heart disease risk."
      }
    ],
    symptoms: ["High cholesterol", "No symptoms (screening)"]
  },

  {
    id: "aldosterone-renin-ratio",
    name: "Aldosterone:Renin Ratio Blood Test",
    category: "Hormones",
    subcategory: "Adrenal Function",
    description:
      "Evaluates adrenal hormone balance related to blood pressure regulation.",
    specimen: "Blood",
    turnaroundTime: "3-5 Business Days",
    price: 179,
    biomarkers: [
      {
        name: "Aldosterone",
        description: "Hormone controlling sodium and potassium balance."
      },
      {
        name: "Renin",
        description: "Enzyme involved in blood pressure regulation."
      }
    ],
    symptoms: ["High blood pressure", "Fatigue", "Low potassium"]
  },
  {
    id: "hcg",
    name: "hCG Pregnancy Test",
    price: 35,
    category: "hormone",
    description: "Detects pregnancy hormone",
    biomarkers: [
      { name: "hCG", description: "Pregnancy hormone level" },
    ],
  },
  {
    id: "calcium-ionized",
    name: "Calcium Ionized Serum Test",
    category: "General Health",
    price: 59,
    specimen: "Blood",
    description:
      "Measures biologically active calcium levels important for bone, nerve, heart, and kidney function.",
    biomarkers: ["Ionized Calcium"],
    symptoms: ["Muscle Cramps", "Weakness", "Bone Disorders"],
  },

  // --- Blood Disorder Tests (sample from your list) ---
  {
    id: "ferritin-blood",
    name: "Ferritin Blood Test",
    price: 28,
    category: "general",
    description: "Measures stored iron in your body",
    biomarkers: [
      { name: "Ferritin", description: "Iron storage protein" },
    ],
  },

  {
    id: "d-dimer-blood",
    name: "D-Dimer Blood Test",
    price: 40,
    category: "cardio",
    description: "Evaluates blood clot formation and breakdown",
    biomarkers: [
      { name: "D-Dimer", description: "Fibrin degradation product" },
    ],
  },

  {
    id: "fibrinogen-activity-blood",
    name: "Fibrinogen Activity Blood Test",
    price: 40,
    category: "cardio",
    description: "Measures functional fibrinogen in blood",
    biomarkers: [
      { name: "Fibrinogen", description: "Clotting protein activity" },
    ],
  },

  {
    id: "reticulocyte-count-blood",
    name: "Reticulocyte Count Blood Test",
    price: 28,
    category: "general",
    description: "Measures immature red blood cells",
    biomarkers: [
      { name: "Reticulocytes", description: "Immature RBCs" },
    ],
  },

  {
    id: "g6pd-blood",
    name: "Glucose 6-Phosphate Dehydrogenase (G6PD) Blood Test",
    price: 35,
    category: "general",
    description: "Detects G6PD deficiency",
    biomarkers: [
      { name: "G6PD", description: "Enzyme activity in RBCs" },
    ],
  },

  {
    id: "transferrin-blood",
    name: "Transferrin Blood Test",
    price: 30,
    category: "general",
    description: "Measures iron transport protein",
    biomarkers: [
      { name: "Transferrin", description: "Iron transport protein" },
    ],
  },

  {
    id: "intrinsic-factor-ab",
    name: "Intrinsic Factor Blocking Antibody Blood Test",
    price: 50,
    category: "general",
    description: "Detects B12 absorption issues",
    biomarkers: [
      {
        name: "Intrinsic Factor Antibodies",
        description: "B12 absorption blockers",
      },
    ],
  },









  

  

  {
    id: "toxoplasma-igg",
    name: "Toxoplasma Gondii Antibodies Blood Test, IgG",
    category: "Infectious Disease",
    price: 69,
    specimen: "Blood",
    description:
      "Detects prior exposure and immunity to Toxoplasma gondii.",
    biomarkers: ["Toxoplasma IgG"],
    symptoms: ["Pregnancy Screening", "Immune Evaluation"],
  },

  {
    id: "amh-female",
    name: "Anti-Mullerian Hormone (AMH) Blood Test",
    category: "Fertility",
    price: 119,
    specimen: "Blood",
    description:
      "Measures AMH levels to assess ovarian reserve and fertility potential.",
    biomarkers: ["AMH"],
    symptoms: ["Infertility", "Family Planning", "PCOS"],
  },

  {
    id: "zinc-rbc",
    name: "Zinc Blood Test, RBC",
    category: "Vitamins & Nutrition",
    price: 89,
    specimen: "Blood",
    description:
      "Measures intracellular zinc levels to assess deficiency or excess.",
    biomarkers: ["RBC Zinc"],
    symptoms: ["Hair Loss", "Poor Immunity", "Fatigue"],
  },

  {
    id: "bilirubin-total-direct",
    name: "Bilirubin Total and Direct Blood Test",
    category: "Liver Health",
    price: 49,
    specimen: "Blood",
    description:
      "Evaluates liver function and bilirubin metabolism.",
    biomarkers: ["Total Bilirubin", "Direct Bilirubin"],
    symptoms: ["Jaundice", "Liver Disease"],
  },

  {
    id: "occult-blood-fecal",
    name: "Occult Blood Fecal Immunoassay Test",
    category: "Cancer Screening",
    price: 59,
    specimen: "Stool",
    description:
      "Detects hidden blood in stool and helps screen for colorectal cancer.",
    biomarkers: ["Occult Blood"],
    symptoms: ["Colon Cancer Screening"],
  },

  {
    id: "ca15-3",
    name: "Cancer Antigen (CA) 15-3 Blood Test",
    category: "Cancer Screening",
    price: 119,
    specimen: "Blood",
    description:
      "Monitors treatment response and recurrence of breast cancer.",
    biomarkers: ["CA 15-3"],
    symptoms: ["Breast Cancer Monitoring"],
  },

  {
    id: "ebv-acute-profile",
    name: "Epstein-Barr Virus Acute Infection Antibodies Profile",
    category: "Infectious Disease",
    price: 129,
    specimen: "Blood",
    description:
      "Evaluates acute Epstein-Barr virus infection and mononucleosis.",
    biomarkers: ["EBV VCA IgM", "EBV VCA IgG"],
    symptoms: ["Fatigue", "Mono", "Swollen Lymph Nodes"],
  },

  {
    id: "thyroid-antithyroglobulin",
    name: "Thyroid Antithyroglobulin Antibody (TAA) Blood Test",
    category: "Thyroid",
    price: 89,
    specimen: "Blood",
    description:
      "Measures antibodies associated with autoimmune thyroid disease.",
    biomarkers: ["Thyroglobulin Antibodies"],
    symptoms: ["Hashimoto's", "Thyroiditis"],
  },

  {
    id: "copper-rbc",
    name: "Copper Blood Test, RBC",
    category: "Vitamins & Nutrition",
    price: 89,
    specimen: "Blood",
    description:
      "Measures intracellular copper levels to assess deficiency or toxicity.",
    biomarkers: ["RBC Copper"],
    symptoms: ["Fatigue", "Anemia", "Neurological Symptoms"],
  },

  {
    id: "giardia-stool",
    name: "Giardia Lamblia Stool Test, EIA",
    category: "Gut Health",
    price: 79,
    specimen: "Stool",
    description:
      "Detects Giardia infection associated with diarrhea and digestive symptoms.",
    biomarkers: ["Giardia Antigen"],
    symptoms: ["Diarrhea", "Bloating", "Abdominal Pain"],
  },

  {
    id: "nt-pro-bnp",
    name: "NT-pro BNP Blood Test",
    category: "Heart Health",
    price: 99,
    specimen: "Blood",
    description:
      "Supports diagnosis and monitoring of congestive heart failure.",
    biomarkers: ["NT-proBNP"],
    symptoms: ["Shortness of Breath", "Heart Failure"],
  },

  {
    id: "vitamin-k1",
    name: "Vitamin K1 Blood Test",
    category: "Vitamins & Nutrition",
    price: 99,
    specimen: "Blood",
    description:
      "Measures vitamin K levels important for blood clotting and bone health.",
    biomarkers: ["Vitamin K1"],
    symptoms: ["Bruising", "Bleeding", "Bone Loss"],
  },

  {
    id: "creatinine-serum",
    name: "Creatinine Serum Test",
    category: "Kidney Health",
    price: 39,
    specimen: "Blood",
    description:
      "Measures creatinine to evaluate kidney filtration and renal function.",
    biomarkers: ["Creatinine"],
    symptoms: ["Kidney Disease", "High Blood Pressure"],
  },

  {
    id: "ctx-bone",
    name: "C-Telopeptide (CTX) Blood Test",
    category: "Performance & Longevity",
    price: 119,
    specimen: "Blood",
    description:
      "Measures bone resorption and turnover to assess osteoporosis risk.",
    biomarkers: ["CTX"],
    symptoms: ["Osteoporosis", "Bone Health"],
  },

  {
    id: "cortisol-pm",
    name: "Cortisol Blood Test, PM",
    category: "Hormones",
    price: 69,
    specimen: "Blood",
    description:
      "Measures afternoon cortisol levels to evaluate adrenal function.",
    biomarkers: ["Cortisol PM"],
    symptoms: ["Fatigue", "Stress", "Adrenal Dysfunction"],
  },

  {
    id: "aldosterone-renin-ratio",
    name: "Aldosterone:Renin Ratio Blood Test",
    category: "Hormones",
    price: 139,
    specimen: "Blood",
    description:
      "Evaluates adrenal hormone balance and investigates secondary hypertension.",
    biomarkers: ["Aldosterone", "Renin", "ARR"],
    symptoms: ["High Blood Pressure", "Low Potassium"],
  },

  {
    id: "vldl-cholesterol",
    name: "VLDL Cholesterol Blood Test",
    category: "Heart Health",
    price: 49,
    specimen: "Blood",
    description:
      "Measures VLDL cholesterol as part of cardiovascular risk assessment.",
    biomarkers: ["VLDL Cholesterol"],
    symptoms: ["Heart Disease Risk"],
  },


  //--------------------------------
  //Functional
  //--------------------------------
  {
    id: "iron-tibc",
    name: "Iron and Total Iron Binding Capacity (TIBC)",
    price: 45,
    category: "functional",
    subcategory: "iron-status",
    description:
      "Evaluates iron deficiency, anemia and iron overload.",
    biomarkers: [
      { name: "Iron", description: "Serum iron level" },
      { name: "TIBC", description: "Iron transport capacity" },
      { name: "Transferrin Saturation", description: "Iron utilization" },
    ],
  },
  {
    id: "renal-function-panel",
    name: "Renal Function Blood Test Panel",
    price: 59 + PHYSICIAN_FEE,
    category: "functional",
    subcategory: "kidney-health",
    description:
      "Evaluates kidney function, electrolyte balance and metabolic health.",
    biomarkers: [
      {
        name: "Creatinine",
        description: "Kidney filtration marker",
      },
      {
        name: "eGFR",
        description: "Kidney filtration rate",
      },
      {
        name: "BUN",
        description: "Kidney waste marker",
      },
      {
        name: "Sodium",
        description: "Electrolyte balance",
      },
      {
        name: "Potassium",
        description: "Electrolyte balance",
      },
      {
        name: "Calcium",
        description: "Mineral metabolism",
      },
      {
        name: "Glucose",
        description: "Metabolic health marker",
      },
    ],
  },
  {
    id: "lipase",
    name: "Lipase Serum Test",
    price: 39,
    category: "functional",
    subcategory: "digestive-health",
    description:
      "Measures lipase enzyme levels to evaluate pancreatic health and digestive function.",
    biomarkers: [
      {
        name: "Lipase",
        description: "Pancreatic digestive enzyme",
      },
    ],
  },

  {
    id: "cmp-egfr",
    name: "Comprehensive Metabolic Panel (CMP-14) with eGFR",
    price: 45,
    category: "functional",
    subcategory: "metabolic-health",
    description:
      "Evaluates liver function, kidney function, electrolytes and metabolic health.",
    biomarkers: [
      { name: "Glucose", description: "Blood sugar" },
      { name: "Creatinine", description: "Kidney function" },
      { name: "eGFR", description: "Kidney filtration rate" },
      { name: "ALT", description: "Liver enzyme" },
      { name: "AST", description: "Liver enzyme" },
    ],
  },

  {
    id: "fasting-insulin",
    name: "Insulin Fasting Blood Test",
    price: 49,
    category: "functional",
    subcategory: "metabolic-health",
    description:
      "Evaluates insulin production and insulin resistance.",
    biomarkers: [
      {
        name: "Fasting Insulin",
        description: "Insulin resistance marker",
      },
    ],
  },

  {
    id: "ceruloplasmin",
    name: "Ceruloplasmin Blood Test",
    price: 42,
    category: "functional",
    description:
      "Measures ceruloplasmin to evaluate copper metabolism disorders.",
    biomarkers: [
      { name: "Ceruloplasmin", description: "Copper transport protein" }
    ]
  },

  {
    id: "cmp14-egfr",
    name: "Comprehensive Metabolic Panel (CMP-14) with eGFR",
    price: 45,
    category: "functional",
    subcategory: "foundational",
    description:
      "Evaluates kidney function, liver function, electrolytes, proteins, glucose, and metabolic health.",
    biomarkers: [
      { name: "Glucose", description: "Blood sugar level" },
      { name: "ALT", description: "Liver enzyme" },
      { name: "AST", description: "Liver enzyme" },
      { name: "Creatinine", description: "Kidney function marker" },
      { name: "eGFR", description: "Estimated kidney filtration rate" },
      { name: "Albumin", description: "Protein status marker" },
      { name: "Calcium", description: "Bone and metabolic health marker" },
    ],
  },

  {
    id: "hmb-1-panel",
    name: "HMB #1 Blood Test Panel",
    price: 65,
    category: "functional",
    description:
      "Includes ceruloplasmin, copper, and zinc assessment.",
    biomarkers: [
      { name: "Ceruloplasmin", description: "Copper transport protein" },
      { name: "Copper", description: "Essential trace mineral" },
      { name: "Zinc", description: "Immune and metabolic mineral" }
    ]
  },
  //--------------------------------
  //Inflammation
  //--------------------------------
  {
    id: "crp-quantitative",
    name: "C-Reactive Protein (CRP) Quantitative",
    price: 39,
    category: "inflammation",
    subcategory: "immune-health",
    description:
      "Measures inflammation associated with infections and chronic disease.",
    biomarkers: [
      {
        name: "CRP",
        description: "Inflammation marker",
      },
    ],
  },
  {
    id: "interleukin-6",
    name: "Interleukin-6 (IL-6) Blood Test",
    category: "Inflammation",
    subcategory: "Inflammatory Markers"
  },
  {
    id: "esr-westergren",
    name: "Sedimentation Rate (ESR), Westergren",
    price: 29,
    category: "inflammation",
    subcategory: "immune-health",
    description:
      "Measures inflammation in the body and helps monitor inflammatory conditions.",
    biomarkers: [
      {
        name: "ESR",
        description: "Inflammation marker",
      },
    ],
  },

  //--------------------------------
  //Heavy Metals & Toxicity
  //--------------------------------
  {
    id: "lead-blood",
    name: "Lead Blood Test",
    category: "Heavy Metals",
    subcategory: "Toxic Exposure"
  },

  {
    id: "lithium-serum",
    name: "Lithium Serum Test",
    category: "Heavy Metals",
    subcategory: "Therapeutic Monitoring"
  },

  // ===============================
  // IMMUNOLOGY / ALLERGY
  // ===============================

  {
    id: "tryptase-blood",
    name: "Tryptase Blood Test",
    price: 75 + 6,
    category: "allergy",
    subcategory: "mast-cell",
    description:
      "Measures tryptase levels to evaluate severe allergic reactions and mast cell disorders.",
    biomarkers: [
      {
        name: "Tryptase",
        description: "Marker of mast cell activation",
      },
    ],
  },

  //kidney & Urinalysis 
  //-------------------------
  {
    id: "calcium-ionized-serum",
    name: "Calcium Ionized Serum Test",
    category: "Kidney Health",
    subcategory: "Electrolytes & Minerals",
    description:
      "Measures ionized calcium in the blood to evaluate bone, kidney, nerve, and heart health.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 79,
    biomarkers: [
      {
        name: "Ionized Calcium",
        description:
          "Active form of calcium used in nerve signaling, muscle contraction, and bone health."
      }
    ],
    symptoms: ["Muscle cramps", "Weak bones", "Tingling", "Irregular heartbeat"]
  },
  {
    id: "uric-acid",
    name: "Uric Acid Blood Test",
    price: 35,
    category: "metabolic",
    subcategory: "kidney-health",
    description:
      "Measures uric acid levels to assess risk of gout, kidney stones, and metabolic dysfunction.",
    biomarkers: [
      {
        name: "Uric Acid",
        description: "Purine metabolism marker",
      },
    ],
  },
  {
    id: "urinalysis-complete",
    name: "Urinalysis Complete with Microscopic Examination",
    price: 29,
    category: "general",
    subcategory: "kidney-health",
    description:
      "Screens for kidney disease, infections and metabolic abnormalities.",
    biomarkers: [
      { name: "Protein", description: "Kidney health marker" },
      { name: "Blood", description: "Urinary tract marker" },
      { name: "Leukocytes", description: "Infection marker" },
    ],
  },
  {
    id: "protein-creatinine-ratio",
    name: "Protein and Creatinine Urine Test",
    category: "Kidney Health",
    subcategory: "Proteinuria"
  },
  {
    id: "microalbumin-creatinine-ratio",
    name: "Microalbumin/Creatinine Ratio Urine Test, Random",
    price: 35 + PHYSICIAN_FEE,
    category: "kidney",
    description:
      "Screens for early kidney disease by measuring albumin and creatinine levels in urine.",
    biomarkers: [
      { name: "Microalbumin", description: "Early kidney damage marker" },
      { name: "Creatinine", description: "Kidney filtration marker" }
    ]
  },

  {
    id: "urinalysis-routine",
    name: "Urinalysis, Routine With Microscopic Examination",
    price: 25 + PHYSICIAN_FEE,
    category: "kidney",
    description:
      "Evaluates kidney health, urinary tract infections, and metabolic disorders.",
    biomarkers: [
      { name: "Protein", description: "Kidney function indicator" },
      { name: "Blood", description: "Urinary tract health" }
    ]
  },

  {
    id: "urine-culture",
    name: "Urine Culture Test, Routine",
    price: 42 + PHYSICIAN_FEE,
    category: "kidney",
    description:
      "Detects bacteria and yeast causing urinary tract infections."
  },

  {
    id: "cystatin-c-egfr",
    name: "Cystatin C with eGFR Blood Test",
    price: 49 + PHYSICIAN_FEE,
    category: "kidney",
    description:
      "Advanced kidney function assessment often detecting issues before creatinine rises.",
    biomarkers: [
      { name: "Cystatin C", description: "Sensitive kidney marker" },
      { name: "eGFR", description: "Estimated kidney filtration rate" }
    ]
  },

  {
    id: "ua-urine-culture-panel",
    name: "Urinalysis and Urine Culture Test Panel",
    price: 49,
    category: "kidney",
    description:
      "Screens for urinary tract infections and urinary abnormalities.",
    biomarkers: [
      { name: "Urinalysis", description: "Urine chemistry assessment" },
      { name: "Urine Culture", description: "Bacterial growth evaluation" }
    ]
  },


  // Cancer screening
  //-------------------------
  {
    id: "hla-b27",
    name: "HLA-B27 Disease Association Blood Test",
    category: "Autoimmune",
    subcategory: "Genetic Marker",
    description:
      "Detects HLA-B27 genetic marker associated with inflammatory diseases.",
    specimen: "Blood",
    turnaroundTime: "3-5 Business Days",
    price: 189,
    biomarkers: [
      {
        name: "HLA-B27",
        description:
          "Genetic marker linked to autoimmune joint and spine disorders."
      }
    ],
    symptoms: ["Back pain", "Joint stiffness", "Inflammation"]
  },

  {
    id: "ca-15-3",
    name: "Cancer Antigen (CA) 15-3 Blood Test",
    category: "Cancer Screening",
    subcategory: "Breast Cancer Monitoring",
    description:
      "Monitors breast cancer treatment response and recurrence risk.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 159,
    biomarkers: [
      {
        name: "CA 15-3",
        description:
          "Tumor marker used in breast cancer monitoring."
      }
    ],
    symptoms: ["Cancer monitoring (no early symptoms)"]
  },

  {
    id: "ca-27-29",
    name: "Cancer Antigen (CA) 27.29 Blood Test",
    category: "Cancer Screening",
    subcategory: "Breast Cancer Monitoring",
    description:
      "Used to monitor metastatic breast cancer progression.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 159,
    biomarkers: [
      {
        name: "CA 27-29",
        description:
          "Tumor marker associated with breast cancer activity."
      }
    ],
    symptoms: ["Cancer monitoring"]
  },

  {
    id: "fecal-occult-blood-immunoassay",
    name: "Occult Blood, Fecal (Immunoassay)",
    category: "Cancer Screening",
    subcategory: "Colorectal Screening",
    description:
      "Detects hidden blood in stool to screen for colorectal cancer.",
    specimen: "Stool",
    turnaroundTime: "1-3 Business Days",
    price: 49,
    biomarkers: [
      {
        name: "Fecal Occult Blood",
        description:
          "Detects hidden blood in stool samples."
      }
    ],
    symptoms: ["GI bleeding", "Screening test"]
  },
  {
    id: "ca125",
    name: "Cancer Antigen (CA-125) Serum Test",
    price: 89 + PHYSICIAN_FEE,
    category: "early-detection",
    subcategory: "womens-health",
    description:
      "Measures CA-125 protein levels used in ovarian cancer monitoring and risk assessment.",
    biomarkers: [
      {
        name: "CA-125",
        description: "Ovarian cancer biomarker",
      },
    ],
  },

  {
    id: "psa-free-total-ratio",
    name: "Prostate-Specific Antigen (PSA) Free:Total Ratio",
    price: 79 + PHYSICIAN_FEE,
    category: "cancer",
    description:
      "Helps evaluate prostate cancer risk using PSA fractions.",
    biomarkers: [
      { name: "Free PSA", description: "Unbound PSA" },
      { name: "Total PSA", description: "Overall PSA level" }
    ]
  },

  {
    id: "cea",
    name: "Carcinoembryonic Antigen (CEA) Blood Test",
    price: 69 + PHYSICIAN_FEE,
    category: "cancer",
    description:
      "Cancer monitoring marker commonly used for colorectal and other cancers."
  },

  {
    id: "ca19-9",
    name: "Carbohydrate Antigen (CA) 19-9 Blood Test",
    price: 89 + PHYSICIAN_FEE,
    category: "cancer",
    description:
      "Cancer marker commonly used in pancreatic cancer monitoring."
  },
  {
    id: "afp-serum",
    name: "Alpha-Fetoprotein (AFP) Serum Test",
    price: 55 + 6,
    category: "cancer",
    subcategory: "tumor-marker",
    description:
      "Screens for and monitors liver, testicular, and ovarian cancers.",
    biomarkers: [
      {
        name: "AFP",
        description: "Tumor marker associated with liver and germ cell cancers",
      },
    ],
  },


  // Digestive & Pancreas
  //----------------------
  {
    id: "ova-parasites",
    name: "Ova and Parasites Stool Examination",
    price: 69 + PHYSICIAN_FEE,
    category: "functional",
    subcategory: "gut-health",
    description:
      "Screens for intestinal parasites and gastrointestinal infections.",
    biomarkers: [
      {
        name: "Ova & Parasites",
        description: "Parasitic infection screening",
      },
    ],
  },
  {
    id: "amylase",
    name: "Amylase Serum Test",
    price: 34 + PHYSICIAN_FEE,
    category: "digestive",
    description:
      "Evaluates pancreatic function and digestive disorders."
  },

  {
    id: "calprotectin-stool",
    name: "Calprotectin Stool Test",
    price: 89 + 6,
    category: "functional",
    subcategory: "gut-health",
    description:
      "Detects intestinal inflammation associated with Crohn's disease and ulcerative colitis.",
    biomarkers: [
      {
        name: "Calprotectin",
        description: "Inflammatory marker found in stool",
      },
    ],
  },
  {
    id: "ggt",
    name: "Gamma-Glutamyl Transferase (GGT) Blood Test",
    price: 39 + PHYSICIAN_FEE,
    category: "functional",
    subcategory: "liver-health",
    description:
      "Measures GGT enzyme levels to assess liver function, bile duct health and alcohol-related liver stress.",
    biomarkers: [
      {
        name: "GGT",
        description: "Liver and bile duct enzyme",
      },
    ],
  },



  //--------------------------------
  //STD Testing
  //--------------------------------
  {
    id: "rpr-syphilis",
    name: "RPR (Rapid Plasma Reagin) Syphilis Blood Test",
    category: "STD Testing",
    subcategory: "Syphilis",
    description:
      "Screens and monitors treatment response for syphilis infection.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 59,
    biomarkers: [
      {
        name: "RPR Antibodies",
        description:
          "Detects antibodies associated with syphilis infection."
      }
    ],
    symptoms: ["Rash", "Lesions", "Fatigue"]
  },

  {
    id: "hsv2-igg",
    name: "HSV Type 2 Specific Antibodies IgG",
    category: "STD Testing",
    subcategory: "Herpes"
  },

  {
    id: "hiv-4th-generation",
    name: "HIV-1/2 4th Generation Blood Test",
    price: 59 + PHYSICIAN_FEE,
    category: "infectious-disease",
    subcategory: "screening",
    description:
      "Screens for HIV infection using antibodies and p24 antigen detection.",
    biomarkers: [
      {
        name: "HIV Antibodies",
        description: "HIV immune response marker",
      },
      {
        name: "p24 Antigen",
        description: "Early HIV infection marker",
      },
    ],
  },
  {
    id: "chlamydia-gonorrhea-urine",
    name: "Chlamydia and Gonorrhea Urine Test",
    price: 55,
    category: "std",
    description:
      "Screens for Chlamydia trachomatis and Neisseria gonorrhoeae infections.",
    biomarkers: [
      { name: "Chlamydia", description: "STD screening marker" },
      { name: "Gonorrhea", description: "STD screening marker" }
    ]
  },

  // ===============================
  // INFECTIOUS DISEASE
  // ===============================
  {
    id: "toxoplasma-gondii-igg",
    name: "Toxoplasma Gondii Antibodies Blood Test (IgG)",
    category: "Infectious Disease",
    subcategory: "Parasitic Infection",
    description:
      "Detects past exposure or immunity to Toxoplasma gondii infection.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 99,
    biomarkers: [
      {
        name: "Toxoplasma Gondii IgG Antibodies",
        description:
          "Indicates prior exposure or immunity to Toxoplasma infection."
      }
    ],
    symptoms: ["Flu-like symptoms", "Swollen lymph nodes", "Fatigue"]
  },

  {
    id: "ebv-acute-infection-antibodies",
    name: "Epstein-Barr Virus (EBV) Acute Infection Antibodies Profile",
    category: "Infectious Disease",
    subcategory: "Viral Infection",
    description:
      "Helps diagnose infectious mononucleosis and evaluate EBV infection status.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 149,
    biomarkers: [
      {
        name: "EBV Antibodies Panel",
        description:
          "Detects acute or past Epstein-Barr virus infection markers."
      }
    ],
    symptoms: ["Fatigue", "Fever", "Sore throat", "Swollen glands"]
  },

  {
    id: "giardia-lamblia-stool-eia",
    name: "Giardia Lamblia Stool Test (EIA)",
    category: "Infectious Disease",
    subcategory: "Parasitic Infection",
    description:
      "Detects Giardia parasite in stool for rapid diagnosis of infection.",
    specimen: "Stool",
    turnaroundTime: "1-3 Business Days",
    price: 89,
    biomarkers: [
      {
        name: "Giardia Lamblia Antigen",
        description: "Detects presence of Giardia parasite infection."
      }
    ],
    symptoms: ["Diarrhea", "Bloating", "Abdominal cramps", "Nausea"]
  },

  {
    id: "quantiferon-tb",
    name: "QuantiFERON TB Gold Plus Blood Test",
    price: 99,
    category: "infectious-disease",
    subcategory: "screening",
    description:
      "Screens for latent and active tuberculosis infection.",
    biomarkers: [
      {
        name: "TB Immune Response",
        description: "Tuberculosis screening marker",
      },
    ],
  },
  {
    id: "covid-spike-igg",
    name: "SARS-CoV-2 Spike IgG Antibody",
    category: "Infectious Disease",
    subcategory: "Immunity"
  },

  {
    id: "hepatitis-b-surface-antibody",
    name: "Hepatitis B Surface Antibody Quantitative",
    price: 49 + PHYSICIAN_FEE,
    category: "infectious-disease",
    subcategory: "immunity",
    description:
      "Measures immunity against Hepatitis B from vaccination or prior infection.",
    biomarkers: [
      {
        name: "HBsAb",
        description: "Hepatitis B immunity marker",
      },
    ],
  },

  {
    id: "mmr-vzv-immunity",
    name: "MMR and Varicella Immunity Panel",
    category: "Infectious Disease",
    subcategory: "Immunity"
  },
  {
    id: "hsv-1-2-igg",
    name: "Herpes Simplex Virus (HSV) Types 1 and 2 Antibodies Blood Test, IgG",
    price: 59 + 6,
    category: "infectious-disease",
    subcategory: "std",
    description:
      "Detects prior exposure to HSV-1 and HSV-2 through IgG antibodies.",
    biomarkers: [
      {
        name: "HSV-1 IgG",
        description: "Past exposure to oral herpes virus",
      },
      {
        name: "HSV-2 IgG",
        description: "Past exposure to genital herpes virus",
      },
    ],
  },

  //Hormones & Men's Health
  {
    id: "estradiol",
    name: "Estradiol (E2) Blood Test",
    price: 45,
    category: "hormone",
    subcategory: "sex-hormones",
    description:
      "Measures estrogen levels in women and men.",
    biomarkers: [
      {
        name: "Estradiol",
        description: "Primary estrogen hormone",
      },
    ],
  },
  {
    id: "testosterone-free-total",
    name: "Free and Total Testosterone Blood Test",
    price: 79,
    category: "hormone",
    subcategory: "mens-health",
    description:
      "Measures free and total testosterone levels for hormone optimization.",
    biomarkers: [
      {
        name: "Total Testosterone",
        description: "Total circulating testosterone",
      },
      {
        name: "Free Testosterone",
        description: "Bioavailable testosterone",
      },
    ],
  },
  {
    id: "progesterone",
    name: "Progesterone Blood Test",
    price: 45,
    category: "hormone",
    subcategory: "womens-health",
    description:
      "Measures progesterone levels for fertility and hormone balance.",
    biomarkers: [
      {
        name: "Progesterone",
        description: "Reproductive hormone",
      },
    ],
  },
  {
    id: "cortisol-am",
    name: "Cortisol Blood Test, AM",
    price: 69,
    category: "hormone",
    subcategory: "adrenal-health",
    description:
      "Measures morning cortisol levels to evaluate adrenal gland function and stress response.",
    biomarkers: [
      {
        name: "Cortisol",
        description: "Primary stress hormone",
      },
    ],
  },

  {
    id: "testosterone-total",
    name: "Testosterone Total Serum Test",
    price: 49,
    category: "hormone",
    subcategory: "mens-health",
    description:
      "Measures total testosterone levels to assess hormone balance and androgen status.",
    biomarkers: [
      {
        name: "Total Testosterone",
        description: "Primary male androgen hormone",
      },
    ],
  },
  {
    id: "free-t3-free-t4",
    name: "Free T3 and Free T4 Thyroid Panel",
    price: 69,
    category: "hormone",
    subcategory: "thyroid",
    description:
      "Evaluates active thyroid hormone levels when thyroid dysfunction is suspected.",
    biomarkers: [
      {
        name: "Free T3",
        description: "Active thyroid hormone",
      },
      {
        name: "Free T4",
        description: "Thyroid hormone precursor",
      },
    ],
  },
  {
    id: "t4-tsh-panel",
    name: "Free T4 + TSH Thyroid Panel",
    price: 59,
    category: "hormone",
    subcategory: "thyroid",
    description:
      "Screens for thyroid dysfunction and evaluates thyroid hormone regulation.",
    biomarkers: [
      {
        name: "TSH",
        description: "Pituitary thyroid regulator",
      },
      {
        name: "Free T4",
        description: "Primary thyroid hormone",
      },
    ],
  },
  {
    id: "tsh",
    name: "Thyroid Stimulating Hormone (TSH) Blood Test",
    price: 35,
    category: "hormone",
    subcategory: "thyroid",
    description:
      "Screens for hypothyroidism and hyperthyroidism.",
    biomarkers: [
      {
        name: "TSH",
        description: "Primary thyroid regulation hormone",
      },
    ],
  },
  {
    id: "shbg",
    name: "Sex Hormone Binding Globulin (SHBG) Serum Test",
    price: 59,
    category: "hormone",
    subcategory: "sex-hormones",
    description:
      "Measures SHBG levels to assess testosterone availability and hormone balance.",
    biomarkers: [
      {
        name: "SHBG",
        description: "Protein that binds testosterone and estrogen",
      },
    ],
  },
  {
    id: "psa",
    name: "Prostate-Specific Antigen (PSA) Serum Test",
    price: 49,
    category: "early-detection",
    subcategory: "mens-health",
    description:
      "Screens for prostate cancer and other prostate conditions.",
    biomarkers: [
      {
        name: "PSA",
        description: "Prostate-specific antigen",
      },
    ],
  },
  {
    id: "dhea-s",
    name: "Dehydroepiandrosterone Sulfate (DHEA-S) Blood Test",
    price: 69,
    category: "hormone",
    subcategory: "adrenal-health",
    description:
      "Measures DHEA-S levels to evaluate adrenal gland function and androgen production.",
    biomarkers: [
      {
        name: "DHEA-S",
        description: "Adrenal androgen hormone",
      },
    ],
  },


  {
    id: "testosterone-total-male",
    name: "Testosterone Total Blood Test, Male Only",
    price: 49 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Measures total testosterone levels for hormonal health."
  },

  {
    id: "testosterone-dialysis-total",
    name: "Testosterone Free (Dialysis) and Total Testosterone",
    price: 129 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Gold-standard testosterone assessment using equilibrium dialysis."
  },

  {
    id: "dht",
    name: "Dihydrotestosterone (DHT) Blood Test, LC/MS",
    price: 89 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Evaluates DHT levels associated with hair loss and prostate health."
  },

  {
    id: "cortisol-random",
    name: "Cortisol Blood Test, Random Serum",
    price: 45 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Measures cortisol production and adrenal function."
  },

  {
    id: "lh-serum",
    name: "Luteinizing Hormone (LH) Serum Test",
    category: "Hormones",
    subcategory: "Reproductive Hormones"
  },

  {
    id: "testosterone-free-bioavailable-total",
    name: "Testosterone Free Bioavailable and Total",
    category: "Hormones",
    subcategory: "Androgens"
  },

  {
    id: "cortisol-urine-24hr",
    name: "Cortisol Urine Test, 24 Hour",
    category: "Hormones",
    subcategory: "Adrenal Health"
  },

  {
    id: "testosterone-free-serum",
    name: "Testosterone Free Serum Test",
    price: 55,
    category: "hormone",
    description:
      "Measures free circulating testosterone levels.",
    biomarkers: [
      { name: "Free Testosterone", description: "Active testosterone fraction" }
    ]
  },

  {
    id: "estrogens-total",
    name: "Estrogens Blood Test, Total",
    price: 52 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Measures total estrogen hormones in men and women.",
    biomarkers: [
      { name: "Total Estrogens", description: "Combined estrogen hormones" }
    ]
  },


  {
    id: "pth-intact",
    name: "Parathyroid Hormone (PTH) Intact Blood Test",
    price: 55 + PHYSICIAN_FEE,
    category: "hormone",
    description:
      "Evaluates parathyroid gland function and calcium regulation.",
    biomarkers: [
      { name: "PTH", description: "Parathyroid hormone level" }
    ]
  },

  //Functional Thyroid
  {
    id: "tsi",
    name: "Thyroid-Stimulating Immunoglobulin (TSI) Blood Test",
    category: "Thyroid",
    price: 89,
    specimen: "Blood",
    description:
      "Measures TSI antibodies to help diagnose Graves disease and autoimmune hyperthyroidism.",
    biomarkers: ["TSI"],
    symptoms: ["Weight Loss", "Palpitations", "Hyperthyroidism"],
  },

  {
    id: "free-t3",
    name: "Tri-Iodothyronine (T3) Free Serum Test",
    price: 42 + PHYSICIAN_FEE,
    category: "thyroid",
    description:
      "Measures active thyroid hormone levels."
  },
  {
    id: "tsh",
    name: "Thyroid-Stimulating Hormone (TSH) Blood Test",
    price: 35,
    category: "hormone",
    subcategory: "thyroid",
    description:
      "Measures TSH levels to screen for thyroid dysfunction including hypothyroidism and hyperthyroidism.",
    biomarkers: [
      {
        name: "TSH",
        description: "Primary thyroid regulatory hormone",
      },
    ],
  },

  {
    id: "reverse-t3",
    name: "Reverse T3 Blood Test, LC/MS/MS",
    price: 89 + PHYSICIAN_FEE,
    category: "thyroid",
    description:
      "Evaluates thyroid conversion efficiency and metabolism."
  },
  {
    id: "iodine",
    name: "Iodine Blood Test",
    category: "Thyroid",
    subcategory: "Nutrient Support"
  },

  {
    id: "tsi",
    name: "Thyroid Stimulating Immunoglobulin (TSI)",
    category: "Thyroid",
    subcategory: "Graves Disease"
  },

  {
    id: "selenium",
    name: "Selenium Blood Test",
    category: "Thyroid",
    subcategory: "Nutrient Support"
  },

  {
    id: "t4-free-direct",
    name: "Thyroxine (T4) Free Direct Serum Test",
    price: 40,
    category: "thyroid",
    description:
      "Evaluates thyroid hormone production and thyroid gland function.",
    biomarkers: [
      { name: "Free T4", description: "Unbound thyroid hormone" }
    ]
  },

  //Vitamins & Nutrients
  {
    id: "intrinsic-factor-blocking-antibody",
    name: "Intrinsic Factor Blocking Antibody Blood Test",
    category: "Vitamins & Nutrition",
    price: 89,
    specimen: "Blood",
    description:
      "Checks for antibodies that interfere with vitamin B12 absorption and helps diagnose pernicious anemia.",
    biomarkers: ["Intrinsic Factor Antibodies"],
    symptoms: ["Fatigue", "Anemia", "Numbness", "Brain Fog"],
  },
  {
    id: "zinc-rbc",
    name: "Zinc Blood Test (RBC)",
    category: "Vitamins & Nutrition",
    subcategory: "Minerals",
    description:
      "Measures intracellular zinc levels for deficiency or excess evaluation.",
    specimen: "Blood",
    turnaroundTime: "2-4 Business Days",
    price: 89,
    biomarkers: [
      {
        name: "RBC Zinc",
        description:
          "Measures zinc stored inside red blood cells for long-term status."
      }
    ],
    symptoms: ["Hair loss", "Weak immunity", "Slow wound healing"]
  },

  {
    id: "vitamin-k1",
    name: "Vitamin K1 Blood Test",
    category: "Vitamins & Nutrition",
    subcategory: "Fat-Soluble Vitamins",
    description:
      "Assesses vitamin K levels related to blood clotting and bone health.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 119,
    biomarkers: [
      {
        name: "Vitamin K1",
        description:
          "Essential for blood clotting and bone metabolism."
      }
    ],
    symptoms: ["Easy bruising", "Bleeding issues"]
  },

  {
    id: "zinc-blood",
    name: "Zinc Blood Test",
    price: 49 + PHYSICIAN_FEE,
    category: "longevity",
    subcategory: "nutrients",
    description:
      "Measures zinc levels to evaluate nutritional status, immune health and hormone function.",
    biomarkers: [
      {
        name: "Zinc",
        description: "Essential trace mineral",
      },
    ],
  },

  {
    id: "iron-serum",
    name: "Iron Serum Test",
    price: 34,
    category: "nutrition",
    description:
      "Measures serum iron levels to evaluate iron deficiency, anemia, and iron overload.",
    biomarkers: [
      { name: "Serum Iron", description: "Circulating iron level" }
    ]
  },
  {
    id: "selenium",
    name: "Selenium Blood Test",
    category: "Vitamins & Nutrition",
    subcategory: "Minerals"
  },

  {
    id: "calcium-serum",
    name: "Calcium Serum Test",
    category: "Vitamins & Nutrition",
    subcategory: "Minerals"
  },

  {
    id: "vitamin-c",
    name: "Vitamin C Blood Test",
    category: "Vitamins & Nutrition",
    subcategory: "Vitamins"
  },

  {
    id: "iodine",
    name: "Iodine Blood Test",
    category: "Vitamins & Nutrition",
    subcategory: "Minerals"
  },

  {
    id: "potassium",
    name: "Potassium Blood Test",
    category: "Vitamins & Nutrition",
    subcategory: "Electrolytes"
  },

  {
    id: "electrolyte-panel",
    name: "Electrolyte Blood Test Panel",
    category: "Vitamins & Nutrition",
    subcategory: "Electrolytes"
  },

  {
    id: "iron-tibc-ferritin",
    name: "Iron, TIBC and Ferritin Panel",
    category: "Vitamins & Nutrition",
    subcategory: "Iron Status"
  },
  {
    id: "vitamin-b6",
    name: "Vitamin B6 Blood Test",
    price: 55 + PHYSICIAN_FEE,
    category: "vitamin",
    description:
      "Measures Vitamin B6 status."
  },

  {
    id: "mma",
    name: "Methylmalonic Acid (MMA) Serum Test",
    price: 65 + PHYSICIAN_FEE,
    category: "vitamin",
    description:
      "Highly sensitive marker for Vitamin B12 deficiency."
  },

  {
    id: "copper-serum",
    name: "Copper Serum Test",
    price: 55 + PHYSICIAN_FEE,
    category: "mineral",
    description:
      "Evaluates copper status and nutrient balance."
  },

  {
    id: "zinc-blood",
    name: "Zinc Blood Test",
    price: 59 + PHYSICIAN_FEE,
    category: "mineral",
    description:
      "Measures zinc levels to identify deficiencies affecting immunity and metabolism."
  },


  {
    id: "vitamin-b1-whole-blood",
    name: "Vitamin B1 Whole Blood Test",
    price: 65 + 6,
    category: "functional",
    subcategory: "nutrient",
    description:
      "Measures vitamin B1 (thiamine) levels to detect nutritional deficiencies.",
    biomarkers: [
      {
        name: "Vitamin B1",
        description: "Essential nutrient for energy production and nerve health",
      },
    ],
  },

  {
    id: "phosphorus-serum",
    name: "Phosphorus Serum Test",
    price: 28,
    category: "nutrition",
    description:
      "Measures phosphate levels to evaluate mineral balance.",
    biomarkers: [
      { name: "Phosphorus", description: "Mineral balance marker" }
    ]
  },

  {
    id: "folate-serum",
    name: "Folate (Folic Acid) Serum Test",
    price: 33,
    category: "nutrition",
    description:
      "Measures folate levels to evaluate deficiency.",
    biomarkers: [
      { name: "Folate", description: "Vitamin B9 status" }
    ]
  },

  //Cardiovascular / Functional Cardiology
  {
    id: "hs-crp",
    name: "C-Reactive Protein (hs-CRP) Cardiac Risk Assessment",
    price: 45,
    category: "cardio",
    subcategory: "inflammation",
    description:
      "Measures low-grade inflammation associated with cardiovascular disease risk.",
    biomarkers: [
      {
        name: "hs-CRP",
        description: "Inflammation and cardiac risk marker",
      },
    ],
  },


  {
    id: "lipid-panel-ratio",
    name: "Lipid Panel with Total Cholesterol / HDL Ratio",
    price: 49 + PHYSICIAN_FEE,
    category: "cardio",
    subcategory: "heart-health",
    description:
      "Measures cholesterol fractions and cholesterol-to-HDL ratio for advanced cardiovascular risk assessment.",
    biomarkers: [
      {
        name: "Total Cholesterol",
        description: "Overall cholesterol level",
      },
      {
        name: "HDL",
        description: "Protective cholesterol",
      },
      {
        name: "LDL",
        description: "Atherogenic cholesterol",
      },
      {
        name: "Triglycerides",
        description: "Blood fat marker",
      },
      {
        name: "TC/HDL Ratio",
        description: "Cardiovascular risk indicator",
      },
    ],
  },

  {
    id: "lipid-panel",
    name: "Lipid Panel Blood Test",
    price: 39,
    category: "cardio",
    subcategory: "heart-health",
    description:
      "Measures cholesterol and triglycerides to assess cardiovascular disease risk.",
    biomarkers: [
      { name: "Total Cholesterol", description: "Overall cholesterol level" },
      { name: "LDL Cholesterol", description: "Bad cholesterol" },
      { name: "HDL Cholesterol", description: "Protective cholesterol" },
      { name: "Triglycerides", description: "Blood fat level" },
    ],
  },
  {
    id: "lipid-panel",
    name: "Lipid Panel Blood Test",
    price: 39,
    category: "cardio",
    subcategory: "heart-health",
    description:
      "Measures good and bad cholesterol levels to assess cardiovascular disease risk, including heart attack and stroke.",
    biomarkers: [
      { name: "Total Cholesterol", description: "Overall cholesterol level" },
      { name: "HDL Cholesterol", description: "Protective cholesterol" },
      { name: "LDL Cholesterol", description: "Atherogenic cholesterol" },
      { name: "Triglycerides", description: "Blood fats linked to metabolic health" },
    ],
  },

  {
    id: "cardioiq-hscrp",
    name: "Cardio IQ® High Sensitivity CRP (hs-CRP)",
    price: 39 + PHYSICIAN_FEE,
    category: "cardio",
    description:
      "Predicts cardiovascular risk through low-grade inflammation measurement."
  },

  {
    id: "lipid-panel-ldl-hdl",
    name: "Lipid Panel Blood Test With LDL:HDL Ratio",
    price: 41 + PHYSICIAN_FEE,
    category: "cardiovascular",
    description:
      "Evaluates cholesterol levels and cardiovascular risk.",
    biomarkers: [
      { name: "Total Cholesterol", description: "Total cholesterol level" },
      { name: "LDL", description: "Bad cholesterol" },
      { name: "HDL", description: "Good cholesterol" },
      { name: "LDL/HDL Ratio", description: "Cardiovascular risk indicator" }
    ]
  },

  {
    id: "homocysteine",
    name: "Homocysteine Blood Test",
    price: 45 + PHYSICIAN_FEE,
    category: "cardio",
    description:
      "Evaluates cardiovascular risk and methylation status."
  },

  {
    id: "apob",
    name: "Apolipoprotein B Blood Test",
    price: 55 + PHYSICIAN_FEE,
    category: "cardio",
    description:
      "Advanced cardiovascular risk marker superior to LDL alone."
  },
  {
    id: "nt-pro-bnp",
    name: "NT-pro BNP Blood Test",
    category: "Heart Health",
    subcategory: "Heart Failure",
    description:
      "Helps diagnose congestive heart failure (CHF) by measuring cardiac stress markers.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 149,
    biomarkers: [
      {
        name: "NT-proBNP",
        description:
          "Hormone released by the heart under stress or strain."
      }
    ],
    symptoms: ["Shortness of breath", "Fatigue", "Swelling"]
  },

  {
    id: "vldl-cholesterol",
    name: "VLDL Cholesterol Blood Test",
    category: "Heart Health",
    subcategory: "Lipid Panel",
    description:
      "Assesses cardiovascular risk by measuring very-low-density lipoprotein cholesterol.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 69,
    biomarkers: [
      {
        name: "VLDL Cholesterol",
        description:
          "Type of cholesterol linked to triglyceride transport and heart disease risk."
      }
    ],
    symptoms: ["High cholesterol", "No symptoms (screening)"]
  },

  {
    id: "lipoprotein-a",
    name: "Lipoprotein (a) Blood Test",
    price: 65 + PHYSICIAN_FEE,
    category: "cardio",
    description:
      "Genetic cardiovascular risk marker linked to premature heart disease."
  },

  {
    id: "bnp",
    name: "B-Type Natriuretic Peptide (BNP) Blood Test",
    category: "Heart Health",
    subcategory: "Heart Failure"
  },

  {
    id: "nmr-lipoprofile",
    name: "NMR LipoProfile With Insulin Resistance Markers",
    category: "Heart Health",
    subcategory: "Advanced Lipids"
  },

  {
    id: "cardioiq-a1c",
    name: "Cardio IQ Hemoglobin A1c",
    category: "Heart Health",
    subcategory: "Cardiometabolic Risk"
  },
  {
    id: "ctelopeptide-ctx",
    name: "C-Telopeptide (CTX) Blood Test",
    category: "Bone Health",
    subcategory: "Osteoporosis",
    description:
      "Measures bone resorption activity for osteoporosis monitoring.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 149,
    biomarkers: [
      {
        name: "CTX",
        description:
          "Marker of bone breakdown and resorption activity."
      }
    ],
    symptoms: ["Bone loss", "Fracture risk"]
  },

  {
    id: "cortisol-pm",
    name: "Cortisol Blood Test (PM)",
    category: "Hormones",
    subcategory: "Adrenal Function",
    description:
      "Measures afternoon cortisol levels to evaluate adrenal function.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 89,
    biomarkers: [
      {
        name: "Cortisol (PM)",
        description:
          "Stress hormone measured in the afternoon."
      }
    ],
    symptoms: ["Fatigue", "Stress", "Sleep issues"]
  },
  //----------------------------
  //Diabetes & Metabolic
  //----------------------------
  {
    id: "hemoglobin-a1c",
    name: "Hemoglobin (Hb) A1c Blood Test",
    price: 35,
    category: "metabolic",
    subcategory: "diabetes",
    description:
      "Measures average blood glucose over the previous 2-3 months.",
    biomarkers: [
      {
        name: "Hemoglobin A1c",
        description: "Average glucose marker",
      },
    ],
  },

  {
    id: "fasting-insulin",
    name: "Insulin Fasting Blood Test",
    price: 45,
    category: "metabolic",
    subcategory: "insulin-resistance",
    description:
      "Measures fasting insulin levels to evaluate insulin resistance, metabolic syndrome, and diabetes risk.",
    biomarkers: [
      {
        name: "Fasting Insulin",
        description: "Hormone regulating blood sugar",
      },
    ],
  },
  {
    id: "glucose-plasma",
    name: "Glucose Plasma Test",
    category: "Diabetes & Metabolic",
    subcategory: "Glucose Control"
  },
  {
    id: "hemoglobin-a1c",
    name: "Hemoglobin (Hb) A1c Blood Test",
    price: 35,
    category: "metabolic",
    subcategory: "diabetes",
    description:
      "Calculates average blood glucose levels over the previous 2-3 months and helps evaluate diabetes and insulin resistance.",
    biomarkers: [
      {
        name: "Hemoglobin A1c",
        description: "Average blood sugar marker over 90 days",
      },
    ],
  },
  {
    id: "leptin",
    name: "Leptin Blood Test",
    category: "Diabetes & Metabolic",
    subcategory: "Weight Management"
  },

  {
    id: "gestational-glucose",
    name: "Glucose Blood Test, Gestational Screen",
    category: "Diabetes & Metabolic",
    subcategory: "Pregnancy Diabetes"
  },

  {
    id: "glucose-serum",
    name: "Glucose Serum Test",
    price: 24 + PHYSICIAN_FEE,
    category: "metabolic",
    description:
      "Measures blood sugar levels for diabetes screening.",
    biomarkers: [
      { name: "Glucose", description: "Blood sugar level" }
    ]
  },

  {
    id: "a1c-eag",
    name: "Hemoglobin (Hb) A1c With eAG Blood Test",
    price: 41 + PHYSICIAN_FEE,
    category: "diabetes",
    description:
      "Measures average blood sugar levels over the previous 2-3 months.",
    biomarkers: [
      { name: "Hemoglobin A1c", description: "Average blood glucose marker" },
      { name: "Estimated Average Glucose", description: "Calculated average glucose" }
    ]
  },

  // ===============================
  // GUT HEALTH
  // ===============================
  {
    id: "candida-antibodies",
    name: "Candida Antibodies Blood Test",
    category: "Gut Health",
    subcategory: "Microbiome"
  },
  {
    id: "lipase",
    name: "Lipase Serum Test",
    price: 39 + PHYSICIAN_FEE,
    category: "digestive",
    description:
      "Measures pancreatic enzyme levels used to diagnose pancreatitis."
  },

  {
    id: "ova-parasites",
    name: "Ova and Parasites Examination Stool Test",
    price: 59 + PHYSICIAN_FEE,
    category: "digestive",
    description:
      "Detects parasitic intestinal infections."
  },

  {
    id: "fecal-lactoferrin",
    name: "Fecal Lactoferrin Stool Test",
    category: "Gut Health",
    subcategory: "Inflammation"
  },
  {
    id: "h-pylori-antigen-stool",
    name: "Helicobacter pylori (H. Pylori) Antigen Stool Test",
    price: 69 + PHYSICIAN_FEE,
    category: "gut-health",
    subcategory: "infection",
    description:
      "Detects H. pylori bacteria associated with ulcers, gastritis, and digestive symptoms.",
    biomarkers: [
      {
        name: "H. pylori Antigen",
        description: "Evidence of active H. pylori infection",
      },
    ],
  },

  {
    id: "h-pylori-urea-breath",
    name: "Helicobacter pylori (H. pylori) Urea Breath Test",
    price: 99 + PHYSICIAN_FEE,
    category: "gut-health",
    subcategory: "infection",
    description:
      "Detects active H. pylori infection through exhaled carbon dioxide.",
    biomarkers: [
      {
        name: "Urea Breath Result",
        description: "Active H. pylori detection",
      },
    ],
  },

  // ===============================
  // MAST CELL / ALLERGY
  // ===============================

  {
    id: "histamine-determination",
    name: "Histamine Determination Blood Test",
    price: 95 + PHYSICIAN_FEE,
    category: "allergy",
    subcategory: "mast-cell",
    description:
      "Measures circulating histamine levels associated with mast cell activation and allergic reactions.",
    biomarkers: [
      {
        name: "Histamine",
        description: "Mediator involved in allergic reactions",
      },
    ],
  },

  // ===============================
  // COAGULATION
  // ===============================

  {
    id: "fibrinogen-activity",
    name: "Fibrinogen Activity Blood Test",
    price: 55 + PHYSICIAN_FEE,
    category: "cardiovascular",
    subcategory: "coagulation",
    description:
      "Evaluates fibrinogen activity and blood clotting function.",
    biomarkers: [
      {
        name: "Fibrinogen Activity",
        description: "Clotting factor functionality",
      },
    ],
  },

  // ===============================
  // INFECTIOUS DISEASE
  // ===============================
  {
    id: "lyme-igg-igm",
    name: "Lyme Disease Antibodies Blood Test, IgG and IgM",
    price: 75 + PHYSICIAN_FEE,
    category: "infectious-disease",
    description:
      "Detects antibodies associated with Lyme disease.",
    biomarkers: [
      { name: "Lyme IgG", description: "Past exposure marker" },
      { name: "Lyme IgM", description: "Recent exposure marker" }
    ]
  },
  {
    id: "cmv-igm",
    name: "Cytomegalovirus (CMV) Antibodies Blood Test, IgM",
    price: 69 + PHYSICIAN_FEE,
    category: "infectious-disease",
    subcategory: "viral",
    description:
      "Detects recent or active Cytomegalovirus infection.",
    biomarkers: [
      {
        name: "CMV IgM",
        description: "Marker of active CMV infection",
      },
    ],
  },

  {
    id: "hepatitis-b-surface-antigen",
    name: "Hepatitis B Surface Antigen Blood Test",
    price: 49 + PHYSICIAN_FEE,
    category: "infectious-disease",
    subcategory: "hepatitis",
    description:
      "Screens for active Hepatitis B infection.",
    biomarkers: [
      {
        name: "HBsAg",
        description: "Hepatitis B surface antigen",
      },
    ],
  },

  {
    id: "hepatitis-c-antibody",
    name: "Hepatitis C Antibody Blood Test",
    price: 39 + PHYSICIAN_FEE,
    category: "infectious-disease",
    description:
      "Screens for hepatitis C infection.",
    biomarkers: [
      { name: "HCV Antibody", description: "Hepatitis C immune response marker" }
    ]
  },

  {
    id: "vzv-igg",
    name: "Varicella Zoster Virus (VZV) Antibodies Blood Test",
    price: 55 + PHYSICIAN_FEE,
    category: "infectious-disease",
    description:
      "Measures immunity from chickenpox infection or vaccination.",
    biomarkers: [
      { name: "VZV IgG", description: "Varicella immunity marker" }
    ]
  },



  // ===============================
  // VITAMINS
  // ===============================

  {
    id: "vitamin-d-125",
    name: "Vitamin D 1,25 Dihydroxy (Calcitriol) Blood Test",
    price: 89 + PHYSICIAN_FEE,
    category: "functional",
    subcategory: "vitamin",
    description:
      "Measures active vitamin D hormone levels.",
    biomarkers: [
      {
        name: "Calcitriol",
        description: "Active vitamin D metabolite",
      },
    ],
  },

  {
    id: "vitamin-a-serum",
    name: "Vitamin A Serum Test",
    price: 79 + PHYSICIAN_FEE,
    category: "functional",
    subcategory: "vitamin",
    description:
      "Measures vitamin A levels to assess nutritional status.",
    biomarkers: [
      {
        name: "Vitamin A",
        description: "Fat-soluble vitamin important for vision and immunity",
      },
    ],
  },

  // ===============================
  // LIVER / METABOLIC
  // ===============================
  {
    id: "bilirubin-total-direct",
    name: "Bilirubin Total and Direct Blood Test",
    category: "Liver Health",
    subcategory: "Liver Function",
    description:
      "Measures bilirubin levels to assess liver function and bile flow.",
    specimen: "Blood",
    turnaroundTime: "1-3 Business Days",
    price: 59,
    biomarkers: [
      {
        name: "Total Bilirubin",
        description:
          "Measures total bilirubin from red blood cell breakdown."
      },
      {
        name: "Direct Bilirubin",
        description:
          "Measures conjugated bilirubin processed by the liver."
      }
    ],
    symptoms: ["Jaundice", "Dark urine", "Fatigue", "Abdominal pain"]
  },

  {
    id: "creatinine-serum",
    name: "Creatinine Serum Test",
    category: "Kidney Health",
    subcategory: "Renal Function",
    description:
      "Measures creatinine levels to evaluate kidney function.",
    specimen: "Blood",
    turnaroundTime: "1-2 Business Days",
    price: 49,
    biomarkers: [
      {
        name: "Serum Creatinine",
        description:
          "Waste product filtered by kidneys; elevated levels may indicate dysfunction."
      }
    ],
    symptoms: ["Swelling", "Fatigue", "Urination changes"]
  },

  {
    id: "hepatic-function-panel",
    name: "Hepatic Function (Liver) Panel",
    price: 45,
    category: "functional",
    subcategory: "liver-health",
    description:
      "Evaluates liver health by measuring liver enzymes, proteins and bilirubin.",
    biomarkers: [
      { name: "ALT", description: "Liver enzyme" },
      { name: "AST", description: "Liver enzyme" },
      { name: "Albumin", description: "Liver protein synthesis" },
      { name: "Bilirubin", description: "Liver processing marker" },
      { name: "Alkaline Phosphatase", description: "Bile duct marker" },
    ],
  },
  {
    id: "ammonia-plasma",
    name: "Ammonia Plasma Test",
    price: 75 + PHYSICIAN_FEE,
    category: "metabolic",
    subcategory: "liver",
    description:
      "Measures blood ammonia levels associated with liver dysfunction and metabolic disorders.",
    biomarkers: [
      {
        name: "Ammonia",
        description: "Waste product processed by the liver",
      },
    ],
  },

  {
    id: "bmp8",
    name: "Basic Metabolic Panel (BMP8)",
    price: 35 + PHYSICIAN_FEE,
    category: "metabolic",
    description:
      "Evaluates electrolytes, kidney function, glucose, and calcium levels.",
    biomarkers: [
      { name: "Glucose", description: "Blood sugar level" },
      { name: "Creatinine", description: "Kidney function marker" },
      { name: "Calcium", description: "Mineral balance" }
    ]
  },

  // ===============================
  // AUTOIMMUNE
  // ===============================
  {
    id: "thyroid-stimulating-immunoglobulin-tsi",
    name: "Thyroid-Stimulating Immunoglobulin (TSI) Blood Test",
    category: "Thyroid",
    subcategory: "Autoimmune",
    description:
      "Measures TSI levels to help screen for Graves' disease and other thyroid-related disorders.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 129,
    biomarkers: [
      {
        name: "Thyroid-Stimulating Immunoglobulin (TSI)",
        description:
          "Antibodies that stimulate the thyroid gland and may indicate Graves' disease."
      }
    ],
    symptoms: ["Rapid heartbeat", "Weight loss", "Anxiety", "Tremors"]
  },

  {
    id: "thyroid-antithyroglobulin-antibody",
    name: "Thyroid Antithyroglobulin Antibody (TAA) Blood Test",
    category: "Thyroid",
    subcategory: "Autoimmune",
    description:
      "Measures TAA levels to screen for autoimmune thyroid disorders such as thyroiditis.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 109,
    biomarkers: [
      {
        name: "Thyroglobulin Antibodies (TAA)",
        description:
          "Autoantibodies that may indicate autoimmune thyroid disease."
      }
    ],
    symptoms: ["Fatigue", "Weight changes", "Hair loss", "Cold intolerance"]
  },
  {
    id: "intrinsic-factor-blocking-antibody",
    name: "Intrinsic Factor Blocking Antibody Blood Test",
    category: "Autoimmune",
    subcategory: "Vitamin B12 / Pernicious Anemia",
    description:
      "Checks for antibodies that block vitamin B12 absorption, helping diagnose pernicious anemia.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 129,
    biomarkers: [
      {
        name: "Intrinsic Factor Blocking Antibodies",
        description:
          "Autoantibodies that interfere with vitamin B12 absorption in the gut."
      }
    ],
    symptoms: ["Fatigue", "Weakness", "Numbness", "Anemia"]
  },
  {
    id: "tpo-antibodies",
    name: "Thyroid Peroxidase (TPO) Antibodies Blood Test",
    price: 59 + PHYSICIAN_FEE,
    category: "autoimmune",
    subcategory: "thyroid",
    description:
      "Detects autoimmune thyroid disease including Hashimoto's thyroiditis and Graves' disease.",
    biomarkers: [
      {
        name: "TPO Antibodies",
        description: "Autoimmune thyroid marker",
      },
    ],
  },
  {
    id: "ana-screen",
    name: "ANA Screen, IFA with Reflex to Titer and Pattern",
    price: 99,
    category: "autoimmune",
    subcategory: "immune-health",
    description:
      "Screens for antinuclear antibodies associated with autoimmune diseases such as lupus and connective tissue disorders.",
    biomarkers: [
      {
        name: "ANA",
        description: "Antinuclear antibodies",
      },
      {
        name: "ANA Titer",
        description: "Antibody concentration level",
      },
      {
        name: "ANA Pattern",
        description: "Autoimmune disease pattern analysis",
      },
    ],
  },
  {
    id: "rheumatoid-factor",
    name: "Rheumatoid Factor (RA) Blood Test",
    price: 45 + PHYSICIAN_FEE,
    category: "autoimmune",
    description:
      "Screens for rheumatoid arthritis and autoimmune disorders.",
    biomarkers: [
      { name: "Rheumatoid Factor", description: "Autoimmune antibody marker" }
    ]
  },
  {
    id: "anti-dsdna",
    name: "Anti-dsDNA (Double-stranded) Antibodies Blood Test",
    price: 95 + PHYSICIAN_FEE,
    category: "autoimmune",
    subcategory: "lupus",
    description:
      "Helps diagnose and monitor systemic lupus erythematosus (SLE).",
    biomarkers: [
      {
        name: "Anti-dsDNA",
        description: "Autoantibody associated with lupus",
      },
    ],
  },

  {
    id: "complement-c4",
    name: "Complement C4 Blood Test",
    price: 59 + PHYSICIAN_FEE,
    category: "autoimmune",
    subcategory: "immune",
    description:
      "Measures complement C4 protein involved in immune function.",
    biomarkers: [
      {
        name: "Complement C4",
        description: "Immune system protein",
      },
    ],
  },

  {
    id: "sjogrens-ssa-ssb",
    name: "Sjogren's Anti SS-A and SS-B Blood Test",
    category: "Autoimmune",
    subcategory: "Sjogrens Syndrome"
  },

  {
    id: "ccp-antibody",
    name: "Cyclic Citrullinated Peptide (CCP) Antibody Blood Test",
    category: "Autoimmune",
    subcategory: "Rheumatoid Arthritis"
  },

  {
    id: "complement-c3",
    name: "Complement C3 Blood Test",
    category: "Autoimmune",
    subcategory: "Immune Function"
  },

  // ===============================
  // FERTILITY
  // ===============================
  {
    id: "anti-mullerian-hormone-amh",
    name: "Anti-Mullerian Hormone (AMH) Blood Test",
    category: "Fertility",
    subcategory: "Women's Reproductive Health",
    description:
      "Assesses ovarian reserve and fertility potential in women.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 139,
    biomarkers: [
      {
        name: "Anti-Mullerian Hormone (AMH)",
        description:
          "Hormone that reflects ovarian egg reserve and fertility potential."
      }
    ],
    symptoms: ["Irregular cycles", "Fertility concerns", "Hormonal imbalance"]
  },


  {
    id: "estradiol-sensitive",
    name: "Estradiol (E2) Sensitive LC/MS-MS",
    price: 79 + PHYSICIAN_FEE,
    category: "hormone",
    subcategory: "sex-hormones",
    description:
      "Highly sensitive estradiol test commonly used for fertility, hormone optimization and TRT monitoring.",
    biomarkers: [
      {
        name: "Sensitive Estradiol",
        description: "Ultra-sensitive estrogen measurement",
      },
    ],
  },
  {
    id: "fsh-lh-panel",
    name: "FSH and LH Blood Test Panel",
    price: 69 + PHYSICIAN_FEE,
    category: "hormone",
    subcategory: "fertility",
    description:
      "Evaluates fertility, reproductive health and pituitary function.",
    biomarkers: [
      {
        name: "FSH",
        description: "Follicle stimulating hormone",
      },
      {
        name: "LH",
        description: "Luteinizing hormone",
      },
    ],
  },

  {
    id: "prolactin",
    name: "Prolactin Serum Test",
    price: 49 + PHYSICIAN_FEE,
    category: "hormone",
    subcategory: "pituitary",
    description:
      "Measures prolactin levels to evaluate pituitary function, fertility and hormone balance.",
    biomarkers: [
      {
        name: "Prolactin",
        description: "Pituitary hormone",
      },
    ],
  },
  {
    id: "amh-serum",
    name: "Anti-Mullerian Hormone (AMH) Serum Test",
    price: 119 + PHYSICIAN_FEE,
    category: "fertility",
    subcategory: "female-hormones",
    description:
      "Evaluates ovarian reserve and fertility potential.",
    biomarkers: [
      {
        name: "AMH",
        description: "Marker of ovarian reserve",
      },
    ],
  },

  {
    id: "fsh",
    name: "Follicle-Stimulating Hormone (FSH) Blood Test",
    price: 44 + PHYSICIAN_FEE,
    category: "fertility",
    description:
      "Measures FSH levels for fertility and reproductive evaluation.",
    biomarkers: [
      { name: "FSH", description: "Pituitary reproductive hormone" }
    ]
  },

  // ===============================
  // TOXIC METALS
  // ===============================

  {
    id: "cadmium-24-hour-urine",
    name: "Cadmium, 24-Hour Urine Test",
    price: 139 + 6,
    category: "functional",
    subcategory: "heavy-metals",
    description:
      "Measures cadmium exposure and body burden.",
    biomarkers: [
      {
        name: "Cadmium",
        description: "Heavy metal exposure marker",
      },
    ],
  },

  // ===============================
  // SPORTS / MMA
  // ===============================

  {
    id: "fighter-mma-panel",
    name: "Fighter or MMA Blood Test Panel",
    price: 149 + 6,
    category: "sports",
    subcategory: "athlete-screening",
    description:
      "Competition clearance panel including HIV, Hepatitis B, and Hepatitis C screening.",
    biomarkers: [
      { name: "HIV 1/2", description: "HIV screening" },
      { name: "Hepatitis B", description: "HBV screening" },
      { name: "Hepatitis C", description: "HCV screening" },
    ],
  },

  //----------------------------------
  //Performance & Longevity
  //----------------------------------
  {
    id: "coenzyme-q10",
    name: "Coenzyme Q10 Blood Test",
    category: "Performance & Longevity",
    price: 99,
    specimen: "Blood",
    description:
      "Measures CoQ10 levels involved in cellular energy production and antioxidant protection.",
    biomarkers: ["Coenzyme Q10"],
    symptoms: ["Fatigue", "Low Energy", "Muscle Weakness"],
  },
  {
    id: "coenzyme-q10-blood-test",
    name: "Coenzyme Q10 Blood Test",
    category: "Performance & Longevity",
    subcategory: "Energy & Mitochondrial Health",
    description:
      "Measures CoQ10 levels in blood, important for cellular energy production and antioxidant protection.",
    specimen: "Blood",
    turnaroundTime: "2-5 Business Days",
    price: 119,
    biomarkers: [
      {
        name: "Coenzyme Q10 (CoQ10)",
        description:
          "A nutrient involved in mitochondrial energy production and antioxidant defense."
      }
    ],
    symptoms: ["Fatigue", "Low energy", "Muscle weakness", "Brain fog"]
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12 Blood Test",
    price: 39,
    category: "longevity",
    subcategory: "nutrients",
    description:
      "Evaluates vitamin B12 status for energy, cognition and nerve health.",
    biomarkers: [
      {
        name: "Vitamin B12",
        description: "Essential neurological vitamin",
      },
    ],
  },
  {
    id: "homocysteine",
    name: "Homocysteine Blood Test",
    price: 49,
    category: "longevity",
    subcategory: "cardiovascular-risk",
    description:
      "Measures homocysteine levels associated with cardiovascular disease and methylation health.",
    biomarkers: [
      {
        name: "Homocysteine",
        description: "Methylation and cardiovascular marker",
      },
    ],
  },
  {
    id: "apolipoprotein-b",
    name: "Apolipoprotein B Blood Test",
    price: 59,
    category: "longevity",
    subcategory: "cardiovascular-risk",
    description:
      "Advanced cardiovascular risk marker strongly associated with heart disease.",
    biomarkers: [
      {
        name: "Apolipoprotein B",
        description: "Atherogenic particle marker",
      },
    ],
  },
  {
    id: "ck-isoenzymes",
    name: "CK Isoenzymes with Total CK",
    category: "Performance & Longevity",
    subcategory: "Muscle Recovery"
  },

  {
    id: "ld-isoenzymes",
    name: "LD Isoenzymes Blood Test",
    category: "Performance & Longevity",
    subcategory: "Recovery"
  },

  {
    id: "ck-total",
    name: "Creatine Kinase (CK) Total",
    price: 45 + PHYSICIAN_FEE,
    category: "performance",
    subcategory: "muscle-health",
    description:
      "Measures muscle damage and recovery status in athletes and active individuals.",
    biomarkers: [
      {
        name: "CK",
        description: "Muscle injury marker",
      },
    ],
  },
  {
    id: "igf-1",
    name: "Insulin-like Growth Factor (IGF-1) Blood Test",
    price: 89 + PHYSICIAN_FEE,
    category: "longevity",
    subcategory: "growth-hormone",
    description:
      "Measures IGF-1 levels to evaluate growth hormone activity, healthy aging and metabolic function.",
    biomarkers: [
      {
        name: "IGF-1",
        description: "Growth hormone activity marker",
      },
    ],
  },

  {
    id: "vitamin-d-25-hydroxy",
    name: "Vitamin D 25-Hydroxy Blood Test",
    price: 49,
    category: "longevity",
    subcategory: "vitamins",
    description:
      "Measures vitamin D status for bone health, immune function, hormone balance, and longevity optimization.",
    biomarkers: [
      {
        name: "25-Hydroxy Vitamin D",
        description: "Primary marker of vitamin D status",
      },
    ],
  },
  {
    id: "lipoprotein-a",
    name: "Lipoprotein (a) Blood Test",
    price: 79,
    category: "longevity",
    subcategory: "cardiovascular-risk",
    description:
      "Advanced cardiovascular risk marker associated with inherited heart disease risk.",
    biomarkers: [
      {
        name: "Lipoprotein (a)",
        description: "Genetic cardiovascular risk marker",
      },
    ],
  },
  {
    id: "hs-crp",
    name: "C-Reactive Protein (CRP) Blood Test, High Sensitivity",
    price: 49,
    category: "longevity",
    subcategory: "inflammation",
    description:
      "Detects low-grade inflammation associated with cardiovascular disease, aging, and chronic illness risk.",
    biomarkers: [
      {
        name: "hs-CRP",
        description: "Inflammation and cardiovascular risk marker",
      },
    ],
  },

  {
    id: "vitamin-d",
    name: "Vitamin D 25-Hydroxy Blood Test",
    price: 49,
    category: "longevity",
    subcategory: "nutrients",
    description:
      "Measures vitamin D status for immune, hormone and bone health.",
    biomarkers: [
      {
        name: "25-Hydroxy Vitamin D",
        description: "Vitamin D status marker",
      },
    ],
  },
  {
    id: "magnesium-rbc",
    name: "Magnesium Blood Test, RBC",
    price: 69,
    category: "longevity",
    subcategory: "nutrients",
    description:
      "Measures intracellular magnesium levels and is considered a more accurate assessment of magnesium status than serum magnesium.",
    biomarkers: [
      {
        name: "RBC Magnesium",
        description: "Cellular magnesium status",
      },
    ],
  },
  {
    id: "vitamin-b12-folate",
    name: "Vitamin B12 and Folate Panel",
    price: 59,
    category: "longevity",
    subcategory: "nutrients",
    description:
      "Evaluates vitamin B12 and folate status for energy, cognition and red blood cell production.",
    biomarkers: [
      {
        name: "Vitamin B12",
        description: "Neurological health vitamin",
      },
      {
        name: "Folate",
        description: "DNA synthesis and methylation support",
      },
    ],
  },

  // --- AUTO-GENERATED ALLERGY TESTS ---
  ...allergyTestsRaw.map(createAllergyTest),
];