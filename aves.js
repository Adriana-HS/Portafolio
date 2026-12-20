// Hand-drawn pixel layers. Each wingbeat has three different silhouettes.
const feathers={
 macaw:{K:'#1a1030',B:'#a21546',C:'#ec2642',D:'#ff5144',L:'#ff8955',F:'#fffadd',A:'#f6cfaa',J:'#ffb633',Y:'#ffeb63',G:'#00b892',T:'#5edce8',U:'#138bd9',N:'#263597',P:'#5e3f74'},
 parakeet:{K:'#13132b',B:'#00634c',C:'#00ae61',D:'#7bdd3c',L:'#d4ff72',F:'#fff488',A:'#ffd451',J:'#ff9139',Y:'#ffca54',G:'#91ed49',T:'#3ed78d',U:'#00898a',N:'#15527d',P:'#6c4151'}
};
const birdShapes={
 macaw:[
 '...............kkkkkkkkk',
 '.............kkLLLLDDDDDkk',
 '............kLDDDDDDDDDDDCk',
 '...........kDDDDDDDDDDDDCCCkkk',
 '...........kDDDDDDFFFFFCCCCkFFkk',
 '..........kDDDDDDFFkkkFFCCkFFFFFk',
 '..........kDDDDDDFFkFkFFFCkFFFFFAk',
 '........kkDDDDDDFFFkkkFFFkFAAAAAAk',
 '.....kkkLCDDDDDDFFFAFFFFFkAAAkkkkk',
 '...kkDDDDDDDDDDDDFFFAFFFkAkkkPPkk',
 '..kCCDDDDDDDDDDDDDFFFAFFkkkPPkkFk',
 '.kCCCCCCCDDDDDDDDDDCCCCCkPPkk..k',
 'kBBCCCCCCCCCCDDDDCCCCCCkPkk',
 '.kkBBBCCCCCCCDDDCCCCCCkkk',
 '...kkBBBCCCCCCCJJCCCBk',
 '.....kkBBBBBCCCCCCBBk',
 '.......kkBBBBBBBBBkk',
 '.........kkkkkkkkk'],
 parakeet:[
 '...........kkkkkkkk',
 '.........kkLLLDLLLLkk',
 '........kLLDDDDLLLLLFk',
 '.......kLDDDDDLLLFFFFFk',
 '......kDDDDDDDFFFkkkFFk',
 '......kDDDDDDDFLFkFkFFkkk',
 '.....kDDDDDDDDFFFkkkFFkYYkk',
 '....kCLDDDDDDDDFFFFFAkYYYJJk',
 '..kkCDDDDDDDDDDDAAAAkkJJJkkk',
 '.kCCCDDDDDDDDDDDFFDDkJkkPk',
 'kCCCCCDDDDDDDLLLLLLDkkPPk',
 'kBBCCCCDDDDDLLLLLLDDCkkk',
 '.kBBCCCCDDDDDLLLLDDDCk',
 '..kkBBCCCDDDDDDDDDDCCk',
 '....kkBBCCCCDDDDCCCCk',
 '......kkBBBCCCCCCBBk',
 '........kkBBBBBBBkk',
 '..........kkkkkkk'],
 tail:[
 '.................kkkkk',
 '.............kkkkDDDCk',
 '..........kkkDDCCCCkk',
 '.......kkkCCCCCCBkk',
 '.....kkUUUCCCCBkk',
 '..kkkTTUUNNBBBk',
 'kkUUNNNNkkkBBk',
 'kkkkkkkk..kkk'],
 up:[
 'kkk',
 'kTTkk',
 '.kTUUkkk',
 '..kNTTTUkkk',
 '..kNUUUTTTUkk',
 '...kNNUGGGYUUkk',
 '....kNUUGGYYYYYk',
 '....kNNUUGYJJJJJk',
 '.....kkNUGYJDDDDCk',
 '.......kNUYJDDDDDCk',
 '.......kNNJDDDDLDDCk',
 '........kkJDDDDDDCCk',
 '..........kCCCCCCCBk',
 '...........kBBBBBkk',
 '............kkkkk'],
 flat:[
 '............kkkkkkkk',
 '......kkkkkkGGYYYDDkk',
 'kkkkkkTTTTGGYYJJDDDDCk',
 '.kTTUUTTTGGYJJDDDLDDDCk',
 '..kkUUUUUGGYJDDDDDDDCCk',
 '...kNNNUUUGYJDDDDDCCBBk',
 '....kkkNNNUGJJCCCCBBkk',
 '.......kkkNNNBBBBkkk',
 '..........kkkkkkk'],
 down:[
 '.............kkkkk',
 '...........kkDDDCCk',
 '..........kDDDLDDDCk',
 '........kkJDDDDDDCCk',
 '.......kYYJDDDDCCCk',
 '......kGGYJJCCCBkk',
 '.....kUUGYYYYBkk',
 '....kTUUGGGNkk',
 '...kTUUNUUNk',
 '..kTTUNNNkk',
 '.kTUNNkNk',
 'kTUNkk.k',
 'kkkk']
};
function paintBird(ctx,el,t){
 const green=el.dataset.art==='parakeet',colors=feathers[el.dataset.art];
 const frame=[0,1,2,1][t%4];
 const sheet=birdShapes;
 const draw=(rows,x,y)=>{
  rows.forEach((line,j)=>{
   for(let i=0;i<line.length;i++){
    const c=line[i];
    if(c==='.')continue;
    ctx.fillStyle=colors[c.toUpperCase()];
    ctx.fillRect(i+x,y+j,1,1);
   }
  });
 };
 ctx.save();
 ctx.scale(4,4);
 ctx.translate(green?3:0,frame===2?-1:0);
 const wings=[['up',7,2],['flat',4,12],['down',7,17]];
 const [key,x,y]=wings[frame];
 ctx.save();
 ctx.translate(12,0);
 draw(sheet[key],x,y);
 ctx.restore();
 draw(sheet.tail,1,20+(frame===0?1:0));
 draw(sheet[el.dataset.art],15,7);
 draw(sheet[key],x,y);
 ctx.restore()
}
