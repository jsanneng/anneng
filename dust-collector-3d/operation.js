"use strict";

const principleSteps = [
  { title:"含尘进风", flow:"含尘气流进入箱体", duration:3.3,
    detail:"引风机建立负压。来自车间的含尘气流经进风管进入箱体，较重的颗粒先落入灰斗。" },
  { title:"布袋过滤", flow:"粉尘截留，净气排出", duration:4.2,
    detail:"气流从滤袋外侧穿过滤料，粉尘留在袋外。净化气流从滤袋上口汇入净气室，经引风机和排风筒排出。" },
  { title:"脉冲清灰", flow:"压缩空气喷吹，积灰脱落", duration:3.4,
    detail:"脉冲阀短时动作，压缩空气经喷吹管进入滤袋。袋外积灰松脱，落到箱体下部的灰斗。" },
  { title:"集灰卸料", flow:"灰斗收集，螺旋输送", duration:3.35,
    detail:"灰斗汇集粉尘，螺旋输送机将粉尘送至卸料端，再经锁气卸料机排出。" }
];
const flowColors = {dust:"#ffbf67",clean:"#72f8cb",pulse:"#8fc6ff"};
const operation = {enabled:false,playing:false,index:0,elapsed:0,lastTick:0,frame:0,projection:null,goals:null,tracks:[]};
const inspection = {fanCutaway:true,fanSpinning:false,fanAngle:0,doorOpen:false,doorAngle:0,powerOn:false};
const fanPivot = [0,.84,.03];
const doorPivot = [-.41,.93,.298];

function resizeOperationCanvas() {
  const layer = $("#principle-overlay");
  layer.width = canvas.width;
  layer.height = canvas.height;
  if (operation.enabled && operation.projection) paintOperation();
}

function synchronizeOperationView(project) {
  if (!operation.enabled) return;
  operation.projection = project;
  paintOperation();
}

function rebuildFlowTracks() {
  const [,length,height] = currentSpec.dimensions.map(value => value/1000);
  const side = currentSpec.power===45 ? 1 : -1;
  const half = length/2, base = height*.385, plate = height-.94;
  const inletHeight = base+1.45;
  const exit = side*(half+.87), outlet = -side*(half-.16);
  const dirty = {kind:"dust",speed:2.1,points:[
    [side*(half+1.32),inletHeight,-.48],[side*(half-.4),inletHeight,-.48],
    [side*half*.20,inletHeight-.16,-.10],[0,base+.49,.39]
  ]};
  const separation = {kind:"dust",speed:1.65,points:[[0,base+.55,.41],[.19,base-.05,.31],[.29,1.56,.14]]};
  const clean = {kind:"clean",speed:2.65,points:[
    [0,base+.73,.36],[0,plate+.08,.36],[side*(half-.55),plate+.20,-.18],
    [exit-side*.40,plate+.20,-1.05],[exit-side*.40,1.28,-.82],[exit,1.02,.23]
  ]};
  const exhaust = {kind:"clean",speed:3.10,points:[[exit,1.02,.23],[exit,height+.65,.23]]};
  const pulsePoints = [-.50,0,.50].map(factor => ({
    kind:"pulse",speed:2.5,points:[[factor*half,plate+.40,1.64],[factor*half,plate+.27,.35],[factor*half,plate-1.77,.35]]
  }));
  const falling = [-.56,.10,.55].map(factor => ({
    kind:"dust",speed:1.78,points:[[factor*half,plate-1.65,.55],[factor*half*.91,base-.27,.45],
      [factor*half*.94,1.51,.12]]
  }));
  const grain = {kind:"dust",speed:2.04,points:[[side*(half-.28),1.21,.22],[outlet,1.21,.22],[outlet,.47,.22]]};
  operation.tracks = [[dirty,separation],[dirty,clean,exhaust],[...pulsePoints,...falling],[...falling,grain]]
    .map(group=>group.map(track=>{
      let total=0;
      const legs=track.points.slice(1).map((end,i)=>{
        const start=track.points[i];
        const length=Math.hypot(...subtract(end,start));
        total+=length;
        return {start,end,length,until:total};
      });
      return {...track,total,legs};
    }));
}

function pointOnFlow(track,length) {
  const leg=track.legs.find(segment=>length<=segment.until)??track.legs.at(-1);
  const progress=(length-leg.until+leg.length)/leg.length;
  return add(leg.start,scale(subtract(leg.end,leg.start),progress));
}

function paintOperation() {
  if (!operation.enabled || !operation.projection) return;
  const paint = $("#principle-overlay").getContext("2d");
  const project = operation.projection;
  paint.setTransform(pixelRatio,0,0,pixelRatio,0,0);
  paint.clearRect(0,0,width,height);
  paint.lineJoin = paint.lineCap = "round";
  for (const [index,track] of operation.tracks[operation.index].entries()) {
    const color=flowColors[track.kind];
    const points=track.points.map(point=>project(point));
    paint.beginPath();
    paint.moveTo(points[0][0],points[0][1]);
    for (const [x,y] of points.slice(1)) paint.lineTo(x,y);
    paint.strokeStyle=color;
    paint.lineWidth=7;
    paint.globalAlpha=.15;
    paint.stroke();
    paint.globalAlpha=.65;
    paint.lineWidth=1.65;
    paint.setLineDash([3,5]);
    paint.stroke();
    paint.setLineDash([]);
    paint.globalAlpha=1;
    const count=Math.max(4,Math.min(19,Math.ceil(track.total*2)));
    const phase=(operation.elapsed*track.speed+index*.31)%track.total;
    paint.fillStyle=color;
    for (let i=0;i<count;i++) {
      const distance=(phase+i*track.total/count)%track.total;
      const [x,y]=project(pointOnFlow(track,distance));
      paint.beginPath();
      paint.arc(x,y,i%3===0?3.2:2.25,0,Math.PI*2);
      paint.fill();
    }
    const [x,y]=project(pointOnFlow(track,track.total*.94));
    const [beforeX,beforeY]=project(pointOnFlow(track,track.total*.89));
    const angle=Math.atan2(y-beforeY,x-beforeX);
    paint.beginPath();
    paint.moveTo(x,y);
    paint.lineTo(x-9*Math.cos(angle-.44),y-9*Math.sin(angle-.44));
    paint.lineTo(x-9*Math.cos(angle+.44),y-9*Math.sin(angle+.44));
    paint.closePath();
    paint.fill();
  }
}

function updateOperationPanel() {
  const step=principleSteps[operation.index];
  $("#principle-overlay").hidden=!operation.enabled;
  $("#principle-caption").hidden=!operation.enabled;
  $("#principle-caption-step").textContent=step.title;
  $("#principle-caption-flow").textContent=step.flow;
  $("#principle-description").textContent=step.detail;
  $("#principle-toggle").setAttribute("aria-pressed",String(operation.enabled));
  $("#principle-toggle").textContent=operation.enabled?"关闭演示":"开启演示";
  $("#principle-play").textContent=operation.enabled?(operation.playing?"暂停演示":"继续演示"):"开启演示";
  for (const [i,button] of [...$("#principle-steps").children].entries()) {
    button.setAttribute("aria-pressed",String(i===operation.index));
  }
}

function animateOperation(time) {
  operation.frame=0;
  if (!operation.enabled || !operation.playing) return;
  if (operation.lastTick && time-operation.lastTick<30) {
    operation.frame=requestAnimationFrame(animateOperation);
    return;
  }
  const delta=operation.lastTick ? Math.min(.12,(time-operation.lastTick)/1000):0;
  operation.lastTick=time;
  operation.elapsed+=delta;
  if (operation.elapsed>=principleSteps[operation.index].duration) {
    operation.elapsed-=principleSteps[operation.index].duration;
    operation.index=(operation.index+1)%principleSteps.length;
    updateOperationPanel();
    requestDraw();
  }
  paintOperation();
  operation.frame=requestAnimationFrame(animateOperation);
}

function setOperationPlay(play) {
  operation.playing=play;
  operation.lastTick=0;
  if (operation.frame) cancelAnimationFrame(operation.frame);
  operation.frame=play ? requestAnimationFrame(animateOperation) : 0;
  updateOperationPanel();
  paintOperation();
}

function startOperation(play = !reducedMotion.matches,index = 0) {
  if (!operation.enabled) {
    returnAssembly();
    showReference=false;
    operation.goals=new Map(parts.map(part=>[part.id,part.goal]));
    for (const part of parts) part.goal=0;
    operation.enabled=true;
    rebuildFlowTracks();
  }
  operation.index=index;
  operation.elapsed=0;
  switchTab("tab-principle");
  setOperationPlay(play);
  updateDetails();
  revealStage();
  requestDraw();
}

function stopOperation() {
  if (!operation.enabled) return;
  operation.enabled=false;
  operation.projection=null;
  for (const part of parts) part.goal=operation.goals.get(part.id)??0;
  operation.goals=null;
  setOperationPlay(false);
  const layer=$("#principle-overlay");
  const paint=layer.getContext("2d");
  paint.setTransform(1,0,0,1,0,0);
  paint.clearRect(0,0,layer.width,layer.height);
}

function captureFaces(id,build) {
  const part=byId.get(id);
  const previous=part.faces;
  part.faces=[];
  build();
  const result=part.faces;
  part.faces=previous;
  return result;
}

function buildFanInspection() {
  const id="fan", centerY=fanPivot[1];
  const point=(angle,radius,z)=>[Math.cos(angle)*radius,centerY+Math.sin(angle)*radius,z];
  const fixed=captureFaces(id,()=>{
    box(id,0,.115,-.33,1.37,.15,1.85,"iron");
    const segments=19;
    for (let i=0;i<segments;i++) {
      const a=.15+i*4.30/segments,b=.15+(i+1)*4.30/segments;
      const segment=z=>[point(a,.55,z),point(a,.67,z),point(b,.67,z),point(b,.55,z)];
      const center=point((a+b)/2,.60,.06);
      connectRings(id,segment(-.17),segment(.34),"iron",center,.13);
    }
    box(id,.62,1.37,.005,.43,.34,.49,"iron");
    box(id,.81,1.37,.01,.068,.40,.60,"rim");
    cylinder(id,[0,centerY,-1.31],[0,centerY,-.63],.285,"motor",28);
    for(let i=0;i<9;i++) cylinder(id,[0,centerY,-1.26+i*.061],[0,centerY,-1.24+i*.061],.307,"iron",24);
    box(id,0,1.15,-1.0,.35,.13,.33,"motor");
    box(id,0,.32,-.99,.58,.27,.49,"iron");
    for(const x of [-.24,.24]) box(id,x,.195,-.94,.16,.052,.51,"rim");
    cylinder(id,[0,centerY,-.67],[0,centerY,-.29],.104,"rim",24);
    cylinder(id,[0,centerY,-.38],[0,centerY,-.26],.133,"brushed",24);
  });
  const rotor=captureFaces(id,()=>{
    cylinder(id,[0,centerY,-.55],[0,centerY,.42],.064,"brushed",24);
    cylinder(id,[0,centerY,-.33],[0,centerY,-.145],.144,"orangeEdge",22);
    for(let i=0;i<16;i++){
      const theta=i*Math.PI*2/16;
      const tooth=z=>[point(theta-.082,.139,z),point(theta-.071,.174,z),point(theta+.071,.174,z),point(theta+.082,.139,z)];
      connectRings(id,tooth(-.31),tooth(-.18),"orange",point(theta,.153,-.245),.16);
    }
    cylinder(id,[0,centerY,-.115],[0,centerY,-.055],.478,"rim",34);
    const blades=12;
    for(let i=0;i<blades;i++){
      const theta=i*Math.PI*2/blades;
      for(let n=0;n<3;n++){
        const a=theta+.146*n,b=a+.146,inner=.13+n*.105,outer=inner+.107;
        const contour=z=>[point(a,inner,z),point(a+.059,inner,z),point(b+.054,outer,z),point(b,outer,z)];
        connectRings(id,contour(-.05),contour(.277),"brushed",point((a+b)/2,(inner+outer)/2,.11),.13);
      }
    }
    cylinder(id,[0,centerY,.231],[0,centerY,.342],.119,"orange",22);
    for(let i=0;i<6;i++){
      const [x,y,z]=point(i*Math.PI/3,.088,.344);
      bolt(id,x,y,z);
    }
  });
  return {fixed,rotor};
}

function buildCabinetInspection() {
  const id="control";
  const fixed=captureFaces(id,()=>{
    box(id,0,.065,0,.91,.12,.59,"rim");
    box(id,0,.94,-.247,.89,1.67,.08,"cabinet");
    for(const x of [-.424,.424]) box(id,x,.94,0,.056,1.68,.565,"cabinet");
    for(const y of [.122,1.771]) box(id,0,y,0,.89,.066,.565,"creamEdge");
    box(id,0,.935,-.183,.76,1.46,.045,"panel");
    for(const y of [.50,.99,1.44]) {
      box(id,0,y,-.134,.72,.032,.038,"brushed");
      box(id,0,y-.077,-.119,.67,.039,.048,"rim");
    }
    box(id,-.356,.94,-.115,.063,1.36,.078,"rim");
    box(id,.356,.94,-.115,.063,1.36,.078,"rim");
    for(let i=0;i<3;i++){
      const x=-.23+i*.108;
      box(id,x,1.495,-.059,.090,.173,.10,"cabinet");
      box(id,x,1.509,.004,.043,.048,.028,"orangeEdge");
    }
    box(id,.145,1.47,-.052,.235,.235,.133,"dark");
    box(id,.153,1.482,.021,.169,.15,.021,"cage");
    box(id,-.115,1.04,-.039,.375,.25,.184,"dark");
    box(id,-.124,1.072,.059,.257,.124,.022,"rim");
    for(let i=0;i<5;i++){
      box(id,-.217+i*.038,1.092,.073,.018,.023,.012,i===0?"signal":"warning");
    }
    for(let i=0;i<2;i++){
      const x=.184+i*.124;
      box(id,x,1.041,-.048,.093,.214,.14,"frame");
      box(id,x,1.061,.028,.048,.087,.017,"cabinet");
    }
    for(let i=0;i<13;i++){
      const x=-.296+i*.049;
      box(id,x,.539,-.047,.037,.106,.079,i===12?"warning":"cabinet");
      box(id,x,.548,.000,.013,.021,.012,"rim");
      const lower=i%3;
      cylinder(id,[x,.491,-.038],[x,.368+lower*.027,-.038],.010,i%2?"orangeEdge":"motor",7);
      cylinder(id,[x,.368+lower*.027,-.038],[.21,.368+lower*.027,-.038],.010,i%2?"orangeEdge":"motor",7);
    }
    cylinder(id,[.21,.235,-.038],[.21,.432,-.038],.036,"dark",12);
  });
  const door=captureFaces(id,()=>{
    box(id,.009,.941,.303,.832,1.602,.055,"creamEdge");
    box(id,.013,.945,.335,.750,1.518,.020,"cabinet");
    box(id,.047,1.188,.351,.342,.211,.029,"dark");
    box(id,.048,1.186,.370,.270,.149,.017,"signal");
    cylinder(id,[.335,.955,.333],[.335,1.106,.333],.027,"rim",14);
    for(const [x,material] of [[-.16,"signal"],[-.03,"warning"],[.10,"red"]]){
      cylinder(id,[x,.985,.342],[x,.985,.374],.034,material,14);
    }
    for(const y of [.37,1.49]) cylinder(id,[-.407,y-.075,.303],[-.407,y+.075,.303],.030,"rim",12);
  });
  return {fixed,door};
}

function rotatedPoint(point,angle,pivot,axis) {
  const x=point[0]-pivot[0], y=point[1]-pivot[1], z=point[2]-pivot[2];
  const cosine=Math.cos(angle),sine=Math.sin(angle);
  return axis==="z"
    ? [x*cosine-y*sine+pivot[0],x*sine+y*cosine+pivot[1],point[2]]
    : [x*cosine-z*sine+pivot[0],point[1],x*sine+z*cosine+pivot[2]];
}

function updateInspectionControls() {
  const fan=isolated?.id==="fan", cabinet=isolated?.id==="control";
  $("#inspection-tools").hidden=!(fan||cabinet);
  $("#fan-tools").hidden=!fan;
  $("#cabinet-tools").hidden=!cabinet;
  $("#fan-view").setAttribute("aria-pressed",String(inspection.fanCutaway));
  $("#fan-view").textContent=inspection.fanCutaway?"整套风机":"打开剖视";
  $("#fan-spin").hidden=!inspection.fanCutaway;
  $("#fan-spin").setAttribute("aria-pressed",String(inspection.fanSpinning));
  $("#fan-spin").textContent=inspection.fanSpinning?"停止旋转":"演示旋转";
  $("#cabinet-door").setAttribute("aria-pressed",String(inspection.doorOpen));
  $("#cabinet-door").textContent=inspection.doorOpen?"关闭柜门":"打开柜门";
  $("#cabinet-power").setAttribute("aria-pressed",String(inspection.powerOn));
  $("#cabinet-power").textContent=inspection.powerOn?"模拟断电":"模拟通电";
  const note=$("#inspection-note");
  note.hidden=!(fan||cabinet);
  note.textContent=fan ? "叶轮、传动轴、齿形联轴器和电机为结构示意，传动配置以实际选型为准。"
    : cabinet ? (inspection.powerOn?"演示电源已接通。":"演示电源已断开。")+" 柜内元件布置为示意。" : "";
}

function installOperationControls() {
  for (const [index,step] of principleSteps.entries()) {
    const button=document.createElement("button");
    button.type="button";
    button.textContent=step.title;
    button.onclick=()=>startOperation(false,index);
    $("#principle-steps").append(button);
  }
  $("#principle-toggle").onclick=()=>{
    if (operation.enabled) {
      stopOperation();
      switchTab("tab-parts");
      updateDetails();
      requestDraw();
    } else startOperation();
  };
  $("#principle-play").onclick=()=>{
    if (operation.enabled) setOperationPlay(!operation.playing);
    else startOperation(true);
  };
  $("#fan-view").onclick=()=>{
    inspection.fanCutaway=!inspection.fanCutaway;
    inspection.fanSpinning=false;
    resetView();
    updateInspectionControls();
  };
  $("#fan-spin").onclick=()=>{
    inspection.fanSpinning=!inspection.fanSpinning;
    updateInspectionControls();
    requestDraw();
  };
  $("#cabinet-door").onclick=()=>{
    inspection.doorOpen=!inspection.doorOpen;
    updateInspectionControls();
    requestDraw();
  };
  $("#cabinet-power").onclick=()=>{
    inspection.powerOn=!inspection.powerOn;
    updateInspectionControls();
    requestDraw();
  };
  updateOperationPanel();
}
