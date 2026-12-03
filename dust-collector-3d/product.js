"use strict";

const allParts = [
  { id: "housing", name: "除尘箱体", category: "主体结构", anchor: [.92, 4.15, .91], offset: [1.85, .22, .95],
    description: "浅色模块箱体围合过滤室。主箱体按资料外形尺寸比例建模，板件分格和检修细节作展示处理。",
    params: [] },
  { id: "filters", name: "滤袋与袋笼", category: "过滤系统", anchor: [.07, 4.82, .61], offset: [.27, .44, 2.07],
    description: "滤袋截留粉尘，袋笼从内侧支撑滤袋。特写可查看袋口、袋身、缝线和袋笼骨架，也可切换至整组布置。",
    params: [] },
  { id: "plate", name: "花板与净气室", category: "过滤系统", anchor: [.73, 6.42, .66], offset: [.50, 1.16, -.55],
    description: "花板固定滤袋并隔开含尘室与净气室。净气室汇集过滤后的空气并引向排风侧。",
    params: [["布置参数", "袋孔数量、孔距"], ["检修形式", "按设备布置选配"], ["花板尺寸 · mm", "按滤袋布置确定"]] },
  { id: "pulse", name: "脉冲喷吹组件", category: "清灰系统", anchor: [.67, 6.09, 1.27], offset: [1.0, .92, 1.55],
    description: "气包、脉冲阀和喷吹管配合，按控制程序喷吹压缩空气，使滤袋表面附着的粉尘落入灰斗。",
    params: [] },
  { id: "inlet", name: "侧接风管", category: "风路系统", anchor: [-1.74, 4.45, -.13], offset: [-1.43, .63, -.55],
    description: "侧接风管连接车间集尘主管和箱体。模型展示接管关系，现场风管走向按布置图确定。",
    params: [["风管口径 · mm", "按设计风量选定"], ["接管形式", "按现场布置确定"], ["运行方式", "负压引风"]] },
  { id: "hopper", name: "集灰斗", category: "集灰系统", anchor: [.47, 2.68, .59], offset: [.76, -.40, 1.52],
    description: "汇集自然沉降和喷吹清灰落下的粉尘，并将粉尘导向底部卸料口。",
    params: [["展示结构", "分段汇灰"], ["出料口尺寸 · mm", "待详图确认"], ["灰斗分段", "按展示比例示意"]] },
  { id: "airlock", name: "螺旋输送与卸料", category: "卸灰系统", anchor: [.07, 1.10, .28], offset: [1.02, .05, 1.24],
    description: "灰斗落料汇入底部螺旋输送机，再经旋转卸料机排出。",
    params: [["螺旋输送机", "1 套"], ["卸料机", "1 套"], ["卸料能力", "按集灰量选配"]] },
  { id: "fan", name: "引风机与排风筒", category: "风路系统", anchor: [-2.63, 3.58, .20], offset: [-1.04, .3, .55],
    description: "引风机提供负压，净化气体通过消音段和排风筒排出。",
    params: [] },
  { id: "control", name: "PLC 控制柜", category: "电气控制", anchor: [-.83, 5.61, .94], offset: [-.45, .36, 1.67],
    description: "控制柜用于风机、清灰和卸灰控制，具体安装与电气联锁按项目方案确定。",
    params: [] },
  { id: "support", name: "支架、爬梯与平台", category: "主体结构", anchor: [-1.50, 4.76, 1.12], offset: [-.14, -.16, -1.70],
    description: "浅色立柱支撑箱体和灰斗。红色护笼爬梯通往橙色检修平台。",
    params: [["结构配置", "支架、平台与爬梯"], ["平台标高 · mm", "待详图确认"]] },
  { id: "crusher", name: "在线粉碎机", category: "回收配套", anchor: [-3,1,.2], offset: [-.92,.3,1.33], powers:[90],
    description: "资料列为 90 kW 除尘系统的配套设备，用于在线粉碎回收。",
    params: [["设备型号", "ANFS-400-22KW"], ["配套电机功率", "22 kW"], ["数量", "1 套"]] },
  { id:"isolation", name:"隔爆阀", category:"安全防护示意", safety:true, offset:[0,.8,1.05],
    description:"在相应风管上设置隔爆装置时，其作用是限制爆炸火焰和压力向相连系统传播。隔爆应与适用的控爆措施共同设计。",
    params:[["展示内容","隔爆阀外形与管路关系"],["项目核定","适用类型、选型及联锁"]] },
  { id:"vent", name:"泄爆片", category:"安全防护示意", safety:true, offset:[.30,.77,1.63],
    description:"采用泄爆措施时，泄爆片提供受控泄压通道。泄压方案和泄放方向须按现场风险及适用标准核定。",
    params:[["展示内容","箱体上的泄爆片位置"],["参考标准","GB 15605-2024"]] },
  { id:"spark", name:"火花探测与熄灭", category:"安全防护示意", safety:true, offset:[0,1.15,.63],
    description:"当风管存在火花等点火源风险时，探测器监测火花，配套装置执行熄灭或相应处置。示意同时展示探测与熄灭两类组件。",
    params:[["展示内容","探测头与熄灭组件"],["项目核定","风险评估及安全联动"]] },
  { id:"monitor", name:"压差与温度监测", category:"安全防护示意", safety:true, offset:[.65,.49,1.02],
    description:"压差监测反映过滤运行状态。温度异常监测、声光报警及保护联锁按项目风险与适用标准确定。",
    params:[["展示内容","压差仪表、测点、温度探头和报警组件"],["报警及联锁","按项目安全设计核定"]] },
  { id:"ground", name:"防静电接地与跨接", category:"安全防护示意", safety:true, offset:[.26,.22,1.39],
    description:"设备及金属管路的接地有助于导走静电。跨接用于保持可能中断的金属连接处的电气连续性。",
    params:[["展示内容","接地端子、接地线、法兰跨接"],["项目核定","电气连续性及防静电接地"]] }
];

const $ = (selector) => document.querySelector(selector);
const canvas = $("#model");
const context = canvas.getContext("2d");
const labels = $("#labels");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const byId = new Map(allParts.map((part) => [part.id, part]));
let parts = [];
let currentSpec = specifications[0];
const cameraHome = { yaw: -.27, pitch: .24, zoom: 1 };
const camera = { ...cameraHome };
const palette = {
  ivory: [194, 200, 199], panel: [171, 181, 182], frame: [116, 139, 151], rim: [79, 101, 111],
  dark: [45, 62, 73], seal: [55, 67, 72], sheet: [162, 175, 182], pipe: [178, 190, 193],
  brushed: [184, 199, 203], hardware: [196, 204, 206], gold: [237, 169, 59],
  fabric: [228, 216, 185], textile: [204, 185, 150], seam: [152, 116, 77], lining: [119, 98, 71], cage: [175, 191, 193],
  cabinet: [214, 220, 212], signal: [94, 221, 186], motor: [62, 100, 119], badge: [33, 91, 82], warning: [222, 170, 46],
  cream: [229, 219, 188], creamEdge: [192, 185, 160], orange: [207, 134, 60], orangeEdge: [173, 100, 39],
  red: [144, 54, 45], redDark: [108, 53, 44], teal: [62, 111, 104], iron: [124, 133, 130], cap: [109, 113, 92],
  groundCable: [90, 168, 113]
};

const add = (a, b) => a.map((value, i) => value + b[i]);
const subtract = (a, b) => a.map((value, i) => value - b[i]);
const scale = (a, factor) => a.map((value) => value * factor);
const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const normalize = (point) => scale(point, 1 / Math.hypot(...point));
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const light = normalize([-.46, .86, .53]);
const fillLight = normalize([.82,.36,-.45]);
const labelFilterSample = [
  { name:"布袋", anchor:[-.54,.64,.30] },
  { name:"袋笼", anchor:[.58,.64,.24] }
];
for (const label of labelFilterSample) {
  label.element = document.createElement("span");
  label.element.className = "model-label filter-detail-label";
  label.element.textContent = label.name;
  label.element.hidden = true;
  labels.append(label.element);
}

for (const part of allParts) {
  part.faces = [];
  part.progress = 0;
  part.goal = 0;
  part.label = document.createElement("button");
  part.label.type = "button";
  part.label.className = "model-label";
  part.label.textContent = part.name;
  part.label.classList.toggle("safety-label",Boolean(part.safety));
  part.label.hidden = true;
  part.label.tabIndex = -1;
  part.label.onclick = () => focusPart(part);
  labels.append(part.label);
  part.button = document.createElement("button");
  part.button.type = "button";
  part.button.textContent = part.name;
  part.button.onclick = () => focusPart(part);
  $(part.safety?"#safety-part-list":"#part-list").append(part.button);
}

function face(id, points, material, center, line = .20) {
  let normal = normalize(cross(subtract(points[1], points[0]), subtract(points[2], points[0])));
  if (dot(normal, subtract(points[0], center)) < 0) {
    points = points.slice().reverse();
    normal = scale(normal, -1);
  }
  const centroid = scale(points.reduce(add, [0, 0, 0]), 1 / points.length);
  const materialShade = .67 + .29*Math.max(0,dot(light,normal)) + .15*Math.max(0,dot(fillLight,normal));
  byId.get(id).faces.push({ points, centroid, normal, color: palette[material], material, materialShade, line });
}

function connectRings(id, first, second, material, center, line) {
  first.forEach((point, i) => {
    const j = (i + 1) % first.length;
    face(id, [point, first[j], second[j], second[i]], material, center, line);
  });
  face(id, first, material, center, line);
  face(id, second, material, center, line);
}

function square(x, y, z, width, depth) {
  return [[x-width/2,y,z-depth/2], [x+width/2,y,z-depth/2], [x+width/2,y,z+depth/2], [x-width/2,y,z+depth/2]];
}

function box(id, x, y, z, width, height, depth, material) {
  connectRings(id, square(x,y-height/2,z,width,depth), square(x,y+height/2,z,width,depth), material, [x,y,z]);
}

function cylinder(id, a, b, radius, material, sides = 14, endRadius = radius) {
  const axis = normalize(subtract(b, a));
  const horizontal = normalize(cross(axis, Math.abs(axis[1]) > .9 ? [1,0,0] : [0,1,0]));
  const vertical = cross(axis, horizontal);
  const ring = (center, size) => Array.from({length: sides}, (_, index) => {
    const angle = index * Math.PI * 2 / sides;
    return add(center, add(scale(horizontal, Math.cos(angle)*size), scale(vertical, Math.sin(angle)*size)));
  });
  connectRings(id, ring(a,radius), ring(b,endRadius), material, scale(add(a,b),.5), .045);
}

function bolt(id,x,y,z,axis = [0,0,1]) {
  cylinder(id,[x,y,z],add([x,y,z],scale(axis,.024)),.029,"hardware",6);
}

function ring(id,x,y,z,radius,metalRadius,material,segments = 18) {
  for (let i=0;i<segments;i++) {
    const a = i*2*Math.PI/segments, b = (i+1)*2*Math.PI/segments;
    cylinder(id,[x+Math.cos(a)*radius,y,z+Math.sin(a)*radius],[x+Math.cos(b)*radius,y,z+Math.sin(b)*radius],metalRadius,material,5);
  }
}

function bagSleeve(x,yLow,yHigh,radiusLow,radiusHigh,wall,material) {
  const count = 32;
  const at = (i,y,r) => [x+Math.cos(i*2*Math.PI/count)*r,y,Math.sin(i*2*Math.PI/count)*r];
  const mid = (yLow+yHigh)/2;
  for (let i=0;i<count;i++) {
    const j = i+1;
    const outer = [at(i,yLow,radiusLow),at(j,yLow,radiusLow),at(j,yHigh,radiusHigh),at(i,yHigh,radiusHigh)];
    const inner = [at(i,yLow,radiusLow-wall),at(j,yLow,radiusLow-wall),at(j,yHigh,radiusHigh-wall),at(i,yHigh,radiusHigh-wall)];
    face("filters",outer,material,[x,mid,0],.03);
    face("filters",inner,"lining",at(i+.5,mid,radiusHigh+.03),.018);
    face("filters",[outer[3],outer[2],inner[2],inner[3]],"textile",[x,yLow,0],.035);
  }
}

const filterSample = createFilterDetail();
const fanInspection = buildFanInspection();
const cabinetInspection = buildCabinetInspection();
const componentLabels = {
  fan:[
    {name:"离心叶轮",point:[.22,1.01,.28]},
    {name:"齿形联轴器示意",point:[.10,.87,-.235]},
    {name:"驱动电机",point:[.24,.94,-1.06]}
  ],
  control:[
    {name:"断路器",point:[-.16,1.52,.035]},
    {name:"PLC 模块",point:[-.13,1.08,.10]},
    {name:"接线端子",point:[.14,.56,.045]}
  ]
};
for (const detail of Object.values(componentLabels).flat()) {
  detail.element=document.createElement("span");
  detail.element.className="model-label filter-detail-label";
  detail.element.textContent=detail.name;
  detail.element.hidden=true;
  labels.append(detail.element);
}

let selected = byId.get("filters");
let isolated = null;
let filterView = "sample";
let savedAssemblyCamera = null;
let focusAmount = 1;
let spread = 0;
let explodedHitAreas = [];
let showLabels = true;
let width = 0;
let height = 0;
let pixelRatio = 1;
let scheduled = false;
let lastFrame = 0;
let hitFaces = [];
let labelCells = new Uint8Array(0);
let frameOrigin;
let frameFit;
let noticeTimer;
const distance = 15;
const textureTile = document.createElement("canvas");
textureTile.width = textureTile.height = 12;
const textureContext = textureTile.getContext("2d");
for (let i=0;i<12;i+=2) {
  textureContext.fillStyle = i%4 === 0 ? "#664d2590" : "#fff6d860";
  textureContext.fillRect(i,0,.5,12);
  textureContext.fillRect(0,i,12,.5);
}
const clothPattern = context.createPattern(textureTile,"repeat");
const shadedMaterials = new Set(["cream","creamEdge","orange","orangeEdge","red","iron","sheet","pipe","brushed","cabinet","motor","fabric","textile"]);

// Reuse one painted cylinder profile for the bank. Each bag still has its own
// 3D position, length, perspective and draw order. The close-up keeps its mesh.
function makeBagSprite(glowing) {
  const sprite = document.createElement("canvas");
  sprite.width = 36;
  sprite.height = 180;
  const paint = sprite.getContext("2d");
  const swatches = glowing
    ? ["#619f8c","#b5efd3","#90ceb6","#589783"]
    : ["#897c61","#e7d8b4","#cdbd9a","#897a5a"];
  const body = paint.createLinearGradient(0,0,sprite.width,0);
  for (const [index,position] of [0,.30,.62,1].entries()) body.addColorStop(position,swatches[index]);
  paint.fillStyle = body;
  paint.fillRect(1,4,34,175);
  paint.fillStyle = glowing ? "#a4edce" : "#d5ddd7";
  paint.fillRect(0,0,36,4);
  paint.fillStyle = glowing ? "#477e6f" : "#786947";
  paint.fillRect(1,177,34,2);
  return sprite;
}

const bagSprites = {normal:makeBagSprite(false),glowing:makeBagSprite(true)};
const aura = document.createElement("canvas");
aura.width = aura.height = 64;
const auraContext = aura.getContext("2d");
const auraGradient = auraContext.createRadialGradient(32,32,1,32,32,32);
auraGradient.addColorStop(0,"#55f5c45e");
auraGradient.addColorStop(.56,"#4af3c039");
auraGradient.addColorStop(1,"#47eabc00");
auraContext.fillStyle = auraGradient;
auraContext.fillRect(0,0,64,64);

function meshBounds(faces,tubes = []) {
  const bounds = [[Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]];
  const include = (point) => {
    for (let i=0;i<3;i++) {
      bounds[0][i] = Math.min(bounds[0][i],point[i]);
      bounds[1][i] = Math.max(bounds[1][i],point[i]);
    }
  };
  for (const item of faces) for (const point of item.points) include(point);
  for (const {bottom,top,radius} of tubes) {
    include([bottom[0]-radius,bottom[1],bottom[2]-radius]);
    include([top[0]+radius,top[1],top[2]+radius]);
  }
  const corners = [];
  for (const [x] of bounds) for (const [,y] of bounds) for (const [,,z] of bounds) corners.push([x,y,z]);
  return {center:scale(add(...bounds),.5),radius:Math.hypot(...subtract(bounds[1],bounds[0]))*.47,corners};
}
const sampleBounds = meshBounds(filterSample);
const fanBounds = meshBounds([...fanInspection.fixed,...fanInspection.rotor]);
const cabinetBounds = meshBounds([
  ...cabinetInspection.fixed,...cabinetInspection.door,
  ...cabinetInspection.door.map(item=>({points:item.points.map(point=>rotatedPoint(point,1.83,doorPivot,"y"))}))
]);

const format = new Intl.NumberFormat("en-US");
const showDimensions = spec => spec.dimensions.map(value => format.format(value)).join(" × ") + " mm";
const showFlow = spec => spec.flow.map(value => format.format(value)).join("–") + " m³/h";

function activateModel(spec) {
  stopOperation();
  inspection.fanSpinning=false;
  inspection.doorOpen=false;
  inspection.doorAngle=0;
  inspection.powerOn=false;
  currentSpec = spec;
  parts = allParts.filter(part => !part.powers || part.powers.includes(spec.power));
  isolated = null;
  savedAssemblyCamera = null;
  selected = byId.get("filters");
  spread = 0;
  explodedHitAreas = [];
  frameOrigin = undefined;
  frameFit = undefined;
  for (const part of allParts) {
    part.faces = [];
    part.progress = part.goal = 0;
    part.label.hidden = true;
    part.button.hidden = !parts.includes(part);
  }
  byId.get("filters").tubes = [];
  buildConfiguredModel(spec);
  for (const part of parts) part.bounds = meshBounds(part.faces,part.tubes);
  updateParameters();
  switchTab("tab-parts");
  updateDetails();
  resetView();
}

function renderRows(target,rows) {
  target.replaceChildren(...rows.map(([label,value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term,description);
    return row;
  }));
}

function updateParameters() {
  const spec = currentSpec;
  $("#envelope-power").textContent = `${spec.power} kW 规格`;
  $("#envelope-dimensions").textContent = showDimensions(spec);
  $("#part-count").textContent = `${parts.filter(part=>!part.safety).length} 个部件`;
  $("#model-spec-title").textContent = `${spec.power} kW 设备参数`;
  $("#model-note").textContent = spec.note;
  renderRows($("#model-spec-list"),[
    ["资料型号",spec.model],["外形尺寸",showDimensions(spec)],
    ["处理风量",showFlow(spec)],["过滤面积",`${spec.filterArea} m²`],
    ["滤袋",`Ø160 × ${spec.bagLength} mm，共 ${spec.bagCount} 条`],
    ["设计风压","3,200–3,500 Pa"],["风机型号",spec.fan],["脉冲气源",`${spec.pulseAir} MPa`],
    ["主风管风速",`${spec.mainDuctSpeed} m/s`],["箱体材料",spec.material],["配置说明",spec.configuration]
  ]);
  byId.get("housing").params = [["外形尺寸",showDimensions(spec)],["材料",spec.material],["结构","室外集中式"]];
  byId.get("filters").params = [["滤袋规格",`Ø160 × ${spec.bagLength} mm`],["滤袋数量",`${spec.bagCount} 条`],["过滤面积",`${spec.filterArea} m²`]];
  byId.get("pulse").params = [["电磁阀",`${spec.pulseValves} 只`],["喷吹气源",`${spec.pulseAir} MPa`],["清灰方式","脉冲喷吹"]];
  byId.get("inlet").params = [["主风管设计风速",`${spec.mainDuctSpeed} m/s`],["运行方式","负压引风"]];
  byId.get("filters").params.push(["涉爆工况","适用的阻燃防静电滤料须按项目选定"]);
  byId.get("fan").params = [["风机",spec.fan],["处理风量",showFlow(spec)],["风压","3,200–3,500 Pa"],["消音器规格",`${spec.silencer} mm`]];
  byId.get("control").params = [["柜体规格",`${spec.power} kW`],["监测","压差监测、恒压控制"]];
  for (const button of $("#model-options").children) {
    button.setAttribute("aria-pressed",String(Number(button.dataset.power) === spec.power));
  }
}

function resize() {
  const bounds = canvas.getBoundingClientRect();
  width = bounds.width;
  height = bounds.height;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  resizeOperationCanvas();
  requestDraw();
}

function requestDraw() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(draw);
}

function assemblyView(right,up) {
  const corners = parts.flatMap((part) => part.bounds.corners.map((point) => add(point,part.shift)));
  const limits = [0,1,2].map((axis) => {
    const values = corners.map((point) => point[axis]);
    return (Math.min(...values)+Math.max(...values))/2;
  });
  const local = corners.map((point) => subtract(point,limits));
  const spanX = Math.max(...local.map((point) => Math.abs(dot(point,right))));
  const spanY = Math.max(...local.map((point) => Math.abs(dot(point,up))));
  return {center:limits,fit:Math.min(width*(width<725?.408:.369)/spanX,height*(width<510?.340:.385)/spanY)};
}

function isFullyExpanded() {
  return parts.every(part => part.goal === 1);
}

function layoutExplodedParts(right,up) {
  // Pack the modules in the viewing plane using their projected bounds at this angle.
  const narrow = width < 510;
  const margin = narrow ? 8 : 24;
  const gap = narrow ? 7 : 14;
  const labelSpace = 38;
  const availableWidth = width-2*margin;
  const top = 66;
  const bottom = height-90;
  const groups = [
    ["fan", "inlet", "isolation", "spark"],
    ["plate", "housing", "hopper", "airlock"],
    ["pulse", "filters"],
    ["support", "vent"]
  ];
  if (narrow) {
    groups[2].push("control", "crusher");
    groups[3].push("monitor", "ground");
  } else {
    groups.push(["control", "monitor", "ground", "crusher"]);
  }
  const columns = groups.map(ids => {
    const entries = ids.map(id => byId.get(id)).filter(part => parts.includes(part)).map(part => {
      const {center,corners} = part.bounds;
      const halfWidth = Math.max(...corners.map(point => Math.abs(dot(subtract(point,center),right))));
      const halfHeight = Math.max(...corners.map(point => Math.abs(dot(subtract(point,center),up))));
      return {part,halfWidth,halfHeight};
    });
    const span = Math.max(...entries.map(entry => 2*entry.halfWidth));
    const stack = entries.reduce((sum,entry) => sum+2*entry.halfHeight,0);
    return {entries,span,stack};
  });
  const minWidth = Math.min(narrow ? 72 : 108,availableWidth/columns.length);
  const columnWidth = (column,fit) => Math.max(minWidth,column.span*fit+2*gap);
  const totalWidth = fit => columns.reduce((sum,column) => sum+columnWidth(column,fit),0);
  let fit = Math.max(1,Math.min(...columns.map(({entries,stack}) => (bottom-top-entries.length*labelSpace)/stack)));
  if (totalWidth(fit)>availableWidth) {
    let lower = 0;
    for (let i=0; i<14; i++) {
      const middle = (lower+fit)*.5;
      if (totalWidth(middle)>availableWidth) fit=middle;
      else lower=middle;
    }
    fit=lower;
  }
  const centerY = (top+bottom)*.5;
  const slots = new Map();
  let left = -totalWidth(fit)*.5;
  for (const column of columns) {
    const cellWidth = columnWidth(column,fit);
    const x = left+cellWidth*.5;
    let y = -(column.stack*fit+column.entries.length*labelSpace)*.5;
    for (const {part,halfWidth,halfHeight} of column.entries) {
      const center = y+halfHeight*fit;
      slots.set(part,{
        x, y:center, halfWidth:halfWidth*fit, halfHeight:halfHeight*fit,
        labelY:y+2*halfHeight*fit+labelSpace*.5, labelWidth:cellWidth-4
      });
      y += 2*halfHeight*fit+labelSpace;
    }
    left += cellWidth;
  }
  return {fit,centerY,slots};
}

function draw(time) {
  scheduled = false;
  if (!width || !height) return;
  const dt = Math.min(100, lastFrame ? time - lastFrame : 16);
  lastFrame = time;
  const smooth = reducedMotion.matches ? 1 : 1 - Math.exp(-dt / 95);
  const fanCloseup = isolated?.id==="fan" && inspection.fanCutaway;
  const cabinetCloseup = isolated?.id==="control";
  if (fanCloseup && inspection.fanSpinning) inspection.fanAngle=(inspection.fanAngle+dt*.0058)%(Math.PI*2);
  const doorGoal = inspection.doorOpen ? 1.83 : 0;
  if (cabinetCloseup) {
    inspection.doorAngle+=(doorGoal-inspection.doorAngle)*smooth;
    if (Math.abs(doorGoal-inspection.doorAngle)<.006) inspection.doorAngle=doorGoal;
  }
  focusAmount += (1-focusAmount)*smooth;
  if (focusAmount > .998) focusAmount = 1;
  for (const part of parts) {
    part.progress += (part.goal - part.progress) * smooth;
    if (Math.abs(part.goal - part.progress) < .002) part.progress = part.goal;
    part.shift = scale(part.offset, part.progress);
  }
  const spreadGoal = Number(isFullyExpanded());
  spread += (spreadGoal-spread)*smooth;
  if (Math.abs(spreadGoal-spread)<.002) spread=spreadGoal;

  const forward = [Math.sin(camera.yaw)*Math.cos(camera.pitch), Math.sin(camera.pitch), Math.cos(camera.yaw)*Math.cos(camera.pitch)];
  const right = [Math.cos(camera.yaw), 0, -Math.sin(camera.yaw)];
  const up = cross(forward, right);
  const highlightDirection = normalize(add(forward,light));
  const showSample = isolated?.id === "filters" && filterView === "sample";
  const {center,fit} = assemblyView(right,up);
  frameOrigin = frameOrigin ? add(frameOrigin,scale(subtract(center,frameOrigin),smooth)) : center;
  frameFit = frameFit === undefined ? fit : frameFit+(fit-frameFit)*smooth;

  const focusBounds = showSample ? sampleBounds : fanCloseup ? fanBounds : cabinetCloseup ? cabinetBounds : isolated?.bounds;
  const origin = focusBounds ? focusBounds.center : frameOrigin;
  const zoomIn = focusBounds ? .73 + focusAmount*.27 : 1;
  const spreadAmount = isolated ? 0 : spread;
  const layout = spreadAmount ? layoutExplodedParts(right,up) : null;
  if (layout) {
    const inverseFit = 1/layout.fit;
    for (const [part,{x,y}] of layout.slots) {
      const destination = add(origin,add(scale(right,x*inverseFit),scale(up,-y*inverseFit)));
      part.shift = add(scale(part.shift,1-spreadAmount),scale(subtract(destination,part.bounds.center),spreadAmount));
    }
  }
  const units = focusBounds
    ? Math.min(width*.418,height*.325) / focusBounds.radius * zoomIn * camera.zoom
    : (layout ? frameFit+(layout.fit-frameFit)*spreadAmount : frameFit)*camera.zoom;
  const eye = add(origin,scale(forward,distance/Math.max(.000001,1-spreadAmount)));
  const centerY = focusBounds ? height*.495 : layout ? height*.472+(layout.centerY-height*.472)*spreadAmount : height*.472;
  const zero = [0,0,0];
  const project = (point,shift = zero) => {
    const x = point[0]+shift[0]-origin[0], y = point[1]+shift[1]-origin[1], z = point[2]+shift[2]-origin[2];
    const depth = x*forward[0]+y*forward[1]+z*forward[2];
    const perspective = distance / Math.max(1,distance-depth*(1-spreadAmount));
    return [
      width*.50+(x*right[0]+z*right[2])*units*perspective,
      centerY-(x*up[0]+y*up[1]+z*up[2])*units*perspective,
      depth
    ];
  };

  context.setTransform(pixelRatio,0,0,pixelRatio,0,0);
  context.clearRect(0,0,width,height);
  if (isolated) paintDetailFloor(project,focusBounds);
  else {
    if (spreadAmount<1) {
      context.globalAlpha=1-spreadAmount;
      paintFloor(project);
      context.globalAlpha=1;
    }
    paintPartGlows(project);
  }
  const visibleFaces = [];
  const cameraDepth = dot(origin,forward);
  for (const part of isolated ? [isolated] : parts) {
    if (!operation.enabled && !isolated && part.id === "filters" && part.progress < .02 && byId.get("housing").progress < .02) continue;
    const shift = isolated ? zero : part.shift;
    const glow = isolated ? 0 : part.progress*(part === selected ? .70 : .32);
    if (part.tubes && !showSample) {
      queueBags(visibleFaces,part,project,shift,units,glow,1-spreadAmount);
      continue;
    }
    const offsetEye = subtract(eye,shift);
    const shiftDepth = dot(shift,forward);
    const addFaces=(faces,pose)=>{
      for (const item of faces) {
        const centroid=pose ? rotatedPoint(item.centroid,pose.angle,pose.pivot,pose.axis) : item.centroid;
        const normal=pose ? rotatedPoint(item.normal,pose.angle,zero,pose.axis) : item.normal;
        if (dot(normal,subtract(offsetEye,centroid))<=.003) continue;
        const screen=item.points.map(point=>project(pose?rotatedPoint(point,pose.angle,pose.pivot,pose.axis):point,shift));
        visibleFaces.push({item,normal,screen,depth:dot(centroid,forward)+shiftDepth-cameraDepth,part,glow});
      }
    };
    if (fanCloseup) {
      addFaces(fanInspection.fixed);
      addFaces(fanInspection.rotor,{angle:inspection.fanAngle,pivot:fanPivot,axis:"z"});
    } else if (cabinetCloseup) {
      addFaces(cabinetInspection.fixed);
      addFaces(cabinetInspection.door,{angle:inspection.doorAngle,pivot:doorPivot,axis:"y"});
    } else {
      addFaces(showSample?filterSample:part.faces);
    }
  }
  visibleFaces.sort((a,b) => a.depth-b.depth);
  hitFaces = visibleFaces;
  context.globalAlpha = isolated ? .58+.42*focusAmount : 1;
  const inspectionAlpha = isolated ? .58+.42*focusAmount : 1;
  for (const {item,normal,screen,glow,bag,part} of visibleFaces) {
    context.globalAlpha = operation.enabled && part.id==="housing" ? .22 : inspectionAlpha;
    if (bag) {
      paintBag(bag,glow);
      continue;
    }
    const {material,materialShade} = item;
    const color = cabinetCloseup && material==="signal" && !inspection.powerOn ? palette.dark : item.color;
    const woven = material === "fabric" || material === "textile";
    const sheen = Math.max(0,dot(normal,highlightDirection)) ** (woven ? 9 : 21) * (woven ? .08 : .24);
    const shade = materialShade*(1-glow*.19);
    polygon(screen);
    let yTop = 0, yBottom = 0;
    if (isolated && shadedMaterials.has(material)) {
      yTop = Infinity;
      yBottom = -Infinity;
      for (const [,y] of screen) {
        yTop = Math.min(yTop,y);
        yBottom = Math.max(yBottom,y);
      }
    }
    if (isolated && shadedMaterials.has(material) && yBottom-yTop>34 && (item.line>.15 || woven || material==="pipe")) {
      const gradient = context.createLinearGradient(0,yTop,0,yBottom);
      gradient.addColorStop(0,surfaceColor(color,shade*1.05,glow,sheen));
      gradient.addColorStop(.42,surfaceColor(color,shade,glow,sheen));
      gradient.addColorStop(1,surfaceColor(color,shade*.85,glow,sheen));
      context.fillStyle = gradient;
    } else context.fillStyle = surfaceColor(color,shade,glow,sheen);
    context.fill();
    if (woven && isolated && yBottom-yTop>16) {
      const opacity = context.globalAlpha;
      context.globalAlpha = opacity*.19;
      context.fillStyle = clothPattern;
      context.fill();
      context.globalAlpha = opacity;
    }
    if (item.line >= .1 || isolated) {
      context.strokeStyle = glow > .025 ? `rgba(133,255,224,${glow*.5})` : `rgba(17,37,48,${item.line})`;
      context.lineWidth = .55;
      context.stroke();
    }
  }
  context.globalAlpha = 1;
  if (cabinetCloseup) paintCabinetIndicators(project,eye);
  explodedHitAreas = spreadAmount===1 ? [...layout.slots].map(([part,slot]) => ({
    part, x:width*.5+slot.x*camera.zoom, y:layout.centerY+slot.y*camera.zoom,
    halfWidth:slot.halfWidth*camera.zoom, halfHeight:slot.halfHeight*camera.zoom
  })) : [];
  paintLabels(project,layout,spreadAmount);
  synchronizeOperationView(project);
  if (focusAmount < 1 || (fanCloseup && inspection.fanSpinning) || (cabinetCloseup && inspection.doorAngle!==doorGoal) ||
      spread!==spreadGoal || parts.some((part) => part.goal !== part.progress) || Math.abs(frameFit-fit)>.08 || Math.hypot(...subtract(center,frameOrigin))>.007) requestDraw();
  else lastFrame = 0;
}

function paintCabinetIndicators(project,eye) {
  const open=inspection.doorAngle>.63;
  const points=open
    ? [[-.217,1.092,.084],[-.179,1.092,.084],[-.141,1.092,.084]]
    : [[-.16,.985,.377]];
  const facing=open ? [0,0,1] : rotatedPoint([0,0,1],inspection.doorAngle,[0,0,0],"y");
  for (const source of points) {
    const point=open?source:rotatedPoint(source,inspection.doorAngle,doorPivot,"y");
    if (dot(facing,subtract(eye,point))<.18) continue;
    const [x,y]=project(point);
    context.beginPath();
    context.fillStyle=inspection.powerOn?"#65edaa45":"#10232d83";
    context.arc(x,y,open?5:7,0,Math.PI*2);
    context.fill();
    context.beginPath();
    context.fillStyle=inspection.powerOn?"#b4ffcf":"#445852";
    context.arc(x,y,open?2.25:3.4,0,Math.PI*2);
    context.fill();
  }
}

function surfaceColor(color,shade,glow,sheen) {
  const shine = sheen*116;
  const r = Math.min(255,Math.round(color[0]*shade+glow*19.5+shine));
  const g = Math.min(255,Math.round(color[1]*shade+glow*69.9+shine));
  const b = Math.min(255,Math.round(color[2]*shade+glow*59.7+shine));
  return `rgb(${r},${g},${b})`;
}

function queueBags(queue,part,project,shift,units,glow,perspectiveAmount) {
  for (const tube of part.tubes) {
    const top = project(tube.top,shift);
    const bottom = project(tube.bottom,shift);
    const depth = (top[2]+bottom[2])/2;
    const radius = tube.radius*units*distance/Math.max(1,distance-depth*perspectiveAmount);
    if (Math.max(top[0],bottom[0])+radius<0 || Math.min(top[0],bottom[0])-radius>width ||
        Math.max(top[1],bottom[1])+radius<0 || Math.min(top[1],bottom[1])-radius>height) continue;
    const dx = bottom[0]-top[0], dy = bottom[1]-top[1];
    const length = Math.hypot(dx,dy);
    const tx = length>.025 ? dx/length : 0, ty = length>.025 ? dy/length : 1;
    const nx = ty, ny = -tx;
    const xInset = nx*radius, yInset = ny*radius;
    const screen = [
      [top[0]-xInset,top[1]-yInset],[top[0]+xInset,top[1]+yInset],
      [bottom[0]+xInset,bottom[1]+yInset],[bottom[0]-xInset,bottom[1]-yInset]
    ];
    queue.push({bag:{top,nx,ny,tx,ty,radius,length},screen,part,depth,glow});
  }
}

function paintBag({top,nx,ny,tx,ty,radius,length},glow) {
  const ratio = pixelRatio;
  context.setTransform(nx*ratio,ny*ratio,tx*ratio,ty*ratio,top[0]*ratio,top[1]*ratio);
  const lit = glow>.07;
  const sprite = lit ? bagSprites.glowing : bagSprites.normal;
  context.drawImage(sprite,-radius,0,radius*2,Math.max(length,.35));
  const angle = Math.sin(camera.pitch);
  if (Math.abs(angle)>.11) {
    context.fillStyle = lit ? (angle>0 ? "#b1dfcb" : "#699a86") : (angle>0 ? "#c1c4ad" : "#a39775");
    context.beginPath();
    context.ellipse(0,angle>0 ? 0 : length,radius,Math.max(.26,radius*Math.abs(angle)),0,0,Math.PI*2);
    context.fill();
  }
  context.setTransform(ratio,0,0,ratio,0,0);
}

function paintPartGlows(project) {
  for (const part of parts) {
    if (part.progress<.04) continue;
    const bounds = part.bounds.corners.map((point) => project(point,part.shift));
    const xs = bounds.map((point) => point[0]), ys = bounds.map((point) => point[1]);
    const left = Math.min(...xs), top = Math.min(...ys);
    const glowWidth = Math.max(36,Math.max(...xs)-left+28);
    const glowHeight = Math.max(36,Math.max(...ys)-top+25);
    context.globalAlpha = part.progress*(part===selected ? .65 : .26);
    context.drawImage(aura,left-14,top-12,glowWidth,glowHeight);
  }
  context.globalAlpha = 1;
}

function polygon(screen) {
  context.beginPath();
  context.moveTo(screen[0][0],screen[0][1]);
  for (let i=1;i<screen.length;i++) context.lineTo(screen[i][0],screen[i][1]);
  context.closePath();
}

function drawLine(a,b) {
  context.beginPath();
  context.moveTo(a[0],a[1]);
  context.lineTo(b[0],b[1]);
  context.stroke();
}

function paintFloor(project) {
  const center = project([0,0,0]);
  const extent = Math.min(width*.49,height*.48)*camera.zoom;
  const glow = context.createRadialGradient(center[0],center[1]-6,0,center[0],center[1]-6,extent);
  glow.addColorStop(0,"#4d75834b");
  glow.addColorStop(1,"#456b7c00");
  context.fillStyle = glow;
  context.fillRect(0,0,width,height);
  context.lineWidth = .75;
  for (let i=-6;i<=6;i++) {
    context.strokeStyle = i === 0 ? "#60998d66" : "#7097aa38";
    drawLine(project([i,-.035,-4]),project([i,-.035,4]));
    drawLine(project([-6,-.035,i*.67]),project([6,-.035,i*.67]));
  }
  const shadow = context.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,"#030a13e0");
  shadow.addColorStop(.54,"#07142283");
  shadow.addColorStop(1,"#020b1400");
  context.save();
  context.translate(center[0],center[1]);
  context.scale(extent*.87,extent*.24);
  context.fillStyle = shadow;
  context.fillRect(-1,-1,2,2);
  context.restore();
  const halfLength = currentSpec.dimensions[1]/2000;
  for (const x of [-halfLength,0,halfLength]) {
    for (const z of [-1.25,1.25]) {
      const anchor = project([x,.01,z]);
      const size = extent*.12;
      const contact = context.createRadialGradient(anchor[0],anchor[1],0,anchor[0],anchor[1],size);
      contact.addColorStop(0,"#060f1bb0");
      contact.addColorStop(1,"#060f1b00");
      context.fillStyle = contact;
      context.fillRect(anchor[0]-size,anchor[1]-size,size*2,size*2);
    }
  }
}

function paintDetailFloor(project,bounds) {
  const [x,y,z] = bounds.center;
  const center = project([x,y-bounds.radius*.86,z]);
  const extent = Math.min(width*.37,height*.25) * Math.min(camera.zoom,1.55);
  context.save();
  context.translate(center[0],center[1]);
  context.scale(extent,extent*.30);
  const glow = context.createRadialGradient(0,0,0,0,0,1);
  glow.addColorStop(0,"#091420bf");
  glow.addColorStop(1,"#09142000");
  context.fillStyle = glow;
  context.fillRect(-1,-1,2,2);
  context.restore();
}

function paintLabels(project,layout,spreadAmount) {
  for (const detail of Object.values(componentLabels).flat()) detail.element.hidden=true;
  if (operation.enabled) return;
  if (isolated) {
    for (const part of parts) part.label.hidden = true;
    if (showLabels && isolated.id === "filters" && filterView === "sample") {
      const [bag,cage] = labelFilterSample.map((label) => project(label.anchor));
      for (const [index,label] of labelFilterSample.entries()) {
        const [x,y] = index === 0 ? bag : cage;
        const side = Math.abs(bag[0]-cage[0]) < 22 ? (index === 0 ? -1 : 1) : (x<width*.50 ? -1 : 1);
        const left = clamp(x+side*34,27,width-27);
        if (y < 68 || y > height-100 || x<0 || x>width) {
          label.element.hidden = true;
          continue;
        }
        label.element.hidden = false;
        positionLabel(label.element,left,y);
        context.strokeStyle = "#b9e1d6aa";
        context.lineWidth = 1;
        drawLine([x,y],[left,y]);
      }
    } else {
      for (const label of labelFilterSample) label.element.hidden = true;
      if (showLabels && ((isolated.id==="fan" && inspection.fanCutaway) || (isolated.id==="control" && inspection.doorAngle>.60))) {
        const details=componentLabels[isolated.id];
        for(const [index,detail] of details.entries()){
          const [x,y]=project(detail.point);
          if(x<5||x>width-5||y<64||y>height-102) continue;
          const labelX=clamp(x+(index===0?-1:1)*(width<510?55:91),62,width-62);
          const labelY=clamp(y+(index===1?27:index===2?14:-11),83,height-95);
          detail.element.hidden=false;
          positionLabel(detail.element,labelX,labelY);
          context.strokeStyle="#a5cdc7aa";
          context.lineWidth=1;
          drawLine([x,y],[labelX,labelY]);
        }
      }
    }
    return;
  }
  for (const label of labelFilterSample) label.element.hidden = true;
  if (!showLabels || (spreadAmount>0 && spreadAmount<1)) {
    for(const part of parts)part.label.hidden=true;
    return;
  }
  const entries = visibleLabels(project);
  const displayed = new Set(entries.map(({part}) => part));
  for (const part of parts) part.label.hidden = !displayed.has(part);
  if (layout) {
    for (const {part} of entries) {
      const slot = layout.slots.get(part);
      const x = width*.5+slot.x*camera.zoom;
      const y = layout.centerY+slot.labelY*camera.zoom;
      if (x<22 || x>width-22 || y<64 || y>height-87) {
        part.label.hidden=true;
        continue;
      }
      part.label.style.setProperty("--slot-width",`${Math.min(slot.labelWidth,2*Math.min(x,width-x)-4)}px`);
      part.label.classList.toggle("active",part===selected);
      positionLabel(part.label,x,y);
    }
    return;
  }
  entries.sort((a,b) => a.anchor[0] - b.anchor[0]);
  const partition=Math.ceil(entries.length/2);
  paintLabelColumn(entries.slice(0,partition),false);
  paintLabelColumn(entries.slice(partition),true);
}

function visibleLabels(project) {
  // Sample the painted surfaces front to back so labels cannot point through the housing.
  const step = Math.max(5, Math.min(width,height)/72);
  const columns = Math.floor(width/step);
  const rows = Math.floor(height/step);
  if (labelCells.length !== columns*rows) labelCells = new Uint8Array(columns*rows);
  else labelCells.fill(0);
  const candidates = new Map(parts.map(part => [part,{
    part, preferred:project(part.anchor,part.shift), anchor:null, distance:Infinity, count:0
  }]));
  for (let i=hitFaces.length-1; i>=0; i--) {
    const {screen,part,depth} = hitFaces[i];
    const candidate = candidates.get(part);
    let minX=Infinity, minY=Infinity, maxX=-Infinity, maxY=-Infinity;
    for (const point of screen) {
      minX=Math.min(minX,point[0]);
      minY=Math.min(minY,point[1]);
      maxX=Math.max(maxX,point[0]);
      maxY=Math.max(maxY,point[1]);
    }
    const firstColumn=Math.max(0,Math.ceil(minX/step-.5));
    const lastColumn=Math.min(columns-1,Math.floor(maxX/step-.5));
    const firstRow=Math.max(0,Math.ceil(minY/step-.5));
    const lastRow=Math.min(rows-1,Math.floor(maxY/step-.5));
    for (let row=firstRow; row<=lastRow; row++) {
      for (let column=firstColumn; column<=lastColumn; column++) {
        const cell=row*columns+column;
        if (labelCells[cell]) continue;
        const point=[(column+.5)*step,(row+.5)*step];
        if (!contains(point,screen)) continue;
        labelCells[cell]=1;
        const [x,y] = point;
        if (x<10 || x>width-10 || y<77 || y>height-83) continue;
        candidate.count++;
        const [px,py] = candidate.preferred;
        const distance = (x-px)**2 + (y-py)**2;
        if (distance < candidate.distance) {
          candidate.anchor=point;
          candidate.distance=distance;
          candidate.depth=depth;
        }
      }
    }
  }
  const score = ({part,anchor,depth,distance,count}) => {
    const position = Math.abs(anchor[0]-width*.5)/width;
    const separation = Math.min(.8, Math.sqrt(distance)/width*3);
    const size = Math.max(.45,part.bounds.radius);
    const coverage = Math.log1p(count/(size*size));
    return coverage*.48 + depth*.35 - position*.6 - separation
      + (part.safety ? .42 : 0) + (part.label.hidden ? 0 : .15);
  };
  return [...candidates.values()].filter(candidate => candidate.anchor)
    .map(candidate => ({...candidate,score:score(candidate)}))
    .sort((a,b) => b.score-a.score)
    .slice(0,width<510 ? 3 : 5);
}

function paintLabelColumn(entries,onRight) {
  const top=101, bottom=height-104;
  const interval=Math.min(31,(bottom-top)/Math.max(1,entries.length-1));
  entries.sort((a,b)=>a.anchor[1]-b.anchor[1]);
  let previous=top-interval;
  for(const [index,{part,anchor}] of entries.entries()){
    part.label.classList.toggle("active",part===selected);
    const labelHalf=Math.max(29,part.name.length*6.45+9);
    const x=onRight?width-labelHalf-9:labelHalf+9;
    const y=clamp(anchor[1],previous+interval,bottom-(entries.length-index-1)*interval);
    previous=y;
    positionLabel(part.label,x,y);
    const [ax,ay]=anchor;
    const lineEnd=x+(onRight?-1:1)*Math.max(0,labelHalf-4);
    context.strokeStyle=part.safety?"#e2af66ab":part===selected?"#7ae8cb":"#a0bbc987";
    context.lineWidth=1;
    drawLine(anchor,[lineEnd,y]);
    context.fillStyle=context.strokeStyle;
    context.beginPath();
    context.arc(ax,ay,2.3,0,Math.PI*2);
    context.fill();
  }
}

function positionLabel(element,x,y) {
  element.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0) translate(-50%,-50%)`;
}

function contains(point, polygonPoints) {
  let inside = false;
  for (let i=0,j=polygonPoints.length-1;i<polygonPoints.length;j=i++) {
    const [xa,ya] = polygonPoints[i];
    const [xb,yb] = polygonPoints[j];
    if ((ya > point[1]) !== (yb > point[1]) && point[0] < (xb-xa)*(point[1]-ya)/(yb-ya)+xa) inside = !inside;
  }
  return inside;
}

function switchTab(id, focus = false) {
  for (const tab of document.querySelectorAll('[role="tab"]')) {
    const active = tab.id === id;
    tab.setAttribute("aria-selected",String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    if (active && focus) tab.focus();
  }
}

function revealStage() {
  const stage = $("#stage");
  const {top,bottom} = stage.getBoundingClientRect();
  if (top >= 0 && bottom <= window.innerHeight) return;
  if (window.innerWidth <= 790 || bottom <= 0 || top >= window.innerHeight) {
    stage.scrollIntoView({block:"start",behavior:reducedMotion.matches ? "instant" : "smooth"});
  }
}

function focusPart(part) {
  stopOperation();
  if (!isolated) savedAssemblyCamera = { ...camera };
  if (isolated !== part) {
    isolated = part;
    inspection.fanCutaway = true;
    inspection.fanSpinning = false;
    filterView = "sample";
    focusAmount = reducedMotion.matches ? 1 : 0;
    resetView();
  }
  selected = part;
  switchTab("tab-parts");
  updateDetails();
  revealStage();
  announce("正在查看：" + part.name);
  requestDraw();
}

function returnAssembly() {
  if (!isolated) return;
  inspection.fanSpinning=false;
  isolated = null;
  if (savedAssemblyCamera) Object.assign(camera,savedAssemblyCamera);
  savedAssemblyCamera = null;
  updateDetails();
  requestDraw();
}

function toggleSelectedPart() {
  stopOperation();
  returnAssembly();
  selected.goal = selected.goal ? 0 : 1;
  updateDetails();
  revealStage();
  announce(selected.name + (selected.goal ? "已展开" : "已复位"));
  requestDraw();
}

function setFilterView(view) {
  if (filterView === view) return;
  filterView = view;
  focusAmount = reducedMotion.matches ? 1 : 0;
  resetView();
  updateDetails();
}

function updateDetails() {
  $("#part-category").textContent = selected.category;
  $("#part-title").textContent = selected.name;
  $("#part-description").textContent = selected.description;
  renderRows($("#part-params"),selected.params);
  for (const part of parts) part.button.setAttribute("aria-current",String(part === selected));
  $("#focus-part").textContent = isolated ? "返回整机" : "单独放大";
  $("#focus-part").setAttribute("aria-pressed",String(Boolean(isolated)));
  $("#part-action").textContent = selected.goal ? "复位此部件" : "拆解此部件";
  $("#part-action").setAttribute("aria-pressed",String(Boolean(selected.goal)));
  const expanded = isFullyExpanded();
  $("#explode").setAttribute("aria-pressed",String(expanded));
  $("#explode span").textContent = expanded ? "收拢整机" : "展开整机";
  $("#stage").classList.toggle("is-inspecting",Boolean(isolated));
  $("#stage").classList.toggle("is-exploded",expanded && !isolated);
  if (expanded && !isolated) camera.zoom=Math.max(1,camera.zoom);
  $("#envelope-caption").hidden = expanded || operation.enabled;
  $("#view-mode").textContent = operation.enabled ? "工作原理" : isolated ? "独立查看" : expanded ? "整机拆解视图" : "整机视图";
  $("#focus-caption").hidden = !isolated;
  $("#focus-title").textContent = isolated?.name ?? "";
  $("#explode").hidden = $("#assemble").hidden = Boolean(isolated) || operation.enabled;
  $("#return-assembly").hidden = !isolated;
  $("#filter-views").hidden = isolated?.id !== "filters";
  $("#sample-view").setAttribute("aria-pressed",String(filterView === "sample"));
  $("#bank-view").setAttribute("aria-pressed",String(filterView === "bank"));
  $("#interaction-note").classList.toggle("is-inspecting",Boolean(isolated));
  $("#stage").classList.toggle("is-operating",operation.enabled);
  updateInspectionControls();
}

function setAssembly(open) {
  stopOperation();
  if (open) camera.zoom=1;
  for (const part of parts) part.goal = open ? 1 : 0;
  updateDetails();
  announce(open ? "已展开整机" : "整机已复位");
  requestDraw();
}

function announce(message) {
  clearTimeout(noticeTimer);
  $("#notice").textContent = message;
  noticeTimer = setTimeout(() => { $("#notice").textContent = ""; },1700);
}

function resetView() {
  const presets={
    filters:filterView==="sample"?{yaw:.24,pitch:.16,zoom:1}:cameraHome,
    fan:inspection.fanCutaway?{yaw:.69,pitch:.22,zoom:1}:cameraHome,
    control:{yaw:.28,pitch:.15,zoom:1}
  };
  Object.assign(camera,presets[isolated?.id]??cameraHome);
  requestDraw();
}

function zoom(factor) {
  camera.zoom = clamp(camera.zoom*factor,!isolated && isFullyExpanded() ? 1 : .62,2.55);
  requestDraw();
}

function rotate(dx,dy) {
  camera.yaw += dx*.011;
  camera.pitch = clamp(camera.pitch+dy*.0105,-1.52,1.52);
  requestDraw();
}

const pointers = new Map();
let isGesture = false;
let totalMotion = 0;
const pinchDistance = () => {
  const [a,b] = [...pointers.values()];
  return Math.hypot(a.x-b.x,a.y-b.y);
};

canvas.addEventListener("pointerdown",(event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (!pointers.size) {
    totalMotion = 0;
    isGesture = false;
  }
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  canvas.setPointerCapture(event.pointerId);
  if (pointers.size > 1) isGesture = true;
});
canvas.addEventListener("pointermove",(event) => {
  const previous = pointers.get(event.pointerId);
  if (!previous) return;
  const distanceBefore = pointers.size > 1 ? pinchDistance() : 0;
  const dx = event.clientX-previous.x;
  const dy = event.clientY-previous.y;
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  totalMotion += Math.hypot(dx,dy);
  if (pointers.size > 1) {
    if (distanceBefore > 4) zoom(pinchDistance()/distanceBefore);
  } else if (totalMotion > 4) rotate(dx,dy);
});
canvas.addEventListener("pointerup",(event) => {
  const wasTracked = pointers.delete(event.pointerId);
  if (!wasTracked || isGesture || totalMotion > 5 || isolated || operation.enabled) return;
  const bounds = canvas.getBoundingClientRect();
  const cursor = [event.clientX-bounds.left,event.clientY-bounds.top];
  for (let i=hitFaces.length-1;i>=0;i--) {
    if (!contains(cursor,hitFaces[i].screen)) continue;
    focusPart(hitFaces[i].part);
    return;
  }
  const near = explodedHitAreas.find(area => Math.abs(cursor[0]-area.x)<area.halfWidth+5 && Math.abs(cursor[1]-area.y)<area.halfHeight+5);
  if (near) focusPart(near.part);
});
for (const type of ["pointercancel","lostpointercapture"]) {
  canvas.addEventListener(type,(event) => pointers.delete(event.pointerId));
}
canvas.addEventListener("wheel",(event) => {
  event.preventDefault();
  const delta = event.deltaY*(event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
  zoom(Math.exp(clamp(-delta*.0015,-.4,.4)));
},{passive:false});
canvas.addEventListener("keydown",(event) => {
  const actions = {
    ArrowLeft: () => rotate(-17,0), ArrowRight: () => rotate(17,0),
    ArrowUp: () => rotate(0,17), ArrowDown: () => rotate(0,-17),
    "+": () => zoom(1.15), "=": () => zoom(1.15), "-": () => zoom(1/1.15),
    Home: resetView
  };
  if (!actions[event.key]) return;
  event.preventDefault();
  actions[event.key]();
});
document.addEventListener("keydown",(event) => {
  if (event.key === "Escape" && isolated) returnAssembly();
  else if (event.key==="Escape" && operation.enabled) $("#principle-toggle").click();
});

for (const tab of document.querySelectorAll('[role="tab"]')) {
  tab.onclick = () => switchTab(tab.id);
  tab.addEventListener("keydown",(event) => {
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(tab);
    const next = ({
      ArrowRight: (index+1)%tabs.length, ArrowLeft: (index+tabs.length-1)%tabs.length,
      Home: 0, End: tabs.length-1
    })[event.key];
    if (next === undefined) return;
    event.preventDefault();
    switchTab(tabs[next].id,true);
  });
}
$("#labels-toggle").onclick = () => {
  showLabels = !showLabels;
  $("#labels-toggle").setAttribute("aria-pressed",String(showLabels));
  requestDraw();
};
$("#focus-part").onclick = () => {
  if (isolated) {
    returnAssembly();
    revealStage();
  } else focusPart(selected);
};
$("#return-assembly").onclick = returnAssembly;
$("#part-action").onclick = toggleSelectedPart;
$("#sample-view").onclick = () => setFilterView("sample");
$("#bank-view").onclick = () => setFilterView("bank");
$("#explode").onclick = () => setAssembly(!isFullyExpanded());
$("#assemble").onclick = () => { setAssembly(false); resetView(); };
$("#zoom-in").onclick = () => zoom(1.17);
$("#zoom-out").onclick = () => zoom(1/1.17);
$("#reset-view").onclick = resetView;

const share = $("#share");
const isLocal = ["localhost","127.0.0.1","[::1]"].includes(location.hostname);
share.hidden = location.protocol !== "https:" || isLocal;
share.onclick = async () => {
  const url = new URL("./",location.href).href;
  try {
    if (navigator.share) await navigator.share({title:document.title,url});
    else {
      await navigator.clipboard.writeText(url);
      announce("链接已复制");
    }
  } catch (error) {
    if (error.name !== "AbortError") window.prompt("复制展示链接",url);
  }
};

for (const spec of specifications) {
  const button = document.createElement("button");
  const power = document.createElement("strong");
  const flow = document.createElement("small");
  button.type = "button";
  button.dataset.power = String(spec.power);
  power.textContent = `${spec.power} kW`;
  flow.textContent = showFlow(spec);
  button.append(power,flow);
  button.onclick = () => activateModel(spec);
  $("#model-options").append(button);
}
installOperationControls();
activateModel(currentSpec);
new ResizeObserver(resize).observe(canvas);
resize();
