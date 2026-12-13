// Workers-safe stand-in for iconv-lite (the real one fails to load in workerd).
// body-parser/raw-body only need UTF-8 / Latin-1 decoding here.
const norm = (e) => String(e || "utf-8").toLowerCase().replace(/[^a-z0-9]/g, "");
const known = { utf8: "utf-8", utf16le: "utf-16le", latin1: "latin1", iso88591: "latin1", ascii: "latin1", usascii: "latin1", binary: "latin1" };
function encodingExists(enc) { return norm(enc) in known; }
function getDecoder(enc) {
  const td = new TextDecoder(known[norm(enc)] || "utf-8");
  return { write: (buf) => td.decode(buf, { stream: true }), end: () => td.decode() };
}
function decode(buf, enc) { return new TextDecoder(known[norm(enc)] || "utf-8").decode(buf); }
function encode(str) { return Buffer.from(String(str), "utf8"); }
module.exports = { encodingExists, getDecoder, decode, encode };
