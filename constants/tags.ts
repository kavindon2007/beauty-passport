export type TagCategory = 'skin' | 'hair';

export interface ProfileTag {
  id: string;
  label: string;
  category: TagCategory;
}

export const SKIN_TAGS: ProfileTag[] = [
  { id: 'oily', label: 'Oily', category: 'skin' },
  { id: 'dry', label: 'Dry', category: 'skin' },
  { id: 'combination', label: 'Combination', category: 'skin' },
  { id: 'sensitive', label: 'Sensitive', category: 'skin' },
  { id: 'acne_prone', label: 'Acne Prone', category: 'skin' },
  { id: 'pigmentation', label: 'Pigmentation', category: 'skin' },
];

export const HAIR_TAGS: ProfileTag[] = [
  { id: 'curly', label: 'Curly', category: 'hair' },
  { id: 'straight', label: 'Straight', category: 'hair' },
  { id: 'wavy', label: 'Wavy', category: 'hair' },
  { id: 'frizzy', label: 'Frizzy', category: 'hair' },
  { id: 'dandruff', label: 'Dandruff', category: 'hair' },
  { id: 'hair_fall', label: 'Hair Fall', category: 'hair' },
];

export const ALL_TAGS = [...SKIN_TAGS, ...HAIR_TAGS];
