import presets from './profiles.json';

export const PRESENTATION_DEMO = import.meta.env.VITE_PRESENTATION_DEMO === 'true';
const sessionKey = 'boblii-presentation-user';
const profileKey = role => `boblii-presentation-profiles:${role}`;
const read = (storage, key, fallback) => {
  try { return JSON.parse(storage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const currentUser = () => read(sessionStorage, sessionKey, null);
const requireDemo = () => {
  if (!PRESENTATION_DEMO) throw new Error('Presentation mode is disabled.');
};
export async function demoAuth(path, input) {
  requireDemo();
  if (path === 'session') return currentUser();
  if (path === 'logout') { sessionStorage.removeItem(sessionKey); return null; }
  if (path !== 'demo' || !['parent', 'specialiste'].includes(input?.role)) throw new Error('Choisissez un espace de démonstration.');
  const user = { id: `demo-${input.role}`, role: input.role, name: input.role === 'parent' ? 'Parent démo' : 'Spécialiste démo' };
  sessionStorage.setItem(sessionKey, JSON.stringify(user));
  return user;
}
function initialProfiles(role) {
  return (role === 'parent' ? presets.slice(0, 1) : presets).map(preset => {
    const id = `demo-${preset.key}`;
    return { ...preset, id, firstName: preset.name, presentationKey: preset.key, lastName: '',
      canInvite: false, createdByRole: role, revision: 0, photoUrl: null,
      communication: preset.communication || 'Utilise les mots, les gestes et les supports visuels.',
      calmingStrategies: preset.calmingStrategies || 'Une pause et des repères familiers.',
      objectives: [
        { id: `${id}-words`, title: 'Associer les mots aux images du quotidien', module: 'learn', progress: 70 },
        { id: `${id}-routine`, title: 'Préparer son sac avec ses repères visuels', module: 'grow', progress: 60 },
        { id: `${id}-emotions`, title: 'Exprimer son émotion avec un mot ou une image', module: 'communicate', progress: 80 },
      ] };
  });
}
export async function demoChildren(path = '', input) {
  requireDemo();
  const user = currentUser();
  if (!user) throw new Error('Choisissez votre espace de démonstration.');
  let children = read(localStorage, profileKey(user.role), null) || initialProfiles(user.role);
  const save = () => localStorage.setItem(profileKey(user.role), JSON.stringify(children));
  if ((!path && input === undefined) || path === '/representation') { save(); return { children }; }
  const match = /^\/([^/]+)\/profile$/.exec(path);
  if (match) {
    const index = children.findIndex(child => child.id === match[1]);
    if (index < 0) throw new Error('Profil indisponible.');
    const old = children[index];
    if (input.revision !== old.revision) throw new Error('Actualisez le profil avant de réessayer.');
    const { photo, revision, ...fields } = input;
    const allowed = ['firstName', 'lastName', 'age', 'strengths', 'supportNeeds', 'behavior', 'communication', 'interests', 'calmingStrategies', 'notes'];
    const updates = Object.fromEntries(allowed.filter(key => Object.hasOwn(fields, key)).map(key => [key, fields[key]]));
    children[index] = { ...old, ...updates, revision: revision + 1, updatedAt: new Date().toISOString(),
      photoUrl: photo === undefined ? old.photoUrl : typeof photo === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(photo) ? photo : null };
    save(); return { child: children[index], children };
  }
  if (!path && input && user.role === 'specialiste') {
    if (typeof input.firstName !== 'string' || !input.firstName.trim() || input.firstName.length > 60) throw new Error('Indiquez un prénom.');
    const child = { id: crypto.randomUUID(), firstName: input.firstName.trim(), age: input.age ?? null, strengths: [], supportNeeds: [], objectives: [], canInvite: false, revision: 0 };
    children = [...children, child]; save(); return { child, children };
  }
  throw new Error('Les associations entre comptes ne sont pas disponibles dans cette démo.');
}