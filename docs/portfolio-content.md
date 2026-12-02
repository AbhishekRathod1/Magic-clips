# Imported portfolio content

This batch contains seven owner-supplied poster/collage designs. Files are optimized WebPs in `public/images/portfolio/`, with responsive sizes registered in `src/data/portfolioImageVariants.js`. The source JPEGs remain unchanged at their original locations.

| Source filename | Design title | Category | Featured |
| --- | --- | --- | --- |
| `7.jpeg` | Nakshith First Birthday Invitation | Birthday Posters | Yes |
| `6.jpeg` | Hanvith H First Birthday Poster | Birthday Posters | No |
| `5.jpeg` | Venba Tonsure & Ear-Piercing Invitation | Baby Posters | Yes |
| `4.jpeg` | Samanvitha Sri First Birthday Invitation | Birthday Posters | No |
| `1.jpeg` | Aaradhana First Birthday Invitation | Birthday Posters | No |
| `WhatsApp Image 2026-12-02 at 12.13.12 AM.jpeg` | Sri Krishiv Birthday Collage | Birthday Posters | Yes |
| `3.jpeg` | 300K Views Milestone Collage | Creative Transformations | No |

Titles describe the supplied artwork. The 300K text is part of the supplied milestone design, not a separate claim about this brand's audience or results.

`photos.js` is the only source for the published photo gallery. Featured photos automatically populate the homepage's photo selection and Instagram composition. Change `featured` in that data file to update the selection. The gallery and previews contain the full artwork without cropping, and order buttons include each design's title and category.

No original/edited image pairs were included in the photo batch. The before-and-after component is retained and will appear automatically once a real photo entry supplies `originalImage`; no artificial pairs have been created.

To add future content, optimize a new image with `npm run image:optimize -- path/to/image.jpg unique-slug`, then add an object in `photos.js`. Optional `alt`, `width`, and `height` record a descriptive image label and its real output dimensions. Components do not require changes for future entries.

## Uploaded video

- Source: `10.mp4`.
- Title: **Dhanvika's birthday!**
- Category: **Birthday**; featured on the homepage.
- Local file: `public/videos/dhanvika-first-birthday.mp4`.
- Thumbnail: `public/images/portfolio/dhanvika-video-thumbnail.webp`, extracted from the actual clip and optimized into responsive WebPs.
- Duration: 10 seconds; frame size: 848×478; approximately 1.2 MB; H.264 video and AAC audio.
- Instagram reel: https://www.instagram.com/reel/DgL2D3JIeHu/

The MP4 is unchanged from the supplied original. It plays directly on the website from the hero, featured selection, and video gallery. The matching Instagram link appears beneath the video and at the bottom of its gallery card. YouTube entries/embeds have been removed. Future videos need only a new object in `videos.js` and their associated MP4/thumbnail files.

## Second uploaded video

- Source: `11.mp4`.
- Title: **Samanvitha Sri First Birthday Invitation**.
- Category: **Birthday**; featured in the homepage selection.
- Local file: `public/videos/samanvitha-sri-first-birthday.mp4`.
- Thumbnail: `public/images/portfolio/samanvitha-sri-video-thumbnail.webp`, taken from this clip and optimized into responsive WebPs.
- Duration: approximately 10 seconds; frame size: 848×478; approximately 1.7 MB; H.264/AAC.
- Instagram URL supplied for this file: https://www.instagram.com/reel/DgL2D3JIeHu/

The supplied URL is the same one previously provided for Dhanvika's video. It is preserved as requested; replace this entry's `instagramUrl` if a different reel should be linked. The source MP4 and the existing Dhanvika video are unchanged.

## Third uploaded video

- Source: `12.mp4`.
- Title: **Vishweswaran & Arthy First Anniversary Wishes**.
- Category: **Anniversary**; featured in the homepage selection.
- Local file: `public/videos/vishweswaran-arthy-first-anniversary.mp4`.
- Thumbnail: `public/images/portfolio/vishweswaran-arthy-anniversary-thumbnail.webp`, taken from the supplied clip and optimized into responsive WebPs.
- Duration: approximately 10 seconds; frame size: 848×478; approximately 1.2 MB; H.264/AAC.
- Instagram reel: https://www.instagram.com/reel/DgX3m3YTZzk/

The original file is unchanged. The Anniversary filter, homepage selection, local video preview, Instagram link, and WhatsApp contact message use this entry automatically.
