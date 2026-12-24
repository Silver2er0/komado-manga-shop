// Writes site/fonts.css: the shop's fonts, cut down to the characters its files use.
const fs = require('fs'), subset = require('subset-font');
const FONTS = [
  ['Dela Gothic One', 400, 'dela-gothic-one', '400Regular/DelaGothicOne_400Regular'],
  ['Yusei Magic', 400, 'yusei-magic', '400Regular/YuseiMagic_400Regular'],
  ['Shippori Mincho B1', 800, 'shippori-mincho-b1', '800ExtraBold/ShipporiMinchoB1_800ExtraBold'],
  ['Zen Kaku Gothic New', 500, 'zen-kaku-gothic-new', '500Medium/ZenKakuGothicNew_500Medium'],
  ['Zen Kaku Gothic New', 700, 'zen-kaku-gothic-new', '700Bold/ZenKakuGothicNew_700Bold'],
  ['Zen Kaku Gothic New', 900, 'zen-kaku-gothic-new', '900Black/ZenKakuGothicNew_900Black'],
  ['Anton', 400, 'anton', '400Regular/Anton_400Regular']
];
const range = (a, b) => Array.from({ length: b - a }, (_, i) => String.fromCodePoint(a + i)).join('');
(async () => {
  const text = ['index.html', 'main.js', 'shop.js', 'art.js', 'catalog.js'].map(f => fs.readFileSync(`${__dirname}/site/${f}`, 'utf8')).join('') + range(0x20, 0x17f) + range(0x3040, 0x3100) + '–—‘’“”…·×←↑→↓、。「」！？ー〜';
  let css = '/* Dela Gothic One, Yusei Magic, Shippori Mincho B1, Zen Kaku Gothic New and Anton. SIL Open Font License. */\n';
  for (const [name, weight, pkg, file] of FONTS) {
    const font = await subset(fs.readFileSync(`${__dirname}/node_modules/@expo-google-fonts/${pkg}/${file}.ttf`), text, { targetFormat: 'woff2' });
    css += `@font-face{font-family:'${name}';font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${font.toString('base64')}) format('woff2')}\n`;
  }
  fs.writeFileSync(`${__dirname}/site/fonts.css`, css);
  console.log('fonts.css written,', Math.round(css.length / 1024), 'KB');
})().catch(e => { console.error(e); process.exit(1); });
