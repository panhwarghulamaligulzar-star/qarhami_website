const { default: ttf2woff2 } = require('ttf2woff2');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const fonts = [
  { src: 'assets/fonts/nexa/Nexa-Heavy.ttf',          dst: 'assets/fonts/nexa/Nexa-Heavy.woff2' },
  { src: 'assets/fonts/nexa/Nexa-ExtraLight.ttf',      dst: 'assets/fonts/nexa/Nexa-ExtraLight.woff2' },
  { src: 'assets/fonts/Poppins/Poppins-Regular.ttf',   dst: 'assets/fonts/Poppins/Poppins-Regular.woff2' },
  { src: 'assets/fonts/Poppins/Poppins-Medium.ttf',    dst: 'assets/fonts/Poppins/Poppins-Medium.woff2' },
  { src: 'assets/fonts/Poppins/Poppins-SemiBold.ttf',  dst: 'assets/fonts/Poppins/Poppins-SemiBold.woff2' },
  { src: 'assets/fonts/Poppins/Poppins-Light.ttf',     dst: 'assets/fonts/Poppins/Poppins-Light.woff2' },
  { src: 'assets/fonts/Poppins/Poppins-Bold.ttf',      dst: 'assets/fonts/Poppins/Poppins-Bold.woff2' },
];

fonts.forEach(({ src, dst }) => {
  const input  = fs.readFileSync(path.join(root, src));
  const output = ttf2woff2(input);
  fs.writeFileSync(path.join(root, dst), output);
  console.log(`✓ ${dst}`);
});
