"use strict";

function airflowLayout(spec) {
  const [depth,length,height] = spec.dimensions.map(value => value/1000);
  const half = length/2;
  const base = height*.385, tubeSheet = height-.94;
  const stackSide = 1;
  const inletSide = -stackSide;
  const outletSide = spec.power === 45 ? -1 : 1;
  return {
    depth, length, height, base, tubeSheet,
    inlet:{side:inletSide, atBox:inletSide*(half-.04), flange:inletSide*(half+1.21), mouth:inletSide*(half+2.37), y:base+1.45, z:-.49},
    stack:{side:stackSide, x:stackSide*(half+1.03), top:height+.71, z:.23},
    cleanDuct:{atBox:stackSide*(half-.04), y:tubeSheet+.25, z:-.89, fanY:.68, fanZ:-.32},
    outlet:outletSide*(half-.16)
  };
}

function buildConfiguredModel(spec) {
  const {depth,length,height,base,tubeSheet,inlet,stack,cleanDuct,outlet} = airflowLayout(spec);
  const front = depth/2, side = length/2;
  const discharge = 1.41;
  const rail = height-.06;
  const ribCount = spec.power === 45 ? 13 : spec.power === 55 ? 14 : spec.power === 75 ? 16 : 18;
  const compartmentCount = spec.power <= 55 ? 2 : 3;

  // The size supplied describes the collector envelope. Attached ducts, fan and recovery equipment are shown separately.
  const bayWidth = length/ribCount;
  for (const z of [-front+.032,front-.032]) {
    for (let i=0;i<ribCount;i++) {
      const x = -side+bayWidth*(i+.5);
      box("housing",x,(base+tubeSheet)/2,z,bayWidth-.015,tubeSheet-base,.064,"cream");
      box("housing",x-bayWidth/2+.030,(base+tubeSheet)/2,z+Math.sign(z)*.026,.063,tubeSheet-base,.052,"creamEdge");
    }
    for (const y of [base+.045,tubeSheet-.055]) {
      box("housing",0,y,z,length,.105,.105,"creamEdge");
      for (let i=0;i<ribCount;i++) bolt("housing",-side+bayWidth*(i+.5),y,z+Math.sign(z)*.064,[0,0,Math.sign(z)]);
    }
  }
  for (const x of [-side+.036,side-.036]) {
    box("housing",x,(base+tubeSheet)/2,0,.072,tubeSheet-base,depth-.10,"cream");
    for (const z of [-front+.1,front-.1]) box("housing",x,(base+tubeSheet)/2,z,.088,tubeSheet-base,.081,"creamEdge");
  }
  for (const section of [-1,1]) {
    const z = section*(front+.070);
    const visiblePanels = spec.power <= 55 ? 5 : compartmentCount;
    for (let i=0;i<visiblePanels;i++) {
      const x = -side+(i+.5)*length/visiblePanels;
      const y = base+1.20;
      const panelHeight = spec.power <= 55 ? .64 : .34;
      box("housing",x,y,z-section*.019,.37,panelHeight+.045,.081,"seal");
      box("housing",x,y,z,.327,panelHeight,.104,"brushed");
      box("housing",x,y,z+section*.048,.282,panelHeight-.055,.022,"sheet");
      for (const dy of [-panelHeight*.29,panelHeight*.29]) {
        box("housing",x-.155,y+dy,z+section*.052,.075,.049,.035,"rim");
        bolt("housing",x+.130,y+dy,z+section*.052,[0,0,section]);
      }
      const pull = z+section*.093;
      box("housing",x+.069,y,pull,.033,panelHeight*.35,.027,"dark");
      for (const dy of [-panelHeight*.14,panelHeight*.14]) box("housing",x+.069,y+dy,(pull+z)*.50,.036,.044,.085,"iron");
    }
  }

  const bagsInRow = spec.bagCount/10;
  const filterBank = byId.get("filters").tubes;
  for (let column=0;column<bagsInRow;column++) {
    const x = -side+length*(column+.5)/bagsInRow;
    for (let row=0;row<10;row++) {
      const z = -front+depth*(row+.5)/10;
      filterBank.push({bottom:[x,tubeSheet-spec.bagLength/1000,z],top:[x,tubeSheet-.02,z],radius:.08});
    }
  }
  for (let i=0;i<compartmentCount;i++) {
    const width = length/compartmentCount;
    const x = -side+width*(i+.5);
    box("plate",x,tubeSheet,0,width-.058,.09,depth-.034,"brushed");
    box("plate",x,tubeSheet+.24,-.035,width-.026,.41,depth-.070,"cream");
    box("plate",x,tubeSheet+.485,-.035,width-.02,.073,depth-.01,"creamEdge");
    for (const dx of [-width*.33,width*.33]) bolt("plate",x+dx,tubeSheet+.525,front-.21,[0,1,0]);
  }
  const airCenter = tubeSheet+.24;
  cylinder("pulse",[-side+.15,airCenter,front+.12],[side-.15,airCenter,front+.12],.115,"orange",24);
  for (let i=0;i<spec.pulseValves;i++) {
    const x = -side+length*(i+.5)/spec.pulseValves;
    cylinder("pulse",[x,airCenter+.054,front+.12],[x,airCenter+.26,front+.12],.031,"teal",8);
    cylinder("pulse",[x,airCenter+.223,front+.033],[x,airCenter+.223,front+.175],.052,"dark",10);
    cylinder("pulse",[x,airCenter+.223,front+.175],[x,airCenter+.223,front+.192],.031,"hardware",9);
    if (i%3===0) box("pulse",x,airCenter+.266,front+.10,.057,.054,.068,"motor");
    cylinder("pulse",[x,tubeSheet+.115,-front+.16],[x,tubeSheet+.115,front+.10],.018,"pipe",7);
  }

  const bay = length/compartmentCount;
  for (let i=0;i<compartmentCount;i++) {
    const x = -side+bay*(i+.5);
    connectRings("hopper",square(x,discharge,0,.42,.53),square(x,base,0,bay-.055,depth-.10),"cream",
      [x,(discharge+base)/2,0],.27);
    box("hopper",x,base-.014,0,bay-.035,.106,depth-.012,"creamEdge");
    box("hopper",x,discharge,0,.52,.10,.65,"rim");
  }
  box("airlock",0,1.225,0,length-.14,.29,.44,"creamEdge");
  box("airlock",0,1.385,0,length-.11,.063,.49,"brushed");
  for (let i=0;i<compartmentCount;i++) {
    const x = -side+bay*(i+.5);
    for (const dx of [-.24,.24]) bolt("airlock",x+dx,1.422,.155,[0,1,0]);
  }
  box("airlock",outlet,.99,0,.49,.22,.54,"teal");
  cylinder("airlock",[outlet-.265,.79,0],[outlet+.28,.79,0],.19,"teal",20);
  box("airlock",outlet,.578,0,.46,.09,.46,"rim");
  cylinder("airlock",[outlet+.21,.79,0],[outlet+.55,.79,0],.124,"motor",16);
  for (let i=0;i<4;i++) cylinder("airlock",[outlet+.27+i*.052,.79,0],[outlet+.291+i*.052,.79,0],.138,"teal",16);

  for (let i=0;i<=compartmentCount;i++) {
    const x = -side+.10+(length-.20)*i/compartmentCount;
    for (const z of [-front+.14,front-.14]) {
      box("support",x,base/2,z,.155,base-.044,.16,"cream");
      box("support",x,.061,z,.263,.062,.254,"iron");
      for (const d of [-.089,.089]) bolt("support",x+d,.097,z+.081,[0,1,0]);
      if (i<compartmentCount) {
        const next = x+(length-.20)/compartmentCount;
        cylinder("support",[x+.06,1.13,z],[next-.07,base-.18,z],.043,"creamEdge",6);
      }
    }
    box("support",x,base-.17,0,.12,.116,depth-.24,"creamEdge");
  }
  for (const z of [-front+.14,front-.14]) box("support",0,base-.17,z,length-.09,.15,.126,"creamEdge");
  const walkwayHeight = height-.62;
  const railFront = front+.61;
  box("platform",0,walkwayHeight,front+.30,length+.08,.117,.65,"orange");
  box("platform",0,walkwayHeight+.072,railFront,length+.07,.092,.053,"orangeEdge");
  for (let i=0;i<compartmentCount;i++) {
    const x = -side+(i+.5)*bay;
    box("platform",x,walkwayHeight-.093,front+.26,.115,.092,.55,"orangeEdge");
  }
  for (const y of [walkwayHeight+.23,rail]) {
    box("platform",0,y,railFront,length+.13,.038,.057,"orange");
    for (const x of [-side,side]) box("platform",x,y,front+.311,.042,.038,.63,"orange");
  }
  for (let i=0;i<=ribCount;i++) box("platform",-side+length*i/ribCount,(walkwayHeight+rail)/2,railFront,
    .035,rail-walkwayHeight,.045,"orange");
  const ladderX = -side-.345;
  for (const dx of [-.18,.18]) box("platform",ladderX+dx,walkwayHeight*.50,front+.06,.045,walkwayHeight,.052,"red");
  for (let y=.29;y<walkwayHeight;y+=.28) cylinder("platform",[ladderX-.19,y,front+.06],[ladderX+.19,y,front+.06],.022,"redDark",8);
  const cageArc = Array.from({length:13},(_,i) => {
    const angle = i*Math.PI/12;
    return [ladderX+Math.cos(angle)*.342,front+.081+Math.sin(angle)*.335];
  });
  for (let y=2.24;y<rail;y+=.76) {
    for (let i=0;i<cageArc.length-1;i++) {
      const [x,z] = cageArc[i], [nextX,nextZ] = cageArc[i+1];
      cylinder("platform",[x,y,z],[nextX,y,nextZ],.017,"red",7);
    }
  }
  for (const i of [0,3,6,9,12]) {
    const [x,z] = cageArc[i];
    cylinder("platform",[x,2.23,z],[x,walkwayHeight,z],.019,"red",8);
  }

  const {side:inletSide,atBox:inletStart,flange:inletEnd,mouth:protectionInlet,y:ductHeight,z:ductZ} = inlet;
  const ductDiameter = spec.ductDiameters[0]/1000;
  const stackDiameter = spec.silencerDiameter/1000;
  cylinder("inlet",[inletStart,ductHeight,ductZ],[inletEnd,ductHeight,ductZ],ductDiameter*.50,"pipe",26);
  for (const x of [inletStart,inletEnd]) cylinder("inlet",[x-.026,ductHeight,ductZ],[x+.026,ductHeight,ductZ],
    ductDiameter*.59,"brushed",26);
  for (let i=0;i<8;i++) {
    const angle=i*Math.PI/4;
    const radius=ductDiameter*.562;
    bolt("inlet",inletEnd+inletSide*.026,ductHeight+Math.cos(angle)*radius,ductZ+Math.sin(angle)*radius,[inletSide,0,0]);
  }
  cylinder("inlet",[inletEnd+inletSide*.007,ductHeight,ductZ],[inletEnd+inletSide*.016,ductHeight,ductZ],
    ductDiameter*.46,"dark",24);
  cylinder("inlet",[inletEnd,ductHeight,ductZ],[protectionInlet,ductHeight,ductZ],ductDiameter*.50,"pipe",24);
  cylinder("inlet",[protectionInlet,ductHeight,ductZ],[protectionInlet+inletSide*.05,ductHeight,ductZ],
    ductDiameter*.58,"brushed",24);
  const {side:stackSide,x:exhaust,top:stackTop,z:stackZ} = stack;
  const {atBox:cleanStart,y:cleanY,z:cleanZ,fanY,fanZ} = cleanDuct;
  const ductWidth = stackDiameter*.68;
  box("fan",(cleanStart+exhaust)*.5,cleanY,cleanZ,Math.abs(exhaust-cleanStart)+ductWidth*.5,.42,ductWidth,"pipe");
  box("fan",exhaust,(fanY+cleanY)*.5,cleanZ,ductWidth,cleanY-fanY+.42,ductWidth,"sheet");
  box("fan",cleanStart+stackSide*.07,cleanY,cleanZ,.065,.52,ductWidth+.10,"rim");
  for (const y of [fanY+.56,cleanY-.55]) box("fan",exhaust,y,cleanZ,ductWidth+.07,.059,ductWidth+.07,"rim");
  cylinder("fan",[exhaust,fanY,cleanZ],[exhaust,fanY,fanZ+.01],ductWidth*.46,"brushed",22);
  const motorSize = spec.power === 90 ? .29 : .24;
  cylinder("fan",[exhaust,1.12,stackZ],[exhaust,stackTop-.15,stackZ],stackDiameter/2,"pipe",26);
  for (let y=1.67;y<stackTop-.32;y+=1.31) {
    cylinder("fan",[exhaust,y-.021,stackZ],[exhaust,y+.021,stackZ],stackDiameter*.532,"rim",24);
  }
  for (const dx of [-.15,.15]) for (const dz of [-.13,.13]) {
    cylinder("fan",[exhaust+dx,stackTop-.20,stackZ+dz],[exhaust+dx,stackTop,stackZ+dz],.019,"cap",8);
  }
  cylinder("fan",[exhaust,stackTop-.027,stackZ],[exhaust,stackTop+.061,stackZ],stackDiameter*.57,"cap",26,.068);
  box("fan",exhaust,.090,.28,1.55,.157,1.20,"iron");
  for (const dx of [-.64,.64]) for (const z of [-.19,.75]) {
    box("fan",exhaust+dx,.182,z,.145,.051,.16,"rim");
    bolt("fan",exhaust+dx,.208,z,[0,1,0]);
  }
  cylinder("fan",[exhaust,fanY,fanZ],[exhaust,fanY,.44],.51,"iron",29);
  cylinder("fan",[exhaust,.68,.43],[exhaust,.68,.482],.534,"brushed",29);
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6;
    bolt("fan",exhaust+Math.cos(angle)*.475,.68+Math.sin(angle)*.475,.486);
  }
  cylinder("fan",[exhaust,.68,.46],[exhaust,.68,1.00],motorSize,"motor",22);
  for (let i=0;i<9;i++) cylinder("fan",[exhaust,.68,.522+i*.046],[exhaust,.68,.540+i*.046],motorSize+.021,"iron",20);
  box("fan",exhaust,.76+motorSize,.67,.31,.11,.27,"motor");
  box("fan",exhaust,.824+motorSize,.67,.322,.024,.283,"brushed");
  for(const x of [exhaust-.21,exhaust+.21]) box("fan",x,.18,.73,.12,.067,.38,"rim");
  box("fan",exhaust+stackSide*.41,.49,.64,.21,.78,.19,"orangeEdge");

  const controlX = -side+.61;
  const controlZ = front+.43;
  box("control",controlX,.687,controlZ,.58,1.25,.31,"cabinet");
  box("control",controlX,.70,controlZ+.163,.51,1.13,.015,"creamEdge");
  box("control",controlX,.962,controlZ+.18,.234,.16,.023,"dark");
  box("control",controlX,.962,controlZ+.193,.18,.106,.012,"signal");
  box("control",controlX+.195,.71,controlZ+.183,.027,.186,.012,"dark");
  for(const y of [.33,1.10]) box("control",controlX-.268,y,controlZ+.164,.036,.089,.038,"rim");
  if (spec.power === 90) {
    const x = outlet-1.15, z = -.51;
    box("crusher",x,.123,z,1.30,.142,1.05,"iron");
    box("crusher",x,.59,z,.77,.60,.68,"teal");
    connectRings("crusher",square(x,.84,z,.42,.43),square(x,1.45,z,.83,.72),"creamEdge",[x,1.18,z]);
    cylinder("crusher",[x-.49,.588,z],[x-.91,.588,z],.213,"motor",18);
    for (let i=0;i<7;i++) cylinder("crusher",[x-.51-i*.046,.588,z],[x-.53-i*.046,.588,z],.232,"frame",16);
    box("crusher",x-.11,.65,z+.35,.39,.22,.065,"redDark");
    byId.get("crusher").anchor = [x,.71,z+.30];
  }

  const anchorPoints = {
    housing:[side*.69,base+2.62,front], filters:[.10,tubeSheet-1.43,front-.23],
    plate:[side*.49,tubeSheet+.51,.7], pulse:[side*.54,airCenter+.25,front+.18],
    inlet:[inletEnd,ductHeight,ductZ], hopper:[side*.56,base-.83,front*.55],
    airlock:[outlet,.89,.21], fan:[exhaust,stackTop*.54,stackZ], control:[controlX,.99,controlZ+.15],
    support:[-side+.10,base*.53,front-.14], platform:[-side*.42,walkwayHeight+.23,railFront]
  };
  for (const [id,point] of Object.entries(anchorPoints)) byId.get(id).anchor = point;
  buildSafetyIllustration({side,front,inlet,ductDiameter,base,tubeSheet});

  // Use the installation axes so the exploded positions stay fixed when the view rotates.
  const bagLength = spec.bagLength/1000;
  const ductShift = inletSide*2.24;
  const fanShift = spec.power===90 ? 1.80 : 1.20;
  const explodedOffsets = {
    housing:[0,0,-1.25], filters:[0,bagLength+1.28,.65],
    plate:[0,bagLength+4.10,-.45], pulse:[0,bagLength+1.68,1.15],
    hopper:[0,-.91,.58], airlock:[0,-1.52,.90], support:[-3.34,-.24,-3.62], platform:[0,0,2.60],
    inlet:[ductShift,.77,-.74], fan:[stackSide*fanShift,0,.94],
    isolation:[ductShift+inletSide*.18,1.47,-.49], spark:[ductShift+inletSide*.59,1.75,-.72],
    control:[-.83,-.11,1.60], crusher:[2.38,-.04,1.68],
    vent:[.24,-.15,2.52], monitor:[1.50,.19,1.68], ground:[.24,-.09,1.84]
  };
  for (const [id,offset] of Object.entries(explodedOffsets)) byId.get(id).offset = offset;
}

function buildSafetyIllustration({side,front,inlet,ductDiameter,base,tubeSheet}) {
  // These shapes illustrate functions, without specifying installation dimensions or settings.
  const {side:inletSide,atBox,y:ductHeight,z:pipeZ} = inlet;
  const valveX=atBox+inletSide*.67, sparkX=atBox+inletSide*1.87;
  const valveRadius=ductDiameter*.70;
  cylinder("isolation",[valveX-.25,ductHeight,pipeZ],[valveX+.25,ductHeight,pipeZ],valveRadius,"orange",24);
  for(const dx of [-.265,.265]){
    cylinder("isolation",[valveX+dx-.025,ductHeight,pipeZ],[valveX+dx+.025,ductHeight,pipeZ],valveRadius+.034,"rim",20);
  }
  box("isolation",valveX,ductHeight+valveRadius*.89,pipeZ,.62,.29,.67,"orangeEdge");
  box("isolation",valveX,ductHeight+valveRadius+ .14,pipeZ,.46,.11,.53,"warning");
  box("isolation",valveX+.15,ductHeight+valveRadius+.17,pipeZ+.26,.125,.082,.098,"dark");
  for (const dx of [-.23,.23]) bolt("isolation",valveX+dx,ductHeight+valveRadius+.20,pipeZ,[0,1,0]);

  for(const fraction of [-.48,.40]){
    const x=side*fraction,y=base+2.44,z=front+.093;
    box("vent",x,y,z,.78,.80,.102,"redDark");
    box("vent",x,y,z+.069,.63,.65,.046,"brushed");
    box("vent",x,y-.25,z+.098,.32,.070,.012,"warning");
    for(const dx of [-.34,.34])for(const dy of [-.35,.35])bolt("vent",x+dx,y+dy,z+.06);
  }
  const sensorY=ductHeight+ductDiameter*.46;
  for(const dx of [-.15,.19]){
    box("spark",sparkX+dx,sensorY+.06,pipeZ+.098,.13,.14,.16,"dark");
    cylinder("spark",[sparkX+dx,sensorY+.075,pipeZ+.16],[sparkX+dx,sensorY+.075,pipeZ+.213],.047,"warning",12);
  }
  const sprayX=sparkX-inletSide*.38;
  cylinder("spark",[sprayX,sensorY-.04,pipeZ],[sprayX,sensorY+.29,pipeZ],.042,"brushed",12);
  cylinder("spark",[sprayX,sensorY+.27,pipeZ],[sprayX,sensorY+.27,pipeZ+.42],.034,"motor",12);
  box("spark",sprayX,sensorY+.27,pipeZ+.28,.14,.13,.14,"teal");

  const gaugeX=side*.75,gaugeY=base+1.06,gaugeZ=front+.20;
  box("monitor",gaugeX,gaugeY,gaugeZ,.42,.33,.15,"motor");
  box("monitor",gaugeX,gaugeY+.033,gaugeZ+.087,.29,.126,.022,"dark");
  box("monitor",gaugeX-.045,gaugeY+.035,gaugeZ+.100,.164,.053,.012,"signal");
  for(const [i,material] of ["teal","brushed"].entries()){
    const x=gaugeX-.15+i*.30;
    cylinder("monitor",[x,gaugeY+.19,gaugeZ],[x,tubeSheet-.24-i*.65,gaugeZ],.016,material,8);
    cylinder("monitor",[x,tubeSheet-.24-i*.65,gaugeZ],[x,tubeSheet-.24-i*.65,front-.042],.016,material,8);
  }
  const gaugeTop=tubeSheet+.09;
  cylinder("monitor",[gaugeX,gaugeTop,front-.07],[gaugeX,gaugeTop,front+.115],.036,"hardware",10);
  box("monitor",gaugeX,gaugeTop,front+.15,.105,.11,.117,"warning");
  box("monitor",gaugeX,.91,front+.10,.22,.34,.11,"redDark");
  box("monitor",gaugeX,1.04,front+.184,.115,.076,.025,"warning");

  const lugX=side-.12,lugZ=front-.06;
  box("ground",lugX,.50,lugZ,.15,.14,.05,"warning");
  bolt("ground",lugX,.50,lugZ+.029);
  cylinder("ground",[lugX,.49,lugZ+.03],[lugX+.12,.36,lugZ+.10],.028,"groundCable",10);
  cylinder("ground",[lugX+.12,.36,lugZ+.10],[lugX+.12,.082,lugZ+.12],.028,"groundCable",10);
  cylinder("ground",[valveX-.38,ductHeight-.10,pipeZ+.39],[valveX+.38,ductHeight-.10,pipeZ+.39],.033,"groundCable",10);
  for(const dx of [-.38,.38])box("ground",valveX+dx,ductHeight-.10,pipeZ+.385,.09,.09,.045,"brushed");

  const markers={
    isolation:[valveX,ductHeight+valveRadius+.17,pipeZ+.25],
    vent:[side*.40,base+2.42,front+.19],
    spark:[sparkX+.13,sensorY+.20,pipeZ+.25],
    monitor:[gaugeX,gaugeY,gaugeZ+.10],
    ground:[lugX,.41,lugZ+.13]
  };
  for(const [id,point] of Object.entries(markers))byId.get(id).anchor=point;
}

function createFilterDetail() {
  const bagX = -.54, cageX = .58;
  cylinder("filters",[bagX,-1.28,0],[bagX,-1.19,0],.24,"textile",28,.30);
  bagSleeve(bagX,-1.19,1.20,.30,.313,.013,"fabric");
  bagSleeve(bagX,1.16,1.33,.330,.330,.030,"textile");
  ring("filters",bagX,-1.19,0,.293,.016,"seam",24);
  ring("filters",bagX,1.17,0,.326,.021,"textile",24);
  ring("filters",bagX,1.34,0,.307,.035,"fabric",26);
  ring("filters",bagX,1.355,0,.254,.023,"brushed",24);
  for (const angle of [.71,.77]) {
    const x = bagX+Math.cos(angle)*.31, z = Math.sin(angle)*.31;
    cylinder("filters",[x,-1.17,z],[x,1.16,z],.009,"seam",8);
  }
  for (let i=0;i<12;i++) {
    const angle = i*2*Math.PI/12;
    const x = cageX+Math.cos(angle)*.247, z = Math.sin(angle)*.247;
    cylinder("filters",[x,-1.23,z],[x,1.22,z],.018,"cage",8);
    cylinder("filters",[x,-1.23,z],[cageX+Math.cos(angle)*.207,-1.32,Math.sin(angle)*.207],.018,"cage",7);
  }
  for (const y of [-1.31,-1.10,-.68,-.25,.18,.61,1.03]) ring("filters",cageX,y,0,y< -1.25?.207:.247,.019,"brushed",22);
  ring("filters",cageX,1.24,0,.251,.040,"brushed",24);
  ring("filters",cageX,1.31,0,.296,.037,"brushed",24);
  return byId.get("filters").faces;
}
