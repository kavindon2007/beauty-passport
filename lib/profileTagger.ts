// lib/profileTagger.ts

export const generateProfileTags = (answers: Record<string, string>) => {
  const skinTags: string[] = [];
  const hairTags: string[] = [];
  const lifestyleTags: string[] = [];

  // q1: Scalp
  if (answers['q1'] === 'Very oily') hairTags.push('oily_scalp');
  if (answers['q1'] === 'Dry and tight') hairTags.push('dry_scalp');
  if (answers['q1'] === 'Flaky') hairTags.push('flaky_scalp', 'dandruff');

  // q2: Chemical treatment
  if (answers['q2'] === 'Every 3-4 months' || answers['q2'] === 'Very frequently') {
    hairTags.push('chemical_damage');
  }

  // q3: Hair texture
  if (answers['q3'] === 'Curly' || answers['q3'] === 'Coily/Kinky') {
    hairTags.push('high_porosity');
  }
  if (answers['q3'] === 'Wavy') hairTags.push('frizzy');

  // q4: Skin washing
  if (answers['q4'] === 'Very tight and dry') skinTags.push('dry_skin');
  if (answers['q4'] === 'Very oily') skinTags.push('oily_skin');
  if (answers['q4'] === 'Combination (oily T-zone)') skinTags.push('combination_skin');

  // q5: Climate
  if (answers['q5'] === 'Humid coastal (Chennai, Mumbai)') lifestyleTags.push('humid_climate');
  if (answers['q5'] === 'Dry/Hot (Delhi, Hyderabad)') lifestyleTags.push('dry_climate');

  // q6: Colour
  if (answers['q6'] !== 'Never coloured') hairTags.push('colour_treated');

  // q7: Hair concern
  if (answers['q7'] === 'Hair fall/thinning') hairTags.push('hair_fall');
  if (answers['q7'] === 'Dandruff') hairTags.push('dandruff');
  if (answers['q7'] === 'Frizz and flyaways') hairTags.push('frizzy');

  // q8: Skin concern
  if (answers['q8'] === 'Acne and breakouts') skinTags.push('acne_prone');
  if (answers['q8'] === 'Dark spots/pigmentation') skinTags.push('hyperpigmentation');
  if (answers['q8'] === 'Sensitivity/redness') skinTags.push('sensitive_skin');
  if (answers['q8'] === 'Anti-aging/fine lines') skinTags.push('anti_aging');

  // q9: Water
  if (answers['q9'] === 'Very hard water' || answers['q9'] === 'Moderately hard') {
    lifestyleTags.push('hard_water');
  }

  // q10: Salon frequency
  if (answers['q10'] === 'Once a month') lifestyleTags.push('frequent_salon');
  if (answers['q10'] === 'Rarely, only for special occasions') lifestyleTags.push('infrequent_salon');

  return { skinTags, hairTags, lifestyleTags };
};

export const calculateBeautyScore = (tags: string[], visitCount: number): number => {
  let score = 7.0;

  // Visit bonus
  score += Math.min(visitCount * 0.2, 2.0);

  // Damage penalties
  const damageTags = ['chemical_damage', 'flaky_scalp', 'dandruff', 'hair_fall', 'acne_prone', 'dry_skin', 'hard_water'];
  tags.forEach(tag => {
    if (damageTags.includes(tag)) {
      score -= 0.3;
    }
  });

  // Healthy indicators (inverse logic for demo)
  if (!tags.includes('chemical_damage') && !tags.includes('colour_treated')) {
    score += 0.2;
  }

  // Clamp between 5.0 and 10.0
  return Math.max(5.0, Math.min(10.0, parseFloat(score.toFixed(1))));
};
