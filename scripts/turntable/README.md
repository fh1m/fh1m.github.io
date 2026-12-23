# The turntable pictures

`Pair.tsx` shows a robot from every side, whole and in pieces. It is made of pictures, not 3D, for two reasons: the CAD belongs to the people who drew it and is not published here, and a phone can turn pictures for nothing.

**What is in `public/media/turn/`.** For each robot: `NAME.webp` (the first picture, shown before anything loads), and three packs in three sizes (1920, 1200 and 720 pixels wide; the page takes the one its screen needs), `NAME-shut`, `NAME-mid` and `NAME-open`. `shut` and `open` are 72 pictures, one every five degrees. `mid` is 14 pictures of it coming apart, from one side. A pack is a length, a JSON header (`n`, `order`, `lens`, `pins`) and then AVIF files end to end, coarse turns first so it can be turned while the rest arrives. `pins` says where each named part is in every picture, and whether it can be seen.

**Making them.** Work in a folder outside the repository. Link `three` to `node_modules/three`, `src` to the Duburi renders folder and `dl` to the folder with Arati's CAD. Copy `studio.html` and `lib.js` in, serve it on port 4470, and run `node shoot.mjs duburi mini swam` there. It takes about five minutes a robot on a real graphics card. Each picture is the average of 56, with the lights moved a little each time, which is where the soft shadows come from.

**Adding a robot.** In `studio.html`, sort its parts into groups, give each group a finish and somewhere to go (`TO`), and pin the parts worth naming. Then describe it in `src/data/pair.ts` and put `<Pair robots={...} />` on a page.

Sources: Duburi and Dubomini, BRACU Duburi, May 2026. `arati-first`, Compasless, 20 September 2026: the hull in the December film.
