// Only explicitly reviewed public destinations belong here. Legacy database
// preview and video fields are never a source of public calls to action.
const publicSites = new Map([
  ['kodearcade', 'https://kodearcade.laelixsolutions.cloud/'],
  ['diergasia', 'https://diergasia.com/'],
  ['thelade-consult', 'https://www.theladeconsult.com/'],
  ['heroesforchristministry', 'https://heroesforchristministry.org/'],
]);
const approvedWalkthroughs = new Map();

export function projectAvailability(project) {
  const liveUrl = publicSites.get(project.slug) ?? null;
  const videoUrl = approvedWalkthroughs.get(project.slug) ?? null;
  const inProgress = project.status === 'In progress';
  const hasGallery = Array.isArray(project.projectImg) ? project.projectImg.length > 0 : Boolean(project.image);
  const isLab = project.slug === 'sign-in-triage-lab';
  const isPrivate = project.slug === 'reconciliation-rpa';
  return {
    liveUrl, videoUrl, hasGallery, isLab, inProgress,
    label: isLab ? 'Synthetic lab' : inProgress ? 'In progress · capstone' : liveUrl ? 'Public website' : isPrivate ? 'Private deployment' : videoUrl ? 'Walkthrough available' : hasGallery ? 'Gallery available' : 'Case study available',
  };
}
