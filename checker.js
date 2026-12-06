'use strict';
function checkText(text) {
  const flags=[];
  const lines=text.split(/\r?\n/);
  const sentences=text.split(/[.!?]+(?:\s|$)/).filter(s=>s.trim().split(/\s+/).length>30);
  if(sentences.length) flags.push(`${sentences.length} long sentence(s): review for clarity.`);
  if(/\b(click here|read more|learn more)\b/i.test(text)) flags.push('Generic link wording detected: check whether links have meaningful names in context.');
  if(lines.some(l=>/^\s*!\[\]\(/.test(l))) flags.push('Empty Markdown image description: verify whether the image is decorative or needs alternative text.');
  let previous=0, skipped=false;
  for(const line of lines){const m=line.match(/^\s{0,3}(#{1,6})\s+/);if(m){const level=m[1].length;if(previous && level>previous+1) skipped=true;previous=level;}}
  if(skipped) flags.push('Markdown heading level skipped: review the document hierarchy.');
  if(lines.some(l=>l.trim().split(/\s+/).length>120)) flags.push('Long line or paragraph: consider shorter paragraphs or headings.');
  return flags;
}
if(typeof module!=='undefined') module.exports={checkText};
