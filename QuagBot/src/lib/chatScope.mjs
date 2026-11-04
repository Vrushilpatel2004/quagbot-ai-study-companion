export const SCOPE_MESSAGE = 'I can help with the American Revolutionary War—its causes, key people, battles, and impact. That question is outside my focus. Try asking about a topic such as George Washington, the Boston Tea Party, or the Declaration of Independence.';

// Only intercept clearly unrelated requests. Ambiguous history questions and
// follow-ups stay with the AI, whose system prompt also enforces this scope.
export function getScopeReply(text) {
  const related = /\b(american revolution(?:ary war)?|revolutionary war|war of independence|continental (army|congress)|george washington|thomas jefferson|benjamin franklin|boston tea party|stamp act|intolerable acts|lexington|concord|saratoga|yorktown|declaration of independence|loyalists?|patriots?|177\d|178[0-3])\b/i;
  if (related.test(text)) return null;
  const unrelated = /\b(weather|forecast|recipes?|cooking|sports?|football|basketball|soccer|bitcoin|cryptocurrency|stock prices?|calculus|algebra|trigonometry|photosynthesis|quantum|javascript|python|java|programming|coding|world war (?:i|ii|1|2|one|two)|wwii?|civil war|napoleon|roman empire|french revolution)\b/i;
  return unrelated.test(text) ? SCOPE_MESSAGE : null;
}
