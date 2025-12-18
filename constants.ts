import { ChipStage, StageId } from './types';

export const CHIP_STAGES: ChipStage[] = [
  {
    id: StageId.PURIFICATION,
    title: "1. 硅提纯 (Purification)",
    shortDesc: "从沙子到 11 个 9 的纯度",
    longDesc: "普通石英砂经过电弧炉高温还原得到冶金级硅，再通过西门子法提纯。最终得到纯度高达 99.999999999% 的电子级多晶硅，这是制造芯片最洁净的'地基'。",
    iconName: "Zap",
    color: "bg-amber-600"
  },
  {
    id: StageId.INGOT_GROWTH,
    title: "2. 单晶拉制 (Ingot Growth)",
    shortDesc: "直拉法：生长完美的晶体",
    longDesc: "使用单晶炉，将籽晶浸入 1400℃ 的硅熔汤中，通过精确的旋转和提拉，让硅原子按照完美的晶格排列凝固，形成巨大的单晶硅锭。",
    iconName: "Thermometer",
    color: "bg-orange-500"
  },
  {
    id: StageId.WAFER_PROCESSING,
    title: "3. 晶圆加工 (Wafer Processing)",
    shortDesc: "金刚石线锯与原子级抛光",
    longDesc: "用金刚石线锯将硅锭切成 0.75mm 的薄片。最关键的是化学机械抛光（CMP），利用研磨液将表面磨得像镜子一样平整，满足纳米级光刻的要求。",
    iconName: "Disc",
    color: "bg-slate-400"
  },
  {
    id: StageId.DEPOSITION,
    title: "4. 薄膜沉积 (Deposition)",
    shortDesc: "生长纳米级的功能层",
    longDesc: "通过化学气相沉积（CVD）或物理气相沉积（PVD），在晶圆表面'生长'出仅有几层原子厚度的绝缘膜或导电膜，为电路构建提供材料基础。",
    iconName: "Layers",
    color: "bg-purple-500"
  },
  {
    id: StageId.PHOTOLITHOGRAPHY,
    title: "5. 光刻工艺 (Photolithography)",
    shortDesc: "EUV/DUV：纳米级艺术雕刻",
    longDesc: "芯片制造最核心、最昂贵的环节。光刻机发出深紫外或极紫外光，透过掩模版将复杂的电路设计图'印'在涂有光刻胶的晶圆表面。",
    iconName: "ScanLine",
    color: "bg-indigo-600"
  },
  {
    id: StageId.ETCHING,
    title: "6. 刻蚀工艺 (Etching)",
    shortDesc: "等离子体干法雕刻",
    longDesc: "利用高能等离子体云，精确地去除未被光刻胶保护的区域。这就像是在微观世界里用'激光刀'雕刻出深邃的沟槽和电路轮廓。",
    iconName: "Scissors",
    color: "bg-red-500"
  },
  {
    id: StageId.ION_IMPLANTATION,
    title: "7. 离子注入 (Ion Doping)",
    shortDesc: "赋予硅导电的'超能力'",
    longDesc: "用磁场将硼或磷等离子加速到极高速度，轰击并进入硅晶格内部。这改变了硅的电学性质，形成了晶体管最核心的 P 型或 N 型区域。",
    iconName: "Syringe",
    color: "bg-green-600"
  },
  {
    id: StageId.METALLIZATION,
    title: "8. 金属互连 (Metallization)",
    shortDesc: "构建数十亿层的微观立交桥",
    longDesc: "通过多层铜互连技术，在晶体管之间建立极其复杂的导线网络。每一层都需要 CMP 平坦化，确保几十层电路能像高楼大厦一样稳固堆叠。",
    iconName: "Grid",
    color: "bg-yellow-500"
  },
  {
    id: StageId.DICING_TEST,
    title: "9. 晶圆测试与切割 (Testing)",
    shortDesc: "找出完美的'大脑'",
    longDesc: "先用探针台进行 CP 测试，标记出坏掉的芯片。然后使用激光切割机将晶圆分割成一个个独立的裸芯片（Die），准备进入最后的保护阶段。",
    iconName: "Target",
    color: "bg-cyan-600"
  },
  {
    id: StageId.PACKAGING,
    title: "10. 封装与成品测试 (Packaging)",
    shortDesc: "穿上护甲，连接世界",
    longDesc: "将裸芯片贴装在基板上，通过引线键合连接引脚，并用环氧树脂塑封。最后经过 FT 全面测试，一颗真正的芯片就此诞生！",
    iconName: "Box",
    color: "bg-slate-600"
  }
];