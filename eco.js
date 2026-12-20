const ink={k:'#100b26',i:'#32204e',v:'#604198',l:'#966bed',p:'#ccabff',w:'#fff3d5',a:'#ffbd56',f:'#ff686f',r:'#ad274c',s:'#722351',g:'#58edbd',b:'#278f99',y:'#ffeb7b'};
const sprites={
bat:[
'...kk.........kk...',
'...kpk.......kpk...',
'..kklpk.....kplkk..',
'..klflk.kkk.klflk..',
'..kvsvkklplkkvsvk..',
'..kvvlpppppllvvvk..',
'..kvlpllllllllvvk..',
'.kvlvviivvviivvvvk.',
'.kviiikkiiikkiiiik.',
'.kiikkwwkkkwwkkiik.',
'kiikkwakkikkawkkiik',
'kiikkyaakikaaykkiik',
'.kiikkkkkikkkkkiik.',
'.kviikwiiiiiwkiivk.',
'..kvviiiiiiiiiivk..',
'...kkvviivviivkk...',
'....kfffaaffffk....',
'....krrffffffrk....',
'.....kvipppiik.....',
'.....kviilviik.....',
'......kikikik......',
'.......k.k.k.......'],
wing:[
'kkk..............',
'kplkkkk..........',
'klllpllkk........',
'kvlvllpllkk......',
'kivvvvllpllk.....',
'.kivkkvvllplkk...',
'.kikkivkvllplkk..',
'.kk..kivvvllpllk.',
'..k...kiivvllplkk',
'.......kikkvvlplk',
'.......kk..kvlvlk',
'........k..kivvvk',
'............kivvk',
'............kkiik',
'.............kkik',
'...............kk'],
wing2:[
'.................',
'.................',
'.................',
'................k',
'..............kkk',
'......kkkkkkkkplk',
'..kkkkppllllplllk',
'kkllllvvlvvvvvivk',
'kklvvikkviiikkiik',
'.kvvkk.kiikk.kkik',
'.kik...kik....kkk',
'..kk....kk.......',
'...k.............'],
wing3:[
'.............kkk',
'..........kkklpk',
'........kkllplvk',
'......kklpllvvik',
'....kkplllviivvk',
'...kplllvikkkvik',
'..klllvvik...kkk',
'..klvvvik.....kk',
'.klviikk........',
'.klvik..........',
'.kvik...........',
'.kvk............',
'..kk............'],
bug:[
'..kk.......kk..',
'.kfk.......kfk.',
'.krkk.kkk.kkrk.',
'..krkkfffkkrk..',
'k.kkffawfffkk.k',
'rkkfafffffffkkr',
'kkrffkkfkkffrkk',
'.krfkwkkkwkfrk.',
'kkrkkwwkwwkkrkk',
'rkkfrkkkkkrfkkr',
'k.krfrfffrrrk.k',
'..kkrrrrrrrkk..',
'.krkkssrsskkrk.',
'.kk..kkkkk..kk.',
'.....k...k.....'],
light:[
'...k.....k...',
'..kwk...kwk..',
'.kwgwk.kwg wk.'.replace(' ',''),
'.kwbgkkkgbwk.',
'..kgbgggbgk..',
'..kkgwwwgkk..',
'...kgwywgk...',
'...kgwwwgk...',
'....kgggk....',
'....bkkkb....',
'.....kgk.....',
'......k......'],
heart:['.rr..rr.','rfwrrffr','rffffffr','rffffffr','.rffffr.','..rffr..','...rr...'],
pad:['..kkkkkkkkk..','.kkkkkkkkkkk.','kkkwkkkkkwkkk','kkwwwkkkkkwkk','kkkwkkkkwkkkk','kkkkkkkkkkkkk','kkk.......kkk','kk.........kk']};
function paintSprite(ctx,key,cx,cy,size,step=0){
 const grid=(rows,x,y,flip=1)=>{
 rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ink[ch]){ctx.fillStyle=ink[ch];ctx.fillRect(x+flip*i-(flip===-1?1:0),y+j,1,1)}}))};
 ctx.save();ctx.translate(Math.round(cx),Math.round(cy));ctx.scale(size,size);
 if(key==='bat'){
 const idx=[0,1,2,1][step%4],wing=sprites[['wing','wing2','wing3'][idx]];
 grid(wing,-wing[0].length-7,[-6,-6,-2][idx]);grid(wing,wing[0].length+7,[-6,-6,-2][idx],-1);
 grid(['..kkk....kkk','kkfffkkkfffrk','.krrrffffrrrk','..kkrrrkkkkrk','....kkk....kk'], -17,5+idx%2);
 grid(sprites.bat,-9,-11)
 }else{const a=sprites[key];grid(a,-Math.floor(a[0].length/2),-Math.floor(a.length/2))}
 ctx.restore()
}
function icon(el,t=0){
 const g=el.getContext('2d');g.clearRect(0,0,el.width,el.height);
 if(el.dataset.art==="macaw"||el.dataset.art==="parakeet"){paintBird(g,el,t);return}
 paintSprite(g,el.dataset.art,el.width/2,el.height/2,Number(el.dataset.s)||2,t)
}
const still=matchMedia('(prefers-reduced-motion: reduce)');
const pics=[...document.querySelectorAll('canvas[data-art]')];pics.forEach(el=>icon(el));
let flap=0;
setInterval(()=>{if(!document.hidden&&!still.matches){flap++;for(let el of pics)if(['bat','macaw','parakeet'].includes(el.dataset.art)&&el.getClientRects().length)icon(el,flap)}},170);
