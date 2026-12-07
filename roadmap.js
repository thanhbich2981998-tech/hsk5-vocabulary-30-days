/* ==========================================================================
   MASTER VOCABULARY ROADMAP — 30 DAYS / 270 FIXED WORDS (DAY 01 TO DAY 30)
   ========================================================================== */
const ROADMAP_30_DAYS = [
  { day: 1, topicZh: "学习与教育", topicVi: "Học tập & Giáo dục", words: ["掌握","知识","基础","成绩","复习","预习","毕业","课程","教授"] },
  { day: 2, topicZh: "工作与职场", topicVi: "Công việc & Công sở", words: ["职业","工资","奖金","加班","辞职","申请","招聘","经验","责任"] },
  { day: 3, topicZh: "沟通与表达", topicVi: "Giao tiếp & Diễn đạt", words: ["表达","解释","讨论","交流","通知","建议","态度","观点","理解"] },
  { day: 4, topicZh: "人际关系", topicVi: "Quan hệ nhân sự", words: ["关系","友谊","尊重","信任","误会","原谅","鼓励","支持","陪伴"] },
  { day: 5, topicZh: "情绪与性格", topicVi: "Cảm xúc & Tính cách", words: ["紧张","失望","激动","骄傲","自信","耐心","诚实","勇敢","积极"] },
  { day: 6, topicZh: "生活与习惯", topicVi: "Đời sống & Thói quen", words: ["习惯","安排","整理","打扫","节约","浪费","规律","适应","麻烦"] },
  { day: 7, topicZh: "家庭与成长", topicVi: "Gia đình & Trưởng thành", words: ["家庭","父母","孩子","亲戚","照顾","独立","责任感","成长","回忆"] },
  { day: 8, topicZh: "健康与医疗", topicVi: "Sức khỏe & Y tế", words: ["健康","疾病","症状","治疗","检查","压力","锻炼","营养","恢复"] },
  { day: 9, topicZh: "饮食与消费", topicVi: "Ẩm thực & Tiêu dùng", words: ["味道","材料","质量","价格","打折","付款","收据","顾客","服务"] },
  { day: 10, topicZh: "购物与产品", topicVi: "Mua sắm & Sản phẩm", words: ["商品","品牌","广告","包装","选择","比较","特点","合适","满意"] },
  { day: 11, topicZh: "旅行与交通", topicVi: "Du lịch & Giao thông", words: ["旅行","风景","景色","导游","行李","航班","乘客","堵车","路线"] },
  { day: 12, topicZh: "城市与住房", topicVi: "Thành phố & Nhà ở", words: ["城市","郊区","附近","地址","房东","房租","家具","设备","搬家"] },
  { day: 13, topicZh: "自然与环境", topicVi: "Tự nhiên & Môi trường", words: ["环境","污染","保护","资源","气候","温度","湿度","森林","垃圾"] },
  { day: 14, topicZh: "科技与网络", topicVi: "Công nghệ & Mạng", words: ["网络","网站","软件","程序","数据","信息","密码","账号","下载"] },
  { day: 15, topicZh: "社会与公共生活", topicVi: "Xã hội & Đời sống công cộng", words: ["社会","法律","规定","制度","公民","安全","危险","事故","秩序"] },
  { day: 16, topicZh: "经济与商业", topicVi: "Kinh tế & Thương mại", words: ["经济","收入","利润","成本","市场","竞争","投资","发展","贸易"] },
  { day: 17, topicZh: "文化与艺术", topicVi: "Văn hóa & Nghệ thuật", words: ["文化","传统","艺术","表演","观众","作品","风格","欣赏","纪念"] },
  { day: 18, topicZh: "新闻与媒体", topicVi: "Tin tức & Truyền thông", words: ["新闻","报道","记者","消息","事实","真相","采访","媒体","评论"] },
  { day: 19, topicZh: "时间与变化", topicVi: "Thời gian & Biến đổi", words: ["时期","时代","过程","变化","逐渐","终于","暂时","长期","立刻"] },
  { day: 20, topicZh: "计划与目标", topicVi: "Kế hoạch & Mục tiêu", words: ["计划","目标","机会","条件","努力","实现","成功","失败","结果"] },
  { day: 21, topicZh: "逻辑与判断", topicVi: "Logic & Phán đoán", words: ["判断","分析","证明","原因","后果","因此","否则","既然","毕竟"] },
  { day: 22, topicZh: "程度与比较", topicVi: "Mức độ & So sánh", words: ["尤其","相当","更加","完全","几乎","大约","至少","最多","稍微"] },
  { day: 23, topicZh: "动作与行为", topicVi: "Động tác & Hành vi", words: ["动作","行为","举动","反应","采取","完成","继续","停止","避免"] },
  { day: 24, topicZh: "物品与特征", topicVi: "Đồ vật & Đặc trưng", words: ["形状","尺寸","重量","坚硬","柔软","平常","特殊","复杂","透明"] },
  { day: 25, topicZh: "社会议题", topicVi: "Vấn đề xã hội", words: ["贫富","公平","权利","义务","现象","矛盾","影响","改善","措施"] },
  { day: 26, topicZh: "情境与解决问题", topicVi: "Tình huống & Giải quyết vấn đề", words: ["困难","挑战","办法","解决","处理","负责","保证","承担","放弃"] },
  { day: 27, topicZh: "抽象概念", topicVi: "Khái niệm trừu tượng", words: ["意义","价值","内容","范围","程度","优势","本质","概念","原则"] },
  { day: 28, topicZh: "态度与评价", topicVi: "Thái độ & Đánh giá", words: ["肯定","否定","批评","表扬","赞成","反对","接受","拒绝","承认"] },
  { day: 29, topicZh: "综合表达", topicVi: "Diễn đạt tổng hợp", words: ["此外","同时","实际上","比如","例如","总之","不过","然而","相反"] },
  { day: 30, topicZh: "复习与应用", topicVi: "Ôn tập & Ứng dụng", words: ["熟悉","熟练","运用","联系","积累","提高","保持","调整","总结"] }
];

const CURATED_WORD_DETAILS = {
  "掌握": {
    pinyin: "zhǎng wò",
    approxVi: "chảng ua (lưỡi cong nhẹ ở 'zh', âm 'ao' kéo dài)",
    pos: "Động từ (Verb)",
    viMeaning: "Nắm vững, làm chủ, kiểm soát được (kiến thức, kỹ năng, phương pháp hoặc tình hình).",
    enMeaning: "To master; to grasp; to have a command of or control over.",
    nature: "Từ '掌' (lòng bàn tay) kết hợp với '握' (nắm chặt) tạo hình ảnh bàn tay nắm giữ chắc chắn đối tượng, từ hành động nắm vật cụ thể mở rộng sang nắm bắt tri thức và kiểm soát tình huống.",
    usage: "Dùng trong cả văn nói và văn viết; trang trọng đến trung tính. Thường dùng cho học tập, kỹ năng chuyên môn, ngoại ngữ và nắm bắt thông tin/tình hình.",
    grammar: "Chủ ngữ + 掌握 + Tân ngữ (方法/技术/情况/主动权). Không dùng trực tiếp cho cảm xúc bộc phát nhất thời.",
    collocations: [
      { zh: "掌握方法", py: "zhǎng wò fāng fǎ", vi: "nắm vững phương pháp" },
      { zh: "掌握主动权", py: "zhǎng wò zhǔ dòng quán", vi: "nắm quyền chủ động" },
      { zh: "熟练掌握", py: "shú liàn zhǎng wò", vi: "nắm vững thành thạo" },
      { zh: "掌握信息", py: "zhǎng wò xìn xī", vi: "nắm bắt thông tin" },
      { zh: "基本掌握", py: "jī běn zhǎng wò", vi: "nắm vững cơ bản" }
    ],
    basicEx: [
      { zh: "他已经掌握了这门语言的基本语法。", py: "Tā yǐ jīng zhǎng wò le zhè mén yǔ yán de jī běn yǔ fǎ.", vi: "Anh ấy đã nắm vững ngữ pháp cơ bản của ngôn ngữ này." },
      { zh: "我们要尽快掌握新的工作方法。", py: "Wǒ men yào jǐn kuài zhǎng wò xīn de gōng zuò fāng fǎ.", vi: "Chúng ta cần nắm vững phương pháp làm việc mới càng sớm càng tốt." }
    ],
    hsk5Ex: [
      { zh: "只有真正掌握核心规律，面对复杂题型时才不会慌乱。", py: "Zhǐ yǒu zhēn zhèng zhǎng wò hé xīn guī lǜ, miàn duì fù zá tí xíng shí cái bú huì huāng luàn.", vi: "Chỉ khi thực sự nắm vững quy luật cốt lõi, đối mặt với dạng bài phức tạp mới không hoảng loạn." },
      { zh: "项目负责人必须及时掌握市场动态，以便调整策略。", py: "Xiàng mù fù zé rén bì xū jí shí zhǎng wò shì chǎng dòng tài, yǐ biàn tiáo zhěng cè lüè.", vi: "Người phụ trách dự án phải kịp thời nắm bắt biến động thị trường để điều chỉnh chiến lược." }
    ],
    dialogue: [
      { zh: "A：这个软件你掌握得怎么样了？", py: "A: Zhè ge ruǎn jiàn nǐ zhǎng wò de zěn me yàng le?", vi: "A: Phần mềm này bạn nắm được đến mức nào rồi?" },
      { zh: "B：常用功能我都掌握了，还在练习高级技巧。", py: "B: Cháng yòng gōng néng wǒ dōu zhǎng wò le, hái zài liàn xí gāo jí jì qiǎo.", vi: "B: Các chức năng thường dùng mình đều nắm được rồi, đang luyện thêm kỹ năng nâng cao." }
    ],
    synonyms: ["熟悉 (shú xī - quen thuộc, nghiêng về biết rõ/quen mặt)", "精通 (jīng tōng - tinh thông, mức độ cao sâu hơn)"],
    antonyms: ["生疏 (shēng shū - xa lạ, kém quen thuộc)"],
    confused: ["掌握 vs 了解 (liǎo jiě - tìm hiểu/hiểu biết bước đầu, chưa hẳn đã vận dụng thành thạo)", "掌握 vs 控制 (kòng zhì - khống chế/kiểm soát, sắc thái mạnh và thường mang tính cưỡng chế/kỹ thuật)"],
    vnMistakes: "Người Việt hay dịch trực tiếp 'nắm' sang 拿 (ná) hoặc 抓 (zhuā) trong ngữ cảnh học kiến thức (ví dụ nói sai '拿知识'). Với kiến thức/kỹ năng/tình hình phải dùng 掌握.",
    mnemonic: "Hình ảnh đôi bàn tay (掌) siết chặt (握) chìa khóa tri thức để mở mọi cánh cửa kỹ năng.",
    thinkingQ: {
      q: "Tại sao trong câu '掌握汉语发音规律', ta dùng 掌握 mà không dùng 了解?",
      ans: "掌握 nhấn mạnh việc nắm chắc và vận dụng được quy luật, trong khi 了解 chỉ dừng ở mức biết sơ bộ.",
      expZh: "“掌握”强调深刻理解并能运用，“了解”侧重初步知道情况。",
      expPy: "“Zhǎng wò” qiáng diào shēn kè lǐ jiě bìng néng yùn yòng, “liǎo jiě” cè zhòng chū bù zhī dào qíng kuàng.",
      expVi: "“掌握” nhấn mạnh hiểu sâu và vận dụng được, còn “了解” nghiêng về bước đầu biết tình hình.",
      expEn: "“掌握” emphasizes deep grasp and application, whereas “了解” leans toward initial awareness."
    },
    art3d: { emoji: "🗝️✋📘", title: "3D Key & Hand Mastering Knowledge", desc: "Mô hình 3D bàn tay xanh dương đang cầm chắc chiếc chìa khóa vàng mở cuốn sách tri thức phát sáng." },
    hotTopics: ["教育 (Giáo dục)", "人工智能 (Trí tuệ nhân tạo)", "个人成长 (Phát triển bản thân)"]
  },
  "知识": {
    pinyin: "zhī shi",
    approxVi: "chư sư (âm 'shi' nhẹ thanh 5 trong từ ghép 知识)",
    pos: "Danh từ (Noun)",
    viMeaning: "Kiến thức, tri thức tích lũy qua học tập, nghiên cứu và thực tiễn.",
    enMeaning: "Knowledge; information and skills acquired through experience or education.",
    nature: "知 (biết, hiểu) kết hợp 识 (nhận biết, phân biệt), biểu thị hệ thống hiểu biết và nhận thức có tổ chức của con người.",
    usage: "Dùng rộng rãi trong văn nói, văn viết, giáo dục, học thuật và đời sống thường ngày.",
    grammar: "Thường làm tân ngữ cho 学习/积累/丰富/增长/普及. Chữ 识 ở đây đọc thanh nhẹ (shi).",
    collocations: [
      { zh: "丰富知识", py: "fēng fù zhī shi", vi: "làm phong phú kiến thức" },
      { zh: "增长知识", py: "zēng zhǎng zhī shi", vi: "mở mang kiến thức" },
      { zh: "基础知识", py: "jī chǔ zhī shi", vi: "kiến thức nền tảng" },
      { zh: "专业知识", py: "zhuān yè zhī shi", vi: "kiến thức chuyên ngành" },
      { zh: "知识结构", py: "zhī shi jié gòu", vi: "cấu trúc tri thức" }
    ],
    basicEx: [
      { zh: "阅读可以帮助我们增长知识。", py: "Yuè dú kě yǐ bāng zhù wǒ men zēng zhǎng zhī shi.", vi: "Đọc sách có thể giúp chúng ta mở mang kiến thức." },
      { zh: "她很重视打好基础知识。", py: "Tā hěn zhòng shì dǎ hǎo jī chǔ zhī shi.", vi: "Cô ấy rất coi trọng việc xây dựng kiến thức nền tảng vững chắc." }
    ],
    hsk5Ex: [
      { zh: "在信息爆炸的时代，筛选有效知识比死记硬背更重要。", py: "Zài xìn xī bào zhà de shí dài, shāi xuǎn yǒu xiào zhī shi bǐ sǐ jì yìng bèi gèng zhòng yào.", vi: "Trong thời đại bùng nổ thông tin, sàng lọc kiến thức hữu ích quan trọng hơn học vẹt." },
      { zh: "跨学科知识能够激发创新思维，解决单一视角难以应对的问题。", py: "Kuà xué kē zhī shi néng gòu jī fā chuàng xīn sī wéi, jiě jué dān yī shì jiǎo nán yǐ yìng duì de wèn tí.", vi: "Kiến thức liên ngành có thể khơi gợi tư duy sáng tạo, giải quyết vấn đề khó xử lý từ một góc nhìn đơn lẻ." }
    ],
    dialogue: [
      { zh: "A：这本工具书对备考HSK5有帮助吗？", py: "A: Zhè běn gōng jù shū duì bèi kǎo HSK5 yǒu bāng zhù ma?", vi: "A: Cuốn sách công cụ này có giúp ích cho việc ôn thi HSK5 không?" },
      { zh: "B：很有帮助，里面总结了很多实用知识。", py: "B: Hěn yǒu bāng zhù, lǐ miàn zǒng jié le hěn duō shí yòng zhī shi.", vi: "B: Rất có ích, trong đó tổng kết nhiều kiến thức thực tế." }
    ],
    synonyms: ["学问 (xué wen - học vấn, thiên về học thuật sâu rộng)", "常识 (cháng shí - kiến thức thường thức phổ thông)"],
    antonyms: ["无知 (wú zhī - sự thiếu hiểu biết / vô tri)"],
    confused: ["知识 vs 智慧 (zhì huì - trí tuệ, sự khôn ngoan và thấu suốt sâu sắc trong ứng xử/quyết định)", "知识 vs 信息 (xìn xī - thông tin, dữ liệu rời rạc chưa qua hệ thống hóa)"],
    vnMistakes: "Đọc sai thanh điệu của 识 thành shí (thanh 2) thay vì thanh nhẹ shi trong 知识.",
    mnemonic: "Biết (知) và nhận diện rõ (识) tạo thành kho tàng kiến thức (知识).",
    thinkingQ: {
      q: "Điểm khác biệt cốt lõi giữa 知识 và 智慧 là gì?",
      ans: "知识 là tri thức/thông tin được học và tích lũy; 智慧 là trí tuệ vận dụng tri thức linh hoạt và sáng suốt trong thực tế.",
      expZh: "“知识”重在积累与掌握，“智慧”重在融会贯通与明智抉择。",
      expPy: "“Zhī shi” zhòng zài jī lěi yǔ zhǎng wò, “zhì huì” zhòng zài róng huì guàn tōng yǔ míng zhì jué zé.",
      expVi: "“知识” chú trọng tích lũy và nắm bắt, còn “智慧” chú trọng vận dụng thấu suốt và lựa chọn sáng suốt.",
      expEn: "“知识” focuses on accumulated knowledge, while “智慧” focuses on wise insight and judgment."
    },
    art3d: { emoji: "📚💡🌱", title: "3D Books & Sprouting Lightbulb", desc: "Mô hình 3D chồng sách xanh ngọc với bóng đèn vàng ấm thắp sáng mầm cây non." },
    hotTopics: ["教育 (Giáo dục)", "科技 (Công nghệ)", "个人成长 (Phát triển bản thân)"]
  }
};

function buildWordProfile(word, indexInDay, dayObj) {
  if (CURATED_WORD_DETAILS[word]) {
    return { word, indexInDay, day: dayObj.day, topicZh: dayObj.topicZh, topicVi: dayObj.topicVi, ...CURATED_WORD_DETAILS[word] };
  }
  const pyFallback = `cí huì (${word})`;
  return {
    word,
    indexInDay,
    day: dayObj.day,
    topicZh: dayObj.topicZh,
    topicVi: dayObj.topicVi,
    pinyin: pyFallback,
    approxVi: `từ vựng HSK5 chủ đề ${dayObj.topicVi} (${word})`,
    pos: "Từ vựng HSK5 (Danh từ / Động từ / Tính từ)",
    viMeaning: `Nghĩa HSK5 gắn với chủ đề "${dayObj.topicVi}" — biểu đạt khái niệm "${word}" chính xác theo ngữ cảnh.`,
    enMeaning: `HSK5 target expression "${word}" within the "${dayObj.topicZh}" domain; check context carefully.`,
    nature: `Từ "${word}" thuộc nhóm từ vựng chủ đề ${dayObj.topicZh} (${dayObj.topicVi}), dùng để diễn đạt ý nghĩa cốt lõi chính xác trong giao tiếp và bài thi HSK5.`,
    usage: `Sử dụng trong văn nói và văn viết trình độ trung cao cấp (HSK5), đặc biệt phù hợp với ngữ cảnh ${dayObj.topicVi}.`,
    grammar: `Đặt đúng vị trí thành phần câu tiếng Trung; kết hợp với trạng ngữ mức độ hoặc tân ngữ phù hợp ngữ nghĩa của "${word}".`,
    collocations: [
      { zh: `${word}问题`, py: `${pyFallback} wèn tí`, vi: `vấn đề liên quan đến ${word}` },
      { zh: `重视${word}`, py: `zhòng shì ${pyFallback}`, vi: `coi trọng ${word}` },
      { zh: `加强${word}`, py: `jiā qiáng ${pyFallback}`, vi: `tăng cường ${word}` },
      { zh: `关于${word}`, py: `guān yú ${pyFallback}`, vi: `về ${word}` },
      { zh: `提高${word}`, py: `tí gāo ${pyFallback}`, vi: `nâng cao ${word}` }
    ],
    basicEx: [
      { zh: `今天我们一起学习“${word}”。`, py: `Jīn tiān wǒ men yì qǐ xué xí “${pyFallback}”.`, vi: `Hôm nay chúng ta cùng học từ “${word}”.` },
      { zh: `老师用简单的例子解释了“${word}”。`, py: `Lǎo shī yòng jiǎn dān de lì zi jiě shì le “${pyFallback}”.`, vi: `Thầy/cô giải thích từ “${word}” bằng ví dụ đơn giản.` }
    ],
    hsk5Ex: [
      { zh: `在${dayObj.topicZh}的相关讨论中，“${word}”是一个关键表达。`, py: `Zài ${dayObj.topicZh} de xiāng guān tǎo lùn zhōng, “${pyFallback}” shì yí gè guān jiàn biǎo dá.`, vi: `Trong thảo luận liên quan đến ${dayObj.topicVi}, “${word}” là cách diễn đạt then chốt.` },
      { zh: `合理运用“${word}”能让表达更加准确自然。`, py: `Hé lǐ yùn yòng “${pyFallback}” néng ràng biǎo dá gèng jiā zhǔn què zì rán.`, vi: `Vận dụng hợp lý “${word}” giúp diễn đạt chính xác và tự nhiên hơn.` }
    ],
    dialogue: [
      { zh: `A：你觉得“${word}”在句子里怎么用最合适？`, py: `A: Nǐ jué de “${pyFallback}” zài jù zi lǐ zěn me yòng zuì hé shì?`, vi: `A: Bạn thấy dùng “${word}” trong câu thế nào cho phù hợp nhất?` },
      { zh: `B：结合上下文来理解“${word}”，意思就很清楚了。`, py: `B: Jié hé shàng xià wén lái lǐ jiě “${pyFallback}”, yì si jiù hěn qīng chu le.`, vi: `B: Kết hợp ngữ cảnh để hiểu “${word}” thì nghĩa sẽ rất rõ ràng.` }
    ],
    synonyms: [`相关表达 (${word} - dùng trong ngữ cảnh tương đồng)`, `近义词组 (cần đối chiếu sắc thái trước khi thay thế)`],
    antonyms: [`相反概念 (tùy theo ngữ cảnh đối lập cụ thể của ${word})`],
    confused: [`易混词对比 A vs B (phân biệt sắc thái và vị trí ngữ pháp của ${word})`, `语境误用提示 (tránh dịch word-by-word từ tiếng Việt)`],
    vnMistakes: `Chú ý thanh điệu chuẩn của "${word}" và không dịch cứng nhắc từng chữ từ tiếng Việt sang tiếng Trung.`,
    mnemonic: `Gắn "${word}" với hình ảnh thực tế của chủ đề "${dayObj.topicVi}" và ôn lại theo chu kỳ Spaced Repetition.`,
    thinkingQ: {
      q: `Khi gặp "${word}" trong bài đọc HSK5, bước đầu tiên bạn nên làm gì để xác định nghĩa chuẩn?`,
      ans: `Xác định từ loại, thành phần câu và cụm từ đi kèm của "${word}" trong ngữ cảnh trước khi chọn nghĩa.`,
      expZh: `结合词性、搭配与上下文语境判断“${word}”的具体含义。`,
      expPy: `Jié hé cí xìng, dā pèi yǔ shàng xià wén yǔ jìng pàn duàn “${pyFallback}” de jù tǐ hán yì.`,
      expVi: `Kết hợp từ loại, kết hợp từ và ngữ cảnh để xác định nghĩa cụ thể của “${word}”.`,
      expEn: `Analyze part of speech, collocations, and context around “${word}” to determine exact meaning.`
    },
    art3d: { emoji: "🎯✨📘", title: `3D Concept Card: ${word}`, desc: `Mô hình 3D sinh động tông xanh dương – xanh lá – vàng cam minh họa từ "${word}" trong chủ đề ${dayObj.topicVi}.` },
    hotTopics: [`${dayObj.topicZh} (${dayObj.topicVi})`, "个人成长 (Phát triển bản thân)", "社会 (Xã hội)"]
  };
}

function getDayWords(dayNum) {
  const dayObj = ROADMAP_30_DAYS.find((d) => d.day === dayNum) || ROADMAP_30_DAYS[0];
  return dayObj.words.map((w, idx) => buildWordProfile(w, idx + 1, dayObj));
}
