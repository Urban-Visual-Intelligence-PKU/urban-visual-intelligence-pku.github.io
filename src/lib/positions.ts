// Closed lists for member titles and positions. Content picks a key; the wording in both languages is in
// src/i18n/index.ts (`title.*`, `position.*`). To add one, add the key here and its text there.

/** `title`: a more specific title than the role gives. */
export const titles = ['pku-assistant-professor', 'boya-postdoc', 'direct-phd'] as const;

/** `now.position`: what a past member does, or the degree they left with when the next post is not known. */
export const positions = ['professor', 'associate-professor', 'assistant-professor', 'research-fellow', 'postdoc', 'phd'] as const;
