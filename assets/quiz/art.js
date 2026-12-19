const navy='#15294c'
const rect=(x,y,w,h,c,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" '+extra+'/>'
const path=(d,c,extras='')=>'<path d="'+d+'" fill="'+c+'" '+extras+'/>'
const svg=(box,inside,cl='')=>'<svg aria-hidden="true" focusable="false" class="'+cl+'" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+inside+'</svg>'
const stroke='stroke="'+navy+'" stroke-width="2" stroke-linejoin="round"'
const pixelStar=(c='#ffcf3a')=>svg('0 0 28 27',path('M12 2h4v4h2v4h8v4h-3v3h-3v4h2v4h-5v-2h-6v2H6v-4h2v-4H5v-3H2v-4h8V6h2Z',c,stroke)+path('M13 6h2v6H7v-1h5Z','#fff6b4')+rect(11,14,1.8,3,navy)+rect(16,14,1.8,3,navy),'pixel')
const soundIcon=(on)=>svg('0 0 24 24',path('M2 9h4l5-4v14l-5-4H2Z',navy)+path(on?'M15 8q4 4 0 8m3-11q7 7 0 14':'M15 9l6 6m0-6l-6 6','none',stroke+' stroke-linecap="round"'))
const playIcon=svg('0 0 24 24',path('M5 3L21 12 5 21Z',navy,stroke))
const againIcon=svg('0 0 24 24',path('M3 9a9 9 0 1 1 0 6M3 3v6h6','none',stroke+' stroke-linecap="round"')+path('M10 8v8l6-4Z',navy))
const homeIcon=svg('0 0 28 22',path('M5 4H9V2h10v2h4v3h2v4h1v8h-5v-2h-3v-2h-8v2H7v2H2v-8h1V7h2Z','#fffdf5',stroke)+path('M7 8h2V6h2v2h2v2h-2v2H9v-2H7Z',navy)+rect(17,9,2.8,2.8,'#f75b61')+rect(20,6,2.8,2.8,'#2486e8'))
function bot(){
 const white='#fffdf6',shade='#b6d9f7',gold='#ffcb34',orange='#ff8f36',blue='#3c74eb'
 const p=(d,c)=>path(d,c,'stroke="'+navy+'" stroke-width="1.6" stroke-linejoin="round"')
 const eye=x=>rect(x,18,3,5,'#66f1fb')+rect(x,18,2,2,'#ebffff')
 return svg('0 0 72 51',
 '<g class="float">'+
 p('M24 36h9v7h-2v3h-9v-6h2Z',blue)+p('M37 36h9v3h3v6H39v-3h-2Z',blue)+
 p('M23 29h23v10h-3v3H26v-2h-3Z',white)+path('M24 36h3v3h16v-3h2v3h-3v2H27v-2h-3Z',shade)+
 p('M16 28h6v3h3v6h-3v2h-6v-2h-2v-7h2Z',gold)+rect(16,34,3,3,orange)+
 p('M44 30h6v-3h6v6h-3v3h-5v2h-4Z',gold)+
 p('M33 4h3v6h-3Z',white)+p('M32 1h5v1h1v4h-1v1h-5V6h-1V2h1Z','#ff6661')+rect(33,2,2,2,white)+
 p('M22 9h3V7h19v2h4v3h2v16h-3v3h-4v2H25v-2h-4v-3h-2V12h3Z',white)+
 path('M20 23h28v4h-2v3h-4v2H26v-2h-4v-3h-2Z',shade)+
 path('M23 15h3v-2h17v2h3v11h-3v2H26v-2h-3Z',navy)+
 '<g class="blink">'+eye(27)+eye(39)+'</g>'+rect(33,23,3,1,'#96fbff')+rect(25,23,3,1.5,'#ff9a95')+rect(41,23,3,1.5,'#ff9a95')+
 p('M17 15h3v12h-5v-2h-2v-8h4Z',gold)+p('M49 15h4v2h2v8h-2v2h-4Z',gold)+rect(15,22,4,3,orange)+rect(50,22,3,3,orange)+
 rect(29,35,11,4,navy)+rect(31,36,4,2,'#64edda')+rect(37,36,1,2,'#64edda')+
 p('M53 4h14v2h2v12h-2v2h-7l-4 4v-4h-3v-2h-2V6h2Z',gold)+
 path('M57 8h1V7h5v1h1v4h-2v2h-3v-3h2V9h-2v1h-2ZM59 15h3v2h-3Z',navy)+'</g>','bot')
}
function background(){
 let seed=8123
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function cloud(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M0 20h4v-4h6v-5h5V6h8V2h14v4h6v7h10v4h7v4h6v4H0Z','#fffef3')+path('M0 23h41v-3h12v-3h7v4h6v5H0Z','#d3f1fc')+'</g>'}
 let clouds=cloud(-5,22,1.22)+cloud(78,54,.55)+cloud(250,19,.7)+cloud(290,47,1.5)+cloud(40,80,.55)+cloud(207,79,.42)
 let ridges=''
 const hill=(peak,step,sink,c,shine)=>{
  let a='',b=''
  for(let x=0;x<364;x+=step){
   const z=peak+Math.round((9*Math.sin(x/25)+5*Math.cos(x/12)+sink*Math.sin(x/94)+rnd()*3)/3)*3
   a+=rect(x,z,step,206-z,c);b+=rect(x,z,step,3,shine)
  }
  return a+b
 }
 ridges+=hill(119,6,13,'#90dcdb','#aff0e3')+hill(146,4,7,'#5fcab8','#7cdfbe')
 const tree=(x,y,h,c,d)=>{
  let a=rect(x-1,y,3,h,'#3a8986')
  for(let i=0;i<4;i++){
   const w=2+i*1.4,z=y+h*(.16*i)
   a+=rect(x-w,z,2*w,h*.22,c)+rect(x-w,z,w*.8,h*.22,d)
  }
  return a
 }
 for(let i=0;i<56;i++){
  let x=rnd()*360,h=12+Math.floor(rnd()*23)
  ridges+=tree(x,173-h,h,'#389e92','#5abb94')
 }
 ridges+=hill(164,5,5,'#64c578','#abeb76')
 for(let i=0;i<91;i++){
   let x=Math.floor(rnd()*361),y=178+Math.floor(rnd()*26)
   ridges+=rect(x,y,1,2,'#318e6b')+rect(x+1,y-1,1,2,'#318e6b')
   if(i%3===0)ridges+=rect(x-1,y-2,3,2,['#ffef9d','#fffef4','#ffac9e'][i%5%3])
 }
 document.getElementById('world').innerHTML='<svg aria-hidden="true" viewBox="0 0 360 202" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges">'+ridges+'</svg><svg aria-hidden="true" class="cloudbank" viewBox="0 0 360 202" preserveAspectRatio="xMidYMin slice" shape-rendering="crispEdges">'+clouds+'</svg>'
}
