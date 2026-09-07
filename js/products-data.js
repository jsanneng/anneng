/* 产品数据库 —— 单一数据源，产品列表页与详情页共用 */
const PRODUCTS = [
  {
    id: "baghouse",
    img: "product-baghouse.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "模块式防爆干式中央布袋除尘器",
    nameEn: "Modular Explosion-proof Dry Central Baghouse Dust Collector",
    short: "人工料仓 / 自动料仓可选，模块化组合，灵活加大处理风量。",
    shortEn: "Manual or automatic hopper; modular combination for flexible air volume.",
    desc: "布袋除尘器是一种干式滤尘装置，适用于捕集细小、干燥、非纤维性粉尘。除尘系统根据不同粉尘性质选用不同过滤材料，通过拦截、碰撞、扩散、静电、沉降等作用净化含尘气体，并采用脉冲喷吹清灰，清灰时不停机、不影响生产。除尘效率≥99.5%，排放浓度<80mg/m³，具有适应范围广、无二次污染、维护方便等优点。主体采用标准模块组合结构，可根据使用需要灵活加大处理风量，原有主体无需变动。",
    descEn: "A baghouse is a dry dust-filtration device for capturing fine, dry, non-fibrous dust. The system selects filter media according to the dust properties and cleans the gas through interception, impaction, diffusion, electrostatic and settling effects, while pulse-jet cleaning removes dust from the filter surface without stopping production. Removal efficiency is ≥99.5% with emissions below 80mg/m³. The main body uses a standard modular structure so the air volume can be flexibly increased without modifying the original unit."
  },
  {
    id: "weld-baghouse",
    img: "product-weld-baghouse.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "焊接防爆干式中央布袋除尘器",
    nameEn: "Welding Explosion-proof Dry Central Bag Dust Collector",
    short: "专为焊接烟尘设计，防爆安全，除尘效率高。",
    shortEn: "Designed for welding fumes; explosion-proof and highly efficient.",
    desc: "针对焊接车间烟尘特点专门设计，采用防爆结构与阻燃滤料，能有效捕集焊接烟尘与打磨粉尘，保障作业环境安全。可配置火花捕捉器与防爆泄爆装置，适用于金属焊接、切割、打磨等含易燃粉尘的工况。",
    descEn: "Specially designed for welding workshop fumes, using an explosion-proof structure and flame-retardant filter media to effectively capture welding fumes and grinding dust. Optional spark arrestors and explosion-venting devices make it suitable for welding, cutting and grinding applications with combustible dust."
  },
  {
    id: "wet-grinding",
    img: "product-wet-grinding.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "湿式金属打磨防爆除尘系统",
    nameEn: "Wet Metal Grinding Explosion-proof Dust Collection System",
    short: "针对金属打磨粉尘，湿式处理，安全防爆。",
    shortEn: "Wet processing for metal grinding dust; safe and explosion-proof.",
    desc: "专为金属打磨、抛光产生的易燃易爆金属粉尘（如铝、镁、钛粉尘）设计，采用湿式除尘原理，粉尘与水雾充分接触后被捕捉沉降，从源头消除粉尘爆炸隐患，安全可靠。",
    descEn: "Designed for flammable and explosive metal dust (aluminum, magnesium, titanium) produced by metal grinding and polishing. Using wet dust collection, the dust is captured and settled through full contact with water mist, eliminating the explosion hazard at the source."
  },
  {
    id: "grinder-integrated",
    img: "product-grinder-integrated.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "防爆湿式打磨一体机",
    nameEn: "Explosion-proof Wet Grinding Integrated Machine",
    short: "打磨与除尘一体化，占地小，效率高。",
    shortEn: "Integrated grinding and dust collection; compact and efficient.",
    desc: "将打磨工位与湿式除尘集成于一体，结构紧凑、占地面积小。作业产生的粉尘被立即捕捉并湿式净化，有效降低爆炸风险、改善作业环境，适用于金属打磨、抛光等工序。",
    descEn: "Integrates the grinding station and wet dust collection into one compact unit. Dust is captured immediately and cleaned by a wet process, reducing explosion risk and improving the working environment for metal grinding and polishing."
  },
  {
    id: "electrostatic",
    img: "product-electrostatic.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "静电除尘器",
    nameEn: "Electrostatic Precipitator",
    short: "耗能少、除尘效率高，适用于 0.01–50μm 粉尘及高温高压烟气。",
    shortEn: "Low energy, high efficiency; suitable for 0.01–50μm dust and high-temperature flue gas.",
    desc: "利用高压电场使烟气发生电离，粉尘荷电后在电场作用下与气流分离，被集尘电极捕集。其性能受粉尘比电阻、设备构造和烟气流速等因素影响。具有耗能少、除尘效率高、适应范围广等优点，尤其适用于高温、高压及大风量烟气治理。",
    descEn: "Uses a high-voltage electric field to ionize the flue gas; the charged dust is separated from the gas flow and captured by collecting electrodes. It offers low energy consumption and high removal efficiency, and is especially suitable for high-temperature, high-pressure and large-volume flue gas treatment."
  },
  {
    id: "spray-tower",
    img: "product-spray-tower.png",
    tag: "除尘设备", tagEn: "Dust Collection",
    name: "喷淋塔（粉尘处理专用）",
    nameEn: "Spray Tower (for Dust Treatment)",
    short: "塔体、喷淋系统、脱水除雾器、循环水箱一体，专为处理含尘废气设计。",
    shortEn: "Tower body, spray system, demister and circulating tank; designed for dust-laden exhaust.",
    desc: "含尘废气由进风管道从塔体下部切向进入，粉尘颗粒在喷淋系统产生的高密度水雾中被润湿、增重、凝聚，气液固三相在塔内剧烈接触，尘粒被高效捕捉。净化后的气体经脱水除雾器实现气水分离后达标排放，废水在塔底循环水箱中沉淀，清水循环使用。",
    descEn: "Dust-laden exhaust enters tangentially from the lower part of the tower; dust particles are wetted, weighted and condensed by a high-density water mist, and captured through intense gas-liquid-solid contact. The cleaned gas passes a demister for gas-water separation before compliant discharge, while the wastewater settles in the bottom circulating tank and clean water is recycled."
  },
  {
    id: "rco",
    img: "product-rco.png",
    tag: "VOCs 净化", tagEn: "VOCs Purification",
    name: "VOCs 废气净化（RCO）",
    nameEn: "VOCs Exhaust Purification (RCO)",
    short: "催化燃烧工艺，高效净化有机废气。",
    shortEn: "Catalytic combustion for efficient organic gas purification.",
    desc: "蓄热式催化燃烧（RCO）通过催化剂降低有机废气的起燃温度，在较低温度下将 VOCs 氧化分解为二氧化碳和水。采用蓄热体回收热量，能耗低、净化效率高，适用于大风量、低浓度有机废气治理。",
    descEn: "Regenerative catalytic oxidation (RCO) lowers the ignition temperature of organic exhaust gas with a catalyst, oxidizing VOCs into carbon dioxide and water at low temperature. Heat is recovered by the regenerator for low energy consumption and high efficiency, ideal for large-volume, low-concentration organic exhaust treatment."
  },
  {
    id: "spray-ac",
    img: "product-spray-ac.png",
    tag: "VOCs 净化", tagEn: "VOCs Purification",
    name: "VOCs 废气净化（喷淋 / 活性炭）",
    nameEn: "VOCs Exhaust Purification (Spray / Activated Carbon)",
    short: "喷淋 + 活性炭组合工艺，去除异味，达标排放。",
    shortEn: "Combined spray and activated carbon; odor removal and compliant discharge.",
    desc: "采用喷淋预处理结合活性炭吸附的组合工艺，先通过喷淋去除颗粒物与部分可溶性污染物，再经活性炭吸附层深度吸附有机废气与异味，净化效率高、运行稳定，广泛应用于喷漆、化工、印刷等行业废气治理。",
    descEn: "Combines spray pretreatment with activated carbon adsorption. The spray stage removes particulates and soluble pollutants, then the activated carbon bed deeply adsorbs organic gas and odors. High efficiency and stable operation make it widely used in painting, chemical and printing industries."
  },
  {
    id: "esp",
    img: "product-esp.png",
    tag: "VOCs 净化", tagEn: "VOCs Purification",
    name: "VOCs 废气净化（高压静电除尘）",
    nameEn: "VOCs Exhaust Purification (High-Voltage Electrostatic Precipitation)",
    short: "阻力小、风量大、耐高温。",
    shortEn: "Low resistance, high air volume, high temperature resistance.",
    desc: "利用高压静电原理捕集废气中的颗粒物与油烟，具有阻力小、风量大、耐高温等特点，适用于含油烟、粉尘的废气预处理及深度净化，常与活性炭、RCO 等工艺组合使用。",
    descEn: "Captures particulates and oil mist using a high-voltage electrostatic field. With low resistance, high air volume and high temperature resistance, it is used for pretreatment and deep purification, often combined with activated carbon or RCO."
  },
  {
    id: "ac-structure",
    img: "product-ac-structure.png",
    tag: "VOCs 净化", tagEn: "VOCs Purification",
    name: "活性炭废气处理设备",
    nameEn: "Activated Carbon Exhaust Gas Treatment Equipment",
    short: "利用活性炭超强吸附能力去除异味，净化空气。",
    shortEn: "Removes odors and purifies air through strong adsorption.",
    desc: "利用活性炭的超强吸附能力，对有机废气、恶臭气体进行吸附净化。设备结构合理，气流通畅，更换维护方便，适用于低浓度、大风量有机废气及异味治理。",
    descEn: "Uses the strong adsorption capacity of activated carbon to purify organic exhaust gas and odors. Reasonable structure, smooth airflow and easy maintenance make it suitable for low-concentration, large-volume organic gas and odor treatment."
  },
  {
    id: "ac-filter",
    img: "product-ac-filter.png",
    tag: "VOCs 净化", tagEn: "VOCs Purification",
    name: "活性炭过滤净化装置",
    nameEn: "Activated Carbon Filtration System",
    short: "表面积大，与气体充分接触，高效吸附净化。",
    shortEn: "Large surface area and full gas contact for efficient adsorption.",
    desc: "采用大比表面积活性炭，与气体充分接触，吸附效率高。用于去除废气中的异味、有机污染物，净化空气，广泛配套于喷淋塔、除尘器等设备之后进行深度净化。",
    descEn: "Uses activated carbon with a large specific surface area for full gas contact and high adsorption efficiency. It removes odors and organic pollutants, and is often installed after spray towers or dust collectors for deep purification."
  },
  {
    id: "screw-conveyor",
    img: "product-screw-conveyor.png",
    tag: "输送设备", tagEn: "Conveying",
    name: "双螺旋输送机（定制款）",
    nameEn: "Double Screw Conveyor (Customized)",
    short: "可按客户需求定制，稳定输送物料。",
    shortEn: "Customizable; stable material conveying.",
    desc: "双螺旋输送机结构紧凑、密封性好，可水平或倾斜输送粉状、颗粒状物料。可根据客户需求定制长度、管径与螺旋参数，输送稳定、无尘泄露，广泛应用于除尘灰输送、粉料配料等场合。",
    descEn: "Compact and well-sealed, the double screw conveyor transports powder and granular material horizontally or at an incline. Length, diameter and screw parameters can be customized, providing stable and dust-free conveying for ash removal and batching."
  },
  {
    id: "pulverizer",
    img: "product-pulverizer.png",
    tag: "粉碎设备", tagEn: "Crushing",
    name: "高速物料粉碎机",
    nameEn: "High-Speed Material Pulverizer",
    short: "高速高效，满足物料粉碎需求。",
    shortEn: "High-speed and efficient material crushing.",
    desc: "采用高速旋转刀片对物料进行冲击、剪切粉碎，效率高、粒度均匀，适用于化工、制药、食品等行业的物料粉碎。",
    descEn: "Uses high-speed rotating blades for impact and shear crushing, delivering high efficiency and uniform particle size for the chemical, pharmaceutical and food industries."
  },
  {
    id: "dock-leveler",
    img: "product-dock-leveler.png",
    tag: "装卸设备", tagEn: "Loading",
    name: "移动 / 固定式液压登车桥",
    nameEn: "Mobile / Fixed Hydraulic Dock Leveler",
    short: "高度可调，单人作业即可实现货物快速装卸。",
    shortEn: "Height adjustable; single-person operation for rapid loading and unloading.",
    desc: "液压登车桥高度可调，可灵活搭接货车与月台，实现货物快速装卸。移动式与固定式可选，单人即可作业，减少劳力、提高装卸效率，广泛用于仓储、物流装卸作业。",
    descEn: "The hydraulic dock leveler adjusts in height to bridge trucks and platforms for rapid loading and unloading. Available in mobile and fixed types, it is operated by a single person to reduce labor and improve efficiency in warehousing and logistics."
  },
  {
    id: "fan",
    img: "product-fan.png",
    tag: "配套设备", tagEn: "Accessory",
    name: "风机",
    nameEn: "Fan",
    short: "通风机、鼓风机等气体压缩与输送机械。",
    shortEn: "Ventilators, blowers and other gas conveying machinery.",
    desc: "风机是将旋转机械能转换为气体压力能和动能、输送气体的机械，包括通风机、鼓风机、风力发电机等。为除尘、通风、废气处理系统提供稳定的气源动力，可根据风量、风压需求选型配套。",
    descEn: "A fan converts rotating mechanical energy into gas pressure and kinetic energy to convey gas, including ventilators, blowers and wind turbines. It provides stable airflow for dust collection, ventilation and exhaust treatment systems."
  },
  {
    id: "plc",
    img: "product-plc.png",
    tag: "控制系统", tagEn: "Control System",
    name: "智能 PLC 除尘系统控制柜",
    nameEn: "PLC Dust Collector Control Cabinet",
    short: "手动 / 自动双模式，支持远程 DCS 控制，在线监测智能控制。",
    shortEn: "Manual / automatic modes, remote DCS control and online monitoring.",
    desc: "采用可编程控制器（PLC），实现除尘系统的手动/自动控制，支持远程 DCS 集中控制与在线监测。可根据工艺要求编制控制程序，实现脉冲清灰、风机联动、压差监测等自动化功能。",
    descEn: "Using a programmable logic controller (PLC), this cabinet provides manual and automatic control of the dust collection system, supports remote DCS control and online monitoring, and can be programmed for pulse cleaning, fan interlock and pressure-differential monitoring."
  },
  {
    id: "pulse-controller",
    img: "product-pulse-controller.png",
    tag: "控制系统", tagEn: "Control System",
    name: "除尘系统控制柜（脉冲控制仪）",
    nameEn: "Dust Removal System Control Cabinet (Pulse Controller)",
    short: "专为脉冲袋式除尘器喷吹清灰系统研制，可编制控制程序。",
    shortEn: "Built for pulse-jet cleaning of baghouse collectors; programmable.",
    desc: "脉冲控制仪是专为脉冲袋式除尘器喷吹清灰系统研制的新型控制柜，可根据用户要求编制控制程序，实现脉冲阀的定时/定压喷吹，清灰效果稳定、节省能耗。",
    descEn: "A control cabinet developed for the pulse-jet cleaning system of baghouse dust collectors. It can be programmed for timed or pressure-based pulse-valve cleaning, delivering stable cleaning and energy savings."
  },
  {
    id: "spray-control",
    img: "product-spray-control.png",
    tag: "控制系统", tagEn: "Control System",
    name: "恒压喷淋控制系统",
    nameEn: "Constant Pressure Spray Control System",
    short: "恒压控制，稳定喷淋，保障处理效果。",
    shortEn: "Constant-pressure control for stable spraying.",
    desc: "通过变频恒压控制，保证喷淋系统水压稳定、喷淋均匀，保障除尘/净化效果，同时节约用水与电能，适用于喷淋塔、湿式除尘等场合。",
    descEn: "Variable-frequency constant-pressure control keeps the spray system water pressure stable and uniform, ensuring effective cleaning while saving water and power for spray towers and wet dust collection."
  },
  {
    id: "damper",
    img: "product-damper.png",
    tag: "配件", tagEn: "Accessory",
    name: "多翼式风量调节阀",
    nameEn: "Multi-blade Air Volume Control Damper",
    short: "多翼式设计，精确调节风量。",
    shortEn: "Multi-blade design for precise air volume adjustment.",
    desc: "多翼式风量调节阀采用多片叶片联动结构，调节灵活、密封性好，可精确调节管道风量，用于通风除尘系统风量平衡与调节。",
    descEn: "The multi-blade damper uses linked blades for flexible adjustment and good sealing, precisely regulating duct air volume for ventilation and dust collection systems."
  },
  {
    id: "access-door",
    img: "product-access-door.png",
    tag: "配件", tagEn: "Accessory",
    name: "风阀、观察清理口",
    nameEn: "Damper & Access Door",
    short: "配套配件，便于设备维护与清理。",
    shortEn: "Supporting accessories for easy maintenance and cleaning.",
    desc: "风阀与观察清理口用于通风除尘管道的风量控制、检修与清理，结构简单、密封可靠，便于日常维护与故障排查。",
    descEn: "Dampers and access doors are used for airflow control, inspection and cleaning of ventilation and dust collection ducts, with a simple and reliable sealing structure for easy maintenance."
  },
  {
    id: "airlock",
    img: "product-airlock.png",
    tag: "输送设备", tagEn: "Conveying",
    name: "锁气卸料机",
    nameEn: "Airlock Feeder",
    short: "锁气卸料，防止外界空气漏入，保证系统负压稳定。",
    shortEn: "Air-lock discharge to prevent air leakage and keep system negative pressure.",
    desc: "锁气卸料机用于除尘器灰斗、料仓的卸料，通过叶轮旋转实现连续卸料并锁气，防止外界空气漏入，保证除尘系统负压稳定，广泛应用于除尘卸灰与粉料输送。",
    descEn: "The airlock feeder discharges dust from hoppers and silos through a rotating rotor, providing continuous discharge while sealing against air leakage to maintain system negative pressure, widely used in ash removal and powder conveying."
  }
];

/* 根据 id 查找产品 */
function getProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}
