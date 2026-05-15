export interface Question {
  id: string;
  question: string;
  options: string[];
}

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: "q1",
    question: "How does your scalp feel by evening?",
    options: ["Very oily", "Slightly oily", "Normal", "Dry and tight", "Flaky"]
  },
  {
    id: "q2", 
    question: "How often do you chemically treat your hair?",
    options: ["Never", "Once a year", "Every 3-4 months", "Very frequently"]
  },
  {
    id: "q3",
    question: "What is your natural hair texture?",
    options: ["Straight", "Wavy", "Curly", "Coily/Kinky"]
  },
  {
    id: "q4",
    question: "How does your skin feel 2 hours after washing your face?",
    options: ["Very tight and dry", "Normal", "Slightly oily", "Very oily", "Combination (oily T-zone)"]
  },
  {
    id: "q5",
    question: "What city/climate do you live in?",
    options: ["Humid coastal (Chennai, Mumbai)", "Moderate (Bangalore, Pune)", "Dry/Hot (Delhi, Hyderabad)", "Hill station"]
  },
  {
    id: "q6",
    question: "How often do you colour your hair?",
    options: ["Never coloured", "Once, long ago", "Every 3-6 months", "Every month or more"]
  },
  {
    id: "q7",
    question: "What is your primary HAIR concern?",
    options: ["Frizz and flyaways", "Hair fall/thinning", "Dandruff", "Dryness and damage", "Dullness"]
  },
  {
    id: "q8",
    question: "What is your primary SKIN concern?",
    options: ["Acne and breakouts", "Dark spots/pigmentation", "Dryness", "Sensitivity/redness", "Anti-aging/fine lines"]
  },
  {
    id: "q9",
    question: "How would you rate your water quality at home?",
    options: ["Very hard water", "Moderately hard", "Normal/soft water", "I use filtered water"]
  },
  {
    id: "q10",
    question: "How often do you visit a salon?",
    options: ["First time ever", "Once a month", "Every 2-3 months", "Rarely, only for special occasions"]
  }
];
