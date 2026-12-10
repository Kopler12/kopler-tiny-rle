// satu sapuan, tiap run jadi hitungan+huruf
// gas
const f=require('fs'),n=f.readdirSync('/input')[0];f.mkdirSync('/output',{recursive:!0});f.writeFileSync('/output/'+n.replace(/in$/,'out'),f.readFileSync('/input/'+n,'utf8').match(/[A-Z]+/g).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')
