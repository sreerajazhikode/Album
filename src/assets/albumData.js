// Put your own .jpg photos in public/images using the file names below.
// You can change a file name here if you prefer a different name.
const photo = (name) => `/images/${name}.jpg`
export const albumImages = {
  heroCouple: photo('hero-couple'), brideGroomEntry: photo('bride-groom-entry'),
  bouquetSharing: photo('bouquet-sharing'), bouquetSmiles: photo('bouquet-smiles'),
  ringExchange: photo('ring-exchange'), cakeCutting: photo('cake-cutting'),
  giftGiving: photo('gift-giving'), giftCelebration: photo('gift-celebration'),
  couplePortraitHero: photo('couple-portrait-hero'), couplePortraitGarden: photo('couple-portrait-garden'),
  couplePortraitCloseup: photo('couple-portrait-closeup'), brideParents: photo('bride-parents'),
  groomParents: photo('groom-parents'), brideFamily: photo('bride-family'),
  thankYouCouple: photo('thank-you-couple'),
}
export const couplePortraits = [albumImages.couplePortraitHero, albumImages.couplePortraitGarden, albumImages.couplePortraitCloseup]
// Put your own video at public/videos/engagement-highlight.mp4.
export const engagementHighlightVideo = '/videos/engagement-highlight.mp4'
// Arrange the 10 photos for the family album here.
export const familyAlbumImages = [albumImages.brideParents, albumImages.brideFamily, albumImages.bouquetSharing, albumImages.couplePortraitGarden, albumImages.groomParents, albumImages.giftCelebration, albumImages.cakeCutting, albumImages.couplePortraitCloseup, albumImages.brideGroomEntry, albumImages.ringExchange]
// These are kept for the internal gallery ordering. Edit the named values above, not this list.
export const photos = [albumImages.heroCouple, albumImages.brideGroomEntry, albumImages.bouquetSharing, albumImages.ringExchange, albumImages.bouquetSmiles, albumImages.cakeCutting, albumImages.giftGiving, albumImages.giftCelebration, ...couplePortraits, albumImages.thankYouCouple]
export const familyImages = familyAlbumImages
