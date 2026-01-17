export const languages = [
  { value: 'auto', label: 'Auto-Detect' },
  { value: 'en', label: 'English' },
  { value: 'bn', label: 'Bangla' },
  { value: 'hi', label: 'Hindi' },
  { value: 'es', label: 'Spanish' },
  { value: 'ar', 'label': 'Arabic' },
  { value: 'id', 'label': 'Indonesian' },
  { value: 'ta', 'label': 'Tamil' },
  { value: 'ur', 'label': 'Urdu' },
];

export const targetLanguages = languages.filter(lang => lang.value !== 'auto');
