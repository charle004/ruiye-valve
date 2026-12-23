export type Lang = 'zh' | 'en';

export interface ProcessStage {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  params: { label: string; value: string }[];
  qualityGate: string;
}

export interface AlloySpec {
  id: string;
  code: string;
  standard: string;
  category: string;
  heatTreatment: string;
  application: string;
  composition: { element: string; range: string }[];
}

export interface HeatRecord {
  heatNo: string;
  partName: string;
  alloy: string;
  pourTemp: string;
  pourTime: string;
  shellLayers: string;
  spectrometer: { c: string; cr: string; ni: string; mo: string; status: 'PASS' };
  mechanical: { tensile: string; yieldStr: string; elongation: string; hardness: string };
  ndt: string;
  heatTreat: string;
  certNo: string;
}

export interface SiteContent {
  nav: {
    brandCn: string;
    brandEn: string;
    links: { href: string; label: string }[];
    cta: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  marqueeItems: string[];
  process: {
    title: string;
    subtitle: string;
    gateLabel: string;
    stages: ProcessStage[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
      spec: string;
      image?: string;
      imageAlt?: string;
      highlights?: string[];
    }[];
  };
  qualityLab: {
    title: string;
    subtitle: string;
    alloyTabTitle: string;
    heatTreatLabel: string;
    applicationLabel: string;
    compositionLabel: string;
    alloys: AlloySpec[];
    traceTitle: string;
    traceBadge: string;
    traceHint: string;
    searchPlaceholder: string;
    searchAction: string;
    sampleLabel: string;
    notFoundText: string;
    fields: {
      partName: string;
      alloy: string;
      pourTemp: string;
      shellLayers: string;
      spectroTitle: string;
      mechTitle: string;
      tensile: string;
      yieldStr: string;
      elongation: string;
      hardness: string;
      heatTreat: string;
      ndt: string;
      certNo: string;
    };
    heatRecords: HeatRecord[];
  };
  base: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    metrics: { value: string; label: string; detail: string }[];
  };
  inquiry: {
    title: string;
    subtitle: string;
    directTitle: string;
    companyName: string;
    addressLabel: string;
    addressValue: string;
    creditCodeLabel: string;
    creditCodeValue: string;
    scopeLabel: string;
    scopeValue: string;
    responsePromise: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      alloyLabel: string;
      requirementLabel: string;
      requirements: string[];
      drawingLabel: string;
      drawingHelper: string;
      drawingButton: string;
      notesLabel: string;
      notesPlaceholder: string;
      submit: string;
      submitting: string;
      errorRequired: string;
      successTitle: string;
      successBody: string;
      resetBtn: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    icpNote: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  zh: {
    nav: {
      brandCn: '瑞业阀门',
      brandEn: 'RUIYE CASTING',
      links: [
        { href: '#process', label: '熔模工艺' },
        { href: '#products', label: '精密铸件' },
        { href: '#quality', label: '合金与溯源' },
        { href: '#base', label: '龙泉基地' },
      ],
      cta: '提交图纸评估',
    },
    hero: {
      eyebrow: '丽水龙泉安仁 · 硅溶胶熔模精密铸造基地',
      headlineLine1: '千度钢水熔铸',
      headlineLine2: '微米级工业阀门核心',
      subtext:
        '浙江瑞业阀门制造有限公司专注硅溶胶失蜡精铸、自研铝合金模具与精密机加，为全球流体装备交付致密零渗漏铸件。',
      primaryCta: '提交图纸评估',
      secondaryCta: '查看铸造工艺',
      imageAlt: '中频感应熔炼钢水精准浇注至通红陶瓷模壳的精铸现场',
    },
    marqueeItems: [
      'ASTM A351 CF8M',
      'ASTM A216 WCB',
      'EN 10204 3.1 炉号溯源',
      'ISO 8062 CT4 - CT6',
      'SILICA SOL 硅溶胶精铸',
      '1.4408 / 316L',
      '2205 双相不锈钢',
      '6061 / 7075 自研铝模',
      '炉前直读光谱全检',
      '5-AXIS CNC 精密机加',
    ],
    process: {
      title: '从 3D 数模到耐压成品的精密演进',
      subtitle:
        '围绕熔模失蜡铸造的 6 大核心控制节点，以恒温恒湿环境、炉前光谱校验与炉号全链路绑定，锁定每一件阀体的内部致密度。',
      gateLabel: '关键品质控制关口',
      stages: [
        {
          id: 'dfm',
          code: '01',
          title: 'DFM 评审与自研铝合金模具',
          shortTitle: 'DFM 与开模',
          summary:
            '技术团队针对壁厚热节与复杂内腔开展可制造性评审，精准放缩 1.8% 至 2.2% 综合收缩率，采用 6061/7075 高强铝合金五轴精雕开模。',
          image: './images/process-wax-shell.jpg',
          imageAlt: '从蜡模组树、硅溶胶陶瓷模壳到不锈钢精铸毛坯的工艺演变',
          params: [
            { label: '综合收缩率补偿', value: '1.8% - 2.2%' },
            { label: '模具主体材质', value: '6061 / 7075 铝合金' },
            { label: '试模 T0 周期', value: '15 - 25 天' },
          ],
          qualityGate: '毛坯铸造面与 1 至 3mm 机加余量精准划分，复杂阀腔配套水溶性蜡芯模具。',
        },
        {
          id: 'wax',
          code: '02',
          title: '恒温射蜡、修蜡与科学组树',
          shortTitle: '压蜡与组树',
          summary:
            '在 20 至 24℃ 恒温车间内，以 55 至 60℃ 膏状中温蜡保压压射成型，全检修平飞边后按工艺卡角度焊接组树并脱脂清洗。',
          image: './images/process-wax-shell.jpg',
          imageAlt: '精密阀门蜡模组树与硅溶胶制壳对比实物',
          params: [
            { label: '蜡房恒温控制', value: '20 - 24℃' },
            { label: '膏状蜡控温', value: '55 - 60℃' },
            { label: '流转追踪单位', value: '单件 → 模组蜡树' },
          ],
          qualityGate: '首道零缺陷止损关：剔除一切微缩陷与变形蜡模，水池托浮或工装定型防翘曲。',
        },
        {
          id: 'shell',
          code: '03',
          title: '硅溶胶多层制壳与恒湿阴干',
          shortTitle: '硅溶胶制壳',
          summary:
            '遵循内精外糙复合结构，以锆英粉面层配合粗莫来石背层循环沾浆撒砂 5.5 至 6.5 层，在恒温恒湿间缓慢阴干铸就耐火陶瓷铠甲。',
          image: './images/process-wax-shell.jpg',
          imageAlt: '硅溶胶多层陶瓷模壳剖面结构与表面光洁度展示',
          params: [
            { label: '标准制壳层数', value: '5.5 - 6.5 层' },
            { label: '面层耐火体系', value: '锆英粉 + 80-120目锆砂' },
            { label: '干燥温湿度', value: '22-25℃ / RH 45-65%' },
          ],
          qualityGate: '每日流杯监控浆料粘度，严格把控层间干透周期，杜绝表面铁豆与脱壳夹砂。',
        },
        {
          id: 'dewax',
          code: '04',
          title: '高压蒸汽脱蜡与高温红壳焙烧',
          shortTitle: '脱蜡与焙烧',
          summary:
            '0.6 至 0.8 MPa 饱和蒸汽 15 秒瞬间熔脱表层蜡膜避免壳体胀裂，空壳经吹灰查裂后入炉 950 至 1150℃ 焙烧烧结。',
          image: './images/hero-pouring.jpg',
          imageAlt: '高温焙烧后的通红陶瓷模壳与中频熔炼浇注工艺',
          params: [
            { label: '脱蜡蒸汽压力', value: '0.6 - 0.8 MPa' },
            { label: '焙烧炉温区间', value: '950 - 1150℃' },
            { label: '保温烧结时长', value: '1.0 - 2.0 小时' },
          ],
          qualityGate: '脱蜡空壳按材质分库暂存凑炉，焙烧彻底挥发残蜡与水分，消除浇注发气气孔。',
        },
        {
          id: 'pour',
          code: '05',
          title: '中频炉熔炼、炉前光谱与黄金浇注',
          shortTitle: '熔炼与浇注',
          summary:
            '精准称重配料入中频感应电炉熔化至 1550 至 1650℃，炉前直读光谱 100% 达标后，于红壳出炉 30 至 60 秒黄金窗口完成浇注。',
          image: './images/hero-pouring.jpg',
          imageAlt: '1600度不锈钢钢水中频熔炼与红壳趁热浇注',
          params: [
            { label: '钢水浇注温度', value: '1550 - 1650℃' },
            { label: '红壳浇注窗口', value: '30 - 60 秒' },
            { label: '质量追溯标识', value: '全厂唯一炉号 Heat No.' },
          ],
          qualityGate: '每炉强制浇注随炉力学试棒，光谱化学成分与模壳炉号终身绑定，严禁混炉。',
        },
        {
          id: 'cnc',
          code: '06',
          title: '固溶热处理、CNC 机加与三坐标终检',
          shortTitle: '热处理与终检',
          summary:
            '不锈钢铸件经 1080℃ 固溶水淬细化晶粒，专用夹具配合数控加工实现 ±0.015mm 关键配合面，通过 CMM、PT 探伤与打压试漏交付。',
          image: './images/factory-metrology-lab.jpg',
          imageAlt: '三坐标测量仪精密检测不锈钢阀门铸件尺寸公差',
          params: [
            { label: '铸造尺寸精度', value: 'ISO 8062 CT4 - CT6' },
            { label: 'CNC 加工精度', value: '±0.015 mm' },
            { label: '出厂质量文档', value: 'EN 10204 3.1 MTC' },
          ],
          qualityGate: '激光打标固化零件号、炉号与批次，按出口标准配置 VCI 气相防锈包装发货。',
        },
      ],
    },
    products: {
      eyebrow: '核心制造矩阵',
      title: '专为严苛流体工况打造的阀门铸件',
      subtitle:
        '覆盖石油化工、水处理、能源管网与通用工业阀门领域，支持按图定制开模、毛坯交付及成品精密机加一站式配套。',
      items: [
        {
          id: 'ball-valve',
          title: '高压球阀与闸阀阀体',
          description:
            '硅溶胶精密成型复杂高压流道，毛坯表面粗糙度达 Ra 3.2 至 6.3 μm，晶粒均匀致密，直面高压介质零渗漏考验。',
          spec: 'DN15 - DN300 · Class 150 - 1500 · CF8M / WCB',
          image: './images/product-valve-body.jpg',
          imageAlt: '316L 不锈钢高压球阀阀体精密铸件与机加工法兰面',
        },
        {
          id: 'plug-disc',
          title: '旋塞、蝶阀芯与多相流叶轮',
          description:
            '结合水溶性蜡芯与防变形冷却工装，精准控制薄壁叶片与锥面壁厚，适配高转速、耐冲刷及强腐蚀流体控制场景。',
          spec: '最小壁厚 2.0 mm · 单件 0.05 - 80 kg',
          image: './images/product-impeller-plug.jpg',
          imageAlt: '精密失蜡铸造不锈钢闭式叶轮、旋塞与蝶阀阀板组件',
        },
        {
          id: 'mold-craft',
          title: '自研高精密铝合金压蜡模具',
          description:
            '企业自有模具制造与销售能力，覆盖蜡模、水溶芯模、液压整形模及 CNC 专用夹具全套工装开发与终身库房维保。',
          spec: '6061 / 7075 CNC 精雕 · 15 天快速 T0 打样',
          highlights: [
            '三维模流热节评估与浇冒口优化',
            '独立编号模具恒温库房全周期养护',
            '返单零重开模成本，稳定复现尺寸精度',
          ],
        },
        {
          id: 'cmm-delivery',
          title: '外贸级精密机加与 3.1 成套交付',
          description:
            '具备自主货物与技术进出口资质，提供酸洗钝化、电解抛光、三坐标全尺寸检验、水压气密测试及海运 VCI 防锈出口包装。',
          spec: 'EN 10204 3.1 · FAI / PPAP 样品认证支持',
          image: './images/factory-metrology-lab.jpg',
          imageAlt: '现代精铸理化检测室与三坐标精密测量现场',
        },
      ],
    },
    qualityLab: {
      title: '合金冶金体系与炉号级 3.1 数字溯源',
      subtitle:
        '左侧查阅常规开炉合金化学成分与热处理工艺；右侧可实时检索演示炉号，体验全生命周期质保档案查询。',
      alloyTabTitle: '常备开炉合金体系',
      heatTreatLabel: '标准热处理工艺',
      applicationLabel: '典型阀件应用',
      compositionLabel: '核心元素控制范围 (wt%)',
      alloys: [
        {
          id: 'cf8m',
          code: 'ASTM A351 CF8M',
          standard: '316 / 1.4408 奥氏体不锈钢',
          category: '耐蚀主力',
          heatTreatment: '1050 - 1100℃ 固溶处理 + 快速水淬',
          application: '化工耐腐蚀球阀、海工管路闸阀、医药食品级流体阀体',
          composition: [
            { element: 'C', range: '≤ 0.08%' },
            { element: 'Cr', range: '18.0 - 21.0%' },
            { element: 'Ni', range: '9.0 - 12.0%' },
            { element: 'Mo', range: '2.0 - 3.0%' },
          ],
        },
        {
          id: 'cf8',
          code: 'ASTM A351 CF8',
          standard: '304 / 1.4308 通用不锈钢',
          category: '高性价比',
          heatTreatment: '1040 - 1080℃ 固溶处理 + 快速水淬',
          application: '工业通用截止阀、旋塞阀阀盖、水处理精密管件接头',
          composition: [
            { element: 'C', range: '≤ 0.08%' },
            { element: 'Cr', range: '18.0 - 21.0%' },
            { element: 'Ni', range: '8.0 - 11.0%' },
            { element: 'Si', range: '≤ 2.00%' },
          ],
        },
        {
          id: 'wcb',
          code: 'ASTM A216 WCB',
          standard: '优质铸造碳素钢',
          category: '承压结构',
          heatTreatment: '880 - 920℃ 正火或退火细化晶粒',
          application: '高温高压蒸汽阀门、油气输送管线阀体与高压法兰件',
          composition: [
            { element: 'C', range: '≤ 0.30%' },
            { element: 'Mn', range: '≤ 1.00%' },
            { element: 'Si', range: '≤ 0.60%' },
            { element: 'P / S', range: '≤ 0.035%' },
          ],
        },
        {
          id: 'duplex',
          code: 'ASTM A890 4A (2205)',
          standard: '双相耐氯腐蚀不锈钢',
          category: '特种工况',
          heatTreatment: '1120℃ 固溶处理 + 极速水淬控铁素体比',
          application: '海水淡化高压泵阀、含硫油气田防点蚀阀芯与叶轮',
          composition: [
            { element: 'C', range: '≤ 0.03%' },
            { element: 'Cr', range: '21.0 - 23.5%' },
            { element: 'Ni', range: '4.5 - 6.5%' },
            { element: 'Mo', range: '2.5 - 3.5%' },
          ],
        },
        {
          id: '174ph',
          code: '17-4PH (CB7Cu-1)',
          standard: '沉淀硬化马氏体不锈钢',
          category: '高强耐磨',
          heatTreatment: '固溶处理 + H900 / H1025 时效强化',
          application: '高硬度阀杆、耐磨高压阀座与重载流体执行机构连杆',
          composition: [
            { element: 'C', range: '≤ 0.07%' },
            { element: 'Cr', range: '15.5 - 17.7%' },
            { element: 'Ni', range: '3.6 - 4.6%' },
            { element: 'Cu', range: '2.5 - 3.2%' },
          ],
        },
      ],
      traceTitle: 'EN 10204 3.1 炉号溯源查验终端',
      traceBadge: '演示炉号样本',
      traceHint: '输入或点击下方演示炉号，即时调取炉前光谱、随炉试棒力学与探伤验收档案。',
      searchPlaceholder: '输入炉号，例如 RY-2612-084A',
      searchAction: '查询炉号',
      sampleLabel: '快捷切换演示炉号',
      notFoundText: '未匹配到该演示炉号，请点击上方样本炉号体验溯源档案。',
      fields: {
        partName: '铸件名称',
        alloy: '执行材质',
        pourTemp: '浇注温度',
        shellLayers: '硅溶胶壳层',
        spectroTitle: '炉前直读光谱实测 (wt%)',
        mechTitle: '随炉试棒力学检验',
        tensile: '抗拉强度 Rm',
        yieldStr: '屈服强度 Rp0.2',
        elongation: '断后伸长率 A',
        hardness: '本体硬度',
        heatTreat: '热处理记录',
        ndt: '无损与试压',
        certNo: '质保书编号',
      },
      heatRecords: [
        {
          heatNo: 'RY-2612-084A',
          partName: 'DN80 高压三片式球阀阀体',
          alloy: 'ASTM A351 CF8M (316)',
          pourTemp: '1605℃',
          pourTime: '2026-12-18 14:22:10',
          shellLayers: '6.5 层 (锆英面层 + 莫来石背层)',
          spectrometer: { c: '0.048%', cr: '18.92%', ni: '10.14%', mo: '2.28%', status: 'PASS' },
          mechanical: {
            tensile: '548 MPa',
            yieldStr: '262 MPa',
            elongation: '46.5%',
            hardness: '168 HB',
          },
          ndt: 'PT 渗透探伤 100% 合格 · 6.4 MPa 水压保压零渗漏',
          heatTreat: '1080℃ 固溶保温 2h 快速水淬',
          certNo: 'MTC-RY-20261218-084',
        },
        {
          heatNo: 'RY-2612-091C',
          partName: 'Class 600 旋塞阀精密阀芯',
          alloy: 'ASTM A890 4A (2205 双相钢)',
          pourTemp: '1590℃',
          pourTime: '2026-12-20 09:47:35',
          shellLayers: '6.5 层 (全硅溶胶强化壳体)',
          spectrometer: { c: '0.021%', cr: '22.35%', ni: '5.48%', mo: '3.12%', status: 'PASS' },
          mechanical: {
            tensile: '712 MPa',
            yieldStr: '510 MPa',
            elongation: '31.0%',
            hardness: '242 HB',
          },
          ndt: 'RT X光局部探伤 ASTM E446 2级 · 铁素体含量 48%',
          heatTreat: '1120℃ 固溶处理极速水淬',
          certNo: 'MTC-RY-20261220-091',
        },
        {
          heatNo: 'RY-2612-105B',
          partName: 'DN150 工业高温闸阀阀盖',
          alloy: 'ASTM A216 WCB (铸造碳钢)',
          pourTemp: '1625℃',
          pourTime: '2026-12-22 16:08:52',
          shellLayers: '5.5 层 (复合高强度耐火壳)',
          spectrometer: { c: '0.220%', cr: '0.18%', ni: '0.12%', mo: '0.06%', status: 'PASS' },
          mechanical: {
            tensile: '515 MPa',
            yieldStr: '305 MPa',
            elongation: '28.5%',
            hardness: '154 HB',
          },
          ndt: 'MT 磁粉探伤合格 · 三坐标 CMM 关键法兰面全检合格',
          heatTreat: '900℃ 正火保温 2.5h 空冷',
          certNo: 'MTC-RY-20261222-105',
        },
      ],
    },
    base: {
      eyebrow: '现代化制造基地',
      title: '立足龙泉安仁，面向全球的精铸新工厂',
      subtitle:
        '坐落于浙江省丽水市龙泉市安仁镇昌文工业区二期 1-9 号地块，以全新高标准厂区规划物理分区隔离，实现环保合规、恒温制壳与清洁熔炼协同运行。',
      imageAlt: '浙江瑞业阀门制造有限公司现代精铸检验与数控加工车间',
      metrics: [
        {
          value: '1,000万',
          label: '注册资本 (人民币)',
          detail: '2024 年全新投建现代化独立厂区，无老旧产线历史包袱',
        },
        {
          value: '4大分区',
          label: '物理隔离精密产线',
          detail: '恒温恒湿蜡壳区、高温熔炼区、后处理抛丸区与精密检测区独立运转',
        },
        {
          value: 'CT4 - CT6',
          label: '硅溶胶毛坯精度等级',
          detail: '大幅减少后道 CNC 切削余量，直接优化客户综合采购成本',
        },
        {
          value: '进出口资质',
          label: '货物与技术全球直达',
          detail: '支持美元/人民币结算、英文 3.1 质保包与海运防锈免熏蒸木箱交付',
        },
      ],
    },
    inquiry: {
      title: '上传图纸，获取 DFM 可制造性评估与报价',
      subtitle:
        '发来 STEP / IGS 三维数模或 2D 工程图纸，工艺团队将在 24 小时内反馈收缩率方案、模具周期与阶梯报价。',
      directTitle: '工商注册与基地直连',
      companyName: '浙江瑞业阀门制造有限公司',
      addressLabel: '制造基地地址',
      addressValue: '浙江省丽水市龙泉市安仁镇昌文工业区二期 1-9 号地块',
      creditCodeLabel: '统一社会信用代码',
      creditCodeValue: '91331181MAE2C8M95M',
      scopeLabel: '核准核心业务',
      scopeValue: '普通阀门和旋塞制造、黑色金属铸造、模具制造与销售、金属材料制造、货物与技术进出口',
      responsePromise: '工作日 24 小时内由工艺工程师一对一响应，支持签署保密协议 (NDA)。',
      form: {
        nameLabel: '您的姓名',
        namePlaceholder: '例如：张工 / 采购负责人',
        companyLabel: '企业名称',
        companyPlaceholder: '请输入贵司全称或项目名称',
        contactLabel: '联系电话或企业邮箱',
        contactPlaceholder: '手机号 / 微信号 / 邮箱',
        alloyLabel: '目标铸造材质',
        requirementLabel: '合作需求类型',
        requirements: ['图纸开模与打样', '批量精铸件代工', '阀门模具定制开发', '外贸出口成品配套'],
        drawingLabel: '上传图纸文件（可选，支持本地预览选择）',
        drawingHelper: '支持 .STEP / .STP / .IGS / .PDF / .DWG 格式',
        drawingButton: '选择图纸文件',
        notesLabel: '零件规格、预估年用量或检测要求',
        notesPlaceholder: '例如：DN50 球阀阀体，年需求 15,000 件，需 3.1 材质报告与水压测试',
        submit: '提交图纸评估',
        submitting: '正在生成评估单...',
        errorRequired: '请填写您的姓名与有效联系方式，以便工艺工程师回访。',
        successTitle: '评估需求已登记，工艺团队将尽快对接',
        successBody:
          '当前为瑞业阀门数字官网交互演示模式，您的模拟评估单号已生成，可直接用于正式部署后对接企业微信或 ERP 报价系统。',
        resetBtn: '重新填写评估单',
      },
    },
    footer: {
      tagline: '浙江瑞业阀门制造有限公司 · 硅溶胶熔模精密铸造与工业阀门核心部件制造商',
      rights: '© 2026 浙江瑞业阀门制造有限公司 版权所有',
      icpNote: '龙泉安仁昌文工业区二期 1-9 号地块',
    },
  },
  en: {
    nav: {
      brandCn: 'RUIYE VALVE',
      brandEn: 'PRECISION CASTING',
      links: [
        { href: '#process', label: 'Process' },
        { href: '#products', label: 'Castings' },
        { href: '#quality', label: 'Alloys & 3.1' },
        { href: '#base', label: 'Foundry' },
      ],
      cta: 'Submit RFQ',
    },
    hero: {
      eyebrow: 'LONGQUAN, ZHEJIANG · SILICA SOL INVESTMENT CASTING',
      headlineLine1: '1600°C Molten Steel.',
      headlineLine2: 'Micron-Grade Valve Cores.',
      subtext:
        'Zhejiang Ruiye Valve Manufacturing delivers silica-sol investment castings, in-house aluminum tooling, and CNC machining for global fluid control OEMs.',
      primaryCta: 'Submit RFQ',
      secondaryCta: 'Explore Process',
      imageAlt: 'Molten stainless steel pouring into glowing ceramic investment casting shells',
    },
    marqueeItems: [
      'ASTM A351 CF8M',
      'ASTM A216 WCB',
      'EN 10204 3.1 TRACEABILITY',
      'ISO 8062 CT4 - CT6',
      'SILICA SOL LOST-WAX',
      '1.4408 / 316L',
      '2205 DUPLEX STEEL',
      '6061 / 7075 IN-HOUSE MOLDS',
      '100% OES SPECTROMETER',
      '5-AXIS CNC FINISHING',
    ],
    process: {
      title: 'Six Precision Gates From 3D CAD to Pressure-Tested Steel',
      subtitle:
        'Every valve body follows a climate-controlled silica-sol sequence with pre-pour spectrometer verification and full Heat No. traceability.',
      gateLabel: 'Critical Quality Gate',
      stages: [
        {
          id: 'dfm',
          code: '01',
          title: 'DFM Engineering & Aluminum Tooling',
          shortTitle: 'DFM & Tooling',
          summary:
            'Engineers evaluate wall transitions and hot spots, apply 1.8% to 2.2% shrinkage compensation, and CNC-mill 6061/7075 aluminum wax dies in-house.',
          image: './images/process-wax-shell.jpg',
          imageAlt: 'Wax tree assembly beside ceramic shell mold and cast stainless valve body',
          params: [
            { label: 'Shrinkage Factor', value: '1.8% - 2.2%' },
            { label: 'Die Material', value: '6061 / 7075 Alloy' },
            { label: 'T0 Sample Lead', value: '15 - 25 Days' },
          ],
          qualityGate: 'Precision split between cast surfaces and 1-3mm CNC stock; soluble cores for complex ports.',
        },
        {
          id: 'wax',
          code: '02',
          title: 'Climate-Controlled Wax Injection & Assembly',
          shortTitle: 'Wax & Treeing',
          summary:
            'Medium-temp paste wax is injected at 55 to 60°C inside a 20 to 24°C room, dressed, welded onto gating trees, and degreased.',
          image: './images/process-wax-shell.jpg',
          imageAlt: 'Precision valve wax patterns mounted on casting tree',
          params: [
            { label: 'Wax Room Climate', value: '20 - 24°C' },
            { label: 'Paste Wax Temp', value: '55 - 60°C' },
            { label: 'Tracking Unit', value: 'Piece → Tree Cluster' },
          ],
          qualityGate: 'First zero-defect gate: 100% visual and gauge inspection before ceramic investing.',
        },
        {
          id: 'shell',
          code: '03',
          title: 'Multi-Coat Silica Sol Ceramic Investing',
          shortTitle: 'Silica Sol Shell',
          summary:
            'Zircon flour primary coats paired with coarse mullite backup layers build a 5.5 to 6.5 layer ceramic shell cured under strict humidity control.',
          image: './images/process-wax-shell.jpg',
          imageAlt: 'Layered silica sol ceramic shell structure next to precision casting',
          params: [
            { label: 'Shell Architecture', value: '5.5 - 6.5 Coats' },
            { label: 'Face Coat', value: 'Zircon Flour / Sand' },
            { label: 'Drying Climate', value: '22-25°C / 45-65% RH' },
          ],
          qualityGate: 'Daily viscosity cup monitoring eliminates surface nodules, inclusions, and shell delamination.',
        },
        {
          id: 'dewax',
          code: '04',
          title: 'Autoclave Dewaxing & 1100°C Shell Firing',
          shortTitle: 'Dewax & Firing',
          summary:
            '0.6 to 0.8 MPa saturated steam melts surface wax within 15 seconds without cracking shells, followed by 950 to 1150°C sintering.',
          image: './images/hero-pouring.jpg',
          imageAlt: 'Red-hot ceramic investment shells prepared for molten steel pouring',
          params: [
            { label: 'Steam Pressure', value: '0.6 - 0.8 MPa' },
            { label: 'Firing Furnace', value: '950 - 1150°C' },
            { label: 'Soak Duration', value: '1.0 - 2.0 Hours' },
          ],
          qualityGate: 'Complete burn-out of residual wax and moisture prevents gas porosity during metal fill.',
        },
        {
          id: 'pour',
          code: '05',
          title: 'Induction Melting, OES Check & Hot Pouring',
          shortTitle: 'Melt & Pour',
          summary:
            'Induction furnaces melt charge alloys to 1550 to 1650°C. Once OES chemistry hits 100% spec, molten steel pours within a 30 to 60 second window.',
          image: './images/hero-pouring.jpg',
          imageAlt: 'Molten stainless steel pouring into heated investment casting shells',
          params: [
            { label: 'Pouring Temp', value: '1550 - 1650°C' },
            { label: 'Hot Shell Window', value: '30 - 60 Seconds' },
            { label: 'Traceability ID', value: 'Unique Heat No.' },
          ],
          qualityGate: 'Co-poured mechanical test bars and OES printouts permanently bind to every Heat No.',
        },
        {
          id: 'cnc',
          code: '06',
          title: 'Solution Annealing, CNC & CMM Inspection',
          shortTitle: 'Heat Treat & QC',
          summary:
            '1080°C water-quenched solution annealing refines grain structure before ±0.015mm CNC finishing, CMM verification, PT testing, and hydrostatic checks.',
          image: './images/factory-metrology-lab.jpg',
          imageAlt: 'CMM probe inspecting precision stainless steel valve casting',
          params: [
            { label: 'As-Cast Tolerance', value: 'ISO 8062 CT4 - CT6' },
            { label: 'CNC Precision', value: '±0.015 mm' },
            { label: 'Certification', value: 'EN 10204 3.1 MTC' },
          ],
          qualityGate: 'Laser-etched part and heat codes packaged with VCI anti-corrosion export crating.',
        },
      ],
    },
    products: {
      eyebrow: 'PRODUCTION MATRIX',
      title: 'Engineered Castings for Demanding Fluid Systems',
      subtitle:
        'Serving petrochemical, water infrastructure, energy pipelines, and industrial valve OEMs from raw cast blanks to CNC-finished assemblies.',
      items: [
        {
          id: 'ball-valve',
          title: 'High-Pressure Ball & Gate Valve Bodies',
          description:
            'Complex internal flow passages cast to Ra 3.2 to 6.3 μm surface finish with dense microstructure built for zero-leak pressure ratings.',
          spec: 'DN15 - DN300 · Class 150 - 1500 · CF8M / WCB',
          image: './images/product-valve-body.jpg',
          imageAlt: 'CNC-machined 316L stainless steel ball valve body casting',
        },
        {
          id: 'plug-disc',
          title: 'Valve Plugs, Discs & Multi-Vane Impellers',
          description:
            'Water-soluble wax cores and precision straightening fixtures maintain thin-wall geometry for corrosive and high-velocity media.',
          spec: 'Min Wall 2.0 mm · Weight 0.05 - 80 kg',
          image: './images/product-impeller-plug.jpg',
          imageAlt: 'Investment cast stainless steel pump impeller, valve plug, and butterfly disc',
        },
        {
          id: 'mold-craft',
          title: 'In-House Precision Aluminum Tooling',
          description:
            'Dedicated mold division covering wax dies, soluble-core dies, hydraulic sizing fixtures, and CNC workholding with lifetime vault maintenance.',
          spec: '6061 / 7075 5-Axis CNC · 15-Day T0 Sampling',
          highlights: [
            '3D solidification & feeder gating optimization',
            'Indexed climate-controlled die library storage',
            'Zero re-tooling cost across repeat production runs',
          ],
        },
        {
          id: 'cmm-delivery',
          title: 'Export-Ready Machining & 3.1 Documentation',
          description:
            'Direct import/export license supporting passivation, electropolishing, CMM full-layout reports, hydrostatic testing, and VCI export crating.',
          spec: 'EN 10204 3.1 · FAI / PPAP Ready',
          image: './images/factory-metrology-lab.jpg',
          imageAlt: 'Modern metrology lab inspecting stainless steel valve casting',
        },
      ],
    },
    qualityLab: {
      title: 'Metallurgy Standards & Live 3.1 Heat Traceability',
      subtitle:
        'Inspect standard furnace alloys on the left, or query sample Heat Numbers on the right to preview full EN 10204 3.1 digital dossier lookups.',
      alloyTabTitle: 'Standard Furnace Alloys',
      heatTreatLabel: 'Heat Treatment',
      applicationLabel: 'Primary Applications',
      compositionLabel: 'Target Chemistry (wt%)',
      alloys: [
        {
          id: 'cf8m',
          code: 'ASTM A351 CF8M',
          standard: '316 / 1.4408 Austenitic Stainless',
          category: 'Corrosion Core',
          heatTreatment: '1050 - 1100°C Solution Anneal + Rapid Water Quench',
          application: 'Chemical ball valves, marine pipeline gates, sanitary fluid bodies',
          composition: [
            { element: 'C', range: '≤ 0.08%' },
            { element: 'Cr', range: '18.0 - 21.0%' },
            { element: 'Ni', range: '9.0 - 12.0%' },
            { element: 'Mo', range: '2.0 - 3.0%' },
          ],
        },
        {
          id: 'cf8',
          code: 'ASTM A351 CF8',
          standard: '304 / 1.4308 General Stainless',
          category: 'Versatile',
          heatTreatment: '1040 - 1080°C Solution Anneal + Water Quench',
          application: 'Industrial globe valves, plug valve bonnets, precision fittings',
          composition: [
            { element: 'C', range: '≤ 0.08%' },
            { element: 'Cr', range: '18.0 - 21.0%' },
            { element: 'Ni', range: '8.0 - 11.0%' },
            { element: 'Si', range: '≤ 2.00%' },
          ],
        },
        {
          id: 'wcb',
          code: 'ASTM A216 WCB',
          standard: 'Cast Carbon Steel',
          category: 'Pressure Class',
          heatTreatment: '880 - 920°C Normalizing or Annealing',
          application: 'High-pressure steam valves, oil & gas bodies, heavy flanges',
          composition: [
            { element: 'C', range: '≤ 0.30%' },
            { element: 'Mn', range: '≤ 1.00%' },
            { element: 'Si', range: '≤ 0.60%' },
            { element: 'P / S', range: '≤ 0.035%' },
          ],
        },
        {
          id: 'duplex',
          code: 'ASTM A890 4A (2205)',
          standard: 'Duplex Stainless Steel',
          category: 'Chloride Guard',
          heatTreatment: '1120°C Solution Anneal + Rapid Quench (45-55% Ferrite)',
          application: 'Desalination pumps, sour-service oilfield plugs and impellers',
          composition: [
            { element: 'C', range: '≤ 0.03%' },
            { element: 'Cr', range: '21.0 - 23.5%' },
            { element: 'Ni', range: '4.5 - 6.5%' },
            { element: 'Mo', range: '2.5 - 3.5%' },
          ],
        },
        {
          id: '174ph',
          code: '17-4PH (CB7Cu-1)',
          standard: 'Precipitation Hardening Stainless',
          category: 'High Strength',
          heatTreatment: 'Solution Anneal + H900 / H1025 Aging',
          application: 'High-torque valve stems, wear-resistant seats, actuator linkages',
          composition: [
            { element: 'C', range: '≤ 0.07%' },
            { element: 'Cr', range: '15.5 - 17.7%' },
            { element: 'Ni', range: '3.6 - 4.6%' },
            { element: 'Cu', range: '2.5 - 3.2%' },
          ],
        },
      ],
      traceTitle: 'EN 10204 3.1 Heat No. Verification Terminal',
      traceBadge: 'Sample Demo Data',
      traceHint: 'Select or enter a sample Heat No. to inspect OES chemistry, test-bar mechanics, and NDT status.',
      searchPlaceholder: 'Enter Heat No., e.g. RY-2612-084A',
      searchAction: 'Verify',
      sampleLabel: 'Quick Sample Heats',
      notFoundText: 'Sample Heat No. not found. Choose one of the demo heats above to preview the dossier.',
      fields: {
        partName: 'Component',
        alloy: 'Alloy Spec',
        pourTemp: 'Pour Temp',
        shellLayers: 'Shell System',
        spectroTitle: 'Pre-Pour OES Chemistry (wt%)',
        mechTitle: 'Co-Poured Test Bar Mechanics',
        tensile: 'Tensile Rm',
        yieldStr: 'Yield Rp0.2',
        elongation: 'Elongation A',
        hardness: 'Hardness',
        heatTreat: 'Heat Treatment',
        ndt: 'NDT & Pressure',
        certNo: 'Certificate ID',
      },
      heatRecords: [
        {
          heatNo: 'RY-2612-084A',
          partName: 'DN80 3-Piece High-Pressure Ball Valve Body',
          alloy: 'ASTM A351 CF8M (316)',
          pourTemp: '1605°C',
          pourTime: '2026-12-18 14:22:10',
          shellLayers: '6.5 Coats (Zircon Face + Mullite Backup)',
          spectrometer: { c: '0.048%', cr: '18.92%', ni: '10.14%', mo: '2.28%', status: 'PASS' },
          mechanical: {
            tensile: '548 MPa',
            yieldStr: '262 MPa',
            elongation: '46.5%',
            hardness: '168 HB',
          },
          ndt: '100% PT Penetrant Passed · 6.4 MPa Hydrostatic Zero-Leak',
          heatTreat: '1080°C Solution Anneal 2h + Water Quench',
          certNo: 'MTC-RY-20261218-084',
        },
        {
          heatNo: 'RY-2612-091C',
          partName: 'Class 600 Precision Tapered Valve Plug',
          alloy: 'ASTM A890 4A (2205 Duplex)',
          pourTemp: '1590°C',
          pourTime: '2026-12-20 09:47:35',
          shellLayers: '6.5 Coats (Full Silica Sol System)',
          spectrometer: { c: '0.021%', cr: '22.35%', ni: '5.48%', mo: '3.12%', status: 'PASS' },
          mechanical: {
            tensile: '712 MPa',
            yieldStr: '510 MPa',
            elongation: '31.0%',
            hardness: '242 HB',
          },
          ndt: 'RT X-Ray ASTM E446 Level 2 · 48% Ferrite Verified',
          heatTreat: '1120°C Solution Anneal + Rapid Quench',
          certNo: 'MTC-RY-20261220-091',
        },
        {
          heatNo: 'RY-2612-105B',
          partName: 'DN150 High-Temp Gate Valve Bonnet',
          alloy: 'ASTM A216 WCB (Carbon Steel)',
          pourTemp: '1625°C',
          pourTime: '2026-12-22 16:08:52',
          shellLayers: '5.5 Coats (Reinforced Refractory Shell)',
          spectrometer: { c: '0.220%', cr: '0.18%', ni: '0.12%', mo: '0.06%', status: 'PASS' },
          mechanical: {
            tensile: '515 MPa',
            yieldStr: '305 MPa',
            elongation: '28.5%',
            hardness: '154 HB',
          },
          ndt: 'MT Magnetic Particle Passed · CMM Flange Layout Passed',
          heatTreat: '900°C Normalized 2.5h Air Cool',
          certNo: 'MTC-RY-20261222-105',
        },
      ],
    },
    base: {
      eyebrow: 'MODERN FOUNDRY BASE',
      title: 'Purpose-Built in Longquan for Global Supply',
      subtitle:
        'Located at Plot 1-9, Phase II Changwen Industrial Park, Anren Town, Longquan, Zhejiang. Engineered from day one with four isolated manufacturing zones.',
      imageAlt: 'Zhejiang Ruiye modern precision casting metrology and CNC workshop',
      metrics: [
        {
          value: '¥10M',
          label: 'Registered Capital (RMB)',
          detail: 'Greenfield industrial plant established Oct 2024 with modern environmental compliance',
        },
        {
          value: '4 Zones',
          label: 'Physically Isolated Lines',
          detail: 'Dedicated climate-controlled wax/shell, induction melt, finishing, and metrology bays',
        },
        {
          value: 'CT4 - CT6',
          label: 'Near-Net Cast Accuracy',
          detail: 'Lower CNC stock removal directly reduces total landed cost per valve assembly',
        },
        {
          value: 'Direct Export',
          label: 'Licensed Global Trade',
          detail: 'Full export clearance, English 3.1 certificates, and VCI seaworthy crating',
        },
      ],
    },
    inquiry: {
      title: 'Upload Drawings for DFM Review & Quotation',
      subtitle:
        'Share STEP / IGS 3D models or 2D drawings. Our foundry engineers respond within 24 hours with gating advice, tooling lead time, and pricing.',
      directTitle: 'Registered Entity & Plant Location',
      companyName: 'Zhejiang Ruiye Valve Manufacturing Co., Ltd.',
      addressLabel: 'Plant Address',
      addressValue: 'Plot 1-9, Phase II, Changwen Industrial Park, Anren Town, Longquan, Lishui, Zhejiang, China',
      creditCodeLabel: 'Unified Social Credit Code',
      creditCodeValue: '91331181MAE2C8M95M',
      scopeLabel: 'Registered Scope',
      scopeValue: 'Valve & Plug Manufacturing, Ferrous Precision Casting, Mold Engineering, Metal Materials, Direct Import & Export',
      responsePromise: '1-on-1 engineering feedback within 24 business hours. Mutual NDA supported.',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g. Alex Chen / Lead Buyer',
        companyLabel: 'Company Name',
        companyPlaceholder: 'Your organization or project',
        contactLabel: 'Email or Phone',
        contactPlaceholder: 'Work email / Phone / WhatsApp',
        alloyLabel: 'Target Alloy',
        requirementLabel: 'Project Type',
        requirements: ['New Tooling & Sampling', 'Volume Casting OEM', 'Aluminum Mold Build', 'Export Finished Valves'],
        drawingLabel: 'Attach Drawing File (Optional)',
        drawingHelper: 'Accepts .STEP / .STP / .IGS / .PDF / .DWG',
        drawingButton: 'Select Drawing File',
        notesLabel: 'Part Specs, Annual Volume & NDT Requirements',
        notesPlaceholder: 'e.g. DN50 ball valve body, 15,000 pcs/year, EN 10204 3.1 + hydrostatic test',
        submit: 'Submit RFQ',
        submitting: 'Generating RFQ Ticket...',
        errorRequired: 'Please enter your name and a valid contact email or phone number.',
        successTitle: 'RFQ Logged for Engineering Review',
        successBody:
          'Interactive showcase mode: your simulated RFQ reference has been generated and can integrate directly with CRM or ERP quoting workflows.',
        resetBtn: 'Submit Another RFQ',
      },
    },
    footer: {
      tagline: 'Zhejiang Ruiye Valve Manufacturing Co., Ltd. · Precision Investment Casting & Fluid Control Core Components',
      rights: '© 2026 Zhejiang Ruiye Valve Manufacturing Co., Ltd. All rights reserved.',
      icpNote: 'Plot 1-9, Phase II, Changwen Industrial Park, Longquan, Zhejiang',
    },
  },
};
