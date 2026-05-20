// ═══════════════════════════════════════════════════════════
//  CLAIRFLAME STUDIO — Brand Guidelines v8
//  Y-cursor layout · All bugs fixed · Mockups integrated
// ═══════════════════════════════════════════════════════════

// ── COLORS ──────────────────────────────────────────────────
const NAV_BG  = [0, 41, 28];       // Charleston green
const C_BG    = [240, 231, 194];   // Starlight
const C_DARK  = [0, 41, 28];       // Charleston green
const C_CARD   = [104, 116, 81];   // Olive
const C_SUBTLE = [104, 116, 81];   // Olive
const C_YELLOW = [240, 231, 194];  // Starlight flash
const RED     = [149, 65, 48];     // Leather accent
const BLK     = [14,  14,  14];
const WHT     = [248, 248, 248];
const RULE_G  = [0,0,0,45];
const RULE_D  = [255,255,255,18];
const BLUE    = [59, 0, 20];       // Wine
const PINK    = [149, 65, 48];     // Leather
const TEAL    = [104, 116, 81];    // Olive
const CONF_COLS=[
  [231,20,34],[149,65,48],[104,116,81],
  [240,231,194],[59,0,20],[255,255,255]
];

// ── IMAGES ──────────────────────────────────────────────────
let imgLogo1,imgLogo2,imgLogo3,imgBanner,imgPoster;
let imgMk1,imgMk2,imgMk3,imgMk4,imgMk5;
let imgScene1,imgScene2,imgScene3,imgLockup;

// ── LAYOUT ──────────────────────────────────────────────────
let navW=240, PAD=58, isMobile=false;
let mouseEaseX=0, mouseEaseY=0;
// Font size ranges [min,max] — clamped by fz()
const FS={D:[44,76],T:[17,28],B:[13,15],S:[9,11]};
const GROUPS=[
  'Foundation','Foundation','Foundation','Foundation',
  'Visual System','Visual System','Visual System','Visual System',
  'Application','Application'
];

// ── LANGUAGE ────────────────────────────────────────────────
let lang='en';
const TX={en:{
  guideline:'BRAND GUIDELINES', sname:'CLAIRFLAME STUDIO',
  s0:'Introduction',s1:'Mission & Vision',s2:'Personality',
  s3:'Core Values',s4:'Logo',s5:'Color',s6:'Typography',s7:'Imagery',s8:'Voice',s9:'Contact',
  tagline:'Artful, kinetic sculpture for brands.',
  heroBody:'This guide defines the visual language, tone,\nand behaviors that shape Clairflame across\nevery touchpoint.',
  explore:'EXPLORE GUIDELINES  →',
  cat0:'FOUNDATION',cat0d:'Core values, mission,\nand brand story.',
  cat1:'VISUAL SYSTEM',cat1d:'Logo, color, typography\nand layout.',
  cat2:'APPLICATION',cat2d:'Examples, templates\nand best practices.',
  eye1:'01 — BRAND STORY',
  missionQ:'"To transform brand identity into an\nexperience that moves, reacts, and\nleaves a lasting impression."',
  mLabel:'MISSION',vLabel:'VISION',
  mText:'To transform brand identity into an experience that moves, reacts, and leaves a lasting impression.',
  vText:'A visual culture where branding exists beyond static surfaces — part of space, motion, and human interaction.',
  mantra:'MOTION · RHYTHM · TENSION · CRAFT · NARRATIVE · ENERGY',
  mantraQ:'"Artful, kinetic sculpture for brands."',
  pulseLbl:'BRAND PULSE',
  pulseHint:'Move the cursor across the bars to change the energy map.',
  pulseStats:[
    ['MOTION INDEX','86','Identity should feel alive before it explains itself.'],
    ['RECALL BEAT','04','Four seconds to create a visual memory.'],
    ['SYSTEM RANGE','09','Guidelines scale from icon to environment.'],
  ],
  processLbl:'EXPERIENCE PATH',
  processSteps:['Encounter','React','Remember','Return'],
  eye2:'01.02 — BRAND PERSONALITY',
  pTitle:'SHARP KINETIC IDENTITY',
  traits:[
    {n:'KINETIC',d:'Every mark breathes. Visual systems are living animations — always in motion, always reactive.'},
    {n:'SHARP',d:'Precise geometry, clean silhouettes, zero excess. The studio structures, never decorates.'},
    {n:'THEATRICAL',d:'Brand presence is performance. Identities built to command attention in space and time.'},
    {n:'PLAYFUL',d:'Wit and experimentation underpin every project. Bold choices with a knowing, irreverent edge.'},
  ],
  pills:['KINETIC','SHARP','THEATRICAL','EXPERIMENTAL','PLAYFUL','BOLD','RHYTHMIC','PERFORMATIVE'],
  personalityLead:'Clairflame behaves like a moving visual system: direct, energetic, and memorable without becoming decorative.',
  personalityModes:[
    ['SHARP','Precise silhouettes, high contrast, and clear hierarchy.'],
    ['KINETIC','Movement appears through rhythm, ribbons, scale shifts, and animated interaction.'],
    ['ALIVE','The mascot, icons, and layouts feel responsive, expressive, and full of character.'],
  ],
  eye3:'01.03 — CORE VALUES',
  vals:[
    {n:'MOTION',d:'Every identity is a living system. Graphics breathe, move, and evolve — never static.'},
    {n:'RHYTHM',d:'Visual elements follow an internal cadence — a pulse that gives the brand energy and timing.'},
    {n:'TENSION',d:'Controlled friction between form, color, and space creates the drama we design toward.'},
    {n:'CRAFT',d:'Every mark is intentional. Sharp forms, precise proportions, deliberate color choices.'},
    {n:'NARRATIVE',d:'Brands are stories told through shape and movement. Clairflame brings sculptural clarity.'},
    {n:'ENERGY',d:'Raw creative energy in every project — alive, theatrical, worth remembering.'},
  ],
  eye4:'02 — LOGO',l4title:'Logo Lockups',
  l4body:'Three approved mark configurations. Always reproduce from approved files — never redraw.',
  lLockups:[
    {t:'PRIMARY MARK',d:'Full mascot mark for hero, covers, and high-impact moments.'},
    {t:'SIMPLIFIED MARK',d:'Cleaner mark for small UI, signage, and places where detail must stay legible.'},
    {t:'CLEAR / REVERSE',d:'Use when the mark needs open space or reversed contrast on controlled backgrounds.'},
  ],
  clearLbl:'CLEAR SPACE RULE',
  clearTxt:'Maintain clear space equal to the height of "C" on all sides.\nDigital minimum: 120px wide  ·  Print minimum: 30mm.',
  doLbl:'✓  DO',dontLbl:"×  DON'T",
  dos:['Use on approved backgrounds','Maintain clear space on all sides','Scale proportionally — never distort','Reproduce from master art files'],
  donts:['Stretch, rotate, or skew the mark','Place on busy or low-contrast backgrounds','Redraw or recreate the mascot form','Add shadows, glows, or effects'],
  inContextLbl:'IN CONTEXT',
  eye5:'03 — COLOR', colorTitle:'Color System',
  colorIntro:'The palette grounds Clairflame in deep green, olive, warm starlight, and leather red. Flame Red remains the logo signal, while the extended range supports calmer editorial pages.',
  primaryLbl:'PRIMARY PALETTE',
  tintLbl:'APPROVED TINTS & SHADES',
  usageLbl:'COLOR USAGE RULES',
  palette:[
    ['Charleston Green','#00291C','Primary background, navigation, quiet structure'],
    ['Olive','#687451','Cards, section fields, secondary surfaces'],
    ['Starlight','#F0E7C2','Reading areas, breathing space, editorial panels'],
    ['Leather','#954130','Rules, captions, warm accents, secondary emphasis'],
  ],
  tints:[
    ['Flame Red','#E71422'],['Wine','#3B0014'],['Green 80','#335447'],
    ['Green 45','#7F958B'],['Olive 80','#87926D'],['Olive 45','#C3C9B8'],
    ['Cream 80','#F5EFD8'],['Leather 70','#B16A59'],['Ink','#0E0E0E'],
  ],
  colorRules:[
    'Use Charleston Green as the main structural field: navigation, dark sections, and quiet page depth.',
    'Use Starlight for long reading sections so the brand feels editorial instead of neon.',
    'Keep Flame Red mostly inside the mascot and high-priority signals, not as a full-page wash.',
    'Extend with Olive, Leather, and Wine for professional depth while preserving strong contrast.',
  ],
  eye6:'04 — TYPOGRAPHY',
  typoCaption:'Primary Display · Barlow Condensed Black · 900',
  typoBodyCaption:'Body Text — Barlow Light · 300',
  typeSystemLbl:'PRIMARY / SECONDARY TYPEFACES',
  typeSystem:[
    ['Display','Barlow Condensed Black','Large headlines, posters, chapter entrances'],
    ['Secondary','Barlow / Arial Bold','Card titles, navigation, UI labels'],
    ['Body','Arial / Helvetica Neue','Paragraphs, captions, explanations'],
    ['Backup','Impact / Arial Narrow / Courier New','Web-safe fallbacks when brand fonts are unavailable'],
  ],
  hierLbl:'TYPEFACE HIERARCHY',
  hierRows:[
    ['Display','Barlow Condensed Black','900','44–76px','Hero, posters, section headers'],
    ['Title','Barlow Condensed Bold','700','17–28px','Card titles, callouts, nav'],
    ['Body','Barlow Regular','400','13–15px','Paragraphs, UI labels, captions'],
    ['Mono','Space Mono','400','9–11px','Labels, hex codes, eyebrows'],
  ],
  fallbackLbl:'WEB-SAFE FALLBACKS',
  fallbackTxt:'Barlow Condensed → Arial Narrow / Impact\nBarlow Regular → Arial / Helvetica Neue\nSpace Mono → Courier New',
  eye7:'05 — IMAGERY',i6title:'Illustration\n& Imagery',
  i6body:'Clairflame visual direction emphasizes kinetic energy, bold forms, and theatrical staging.',
  artLbl:'ILLUSTRATION / ART DIRECTION',
  artTxt:'Flat-yet-energetic style. Bold outlines, saturated palettes, and movement baked into every element.',
  mascotLbl:'MASCOT — EXPRESSION STATES',
  mascotTxt:'Five approved expression states for different brand contexts. Reproduce from approved artwork only.',
  iconLbl:'ICONOGRAPHY',
  iconTxt:'Icons use the same sharp mascot logic: simple silhouettes, heavy contrast, and one clear action. Keep edges bold, avoid tiny internal detail, and use approved red/black/white colorways.',
  textureLbl:'TEXTURES / PATTERNS',
  textureTxt:'Confetti, ribbons, grain, and wave lines may be used as supporting motion texture. They should add rhythm without covering key typography or logo artwork.',
  dataLbl:'DATA VISUALIZATION',
  dataTxt:'Charts should feel kinetic but readable: thick bars, strong labels, red only for highlights, green or dark fields for context.',
  photoLbl:'PHOTOGRAPHY DIRECTION',
  photoTxt:'High-contrast, directional. Motion blur, strong shadows, dramatic angles. Avoid flat or pastel photography.',
  bannerLbl:'ENVIRONMENTAL GRAPHICS / BANNER',
  eye8:'06 — VOICE & TONE',
  voiceQ:'"Sharp but never cold.\nExperimental but never inaccessible."',
  tones:[
    {n:'SHARP',d:'Get to the point. No filler, no padding. Every sentence earns its place.'},
    {n:'KINETIC',d:'Active voice, strong verbs, dynamic rhythm. Writing should feel like it moves.'},
    {n:'THEATRICAL',d:"Don't be afraid of a dramatic beat. Clairflame commands attention."},
    {n:'PLAYFUL',d:"Wit is welcome. Personality shows — never at the cost of clarity."},
  ],
  soundLbl:'SOUND LIKE THIS',notLbl:'NOT LIKE THIS',
  dos2:['Artful, kinetic sculpture for brands.','Brands that move. Identities that last.',"We don't make logos. We build systems.",'Sharp forms. Controlled energy. Real presence.'],
  donts2:["We are a creative agency that helps brands.","Our passionate team delivers results.",'Innovative solutions for modern businesses.',"Leveraging storytelling to drive engagement."],
  grammarLbl:'GRAMMAR / STYLE PREFERENCES',
  grammarRules:['Use short sentences with active verbs.','Lead with the visual or emotional effect before the service category.','Use sentence case for body copy and uppercase for system labels.','Avoid buzzwords unless they describe a visible design behavior.'],
  eye9:'CONTACT',
  contactSub:"Start a conversation. Let's build\nsomething that moves.",
  addr:'123 Creative District, Brooklyn, NY 11201',
  email:'hello@clairflame.studio',
  phone:'+1 (718) 555-0192',
  social:'@clairflame_studio',
  copyright:'© 2026 Clairflame Studio. All rights reserved.',
},cn:{
  guideline:'品牌规范',sname:'CLAIRFLAME 工作室',
  s0:'介绍',s1:'使命与愿景',s2:'品牌个性',
  s3:'核心价值',s4:'标志规范',s5:'色彩系统',s6:'字体排印',s7:'视觉素材',s8:'语气声调',s9:'联系我们',
  tagline:'为品牌创造艺术动态雕塑。',
  heroBody:'本指南定义了视觉语言、语气和行为规范，\n塑造 Clairflame 在每个接触点的品牌体验。',
  explore:'探索品牌规范  →',
  cat0:'基础系统',cat0d:'核心价值、使命\n与品牌故事。',
  cat1:'视觉系统',cat1d:'标志、色彩、字体\n与版式设计。',
  cat2:'应用规范',cat2d:'示例、模板\n与最佳实践。',
  eye1:'01 — 品牌故事',
  missionQ:'"将品牌形象转化为\n一种能够移动、反应\n并留下深刻印象的体验。"',
  mLabel:'使命',vLabel:'愿景',
  mText:'将品牌形象转化为一种能够移动、反应并留下深刻印象的体验。',
  vText:'建立一种超越静态表面的视觉文化——成为空间、运动与人互动的一部分。',
  mantra:'运动 · 节奏 · 张力 · 工艺 · 叙事 · 能量',
  mantraQ:'"为品牌创造艺术动态雕塑。"',
  pulseLbl:'品牌动能',
  pulseHint:'移动鼠标经过节奏柱，观察能量图谱变化。',
  pulseStats:[
    ['运动指数','86','品牌需要先被感受到，再被解释。'],
    ['记忆节拍','04','用四秒制造一次视觉记忆点。'],
    ['系统范围','09','从图标到空间环境都保持一致。'],
  ],
  processLbl:'体验路径',
  processSteps:['遇见','反应','记住','回到品牌'],
  eye2:'01.02 — 品牌个性',
  pTitle:'锋利的动态身份',
  traits:[
    {n:'动感',d:'每一个标记都有呼吸。视觉系统是活的动画——始终运动，始终反应。'},
    {n:'锋利',d:'精确的几何形态，干净的轮廓，零多余。工作室构建结构，从不装饰。'},
    {n:'戏剧性',d:'品牌存在即表演。构建能在空间与时间中引人注目的身份标识。'},
    {n:'趣味性',d:'每个项目都蕴含机智与实验精神。大胆的选择，带着一丝不羁。'},
  ],
  pills:['动感','锋利','戏剧性','实验性','趣味性','大胆','节奏感','表演性'],
  personalityLead:'Clairflame 像一个会移动的视觉系统：直接、有能量、容易被记住，但不依赖无意义装饰。',
  personalityModes:[
    ['锋利','轮廓精确、对比强烈、信息层级清楚。'],
    ['动感','通过节奏、彩带、尺度变化和交互动画表现运动。'],
    ['鲜活','吉祥物、图标和版面都应有反应、有表情、有角色感。'],
  ],
  eye3:'01.03 — 核心价值',
  vals:[
    {n:'运动',d:'每一个品牌身份都是活的系统。图形呼吸、运动、进化——从不静止。'},
    {n:'节奏',d:'视觉元素遵循内在节拍——赋予品牌能量、时机与令人难忘的存在感。'},
    {n:'张力',d:'形态、色彩与空间之间的可控摩擦制造戏剧性，我们在秩序与混沌边缘设计。'},
    {n:'工艺',d:'每一个标记都是有意为之。锋利的形态、精确的比例、审慎的色彩选择。'},
    {n:'叙事',d:'品牌是通过形态与运动讲述的故事。Clairflame 带来雕塑般的清晰叙事。'},
    {n:'能量',d:'每个项目注入原始创意能量——让作品感觉鲜活、戏剧化、值得铭记。'},
  ],
  eye4:'02 — 标志规范',l4title:'标志锁定格式',
  l4body:'三种批准的标志配置。始终从原始文件复现——切勿重新绘制。',
  lLockups:[
    {t:'主标志',d:'完整吉祥物标志，用于封面、主视觉和高识别场景。'},
    {t:'简化标志',d:'用于小尺寸界面、导视和需要保持清晰度的位置。'},
    {t:'留白 / 反转版',d:'用于需要开放空间或在受控背景上形成反差的场景。'},
  ],
  clearLbl:'安全间距规则',
  clearTxt:'所有侧面保持等于字母"C"高度的安全间距。\n数字最小尺寸：宽120px  ·  印刷最小尺寸：宽30mm。',
  doLbl:'✓  正确用法',dontLbl:'×  禁止用法',
  dos:['用于批准的背景上','保持所有侧面安全间距','等比缩放，切勿变形','从原始文件复现标志'],
  donts:['拉伸、旋转或倾斜标志','放置在复杂低对比度背景','重新绘制或再创作吉祥物','添加阴影、发光或特效'],
  inContextLbl:'实际应用',
  eye5:'03 — 色彩系统', colorTitle:'色彩系统',
  colorIntro:'色彩系统以深绿、橄榄绿、暖星光色和皮革红建立更成熟的品牌底色。火焰红保留为标志与重点信号，扩展色用于更安静的编辑型页面。',
  primaryLbl:'主色板',
  tintLbl:'批准色阶与辅助色',
  usageLbl:'色彩使用规则',
  palette:[
    ['查尔斯顿绿','#00291C','主背景、导航、稳定结构'],
    ['橄榄绿','#687451','卡片、章节场域、次级表面'],
    ['星光色','#F0E7C2','阅读区域、留白、编辑面板'],
    ['皮革红','#954130','线条、注释、暖色强调'],
  ],
  tints:[
    ['火焰红','#E71422'],['酒红','#3B0014'],['深绿 80','#335447'],
    ['深绿 45','#7F958B'],['橄榄 80','#87926D'],['橄榄 45','#C3C9B8'],
    ['奶油 80','#F5EFD8'],['皮革 70','#B16A59'],['墨黑','#0E0E0E'],
  ],
  colorRules:[
    '查尔斯顿绿用于主结构：导航、深色章节和页面深度。',
    '星光色用于长文本阅读区，让品牌更像专业编辑系统，而不是荧光背景。',
    '火焰红主要留给吉祥物和高优先级信号，不大面积铺满页面。',
    '用橄榄绿、皮革红和酒红扩展层次，同时保持清晰对比。',
  ],
  eye6:'04 — 字体排印',
  typoCaption:'主显示字体 · Barlow Condensed Black · 900字重',
  typoBodyCaption:'正文字体 — Barlow Light · 300字重',
  typeSystemLbl:'主字体 / 副字体',
  typeSystem:[
    ['展示字体','Barlow Condensed Black','大标题、海报、章节入口'],
    ['副标题','Barlow / Arial Bold','卡片标题、导航、界面标签'],
    ['正文字体','Arial / Helvetica Neue','段落、说明、注释'],
    ['备用字体','Impact / Arial Narrow / Courier New','品牌字体不可用时的网页安全替代'],
  ],
  hierLbl:'字体层级规范',
  hierRows:[
    ['展示级','Barlow Condensed Black','900','44–76px','主标题、海报、章节标题'],
    ['标题级','Barlow Condensed Bold','700','17–28px','卡片标题、标注'],
    ['正文级','Barlow Regular','400','13–15px','段落、界面标签'],
    ['等宽级','Space Mono','400','9–11px','标签、代码、眉标'],
  ],
  fallbackLbl:'网页安全备用字体',
  fallbackTxt:'Barlow Condensed → 微软雅黑 / Arial Narrow\nBarlow Regular → 苹方 / Helvetica Neue\nSpace Mono → Courier New',
  eye7:'05 — 视觉素材',i6title:'插图与视觉素材',
  i6body:'Clairflame 视觉方向强调动态能量、大胆形态与戏剧性舞台感。',
  artLbl:'插图 / 美术指导',
  artTxt:'扁平而富有活力的风格，粗轮廓线，饱和调色板，运动感融入每一个元素。',
  mascotLbl:'吉祥物 — 表情状态',
  mascotTxt:'五种批准的表情状态，适用于不同品牌场景。始终从原始文件复现，切勿修改。',
  iconLbl:'图标规范',
  iconTxt:'图标延续吉祥物的锋利逻辑：轮廓简洁、对比强、动作明确。边缘要厚重，避免细碎内部细节，只使用批准的红、黑、白色系。',
  textureLbl:'纹理 / 图案',
  textureTxt:'彩带、颗粒、波形线和纸屑可作为动态纹理使用。它们应增加节奏，而不能遮挡关键文字或标志。',
  dataLbl:'数据可视化',
  dataTxt:'图表需要有动感但保持易读：粗柱、清晰标签，红色只用于强调，绿色或深色作为上下文背景。',
  photoLbl:'摄影方向',
  photoTxt:'高对比度、有方向性。运动模糊、强烈阴影、戏剧性角度。避免平淡或粉彩色调。',
  bannerLbl:'环境图形 / 横幅',
  eye8:'06 — 语气与声调',
  voiceQ:'"锋利但不冷漠。\n实验性但不晦涩。"',
  tones:[
    {n:'锋利',d:'直击要点。无冗余，无填充。每一句话都要赢得它的位置。'},
    {n:'动感',d:'主动语态，有力动词，动态节奏。文字应该感觉像在移动。'},
    {n:'戏剧性',d:'不要害怕戏剧性的节拍。Clairflame 的作品能够命令注意力。'},
    {n:'趣味性',d:'欢迎机智。个性展现——但绝不以牺牲清晰度为代价。'},
  ],
  soundLbl:'应该这样说',notLbl:'避免这样说',
  dos2:['为品牌创造艺术动态雕塑。','运动的品牌。持久的身份。','我们不制作标志，我们构建系统。','锋利的形态。可控的能量。真实的存在。'],
  donts2:['我们是一家帮助品牌的创意机构。','我们充满激情的团队交付成果。','为现代企业提供创新解决方案。','通过讲故事推动参与度。'],
  grammarLbl:'语法 / 风格偏好',
  grammarRules:['使用短句和主动动词。','先描述视觉或情绪效果，再说明服务类别。','正文使用自然句式，系统标签可使用大写或短标签。','避免空泛流行词，除非它描述了可见的设计行为。'],
  eye9:'联系我们',
  contactSub:'开始对话。\n让我们共同打造会移动的东西。',
  addr:'美国纽约布鲁克林创意区123号，邮编11201',
  email:'hello@clairflame.studio',
  phone:'+1 (718) 555-0192',
  social:'@clairflame_studio',
  copyright:'© 2026 Clairflame Studio. 保留所有权利。',
}};
function T(k){return TX[lang][k]||TX.en[k]||k;}

// ── SCROLL ──────────────────────────────────────────────────
let scrollY=0,targetScroll=0;
const EASE=0.15;

// ── SECTIONS ────────────────────────────────────────────────
let sections=[],totalH=0,activeSec=0;

// ── NAV ─────────────────────────────────────────────────────
let hoveredNav=-1,lhEN=false,lhCN=false;
const NAV_LH=38,NAV_LS=198;

// ── CONFETTI ────────────────────────────────────────────────
let ambConf=[],burstConf=[];
const AMB_N=24;

// ── CURSOR ──────────────────────────────────────────────────
let trail=[];

// ── CHAT — all state global to avoid ReferenceError ─────────
let chatOpen=false,chatActiveQ=-1;
let cardFlash={};  // "key_i" -> frames remaining for yellow flash
let chatHoverBtn=false,chatHoverClose=false,chatHoverQ=-1;

const CHAT_QA={
en:[
  {q:'What services do you offer?',a:'Brand identity, logo systems, motion branding, visual guidelines, and creative direction for startups and studios.'},
  {q:'How do I start a project?',a:'Email hello@clairflame.studio with your brief, timeline, and budget. We\'ll reply within 2 business days.'},
  {q:'What is your pricing?',a:'Brand identity packages from $4,800. Full guideline systems from $12,000. Custom quotes available.'},
  {q:'How long does a project take?',a:'Logo + identity system: 4–6 weeks. Full brand guidelines: 8–12 weeks. Rush timelines on request.'},
  {q:'Can I see your portfolio?',a:'Visit clairflame.studio/portfolio or follow @clairflame_studio on Instagram for our latest work.'},
],
cn:[
  {q:'你们提供哪些服务？',a:'品牌形象设计、标志系统、动态品牌、视觉规范以及针对初创公司的创意指导服务。'},
  {q:'如何开始一个项目？',a:'发送邮件至 hello@clairflame.studio，简述品牌、时间节点和预算，2个工作日内回复。'},
  {q:'费用是多少？',a:'品牌形象套餐起价 $4,800，完整品牌规范系统起价 $12,000。欢迎单独咨询报价。'},
  {q:'项目需要多长时间？',a:'标志+形象系统4–6周，完整品牌规范8–12周。如需加急可单独安排。'},
  {q:'可以看你们的作品案例吗？',a:'访问 clairflame.studio/portfolio，或在 Instagram 关注 @clairflame_studio 查看最新作品。'},
]};

// ════════════════════════════════════════════════════════════
//  PRELOAD
// ════════════════════════════════════════════════════════════
function preload(){
  imgLogo1=loadImage('logo1.png');
  imgLogo2=loadImage('logo2.png');
  imgLogo3=loadImage('logo3.png');
  imgBanner=loadImage('banner.jpg');
  imgPoster=loadImage('poster.jpg');
  imgMk1=loadImage('mockup1.jpg');   // business cards
  imgMk2=loadImage('mockup2.jpg');   // billboard
  imgMk3=loadImage('mockup3.png');   // app icon phone
  imgMk4=loadImage('mockup4.jpg');   // signage
  imgMk5=loadImage('mockup5.png');   // poster wall
  imgScene1=loadImage('scene-portfolio-entry.png');
  imgScene2=loadImage('scene-contact-icon.png');
  imgScene3=loadImage('scene-payment-icon.png');
  imgLockup=loadImage('lockup-system.png');
}

// ════════════════════════════════════════════════════════════
//  SETUP
// ════════════════════════════════════════════════════════════
function setup(){
  createCanvas(windowWidth,windowHeight);
  textFont('Arial');
  computeLayout();
  buildSections();
  for(let i=0;i<AMB_N;i++) ambConf.push(makeAmb(true));
}

function computeLayout(){
  isMobile=width<640;
  navW=isMobile?0:240;
  PAD=isMobile?20:58;
}

function buildSections(){
  let m=isMobile;
  // heights are generously large — Y cursor prevents overlap within sections
  sections=[
    {key:'s0',h:m?920:820, dark:true, fn:drawHero},
    {key:'s1',h:m?700:600,dark:false,fn:drawMission},
    {key:'s2',h:m?1180:960,dark:false,fn:drawPersonality},
    {key:'s3',h:m?700:620, dark:false,fn:drawValues},
    {key:'s4',h:m?2500:2500,dark:true,fn:drawLogo},
    {key:'s5',h:m?980:820, dark:false,fn:drawColor},
    {key:'s6',h:m?1120:980, dark:false,fn:drawTypo},
    {key:'s7',h:m?4400:4400,dark:true, fn:drawImagery},
    {key:'s8',h:m?1120:980, dark:false,fn:drawVoice},
    {key:'s9',h:m?340:300, dark:true, fn:drawContact},
  ];
  let y=0;
  sections.forEach(s=>{s.y=y;y+=s.h;});
  totalH=y;
}

// ── font size helper ─────────────────────────────────────────
function fz(pair){
  let t=constrain(map(width-navW,340,1400,0,1),0,1);
  return lerp(pair[0],pair[1],t);
}

function easeOutCubic(t){return 1-pow(1-t,3);}

// ── measure wrapped text height (Y cursor key helper) ────────
// Returns estimated pixel height of text(str, x, y, maxW)
function tH(str,maxW,sz,lineSpacing){
  if(!str||maxW<=0) return 0;
  let s=sz||fz(FS.B), ls=lineSpacing||1.38;
  return wrapLines(str,maxW,s).length*s*ls;
}

function wrapLines(str,maxW,sz){
  if(!str) return [''];
  textSize(sz||fz(FS.B));
  let out=[];
  str.split('\n').forEach(seg=>{
    if(seg===''){out.push('');return;}
    let words=/[\u4e00-\u9fff]/.test(seg)?seg.split(''):seg.split(/(\s+)/);
    let line='';
    words.forEach(part=>{
      let next=line+part;
      if(line&&textWidth(next)>maxW){
        out.push(line.trimEnd());
        line=part.trimStart();
      }else{
        line=next;
      }
    });
    if(line) out.push(line.trimEnd());
  });
  return out.length?out:[''];
}

function drawWrapped(str,x,y,maxW,dark,sz,style,ls,alpha){
  let s=sz||fz(FS.B), leading=s*(ls||1.38);
  fill(...fg(dark),alpha===undefined?(dark?175:215):alpha);
  textSize(s);textStyle(style||NORMAL);textAlign(LEFT,TOP);
  wrapLines(str,maxW,s).forEach((line,i)=>text(line,x,y+i*leading));
  return y+tH(str,maxW,s,ls||1.38);
}

// ── fit text to exact width ──────────────────────────────────
function fitText(str,targetW,maxSz){
  textStyle(BOLD);
  let s=12;
  let lim=maxSz||300;
  while(s<lim){
    textSize(s);
    if(textWidth(str)>=targetW) break;
    s+=2;
  }
  return max(10,s-2);
}

// ════════════════════════════════════════════════════════════
//  DRAW — fixed layer order so confetti is always visible
// ════════════════════════════════════════════════════════════
function draw(){
  scrollY=lerp(scrollY,targetScroll,EASE);
  mouseEaseX=lerp(mouseEaseX,mouseX,0.18);
  mouseEaseY=lerp(mouseEaseY,mouseY,0.18);
  background(...C_DARK);
  let cw=width-navW;

  // Reset hit zones before section drawing so clickable cards remain live.
  if(!window._hitZones) window._hitZones=[];
  else window._hitZones.length=0;

  // LAYER 1: section backgrounds + content
  push();
  translate(navW,-scrollY);
  sections.forEach((s,i)=>{
    fill(...(s.dark?C_DARK:C_BG));noStroke();rect(0,s.y,cw,s.h);
    let inView=s.y+s.h>scrollY-80&&s.y<scrollY+height+80;
    if(inView){
      let gy=max(s.y,scrollY-80), gh=min(s.y+s.h,scrollY+height+80)-gy;
      drawGrain(0,gy,cw,gh,s.dark);
      window._drawOffY=s.y;
      let reveal=easeOutCubic(constrain((scrollY+height-s.y)/(height*0.78),0,1));
      push();translate(0,s.y+lerp(18,0,reveal));s.fn(cw,s.h,s.dark);pop();
    }
    // Softer separator between sections
    stroke(180,180,180,12);strokeWeight(1);
    line(0,s.y+s.h,cw,s.y+s.h);noStroke();
  });
  pop();

  // LAYER 2: ambient confetti — AFTER sections so it's visible
  drawAmbConfetti();

  // LAYER 3: nav (on top of confetti)
  if(!isMobile){updateNavHover();drawNav();}
  else drawMobileHeader();

  // LAYER 4: polish overlays + burst confetti
  drawGlobalOverlay();
  drawBurstConfetti();

  // LAYER 5: chat widget
  drawChat();

  // LAYER 6: cursor
  if(!isMobile)drawCursor();

  // active section tracker
  for(let i=sections.length-1;i>=0;i--){
    if(sections[i].y<=scrollY+height*0.4){activeSec=i;break;}
  }
}

// ════════════════════════════════════════════════════════════
//  SHARED DRAW HELPERS
// ════════════════════════════════════════════════════════════
function fg(d){return d?WHT:BLK;}
function ey(txt,x,y){fill(...RED);textSize(fz(FS.S));textStyle(NORMAL);textAlign(LEFT,TOP);text(txt,x,y);}
function lbl(txt,x,y,d){fill(d?color(255,255,255,80):color(14,14,14,100));textSize(fz(FS.S));textStyle(NORMAL);textAlign(LEFT,TOP);text(txt.toUpperCase(),x,y);}
function hr(y,cw,d){let rc=d?RULE_D:RULE_G;stroke(rc[0],rc[1],rc[2],rc[3]||255);strokeWeight(1);line(PAD,y,cw-PAD,y);noStroke();}
function card(x,y,w,h,col){fill(...(col||C_CARD));noStroke();rect(x,y,w,h,3);}

function drawGrain(x,y,w,h,dark){
  let step=isMobile?42:34;
  noStroke();
  for(let gx=x+6;gx<x+w;gx+=step){
    for(let gy=y+8;gy<y+h;gy+=step){
      let n=noise(gx*0.011,gy*0.011);
      if(n>0.74){
        let a=dark?7:6;
        fill(dark?255:0,a);
        rect(gx,gy,1,1);
      }
    }
  }
}

function retroButton(x,y,w,h,label,hover,accent){
  fill(hover?color(...C_YELLOW):color(...(accent||C_CARD)));
  stroke(...BLK);strokeWeight(2);rect(x,y,w,h,3);
  fill(...BLK,70);noStroke();rect(x+4,y+h,w, h>34?4:3,2);
  fill(...BLK);textSize(fz(FS.S));textStyle(BOLD);textAlign(CENTER,CENTER);
  text(label,x+w/2,y+h/2+1);
}

function coverImage(img,x,y,w,h){
  if(!img) return;
  let ir=img.width/img.height, br=w/h;
  let sx=0,sy=0,sw=img.width,sh=img.height;
  if(ir>br){sw=img.height*br;sx=(img.width-sw)/2;}
  else{sh=img.width/br;sy=(img.height-sh)/2;}
  image(img,sx,sy,sw,sh,x,y,w,h);
}

function containImage(img,x,y,w,h){
  if(!img) return;
  let ir=img.width/img.height, br=w/h;
  let dw=w,dh=h;
  if(ir>br) dh=w/ir;
  else dw=h*ir;
  image(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
}

function drawLogoMark(img,x,y,w,h){
  if(!img) return;
  let sc=min(w/img.width,h/img.height);
  imageMode(CENTER);tint(255);
  image(img,x+w/2,y+h/2,img.width*sc,img.height*sc);
  imageMode(CORNER);noTint();
}

function drawAssetStackItem(img,label,x,y,maxW,dark,opts){
  if(!img) return 0;
  let o=opts||{};
  let w=min(maxW,o.maxW||maxW);
  let ir=img.width/img.height;
  let h=w/ir;
  if(o.maxH&&h>o.maxH){h=o.maxH;w=h*ir;}
  let bx=x+(maxW-w)/2;
  lbl(label,x,y,dark);
  y+=18;
  fill(255,255,255,dark?5:10);noStroke();rect(bx-10,y-10,w+20,h+20,2);
  stroke(...RED,52);strokeWeight(1);noFill();rect(bx-10,y-10,w+20,h+20,2);noStroke();
  containImage(img,bx,y,w,h);
  return h+54;
}

function drawLockupGuide(x,y,w){
  if(!imgLockup) return 0;
  let maxH=isMobile?520:720;
  let ir=imgLockup.width/imgLockup.height;
  let iw=w, ih=iw/ir;
  if(ih>maxH){ih=maxH;iw=ih*ir;}
  let ix=x+(w-iw)/2;
  fill(...C_BG);noStroke();rect(ix-10,y-10,iw+20,ih+20,2);
  containImage(imgLockup,ix,y,iw,ih);
  return ih+34;
}

function downloadAsset(file){
  let a=document.createElement('a');
  a.href=file;
  a.download=file;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function drawGlobalOverlay(){
  let cw=width-navW;
  let p=constrain(targetScroll/max(1,totalH-height),0,1);
  noFill();
  for(let i=0;i<7;i++){
    stroke(0,0,0,8-i);strokeWeight(24+i*18);
    rect(navW-4+i*2,-6,width-navW+8-i*4,height+12,0);
  }
  noStroke();
  if(!isMobile){
    fill(...RED);rect(navW,height-3,cw*p,3);
    fill(255,255,255,38);rect(navW+cw*p,height-8,1,8);
    drawSectionLocator(cw,p);
  }else{
    fill(...RED);rect(0,54,width*p,2);
    drawSectionLocator(cw,p);
  }
}

function drawSectionLocator(cw,p){
  let n=activeSec+1, total=sections.length;
  let title=T('s'+activeSec).toUpperCase();
  let group=groupLabel(activeSec);
  let x=isMobile?104:navW+22, y=isMobile?8:16;
  let w=isMobile?max(190,width-118):min(420,cw-44);
  let h=isMobile?36:40;
  fill(8,18,5,isMobile?210:180);noStroke();rect(x,y,w,h,2);
  stroke(255,255,255,18);strokeWeight(1);noFill();rect(x,y,w,h,2);noStroke();
  fill(...RED);rect(x,y,3,h,1);
  fill(...RED);textSize(isMobile?9:10);textStyle(BOLD);textAlign(LEFT,TOP);
  text(nf(n,2)+' / '+nf(total,2),x+12,y+7);
  fill(...WHT);textSize(isMobile?12:13);textStyle(BOLD);
  text(title,x+72,y+6,w-146,14);
  fill(255,255,255,82);textSize(isMobile?8:9);textStyle(NORMAL);
  text(group.toUpperCase(),x+72,y+22,w-146,10);
  let railX=x+w-70, railY=y+h/2;
  fill(255,255,255,30);rect(railX,railY,50,2,1);
  fill(...RED);rect(railX,railY,50*p,2,1);
}

function groupLabel(idx){
  if(lang==='cn'){
    if(idx<4) return '基础系统';
    if(idx<8) return '视觉系统';
    return '应用规范';
  }
  return GROUPS[idx]||'Guidelines';
}

function drawSectionAnchor(idx,cw,dark){
  if(isMobile) return;
  let tag=T('s'+idx).toUpperCase();
  let num=nf(idx+1,2);
  let x=cw-PAD-152, y=54;
  fill(...(dark?WHT:BLK),dark?46:34);noStroke();rect(x,y,152,34,2);
  fill(...RED,190);textSize(9);textStyle(BOLD);textAlign(LEFT,TOP);
  text(num,x+12,y+7);
  fill(...(dark?WHT:BLK),dark?125:110);textSize(9);textStyle(BOLD);
  text(tag,x+42,y+7,96,12);
  stroke(...RED,95);strokeWeight(1);line(x+12,y+26,x+140,y+26);noStroke();
}

// ── register a clickable hit zone (screen coords) ───────────
function regHit(key,lx,ly,lw,lh){
  // ly is section-local Y; convert to screen Y
  // called inside translate(navW,-scrollY) translate(0,s.y) context
  // We need absolute screen coords. Use a global offset tracker.
  if(!window._hitZones) window._hitZones=[];
  // _drawOffsetY is set before each section draw
  let sy=(window._drawOffY||0)-scrollY;
  window._hitZones.push({key,x:navW+lx,y:sy+ly,w:lw,h:lh});
}

// ── draw text and return next Y (Y cursor advance) ───────────
function drawText(str,x,y,maxW,dark,sz,style,ls){
  return drawWrapped(str,x,y,maxW,dark,sz,style,ls);
}

// ════════════════════════════════════════════════════════════
//  SECTION: HERO
// ════════════════════════════════════════════════════════════
function drawHero(cw,ch,dark){
  stroke(255,255,255,5);strokeWeight(1);
  for(let x=0;x<cw;x+=60)line(x,0,x,ch);
  for(let y=0;y<ch;y+=60)line(0,y,cw,y);
  noStroke();

  if(!isMobile&&imgBanner){
    let px=cw*0.56, py=0, pw=cw*0.44, ph=ch;
    tint(255,120);coverImage(imgBanner,px,py,pw,ph);noTint();
    fill(...C_DARK,145);rect(px,py,pw,ph);
    for(let i=0;i<6;i++){
      fill(255,255,255,8);rect(px+34+i*46,0,1,ph);
    }
  }

  // mascot + rings (right side)
  let parX=map(mouseEaseX-navW,0,max(1,cw),-18,18,true);
  let parY=map(mouseEaseY,0,max(1,height),-12,12,true);
  let mx=(isMobile?cw*0.5:cw*0.72)+parX, my=ch*(isMobile?0.22:0.44)+parY;
  let ms=isMobile?min(cw*0.46,150):min(cw*0.25,225);
  let t=frameCount*0.008;
  for(let i=1;i<=3;i++){
    let prog=((t+i*(TWO_PI/3))%TWO_PI)/TWO_PI;
    stroke(...RED,lerp(170,0,prog));strokeWeight(2);noFill();
    circle(mx,my,lerp(ms*0.9,ms*2.2,prog)*2);
  }
  noStroke();
  if(imgLogo3){imageMode(CENTER);tint(255);image(imgLogo3,mx,my,ms*1.05,ms*1.05);imageMode(CORNER);}

  // ── text block (Y cursor) ──
  let colW=isMobile?cw-PAD*2:(cw-PAD*2)*0.54;
  let cy=isMobile?ch*0.52:76;

  // eyebrow
  ey('BRAND GUIDELINES — 2026 EDITION',PAD,cy);
  cy+=fz(FS.S)*1.4+14;

  // CLAIR (scaled to column width)
  textStyle(BOLD);
  let sz1=isMobile?min(fitText('FLAME',colW*0.58),62):min(fitText('FLAME',colW*0.92),140);
  fill(...WHT);textSize(sz1);textAlign(LEFT,TOP);
  text('CLAIR',PAD,cy);

  // FLAME — same size, starts where CLAIR ends but on new line
  cy+=sz1*0.9;
  fill(...RED);text('FLAME',PAD,cy);

  // STUDIO — slightly smaller
  cy+=sz1*0.9;
  let sz2=min(fitText('STUDIO',colW*0.76),sz1*0.9);
  fill(...WHT);textSize(sz2);text('STUDIO',PAD,cy);
  cy+=sz2*0.9;

  // red rule
  fill(...RED);noStroke();rect(PAD,cy+8,44,3);
  cy+=20;

  // tagline
  drawWrapped(T('tagline'),PAD,cy,colW,true,fz(FS.B),ITALIC,1.35,180);
  cy+=tH(T('tagline'),colW,fz(FS.B))+12;

  // body
  drawWrapped(T('heroBody'),PAD,cy,colW,true,fz(FS.B),NORMAL,1.38,130);
  cy+=tH(T('heroBody'),colW,fz(FS.B))+28;

  // CTA button
  let ctaHover=mouseX>navW+PAD&&mouseX<navW+PAD+218&&mouseY>cy-scrollY&&mouseY<cy-scrollY+42;
  retroButton(PAD,cy,218,42,T('explore'),ctaHover,C_CARD);
  regHit('hero_cta',PAD,cy,218,42);
  cy+=58;

  // bottom category cards (desktop only, if space allows)
  if(!isMobile&&cy<ch-140){
    let cardW=(cw-PAD*2-8)/3;
    let cardY=ch-130;
    for(let i=0;i<3;i++){
      let cx=PAD+i*(cardW+4);
      stroke(...RED,50);strokeWeight(1);noFill();rect(cx,cardY,cardW,86,0);noStroke();
      fill(...RED);textSize(9);textStyle(BOLD);textAlign(LEFT,TOP);text(T('cat'+i),cx+14,cardY+14);
      stroke(...RED,25);strokeWeight(1);line(cx+14,cardY+28,cx+cardW-14,cardY+28);noStroke();
      drawWrapped(T('cat'+i+'d'),cx+14,cardY+36,cardW-24,true,fz(FS.S),NORMAL,1.35,105);
    }
  }
}

// ════════════════════════════════════════════════════════════
//  SECTION: MISSION
// ════════════════════════════════════════════════════════════
function drawMission(cw,ch,dark){
  // watermark
  fill(...BLK,5);textSize(isMobile?140:210);textStyle(BOLD);textAlign(RIGHT,TOP);text('01',cw-PAD*0.2,-18);

  let cy=58;
  ey(T('eye1'),PAD,cy); cy+=20;
  cy+=10;

  // big quote
  let qSz=isMobile?fz([19,27]):fz([22,38]);
  fill(...BLK);textSize(qSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('missionQ'),PAD,cy,cw-PAD*2);
  cy+=tH(T('missionQ'),cw-PAD*2,qSz,1.3)+28;

  hr(cy,cw,dark); cy+=24;

  // M + V columns — clickable subtle boxes
  let hw=isMobile?cw-PAD*2:(cw-PAD*2-4)/2;
  let colMY=cy;
  let mH=tH(T('mText'),hw-28,fz(FS.B))+60;
  let vH=tH(T('vText'),hw-28,fz(FS.B))+60;
  let mvH=max(mH,vH);

  // Mission box
  if(cardFlash['mv_m']>0) cardFlash['mv_m']--;
  let mFlash=cardFlash['mv_m']>0;
  fill(mFlash?color(...C_YELLOW):color(0,0,0,18));noStroke();rect(PAD,cy,hw,mvH,4);
  fill(...RED);noStroke();rect(PAD,cy,3,mvH,2,0,0,2);
  lbl(T('mLabel'),PAD+14,cy+12,dark);
  drawWrapped(T('mText'),PAD+14,cy+30,hw-28,false,fz(FS.B),NORMAL,1.45,mFlash?255:215);
  if(!window._cardRects) window._cardRects={};
  regHit('mv_m',PAD,cy,hw,mvH);

  if(!isMobile){
    // Vision box
    if(cardFlash['mv_v']>0) cardFlash['mv_v']--;
    let vFlash=cardFlash['mv_v']>0;
    fill(vFlash?color(...C_YELLOW):color(0,0,0,18));noStroke();rect(PAD+hw+4,cy,hw,mvH,4);
    fill(...RED);noStroke();rect(PAD+hw+4,cy,3,mvH,2,0,0,2);
    lbl(T('vLabel'),PAD+hw+18,cy+12,dark);
    drawWrapped(T('vText'),PAD+hw+18,cy+30,hw-28,false,fz(FS.B),NORMAL,1.45,vFlash?255:215);
    cy+=mvH+32;
  } else {
    cy+=mvH+20;
    if(cardFlash['mv_v']>0) cardFlash['mv_v']--;
    let vFlash=cardFlash['mv_v']>0;
    fill(vFlash?color(...C_YELLOW):color(0,0,0,18));noStroke();rect(PAD,cy,hw,mvH,4);
    fill(...RED);noStroke();rect(PAD,cy,3,mvH,2,0,0,2);
    lbl(T('vLabel'),PAD+14,cy+12,dark);
    drawWrapped(T('vText'),PAD+14,cy+30,hw-28,false,fz(FS.B),NORMAL,1.45,vFlash?255:215);
    cy+=mvH+28;
  }

  hr(cy,cw,dark); cy+=18;
  fill(...BLK,9);noStroke();rect(PAD,cy,cw-PAD*2,106,0);
  drawWrapped(T('mantra'),PAD+22,cy+28,cw-PAD*2-44,false,fz([10,13]),BOLD,1.35,190);
  drawWrapped(T('mantraQ'),PAD+22,cy+70,cw-PAD*2-44,false,fz(FS.B),ITALIC,1.35,90);
}

// ════════════════════════════════════════════════════════════
//  SECTION: PERSONALITY
// ════════════════════════════════════════════════════════════
function drawPersonality(cw,ch,dark){

  let cy=58;
  ey(T('eye2'),PAD,cy); cy+=20;
  cy+=10;

  let colW=isMobile?cw-PAD*2:(cw-PAD*2)*0.58;
  let titleSz=min(fitText(T('pTitle').toUpperCase(),colW*0.9,92),isMobile?54:86);
  fill(...BLK);textSize(titleSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('pTitle').toUpperCase(),PAD,cy,colW);
  cy+=titleSz*(isMobile?1.8:1.05)+10;
  cy=drawWrapped(T('personalityLead'),PAD,cy,colW,false,fz(FS.B),NORMAL,1.45,210)+26;

  hr(cy,cw,dark); cy+=24;

  let modes=T('personalityModes');
  let mCols=isMobile?1:3, mGap=8, mW=(cw-PAD*2-(mCols-1)*mGap)/mCols;
  let mH=max(118,max(...modes.map(m=>tH(m[1],mW-28,fz(FS.B),1.38)))+62);
  modes.forEach((m,i)=>{
    let x=PAD+(i%mCols)*(mW+mGap), y=cy+floor(i/mCols)*(mH+mGap);
    fill(...C_SUBTLE);noStroke();rect(x,y,mW,mH,3);
    fill(i===1?color(...RED):color(...BLK));textSize(fz([18,26]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(m[0],x+14,y+14,mW-28,28);
    drawWrapped(m[1],x+14,y+52,mW-28,false,fz(FS.B),NORMAL,1.38,190);
  });
  cy+=ceil(modes.length/mCols)*(mH+mGap)+24;

  hr(cy,cw,dark); cy+=20;

  // trait cards — use real measured heights
  let tr=T('traits');
  let cols=isMobile?1:2, tw=(cw-PAD*2-4)/cols;
  let bodySz=fz(FS.B);
  let cardH=max(178, max(...tr.map(t=>tH(t.d,tw-32,bodySz,1.45)))+92);

  tr.forEach((t,i)=>{
    let col=i%cols, row=floor(i/cols);
    let cx=PAD+col*(tw+4), cardY=cy+row*(cardH+6);
    let fkey='trait_'+i;
    if(cardFlash[fkey]>0) cardFlash[fkey]--;
    let isFlash=cardFlash[fkey]>0;
    let bgCol=isFlash?C_YELLOW:C_SUBTLE;
    card(cx,cardY,tw,cardH,bgCol);
    fill(...(isFlash?BLK:RED));noStroke();rect(cx,cardY,tw,4);
    fill(...BLK);textSize(fz([15,20]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(t.n,cx+16,cardY+18);
    drawWrapped(t.d,cx+16,cardY+18+fz([15,20])*1.4+6,tw-32,false,bodySz,NORMAL,1.45,isFlash?255:210);
    regHit(fkey,cx,cardY,tw,cardH);
  });
  cy+=ceil(tr.length/cols)*(cardH+6)+16;

  // pills
  hr(cy,cw,dark); cy+=16;
  let px=PAD;
  T('pills').forEach(p=>{
    textSize(fz(FS.S));textStyle(BOLD);
    let pw=textWidth(p)+18;
    if(px+pw>cw-PAD){px=PAD;cy+=26;}
    noFill();stroke(...BLK,50);strokeWeight(1);rect(px,cy,pw,20,10);
    noStroke();fill(...BLK,175);text(p,px+9,cy+6);
    px+=pw+6;
  });
}

// ════════════════════════════════════════════════════════════
//  SECTION: VALUES
// ════════════════════════════════════════════════════════════
function drawValues(cw,ch,dark){
  fill(...BLK,4);textSize(isMobile?130:190);textStyle(BOLD);textAlign(RIGHT,TOP);text('03',cw-PAD*0.2,-18);

  let cy=58;
  ey(T('eye3'),PAD,cy); cy+=20; cy+=10;

  let titleSz=min(fitText(T('s3'),(cw-PAD*2)*0.65),96);
  fill(...BLK);textSize(titleSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('s3').toUpperCase(),PAD,cy);
  cy+=titleSz*0.92+22;

  let vals=T('vals');
  let cols=isMobile?2:3, vw=(cw-PAD*2-(cols-1)*3)/cols;
  let valSz=fz(FS.B);
  let cardH=max(172, max(...vals.map(v=>tH(v.d,vw-30,valSz,1.45)))+86);

  vals.forEach((v,i)=>{
    let col=i%cols, row=floor(i/cols);
    let vx=PAD+col*(vw+3), vy=cy+row*(cardH+3);
    let vkey='val_'+i;
    if(cardFlash[vkey]>0) cardFlash[vkey]--;
    let isFlash=cardFlash[vkey]>0;
    card(vx,vy,vw,cardH,isFlash?C_YELLOW:C_SUBTLE);
    fill(...BLK,5);textSize(72);textStyle(BOLD);textAlign(RIGHT,TOP);text('0'+(i+1),vx+vw-6,vy-15);
    fill(...(isFlash?BLK:RED));textSize(fz([16,21]));textStyle(BOLD);textAlign(LEFT,TOP);text(v.n,vx+14,vy+14);
    drawWrapped(v.d,vx+14,vy+14+fz([16,21])*1.35+6,vw-30,false,valSz,NORMAL,1.45,isFlash?255:210);
    regHit(vkey,vx,vy,vw,cardH);
  });
}

// ════════════════════════════════════════════════════════════
//  SECTION: LOGO
// ════════════════════════════════════════════════════════════
function drawLogo(cw,ch,dark){
  stroke(...RED,5);strokeWeight(0.5);
  for(let x=0;x<cw;x+=40)line(x,0,x,ch);
  for(let y=0;y<ch;y+=40)line(0,y,cw,y);
  noStroke();

  let cy=58;
  ey(T('eye4'),PAD,cy); cy+=20; cy+=8;

  let titleSz=min(fz(FS.D),isMobile?48:70);
  fill(...WHT);textSize(titleSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('l4title').toUpperCase(),PAD,cy);
  cy+=titleSz*1.1+8;
  let introW=(cw-PAD*2)*(isMobile?1:0.68);
  cy=drawWrapped(T('l4body'),PAD,cy,introW,true,fz(FS.B),NORMAL,1.45,155)+28;

  cy+=drawLockupGuide(PAD,cy,cw-PAD*2);

  hr(cy,cw,dark); cy+=18;

  let logoStripH=isMobile?150:120;
  fill(255,255,255,6);noStroke();rect(PAD,cy,cw-PAD*2,logoStripH,3);
  lbl(lang==='cn'?'原始标志素材':'SOURCE LOGO ASSETS',PAD+14,cy+12,dark);
  let srcLogos=[imgLogo1,imgLogo2,imgLogo3];
  srcLogos.forEach((im,i)=>{
    let boxW=(cw-PAD*2-28)/3, x=PAD+14+i*boxW, y=cy+34;
    let hovering=mouseX>navW+x&&mouseX<navW+x+boxW-14&&mouseY>(window._drawOffY||0)-scrollY+y&&mouseY<(window._drawOffY||0)-scrollY+y+logoStripH-48;
    fill(hovering?color(...RED,22):color(0,0,0,0));noStroke();rect(x,y,boxW-14,logoStripH-48,2);
    stroke(...WHT,hovering?42:16);strokeWeight(1);noFill();rect(x,y,boxW-14,logoStripH-48,2);noStroke();
    drawLogoMark(im,x+8,y+6,boxW-30,logoStripH-60);
    retroButton(x+boxW-82,y+logoStripH-76,58,24,'PNG ↓',hovering,C_CARD);
    regHit('download_logo'+(i+1),x,y,boxW-14,logoStripH-48);
  });
  cy+=logoStripH+22;

  hr(cy,cw,dark); cy+=18;

  let ddCols=isMobile?1:2, hw=(cw-PAD*2-(ddCols-1)*8)/ddCols;
  let ddH=max(210,max(T('dos').length,T('donts').length)*34+54);
  fill(18,52,12);noStroke();rect(PAD,cy,hw,ddH,0);
  let dontX=isMobile?PAD:PAD+hw+8, dontY=isMobile?cy+ddH+8:cy;
  fill(50,10,10);noStroke();rect(dontX,dontY,hw,ddH,0);
  fill(...WHT,205);textSize(fz([10,12]));textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('doLbl'),PAD+14,cy+16);
  fill(...WHT,155);textSize(fz(FS.B));textStyle(NORMAL);
  T('dos').forEach((d,i)=>drawWrapped('✓  '+d,PAD+14,cy+40+i*34,hw-28,true,fz(FS.B),NORMAL,1.25,155));
  fill(...RED);textSize(fz([10,12]));textStyle(BOLD);text(T('dontLbl'),dontX+14,dontY+16);
  T('donts').forEach((d,i)=>drawWrapped('×  '+d,dontX+14,dontY+40+i*34,hw-28,true,fz(FS.B),NORMAL,1.25,155));
  cy+=(isMobile?ddH*2+8:ddH)+28;

  hr(cy,cw,dark); cy+=18;

  lbl(T('inContextLbl'),PAD,cy,dark); cy+=18;
  let mkImgs=[
    [imgMk1,lang==='cn'?'名片系统':'Business Card System'],
    [imgMk2,lang==='cn'?'户外广告牌':'Billboard System'],
    [imgMk4,lang==='cn'?'空间标牌':'Spatial Signage'],
  ];
  let stackW=min(cw-PAD*2,isMobile?cw-PAD*2:780);
  mkImgs.forEach(item=>{
    cy+=drawAssetStackItem(item[0],item[1],PAD,cy,stackW,dark,{maxW:stackW,maxH:isMobile?220:340});
  });
  cy+=32;
}

// ════════════════════════════════════════════════════════════
//  SECTION: COLOR
// ════════════════════════════════════════════════════════════
function drawColor(cw,ch,dark){
  fill(...BLK,4);textSize(isMobile?120:190);textStyle(BOLD);textAlign(RIGHT,TOP);text('03',cw-PAD*0.2,-18);

  let cy=58;
  ey(T('eye5'),PAD,cy); cy+=20; cy+=8;

  let titleSz=min(fitText(T('colorTitle').toUpperCase(),(cw-PAD*2)*0.72),82);
  fill(...BLK);textSize(titleSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('colorTitle').toUpperCase(),PAD,cy);
  cy+=titleSz*0.96+12;
  cy=drawWrapped(T('colorIntro'),PAD,cy,(cw-PAD*2)*(isMobile?1:0.72),false,fz(FS.B),NORMAL,1.45,210)+28;

  hr(cy,cw,dark); cy+=18;

  lbl(T('primaryLbl'),PAD,cy,dark); cy+=18;
  let pal=T('palette'), cols=isMobile?1:4, gap=6;
  let sw=(cw-PAD*2-(cols-1)*gap)/cols, sh=isMobile?86:132;
  pal.forEach((p,i)=>{
    let x=PAD+(i%cols)*(sw+gap), y=cy+floor(i/cols)*(sh+gap);
    fill(p[1]);noStroke();rect(x,y,sw,sh,3);
    let light=i===1||i===2||i===3;
    fill(...(light?BLK:WHT),light?210:235);textSize(fz([12,15]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(p[0],x+12,y+12,sw-24,18);
    textSize(fz(FS.S));textStyle(NORMAL);text(p[1],x+12,y+34,sw-24,14);
    drawWrapped(p[2],x+12,y+58,sw-24,!light,fz([9,11]),NORMAL,1.25,light?170:190);
  });
  cy+=ceil(pal.length/cols)*(sh+gap)+26;

  lbl(T('tintLbl'),PAD,cy,dark); cy+=18;
  let ts=T('tints'), tCols=isMobile?3:9, tw=(cw-PAD*2-(tCols-1)*4)/tCols, th=74;
  ts.forEach((t,i)=>{
    let x=PAD+(i%tCols)*(tw+4), y=cy+floor(i/tCols)*(th+4);
    fill(t[1]);noStroke();rect(x,y,tw,th,2);
    fill(i===1||i===3||i===4||i===5?color(...BLK,190):color(...WHT,220));textSize(fz([8,10]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(t[0],x+8,y+8,tw-12,12);
    textStyle(NORMAL);text(t[1],x+8,y+24,tw-12,12);
  });
  cy+=ceil(ts.length/tCols)*(th+4)+28;

  hr(cy,cw,dark); cy+=18;
  lbl(T('usageLbl'),PAD,cy,dark); cy+=20;
  let rules=T('colorRules'), rCols=isMobile?1:2, rw=(cw-PAD*2-(rCols-1)*8)/rCols;
  let rh=max(92,max(...rules.map(r=>tH(r,rw-36,fz(FS.B),1.38)))+44);
  rules.forEach((r,i)=>{
    let x=PAD+(i%rCols)*(rw+8), y=cy+floor(i/rCols)*(rh+8);
    fill(...C_SUBTLE);noStroke();rect(x,y,rw,rh,3);
    fill(...RED);circle(x+18,y+24,9);
    drawWrapped(r,x+34,y+14,rw-48,false,fz(FS.B),BOLD,1.38,210);
  });
}

// ════════════════════════════════════════════════════════════
//  SECTION: TYPOGRAPHY
// ════════════════════════════════════════════════════════════
function drawTypo(cw,ch,dark){
  let cy=58;
  ey(T('eye6'),PAD,cy); cy+=20; cy+=8;

  // full-width ghost specimen
  let ghostSz=min(fitText('CLAIRFLAME',cw-PAD*2),140);
  fill(...BLK,12);textSize(ghostSz);textStyle(BOLD);textAlign(LEFT,TOP);text('CLAIRFLAME',PAD,cy);
  cy+=ghostSz*0.88+4;

  // real specimen
  let dfs=fz(FS.D);
  fill(...BLK);textSize(dfs);textStyle(BOLD);textAlign(LEFT,TOP);
  text('CLAIR',PAD,cy);
  fill(...RED);text('FLAME',PAD+textWidth('CLAIR'),cy);
  cy+=dfs*1.1+4;
  lbl(T('typoCaption'),PAD,cy,dark); cy+=fz(FS.S)*1.6+16;

  hr(cy,cw,dark); cy+=16;

  // body specimen
  fill(...BLK,170);textSize(fz(FS.B));textStyle(ITALIC);textAlign(LEFT,TOP);
  text(T('tagline'),PAD,cy,(cw-PAD*2)*(isMobile?1:0.65));
  cy+=tH(T('tagline'),(cw-PAD*2)*(isMobile?1:0.65),fz(FS.B))+6;
  lbl(T('typoBodyCaption'),PAD,cy,dark); cy+=fz(FS.S)*1.6+20;

  hr(cy,cw,dark); cy+=16;

  lbl(T('typeSystemLbl'),PAD,cy,dark); cy+=fz(FS.S)*1.4+10;
  let typeCards=T('typeSystem');
  let tCols=isMobile?1:4, gap=6, tW=(cw-PAD*2-(tCols-1)*gap)/tCols;
  let tCardH=max(116,max(...typeCards.map(t=>tH(t[2],tW-28,fz([10,12]),1.35)))+68);
  typeCards.forEach((t,i)=>{
    let x=PAD+(i%tCols)*(tW+gap), y=cy+floor(i/tCols)*(tCardH+gap);
    fill(...BLK,8);noStroke();rect(x,y,tW,tCardH,3);
    fill(i===0?color(...RED):color(...BLK));textSize(fz([13,18]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(t[0],x+14,y+14,tW-28,20);
    fill(...BLK,190);textSize(fz([10,12]));textStyle(BOLD);
    text(t[1],x+14,y+42,tW-28,16);
    drawWrapped(t[2],x+14,y+64,tW-28,false,fz([10,12]),NORMAL,1.35,150);
  });
  cy+=ceil(typeCards.length/tCols)*(tCardH+gap)+18;

  hr(cy,cw,dark); cy+=16;

  // hierarchy table
  lbl(T('hierLbl'),PAD,cy,dark); cy+=fz(FS.S)*1.4+8;
  stroke(...BLK,22);strokeWeight(1);line(PAD,cy,cw-PAD,cy);noStroke(); cy+=4;

  let rows=T('hierRows');
  let rowH=46; // fixed row height for even spacing
  rows.forEach((r,i)=>{
    let ry=cy+i*rowH;
    // background alternating subtle tint
    if(i%2===0){fill(...BLK,5);noStroke();rect(PAD,ry-2,cw-PAD*2,rowH,0);}
    fill(...BLK,90);textSize(fz(FS.S));textStyle(NORMAL);textAlign(LEFT,CENTER);
    text(r[0].toUpperCase(),PAD,ry+rowH/2-3);
    fill(...BLK);textSize(fz(FS.B));textAlign(LEFT,CENTER);
    text(r[1],PAD+78,ry+rowH/2-3);
    fill(...BLK,130);textAlign(LEFT,CENTER);
    text(r[2],PAD+256,ry+rowH/2-3);
    text(r[3],PAD+326,ry+rowH/2-3);
    if(!isMobile){fill(...BLK,100);textSize(fz([10,12]));text(r[4],PAD+404,ry+rowH/2-3,cw-PAD-424);}
    stroke(...BLK,14);strokeWeight(1);line(PAD,ry+rowH-1,cw-PAD,ry+rowH-1);noStroke();
  });
  cy+=rows.length*rowH+18;

  // fallback box
  card(PAD,cy,cw-PAD*2,max(80,tH(T('fallbackTxt'),cw-PAD*2-28,fz(FS.B))+36));
  lbl(T('fallbackLbl'),PAD+14,cy+10,dark);
  fill(...BLK);textSize(fz(FS.B));textStyle(NORMAL);textAlign(LEFT,TOP);
  text(T('fallbackTxt'),PAD+14,cy+28,cw-PAD*2-24);
}

// ════════════════════════════════════════════════════════════
//  SECTION: IMAGERY
// ════════════════════════════════════════════════════════════
function drawImagery(cw,ch,dark){
  let cy=58;
  ey(T('eye7'),PAD,cy); cy+=20; cy+=8;

  let titSz=min(fitText(T('i6title').split('\n')[0],(cw-PAD*2)*(isMobile?0.9:0.52),105),isMobile?58:92);
  T('i6title').split('\n').forEach((line,i)=>{
    fill(...WHT);textSize(titSz);textStyle(BOLD);textAlign(LEFT,TOP);text(line.toUpperCase(),PAD,cy);
    cy+=titSz*0.88;
  });
  cy+=10;
  let introW=(cw-PAD*2)*(isMobile?1:0.62);
  cy=drawWrapped(T('i6body'),PAD,cy,introW,true,fz(FS.B),NORMAL,1.45,160)+26;

  let gap=28;
  let pw=isMobile?cw-PAD*2:min((cw-PAD*2)*0.38,390), ph=isMobile?min(pw*1.28,500):min(pw*1.36,530);
  if(imgPoster){
    fill(255,255,255,7);noStroke();rect(PAD-8,cy-8,pw+16,ph+16,2);
    containImage(imgPoster,PAD,cy,pw,ph);
  }

  let rx=isMobile?PAD:PAD+pw+gap, rw=isMobile?cw-PAD*2:cw-PAD-rx;
  let descY=isMobile?cy+ph+24:cy+4;
  let dcy=descY;

  lbl(T('artLbl'),rx,dcy,dark); dcy+=fz(FS.S)*1.4+4;
  dcy=drawWrapped(T('artTxt'),rx,dcy,rw,true,fz(FS.B),BOLD,1.45,165)+24;

  lbl(T('mascotLbl'),rx,dcy,dark); dcy+=fz(FS.S)*1.4+4;
  dcy=drawWrapped(T('mascotTxt'),rx,dcy,rw,true,fz(FS.B),BOLD,1.45,165)+24;

  lbl(T('photoLbl'),rx,dcy,dark); dcy+=fz(FS.S)*1.4+4;
  dcy=drawWrapped(T('photoTxt'),rx,dcy,rw,true,fz(FS.B),BOLD,1.45,165);

  cy=max(cy+ph,dcy)+34;

  hr(cy,cw,dark); cy+=18;
  let ruleCards=[
    [T('iconLbl'),T('iconTxt'),'icon'],
    [T('textureLbl'),T('textureTxt'),'texture'],
    [T('dataLbl'),T('dataTxt'),'data'],
  ];
  let rCols=isMobile?1:3, rGap=8, rW=(cw-PAD*2-(rCols-1)*rGap)/rCols;
  let rH=max(180,max(...ruleCards.map(r=>tH(r[1],rW-30,fz(FS.B),1.42)))+88);
  ruleCards.forEach((r,i)=>{
    let x=PAD+(i%rCols)*(rW+rGap), y=cy+floor(i/rCols)*(rH+rGap);
    fill(255,255,255,7);noStroke();rect(x,y,rW,rH,3);
    fill(...RED);textSize(fz([12,15]));textStyle(BOLD);textAlign(LEFT,TOP);
    text(r[0],x+14,y+14,rW-28,18);
    drawWrapped(r[1],x+14,y+42,rW-28,true,fz(FS.B),NORMAL,1.42,160);
    push();
    translate(x+rW-62,y+rH-58);
    if(r[2]==='icon'){
      if(imgLogo3){tint(255,150);image(imgLogo3,-6,-8,52,52);noTint();}
    }else if(r[2]==='texture'){
      stroke(...RED,150);strokeWeight(4);noFill();beginShape();
      for(let j=0;j<6;j++)curveVertex(j*12,sin(j*1.2+frameCount*0.02)*14);
      endShape();
      stroke(255,220,0,150);beginShape();
      for(let j=0;j<6;j++)curveVertex(j*12,22+cos(j*1.1+frameCount*0.018)*12);
      endShape();
    }else{
      noStroke();fill(...RED,170);rect(0,22,10,26,2);
      fill(...WHT,90);rect(16,6,10,42,2);rect(32,16,10,32,2);rect(48,0,10,48,2);
    }
    pop();
  });
  cy+=ceil(ruleCards.length/rCols)*(rH+rGap)+34;

  lbl(lang==='cn'?'标志素材 / 使用场景':'LOGO ASSET USE CASES',PAD,cy,dark); cy+=18;
  let logoUse=[imgLogo1,imgLogo2,imgLogo3], useCols=isMobile?1:3, useW=(cw-PAD*2-(useCols-1)*8)/useCols, useH=160;
  logoUse.forEach((im,i)=>{
    let x=PAD+(i%useCols)*(useW+8), y=cy+floor(i/useCols)*(useH+8);
    fill(255,255,255,7);noStroke();rect(x,y,useW,useH,3);
    drawLogoMark(im,x+18,y+12,useW-36,92);
    let cap=lang==='cn'?['封面与主视觉','导航与小尺寸','图标与交互状态'][i]:['Hero and posters','Navigation and small sizes','Icons and interactive states'][i];
    drawWrapped(cap,x+14,y+112,useW-28,true,fz(FS.S),BOLD,1.25,155);
  });
  cy+=ceil(logoUse.length/useCols)*(useH+8)+28;

  lbl(lang==='cn'?'界面图标场景':'INTERFACE ICON SCENES',PAD,cy,dark); cy+=18;
  let sceneStack=[
    [imgScene1,lang==='cn'?'作品入口按钮场景':'Portfolio Entry Button Scene'],
    [imgScene2,lang==='cn'?'联系图标场景':'Contact Icon Scene'],
    [imgScene3,lang==='cn'?'付款图标场景':'Payment Icon Scene'],
  ];
  sceneStack.forEach(item=>{
    cy+=drawAssetStackItem(item[0],item[1],PAD,cy,cw-PAD*2,dark,{maxW:isMobile?cw-PAD*2:680,maxH:isMobile?240:360});
  });

  lbl(T('bannerLbl'),PAD,cy-14,dark);
  if(imgBanner){
    cy+=drawAssetStackItem(imgBanner,T('bannerLbl'),PAD,cy,cw-PAD*2,dark,{maxW:isMobile?cw-PAD*2:900,maxH:320});
  }

  let showcase=[
    [imgMk5,lang==='cn'?'海报环境 / 竖幅':'Poster Environment / Vertical'],
    [imgMk4,lang==='cn'?'空间招牌 / 方形标志':'Spatial Signage / Square Mark'],
    [imgMk2,lang==='cn'?'户外广告 / 横向锁定':'Outdoor Billboard / Horizontal Lockup'],
  ];
  showcase.forEach((item,i)=>{
    let img=item[0];
    if(!img) return;
    let wide=img.width/img.height>1.2;
    cy+=drawAssetStackItem(
      img,
      item[1],
      PAD,
      cy,
      cw-PAD*2,
      dark,
      {maxW:isMobile?cw-PAD*2:(wide?760:520),maxH:isMobile?300:460}
    );
  });
}

// ════════════════════════════════════════════════════════════
//  SECTION: VOICE
// ════════════════════════════════════════════════════════════
function drawVoice(cw,ch,dark){
  fill(...BLK,3);textSize(isMobile?100:140);textStyle(BOLD);textAlign(RIGHT,TOP);text('06',cw-PAD*0.2,-12);

  let cy=58;
  ey(T('eye8'),PAD,cy); cy+=20; cy+=8;

  // big quote
  let qSz=fz([18,30]);
  fill(...BLK);textSize(qSz);textStyle(BOLD);textAlign(LEFT,TOP);
  text(T('voiceQ'),PAD,cy,cw*(isMobile?0.9:0.72));
  cy+=tH(T('voiceQ'),cw*(isMobile?0.9:0.72),qSz,1.25)+24;

  hr(cy,cw,dark); cy+=22;

  // tone cards
  let tones=T('tones');
  let cols=isMobile?2:4, tw=(cw-PAD*2-(cols-1)*4)/cols;
  let toneSz=fz(FS.B);
  let cardH=max(170,max(...tones.map(t=>tH(t.d,tw-30,toneSz,1.42)))+82);
  tones.forEach((t,i)=>{
    let col=i%cols, row=floor(i/cols);
    let tx2=PAD+col*(tw+4), ty2=cy+row*(cardH+4);
    card(tx2,ty2,tw,cardH);
    fill(...RED);noStroke();rect(tx2,ty2,tw,4);
    fill(...BLK);textSize(fz([14,19]));textStyle(BOLD);textAlign(LEFT,TOP);text(t.n,tx2+14,ty2+18);
    drawWrapped(t.d,tx2+14,ty2+18+fz([14,19])*1.4+4,tw-30,false,toneSz,NORMAL,1.42,210);
  });
  cy+=ceil(tones.length/cols)*(cardH+4)+18;

  hr(cy,cw,dark); cy+=16;

  // dos/donts voice examples
  lbl(T('soundLbl'),PAD,cy,dark);
  if(!isMobile) lbl(T('notLbl'),cw/2+10,cy,dark);
  cy+=fz(FS.S)*1.4+10;

  T('dos2').forEach((ex,i)=>{
    fill(...RED,145);noStroke();triangle(PAD,cy+i*30+7,PAD+7,cy+i*30+3,PAD+7,cy+i*30+11);
    drawWrapped(ex,PAD+14,cy+i*36,cw/2-PAD-30,false,fz(FS.B),ITALIC,1.25,210);
  });
  if(!isMobile){
    T('donts2').forEach((ex,i)=>{
      fill(...BLK,45);noStroke();triangle(cw/2+10,cy+i*36+7,cw/2+17,cy+i*36+3,cw/2+17,cy+i*36+11);
      drawWrapped(ex,cw/2+22,cy+i*36,cw/2-PAD-28,false,fz(FS.B),ITALIC,1.25,110);
    });
  }
  cy+=T('dos2').length*36+20;

  hr(cy,cw,dark); cy+=16;
  lbl(T('grammarLbl'),PAD,cy,dark); cy+=18;
  let gr=T('grammarRules'), gCols=isMobile?1:2, gW=(cw-PAD*2-(gCols-1)*8)/gCols;
  let gH=max(78,max(...gr.map(g=>tH(g,gW-44,fz(FS.B),1.35)))+38);
  gr.forEach((g,i)=>{
    let x=PAD+(i%gCols)*(gW+8), y=cy+floor(i/gCols)*(gH+8);
    fill(...C_SUBTLE);noStroke();rect(x,y,gW,gH,3);
    fill(...RED);textSize(fz([15,20]));textStyle(BOLD);textAlign(CENTER,TOP);
    text(nf(i+1,2),x+22,y+14);
    drawWrapped(g,x+44,y+14,gW-58,false,fz(FS.B),BOLD,1.35,205);
  });
}

// ════════════════════════════════════════════════════════════
//  SECTION: CONTACT
// ════════════════════════════════════════════════════════════
function drawContact(cw,ch,dark){
  let cy=48;
  ey(T('eye9'),PAD,cy); cy+=20; cy+=10;

  let nameSz=fz([22,36]);
  fill(...WHT);textSize(nameSz);textStyle(BOLD);textAlign(LEFT,TOP);text('CLAIRFLAME STUDIO',PAD,cy);
  cy+=nameSz*1.1+6;
  fill(...RED);noStroke();rect(PAD,cy,44,3); cy+=14;
  let subW=(cw-PAD*2)*(isMobile?1:0.6);
  cy=drawWrapped(T('contactSub'),PAD,cy,subW,true,fz(FS.B),ITALIC,1.38,155)+28;

  let cols=isMobile?1:4, gap=14, iw=(cw-PAD*2-(cols-1)*gap)/cols;
  let itemH=isMobile?58:82;
  [[T('addr'),'ADDR'],[T('email'),'EMAIL'],[T('phone'),'PHONE'],[T('social'),'SOCIAL']].forEach(([val,lb],i)=>{
    let col=i%cols, row=floor(i/cols);
    let ix=PAD+col*(iw+gap), iy=cy+row*itemH;
    fill(...WHT,62);textSize(fz(FS.S));textStyle(NORMAL);textAlign(LEFT,TOP);text(lb,ix,iy);
    drawWrapped(val,ix,iy+16,iw,true,fz(FS.B),BOLD,1.25,230);
  });

  fill(...WHT,42);textSize(fz(FS.S));textStyle(NORMAL);textAlign(CENTER,BOTTOM);
  text(T('copyright'),cw/2,ch-20);
}

// ════════════════════════════════════════════════════════════
//  NAV SIDEBAR
// ════════════════════════════════════════════════════════════
function navLinkY(i){return NAV_LS+i*NAV_LH;}

function updateNavHover(){
  hoveredNav=-1;lhEN=false;lhCN=false;
  if(mouseX<0||mouseX>navW)return;
  sections.forEach((_,i)=>{
    let ly=navLinkY(i);
    if(mouseY>=ly-4&&mouseY<=ly+NAV_LH-5)hoveredNav=i;
  });
  if(mouseY>=138&&mouseY<=160&&mouseX>=16&&mouseX<=58)lhEN=true;
  if(mouseY>=138&&mouseY<=160&&mouseX>=64&&mouseX<=110)lhCN=true;
}

function drawNav(){
  fill(...NAV_BG);noStroke();rect(0,0,navW,height);
  stroke(RULE_D[0],RULE_D[1],RULE_D[2],RULE_D[3]);strokeWeight(1);line(navW,0,navW,height);noStroke();

  if(imgLogo2){tint(255);image(imgLogo2,14,14,62,62);}
  fill(...WHT);textSize(14);textStyle(BOLD);textAlign(LEFT,TOP);
  text('CLAIRFLAME',84,18);text('STUDIO',84,36);
  fill(...RED);textSize(9);textStyle(NORMAL);text(T('guideline'),84,55);

  stroke(RULE_D[0],RULE_D[1],RULE_D[2],RULE_D[3]);strokeWeight(1);line(14,80,navW-14,80);noStroke();

  // language toggle
  let ea=lang==='en',ca=lang==='cn';
  if(ea||lhEN){stroke(...RED,ea?255:65);strokeWeight(1);noFill();rect(14,134,42,22,2);noStroke();}
  fill(ea||lhEN?color(...WHT):color(255,255,255,100));
  textSize(10);textStyle(BOLD);textAlign(CENTER,CENTER);text('EN',35,146);
  if(ca||lhCN){stroke(...RED,ca?255:65);strokeWeight(1);noFill();rect(62,134,44,22,2);noStroke();}
  fill(ca||lhCN?color(...WHT):color(255,255,255,100));
  text('中文',84,146);

  stroke(RULE_D[0],RULE_D[1],RULE_D[2],RULE_D[3]);strokeWeight(1);line(14,164,navW-14,164);noStroke();

  let prog=constrain(targetScroll/max(1,totalH-height),0,1);
  fill(255,255,255,35);rect(14,176,navW-28,2,1);
  fill(...RED);rect(14,176,(navW-28)*prog,2,1);
  fill(255,255,255,82);textSize(8);textStyle(NORMAL);textAlign(LEFT,TOP);
  text(nf(prog*100,2,0)+'%',14,184);
  fill(...RED,120);textAlign(RIGHT,TOP);text(T('s'+activeSec).toUpperCase(),navW-14,184);

  sections.forEach((_,i)=>{
    let lbl2=T('s'+i),ly=navLinkY(i),act=i===activeSec,hov=i===hoveredNav;
    if(act){fill(...RED,20);noStroke();rect(0,ly-4,navW,NAV_LH);fill(...RED);rect(0,ly-4,3,NAV_LH);}
    else if(hov){fill(255,255,255,8);noStroke();rect(0,ly-4,navW,NAV_LH);}
    if(hov){stroke(...RED,70);strokeWeight(1);line(navW-2,ly-4,navW-2,ly+NAV_LH-5);noStroke();}
    fill(act?color(...RED):hov?color(255,255,255,235):color(255,255,255,130));
    textSize(act||hov?15:14);textStyle(BOLD);textAlign(LEFT,CENTER);
    text(lbl2,22,ly+NAV_LH/2-4);
  });
}

function drawMobileHeader(){
  fill(...NAV_BG);noStroke();rect(0,0,width,54);
  stroke(RULE_D[0],RULE_D[1],RULE_D[2],RULE_D[3]);strokeWeight(1);line(0,54,width,54);noStroke();
  if(imgLogo2){tint(255);image(imgLogo2,10,7,40,40);}
  fill(...WHT);textSize(13);textStyle(BOLD);textAlign(LEFT,CENTER);text('CLAIRFLAME',58,22);
  fill(...RED);textSize(8);textStyle(NORMAL);text(T('s'+activeSec),58,40);
}

// ════════════════════════════════════════════════════════════
//  CONFETTI
// ════════════════════════════════════════════════════════════
function makeAmb(scatter){
  let col=CONF_COLS[floor(random(CONF_COLS.length))];
  let tp=random(), kind=tp<0.18?'dot':tp<0.42?'strip':'ribbon';
  let c={kind,x:random(width),y:scatter?random(-200,height+200):random(-200,-10),
         vx:random(-0.4,0.4),vy:random(0.6,1.8),rot:random(TWO_PI),rotV:random(-0.04,0.04),
         col,a:random(100,160)};
  if(kind==='dot')        c.r=random(2,5);
  else if(kind==='strip'){c.w=random(3,9);c.h=random(1.5,4);}
  else                   {c.segs=9;c.segLen=random(7,13);c.waveAmp=random(4,10);c.waveSpd=random(0.035,0.075);c.waveOff=random(TWO_PI);c.lw=random(2.8,5.2);}
  return c;
}

function spawnBurst(bx,by){
  for(let i=0;i<24;i++){
    let angle=random(TWO_PI),speed=random(3,14);
    let col=CONF_COLS[floor(random(CONF_COLS.length))];
    let kind=random()<0.4?'dot':'strip';
    let c={kind,x:bx,y:by,vx:cos(angle)*speed,vy:sin(angle)*speed-random(2,6),
           rot:random(TWO_PI),rotV:random(-0.18,0.18),col,a:255,burst:true,life:1.0,grav:0.35};
    if(kind==='dot')c.r=random(3,7);else{c.w=random(4,10);c.h=random(2,5);}
    burstConf.push(c);
  }
}

function spawnRibbonBurst(bx,by){
  for(let i=0;i<16;i++){
    let angle=random(-PI*0.95,-PI*0.05),speed=random(5,13);
    let col=CONF_COLS[floor(random(CONF_COLS.length))];
    let c={
      kind:'ribbon',x:bx,y:by,vx:cos(angle)*speed,vy:sin(angle)*speed-random(1,4),
      rot:random(TWO_PI),rotV:random(-0.06,0.06),col,a:255,burst:true,life:1.0,grav:0.22,
      segs:6,segLen:random(9,15),waveAmp:random(5,11),waveSpd:random(0.035,0.07),
      waveOff:random(TWO_PI),lw:random(4.2,7.2)
    };
    burstConf.push(c);
  }
}

function drawParticle(c){
  if(c.kind==='dot'){fill(c.col[0],c.col[1],c.col[2],c.a);noStroke();circle(c.x,c.y,(c.r||3)*2);}
  else if(c.kind==='strip'){push();translate(c.x,c.y);rotate(c.rot);fill(c.col[0],c.col[1],c.col[2],c.a);noStroke();rectMode(CENTER);rect(0,0,c.w||6,c.h||3,2);pop();}
  else{
    let t=frameCount*c.waveSpd+c.waveOff;
    stroke(c.col[0],c.col[1],c.col[2],c.a);strokeWeight(c.lw||2);strokeCap(ROUND);noFill();
    beginShape();for(let j=0;j<=c.segs;j++)curveVertex(c.x+sin(t+j*0.6)*c.waveAmp,c.y-j*c.segLen);
    endShape();noStroke();
  }
}

function drawAmbConfetti(){
  ambConf.forEach((c,i)=>{
    c.x+=c.vx;c.y+=c.vy;c.rot+=c.rotV;
    if(c.y>height+100)ambConf[i]=makeAmb(false);
    drawParticle(c);
  });
}

function drawBurstConfetti(){
  for(let i=burstConf.length-1;i>=0;i--){
    let c=burstConf[i];
    c.x+=c.vx;c.y+=c.vy;c.vx*=0.93;c.vy+=c.grav;
    c.rot+=c.rotV;c.life-=0.022;c.a=c.life*255;
    if(c.life<=0){burstConf.splice(i,1);continue;}
    drawParticle(c);
  }
}

// ════════════════════════════════════════════════════════════
//  CHAT WIDGET — soft rounded design with proper exit
// ════════════════════════════════════════════════════════════
function drawChat(){
  let bx=width-58,by=height-58;
  // update hover states (computed here, not in mouseClicked)
  chatHoverBtn=dist(mouseX,mouseY,bx,by)<25;

  // floating button
  let btnCol=chatOpen?color(...RED):chatHoverBtn?color(40,40,40):color(24,24,24);
  // subtle shadow
  fill(0,0,0,30);noStroke();ellipse(bx+2,by+3,50,50);
  fill(btnCol);stroke(chatOpen?color(...RED,200):color(255,255,255,40));strokeWeight(1.5);
  circle(bx,by,50);noStroke();
  fill(...WHT);textSize(chatOpen?18:20);textAlign(CENTER,CENTER);
  text(chatOpen?'×':'💬',bx,by+(chatOpen?1:2));

  if(!chatOpen) return;

  // panel dimensions
  let pw=isMobile?min(width-28,360):360, ph=min(height-110,460);
  let px=width-pw-10, py=height-ph-76;

  // panel shadow
  fill(0,0,0,35);noStroke();rect(px+3,py+3,pw,ph,14);
  // panel body
  fill(22,22,22);noStroke();rect(px,py,pw,ph,14);
  // panel border
  stroke(255,255,255,15);strokeWeight(1);rect(px,py,pw,ph,14);noStroke();

  // header bar
  fill(30,30,30);noStroke();rect(px,py,pw,50,14,14,0,0);
  stroke(255,255,255,10);strokeWeight(1);line(px,py+50,px+pw,py+50);noStroke();

  // logo in header
  if(imgLogo2){tint(255);imageMode(CENTER);image(imgLogo2,px+26,py+25,30,30);imageMode(CORNER);noTint();}
  fill(...WHT);textSize(12);textStyle(BOLD);textAlign(LEFT,CENTER);text('CLAIRFLAME',px+46,py+20);
  fill(...WHT,140);textSize(9);textStyle(NORMAL);text(lang==='cn'?'在线咨询':'Ask us anything',px+46,py+34);

  // close button — top right corner of header
  chatHoverClose=mouseX>px+pw-38&&mouseX<px+pw-8&&mouseY>py+8&&mouseY<py+42;
  fill(chatHoverClose?color(255,80,80):color(255,255,255,120));
  textSize(16);textStyle(BOLD);textAlign(CENTER,CENTER);text('×',px+pw-22,py+25);

  // answer area
  let qa=CHAT_QA[lang]||CHAT_QA.en;
  if(chatActiveQ>=0&&chatActiveQ<qa.length){
    let ans=qa[chatActiveQ];
    let qH=max(36,tH(ans.q,pw-40,13,1.25)+16);
    // question bubble
    fill(...RED,170);noStroke();rect(px+10,py+58,pw-20,qH,14);
    drawWrapped(ans.q,px+18,py+66,pw-40,true,13,BOLD,1.25,255);
    // answer bubble — dynamic height to fit text
    let ay=py+58+qH+8;
    let ansH=max(94, tH(ans.a, pw-40, 13, 1.38)+28);
    fill(38,38,38);noStroke();rect(px+10,ay,pw-20,ansH,8);
    drawWrapped(ans.a,px+18,ay+13,pw-40,true,13,NORMAL,1.38,205);
  } else {
    // idle state
    fill(...WHT,70);textSize(13);textStyle(ITALIC);textAlign(LEFT,TOP);
    text(lang==='cn'?'选择一个问题开始':'Select a question to start',px+18,py+68);
    if(imgLogo3){tint(255,80);imageMode(CENTER);image(imgLogo3,px+pw-42,py+84,42,42);imageMode(CORNER);noTint();}
  }

  // questions list
  let qStart=chatActiveQ>=0?py+ph-qa.length*40-16:py+112;
  stroke(255,255,255,15);strokeWeight(1);line(px+10,qStart-8,px+pw-10,qStart-8);noStroke();
  fill(...WHT,65);textSize(10);textStyle(NORMAL);textAlign(LEFT,TOP);
  text(lang==='cn'?'常见问题':'QUICK QUESTIONS',px+14,qStart-20);

  qa.forEach((item,i)=>{
    let qy=qStart+i*44;
    let isHov=mouseX>px+8&&mouseX<px+pw-8&&mouseY>qy&&mouseY<qy+38;
    chatHoverQ=isHov?i:chatHoverQ;
    if(i===chatActiveQ){fill(...RED,120);noStroke();rect(px+8,qy,pw-16,36,6);}
    else if(isHov){fill(255,255,255,10);noStroke();rect(px+8,qy,pw-16,36,6);}
    fill(i===chatActiveQ?color(...WHT):color(255,255,255,170));
    textSize(13);textStyle(i===chatActiveQ?BOLD:NORMAL);textAlign(LEFT,CENTER);
    drawWrapped(item.q,px+14,qy+10,pw-44,true,13,i===chatActiveQ?BOLD:NORMAL,1.1,i===chatActiveQ?255:180);
    fill(i===chatActiveQ?color(...WHT):color(...RED,140));
    textSize(12);textAlign(RIGHT,CENTER);text('→',px+pw-12,qy+18);
  });
}

// ════════════════════════════════════════════════════════════
//  CURSOR
// ════════════════════════════════════════════════════════════
function drawCursor(){
  for(let i=trail.length-1;i>=0;i--){
    let d=trail[i];
    d.x+=d.vx;d.y+=d.vy;d.vy+=0.07;d.life-=0.045;
    if(d.life<=0){trail.splice(i,1);continue;}
    fill(...RED,d.life*175);noStroke();circle(d.x,d.y,max(0,d.r*d.life)*2);
  }
  fill(...RED);noStroke();circle(mouseX,mouseY,10);
}

// ════════════════════════════════════════════════════════════
//  INPUT
// ════════════════════════════════════════════════════════════
function mouseMoved(){
  if(random()<0.25)trail.push({x:mouseX,y:mouseY,vx:random(-1.4,1.4),vy:random(-1.6,0.4),r:random(2,4),life:1.0});
}

function mouseClicked(){
  // language toggle should remain available even while chat is open
  if(!isMobile){
    if(mouseX>=16&&mouseX<=58&&mouseY>=138&&mouseY<=160){lang='en';chatActiveQ=-1;spawnBurst(mouseX,mouseY);return false;}
    if(mouseX>=64&&mouseX<=108&&mouseY>=138&&mouseY<=160){lang='cn';chatActiveQ=-1;spawnBurst(mouseX,mouseY);return false;}
  }

  // card hit detection using hitZones populated each frame
  if(!chatOpen && window._hitZones){
    for(let z of window._hitZones){
      if(mouseX>=z.x&&mouseX<=z.x+z.w&&mouseY>=z.y&&mouseY<=z.y+z.h){
        if(z.key&&z.key.startsWith('download_logo')){
          downloadAsset(z.key.replace('download_','')+'.png');
          return false;
        }
        if(z.key==='hero_cta') targetScroll=sections[1].y;
        cardFlash[z.key]=55; spawnBurst(mouseX,mouseY); return false;
      }
    }
  }

  // chat button toggle
  if(dist(mouseX,mouseY,width-58,height-58)<25){
    chatOpen=!chatOpen; chatActiveQ=-1; spawnBurst(mouseX,mouseY); return false;
  }

  // chat panel interactions (only when open)
  if(chatOpen){
    let pw=isMobile?min(width-28,360):360, ph=min(height-110,460);
    let px=width-pw-10, py=height-ph-76;

    // close button
    if(mouseX>px+pw-38&&mouseX<px+pw-8&&mouseY>py+8&&mouseY<py+42){
      chatOpen=false; chatActiveQ=-1; spawnBurst(mouseX,mouseY); return false;
    }

    // question selection
    let qa=CHAT_QA[lang]||CHAT_QA.en;
    let qStart=chatActiveQ>=0?py+ph-qa.length*40-16:py+112;
    for(let i=0;i<qa.length;i++){
      let qy=qStart+i*44;
      if(mouseX>px+8&&mouseX<px+pw-8&&mouseY>qy&&mouseY<qy+38){
        chatActiveQ=(chatActiveQ===i)?-1:i;
        spawnBurst(mouseX,mouseY);
        return false;
      }
    }
    return false; // don't trigger burst when clicking inside panel
  }

  // language toggle
  if(!isMobile){
    // nav links
    if(mouseX<navW){
      sections.forEach((s,i)=>{
        let ly=navLinkY(i);
        if(mouseY>=ly-4&&mouseY<=ly+NAV_LH){targetScroll=constrain(s.y,0,totalH);spawnBurst(mouseX,mouseY);}
      });
      return false;
    }
  }

  spawnBurst(mouseX,mouseY);
  return false;
}

function mouseWheel(event){
  targetScroll=constrain(targetScroll+event.delta*1.05,0,totalH-height+300);
  return false;
}

function keyPressed(){
  if(keyCode===DOWN_ARROW)targetScroll=constrain(targetScroll+540,0,totalH);
  if(keyCode===UP_ARROW)  targetScroll=constrain(targetScroll-540,0,totalH);
  let n=int(key)-1;
  if(n>=0&&n<sections.length)targetScroll=sections[n].y;
}

let tY2=0;
function touchStarted(){tY2=touches[0]?touches[0].y:mouseY;return false;}
function touchMoved(){
  if(touches[0]){let dy=tY2-touches[0].y;targetScroll=constrain(targetScroll+dy*1.4,0,totalH-height+300);tY2=touches[0].y;}
  return false;
}

function windowResized(){
  resizeCanvas(windowWidth,windowHeight);
  computeLayout();buildSections();
  scrollY=constrain(scrollY,0,totalH);
  targetScroll=constrain(targetScroll,0,totalH);
}
