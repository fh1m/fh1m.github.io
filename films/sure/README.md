# I was sure

Fifty-three seconds, made of every wrong idea on [fh1m.me](https://fh1m.me/lessons/).

- `beats.json` is the beat map. The picture and the music both read it, so a line goes through a sentence exactly when the drum hits.
- `src/Sure.tsx` draws it with [Remotion](https://www.remotion.dev). The words, colours and icons come from the website's own files.
- `score.py` makes the music out of sums. There isn't a recording in it.

To render: the **Film** workflow on GitHub, or here with `cp ../../public/fonts/archivo.woff2 public/ && python3 score.py && npm install && npx remotion render src/index.ts wide out/wide.mp4`.
