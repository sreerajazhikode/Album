// Put your own .jpg photos in public/images using the file names below.
// You can change a file name here if you prefer a different name.
const photo = (name) => `/images/${name}`
export const albumImages = {
  heroCouple: photo('hero-couple.jpg'), brideGroomEntry: photo('bride-groom-entry.jpg'),
  bouquetSharing: photo('bouquet-sharing.jpg'), bouquetSmiles: photo('bouquet-smiles.jpg'),
  ringExchange: photo('ring-exchange.jpg'), cakeCutting: photo('cake-cutting.jpg'),
  giftGiving: photo('gift-giving.jpg'), giftCelebration: photo('gift-celebration.jpg'),
  couplePortraitHero: photo('couple-portrait-hero.jpg'), couplePortraitGarden: photo('couple-portrait-garden.jpg'),
  couplePortraitCloseup: photo('couple-portrait-closeup.jpg'), brideParents: photo('bride-parents.jpg'),
  groomParents: photo('groom-parents.jpg'), brideFamily: photo('bride-family.jpg'),
  thankYouCouple: photo('thank-you-couple.jpg'),
  // New couple photos
  coupleNew01: photo('IMG-20260828-WA0209.jpg'),
  coupleNew02: photo('IMG-20260828-WA0219.jpg'),
  coupleNew03: photo('IMG-20260828-WA0220.jpg'),
  coupleNew04: photo('IMG-20260828-WA0221.jpg'),
  coupleNew05: photo('IMG-20260828-WA0222.jpg'),
  coupleNew06: photo('IMG-20260828-WA0223.jpg'),
  coupleNew07: photo('IMG-20260828-WA0224.jpg'),
  coupleNew08: photo('IMG-20260828-WA0225.jpg'),
  coupleNew09: photo('IMG-20260828-WA0226.jpg'),
  coupleNew10: photo('IMG-20260828-WA0227.jpg'),
  coupleNew11: photo('IMG-20260828-WA0228.jpg'),
  coupleNew12: photo('IMG-20260828-WA0229.jpg'),
  coupleNew13: photo('IMG-20260828-WA0230.jpg'),
  coupleNew14: photo('IMG_20260829_235415_138.jpg'),
  coupleNew15: photo('IMG_20260829_235415_566.jpg'),
  coupleNew16: photo('IMG_20260829_235415_690.jpg'),
  coupleNew17: photo('IMG_20260829_235415_740.jpg'),
  coupleNew18: photo('IMG_20260829_235415_782.jpg'),
  coupleNew19: photo('IMG_20260829_235415_815.jpg'),
  coupleNew20: photo('IMG_20260829_235416_009.jpg'),
  coupleNew21: photo('IMG_20260829_235416_214.jpg'),
}
export const couplePortraits = [
  albumImages.couplePortraitHero, albumImages.couplePortraitGarden, albumImages.couplePortraitCloseup,
  albumImages.coupleNew01, albumImages.coupleNew02, albumImages.coupleNew03,
  albumImages.coupleNew04, albumImages.coupleNew05, albumImages.coupleNew06,
  albumImages.coupleNew07, albumImages.coupleNew08, albumImages.coupleNew09,
  albumImages.coupleNew10, albumImages.coupleNew11, albumImages.coupleNew12,
  albumImages.coupleNew13, albumImages.coupleNew14, albumImages.coupleNew15,
  albumImages.coupleNew16, albumImages.coupleNew17, albumImages.coupleNew18,
  albumImages.coupleNew19, albumImages.coupleNew20, albumImages.coupleNew21,
]
// Put your own video at public/videos/engagement-highlight.mp4.
export const engagementHighlightVideo = '/videos/engagement-highlight.mp4'
// Arrange the 10 photos for the family album here.
export const familyAlbumImages = [albumImages.brideParents, albumImages.brideFamily, albumImages.bouquetSharing, albumImages.couplePortraitGarden, albumImages.groomParents, albumImages.giftCelebration, albumImages.cakeCutting, albumImages.couplePortraitCloseup, albumImages.brideGroomEntry, albumImages.ringExchange]
// These are kept for the internal gallery ordering. Edit the named values above, not this list.
export const photos = [albumImages.heroCouple, albumImages.brideGroomEntry, albumImages.bouquetSharing, albumImages.ringExchange, albumImages.bouquetSmiles, albumImages.cakeCutting, albumImages.giftGiving, albumImages.giftCelebration, ...couplePortraits, albumImages.thankYouCouple]
export const familyImages = familyAlbumImages
