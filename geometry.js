export function generate(samples, o) {
  const points=[];
  for(let i=0;i<samples.length;i++) {
    const [u,v,t,r,g,b]=samples[i];
    const seed=(Math.sin(i*127.1+311.7)*43758.5453)%1;
    if(Math.abs(seed)<o.fragment/100) continue;
    const light=(.2126*r+.7152*g+.0722*b)/255;
    const depth=(light-.5)*o.relief;
    let x,y,z;
    if(o.mode==='tunnel') {
      const a=u*Math.PI*2, radius=25+depth*.4;
      x=Math.cos(a)*radius; y=Math.sin(a)*radius; z=(t-.5)*o.span+(v-.5)*8;
    } else if(o.mode==='terrain') {
      x=(u-.5)*65; y=depth; z=(t-.5)*o.span+(v-.5)*5;
    } else {
      x=(t-.5)*o.span+(u-.5)*12; y=(.5-v)*45; z=depth+(u-.5)*16;
    }
    let color=[r,g,b];
    if(o.palette==='chalk') color=[215,231,209];
    if(o.palette==='ember') color=[255,Math.round(70+light*140),Math.round(40+light*50)];
    points.push([x,y,z,...color]);
  }
  return points;
}
export function serialize(points, format) {
  let header='';
  if(format==='ply') header=`ply\nformat ascii 1.0\ncomment RIDEFORM artistic geometry - constructed depth\nelement vertex ${points.length}\nproperty float x\nproperty float y\nproperty float z\nproperty uchar red\nproperty uchar green\nproperty uchar blue\nend_header\n`;
  if(format==='obj') header='# RIDEFORM point vertices; no faces; constructed depth\n';
  return header+points.map(p=>(format==='obj'?'v ':'')+p.slice(0,3).map(n=>n.toFixed(5)).join(' ')+(format==='ply'?' '+p.slice(3).join(' '):'')).join('\n')+'\n';
}
export function validSamples(data) {
  return Array.isArray(data)&&data.length>0&&data.length<=200000&&data.every(s=>Array.isArray(s)&&s.length===6&&s.every(Number.isFinite)&&s.slice(0,3).every(n=>n>=0&&n<=1)&&s.slice(3).every(n=>Number.isInteger(n)&&n>=0&&n<=255));
}
