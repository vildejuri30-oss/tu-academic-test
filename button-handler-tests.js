'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)].map(m=>m[1]).join('\\n');
const buttons=[...html.matchAll(/<button\\b([^>]*)>/gi)].map(m=>({attrs:m[1],id:(m[1].match(/\\bid=["']([^"']+)["']/i)||[])[1],inline:(m[1].match(/\\bonclick=["']([^"']+)["']/i)||[])[1]})).filter(x=>x.id);
const failures=[];
for(const button of buttons){
 if(button.inline)continue;
 const escaped=button.id.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&');
 const direct=new RegExp(`getElementById\\s*\\(\\s*['"]${escaped}['"]\\s*\\)\\s*(?:\\.onclick\\s*=|\\.addEventListener\\s*\\() `).test(scripts);
 const aliasPattern=new RegExp(`(?:const|let|var)\\s+(\\w+)\\s*=\\s*document\\.getElementById\\s*\\(\\s*['"]${escaped}['"]\\s*\\)`);
 const alias=aliasPattern.exec(scripts);
 const indirect=alias&&new RegExp(`\\b${alias[1]}\\s*\\.\\s*(?:onclick\\s*=|addEventListener\\s*\\() `).test(scripts);
 if(!direct&&!indirect)failures.push(button.id);
}
assert.deepEqual(failures,[],`Buttons with ids must have script handlers or inline actions: ${failures.join(', ')}`);
console.log(JSON.stringify({buttonIds:buttons.length,handlerCoverage:buttons.length-failures.length,unhandled:failures,result:'PASS'},null,2));
