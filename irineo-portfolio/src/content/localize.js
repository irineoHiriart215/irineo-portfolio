const isBilingual = (v) => v && typeof v === 'object' && ('es' in v || 'en' in v);

export function localize(value, lang) {
  return isBilingual(value) ? (value[lang] ?? value.es ?? value.en) : value;
}

const TEXT_FIELDS = [
  'title', 'type', 'status', 'description', 'role',
  'fullDescription', 'contributions', 'features',
  'featuresTitle', 'userFlowDesc',
];

export function localizeProject(project, lang) {
  const result = { ...project };
  TEXT_FIELDS.forEach((field) => {
    if (field in project) result[field] = localize(project[field], lang);
  });
  return result;
}