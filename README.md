# 托福雅思备考工作台

逐词核对进度见 [全库音标与释义进度](docs/lexicon-progress.md)：累计释义核对 8,924 词、音标核对 8,924 个内置词，两项均完成 8,924 词。每词保留来源与日期，待复核不计入完成。通常每批 100 词；批次 033 为托福高频最后 41 词。累计新增 1,000 词统一推送，本轮新增 1,141 词已通过检查并本地提交；2026-11-22 推送因 GitHub HTTPS 连接失败尚未发布，网站仍为上一发布版本。音标区分英美音及词性、义项读音；扬声器仍为浏览器语音合成，非词典录音。

核心精编 350 词和托福高频 1,946 词现已全部核对完成。本次于 2026-11-22 完成 sick 至 zone 的剩余 341 词，研究记录见 [030](docs/batch030-research.json)、[031](docs/batch031-research.json)、[032](docs/batch032-research.json)、[033](docs/batch033-research.json)。保留同形异音、地区变体、词性及语域标记，补充原创义项例句。运行 `node tools/check_toefl_final.js` 可检查全部剩余词的队列、来源和集成情况。本轮仅核对核心精编与托福高频；雅思独有高频词及其他词条仍在待核队列中。2026-11-25 起继续核对托福次高频、中频、低频剩余约 4,000 词：剑桥网站对自动访问启用安全验证，改以 Oxford Learner's Dictionaries（OALD）为来源，英美音逐字照录同页 IPA（北美音按 OALD 现行记法保留 /əʊ/）。批次 034 完成次高频 100 词，automated、obsessed、prescribed、troubling 因 OALD 无独立词条列为待复核，见 [034](docs/batch034-research.json)，运行 `node tools/check_batch034.js` 检查。批次 035 完成次高频 conjure 至 degradation 100 词，见 [035](docs/batch035-research.json)，运行 `node tools/check_batch035.js` 检查。批次 036 完成次高频 degrade 至 dual 100 词，destine 因 OALD 无独立词条列为待复核，见 [036](docs/batch036-research.json)，运行 `node tools/check_batch036.js` 检查。批次 037 完成次高频 dubious 至 extinction 100 词，endeavor 因 OALD 以 endeavour 立目列为待复核，见 [037](docs/batch037-research.json)，运行 `node tools/check_batch037.js` 检查。批次 038 完成次高频 eyewitness 至 gospel 100 词，favored、functioning、furnishing、geographic 因 OALD 无独立词条列为待复核，见 [038](docs/batch038-research.json)，运行 `node tools/check_batch038.js` 检查。批次 039 完成次高频 gossip 至 implicate 100 词，harbor、homemade 因 OALD 以 harbour、home-made 立目列为待复核，见 [039](docs/batch039-research.json)，运行 `node tools/check_batch039.js` 检查。批次 040 完成次高频 imposing 至 ledge 100 词，见 [040](docs/batch040-research.json)，运行 `node tools/check_batch040.js` 检查。批次 041 完成次高频 leisure 至 moist 100 词，marvelous、meager 因 OALD 以 marvellous、meagre 立目列为待复核，见 [041](docs/batch041-research.json)，运行 `node tools/check_batch041.js` 检查。批次 042 完成次高频 moisture 至 palette 100 词，nontraditional 因 OALD 无独立词条、odor 因 OALD 以 odour 立目列为待复核，见 [042](docs/batch042-research.json)，运行 `node tools/check_batch042.js` 检查。批次 043 完成次高频 pamphlet 至 prejudice 100 词，paralyze、paycheck、postwar 因 OALD 以 paralyse、paycheque、post-war 立目列为待复核，见 [043](docs/batch043-research.json)，运行 `node tools/check_batch043.js` 检查。批次 044 完成次高频 premature 至 regimen 100 词，recount 因 OALD 词条页未取到列为待复核，见 [044](docs/batch044-research.json)，运行 `node tools/check_batch044.js` 检查。批次 045 完成次高频 rehearse 至 seep 100 词，rigor、runoff、savor 因 OALD 以 rigour、run-off、savour 立目列为待复核，见 [045](docs/batch045-research.json)，运行 `node tools/check_batch045.js` 检查。批次 046 完成次高频 selfish 至 stab 100 词，shining、soaring、soy、soybean 因 OALD 无独立词条列为待复核，见 [046](docs/batch046-research.json)，运行 `node tools/check_batch046.js` 检查。批次 047 完成次高频 stabilize 至 tense 100 词，standardized 因 OALD 无独立词条列为待复核，见 [047](docs/batch047-research.json)，运行 `node tools/check_batch047.js` 检查。批次 048 完成次高频 tentative 至 vault 100 词，vantage 因 OALD 无独立词条列为待复核，见 [048](docs/batch048-research.json)，运行 `node tools/check_batch048.js` 检查。批次 049 完成次高频收尾及中频 veer 至 chateau 100 词，至此次高频队列全部完成；vigor、woods 及 approaching 等 12 词因 OALD 无对应独立词条列为待复核，见 [049](docs/batch049-research.json)，运行 `node tools/check_batch049.js` 检查。批次 050 完成中频 checkout 至 conventionally 100 词，checkup、clamor、compressed 暂列待复核，见 [050](docs/batch050-research.json)，运行 `node tools/check_batch050.js` 检查。批次 051 完成中频 conversational 至 detrimental 100 词，crisscross 暂列待复核，见 [051](docs/batch051-research.json)，运行 `node tools/check_batch051.js` 检查。批次 052 完成中频 deviate 至 embroidery 100 词，dietitian、disorganize、diversified 暂列待复核，见 [052](docs/batch052-research.json)，运行 `node tools/check_batch052.js` 检查。批次 053 完成中频 embryonic 至 fencing 100 词，enthrall 暂列待复核，见 [053](docs/batch053-research.json)，运行 `node tools/check_batch053.js` 检查。批次 054 完成中频 fender 至 glazed 100 词，fervor、flickering、geologic 暂列待复核，见 [054](docs/batch054-research.json)，运行 `node tools/check_batch054.js` 检查。批次 055 完成中频 gleam 至 impassioned 100 词，见 [055](docs/batch055-research.json)，运行 `node tools/check_batch055.js` 检查。批次 056 完成中频 impassive 至 invaluable 100 词，installment、instill、interconnected、interlocking 暂列待复核，见 [056](docs/batch056-research.json)，运行 `node tools/check_batch056.js` 检查。批次 057 完成中频 inverse 至 mammalian 100 词，jeweler、luster 暂列待复核，见 [057](docs/batch057-research.json)，运行 `node tools/check_batch057.js` 检查。批次 058 完成中频 mammoth 至 oracle 100 词，millimeter、newsstand、nonfiction、nonverbal、nonviolence 暂列待复核，见 [058](docs/batch058-research.json)，运行 `node tools/check_batch058.js` 检查。批次 059 完成中频 orator 至 prelude 100 词，pedagogical 暂列待复核，见 [059](docs/batch059-research.json)，运行 `node tools/check_batch059.js` 检查。批次 060 完成中频 preponderance 至 reimburse 100 词，projecting、protruding、rancor、reigning 暂列待复核，见 [060](docs/batch060-research.json)，运行 `node tools/check_batch060.js` 检查。批次 061 完成中频 rejuvenate 至 selfishness 100 词，revered、scuba 暂列待复核，见 [061](docs/batch061-research.json)，运行 `node tools/check_batch061.js` 检查。批次 062 完成中频 semblance 至 subsist 100 词，sloping、splendor、submerged 暂列待复核，见 [062](docs/batch062-research.json)，运行 `node tools/check_batch062.js` 检查。批次 063 完成中频 subsistence 至 trilogy 100 词，surging、tranquility 暂列待复核，见 [063](docs/batch063-research.json)，运行 `node tools/check_batch063.js` 检查。批次 064 完成中频 trolley 至 wholesome 100 词，trove、unfavorable、valor 暂列待复核，见 [064](docs/batch064-research.json)，运行 `node tools/check_batch064.js` 检查。批次 065 完成中频收尾及低频 willow 至 dawdle 100 词，woolen、acoustical、cacti 等 15 词暂列待复核，见 [065](docs/batch065-research.json)，运行 `node tools/check_batch065.js` 检查。批次 066 完成低频 debilitate 至 facetious 100 词，dawning、debauch、declivity 等 24 词暂列待复核，见 [066](docs/batch066-research.json)，运行 `node tools/check_batch066.js` 检查。批次 067 完成低频 factitious 至 idiomatic 100 词，factious、fagot、famish 等 18 词暂列待复核，见 [067](docs/batch067-research.json)，运行 `node tools/check_batch067.js` 检查。批次 068 完成低频 igneous 至 mockingbird 100 词，impassible、imprecate、improviser 等 26 词暂列待复核，见 [068](docs/batch068-research.json)，运行 `node tools/check_batch068.js` 检查。批次 069 完成低频 moiety 至 rayon 100 词，nonhuman、nonprofessional、notate 等 21 词暂列待复核，见 [069](docs/batch069-research.json)，运行 `node tools/check_batch069.js` 检查。批次 070 完成低频 recapitulate 至 temperance 100 词，rebroadcast、recompose、reformism 等 28 词暂列待复核，见 [070](docs/batch070-research.json)，运行 `node tools/check_batch070.js` 检查。批次 071 完成低频 temporize 至 space shuttle 95 词，theist、thousandfold 等 42 词暂列待复核；托福可审核词至此全部完成，见 [071](docs/batch071-research.json)，运行 `node tools/check_batch071.js` 检查。批次 072 完成雅思 advertising 至 development 100 词，见 [072](docs/batch072-research.json)，运行 `node tools/check_batch072.js` 检查。批次 073 完成雅思 diary 至 fire 100 词，favor、favorite 因 OALD 以英式拼写立目暂列待复核，见 [073](docs/batch073-research.json)，运行 `node tools/check_batch073.js` 检查。批次 074 完成雅思 fish 至 improvement 100 词，见 [074](docs/batch074-research.json)，运行 `node tools/check_batch074.js` 检查。批次 075 完成雅思 in 至 million 100 词，见 [075](docs/batch075-research.json)，运行 `node tools/check_batch075.js` 检查。批次 076 完成雅思 mind 至 port 100 词，neighboring、percent 因 OALD 以英式拼写立目、Olympic 因 OALD 无独立词条暂列待复核，见 [076](docs/batch076-research.json)，运行 `node tools/check_batch076.js` 检查。批次 077 完成雅思 portfolio 至 size 100 词，sales 因 OALD 无独立词条暂列待复核，见 [077](docs/batch077-research.json)，运行 `node tools/check_batch077.js` 检查。批次 078 完成雅思 skiing 至 treaty 100 词，starting、States 因 OALD 无独立词条暂列待复核，见 [078](docs/batch078-research.json)，运行 `node tools/check_batch078.js` 检查。批次 079 完成雅思 tree 至 defiance 100 词，进入雅思 i2 队列；boots 因 OALD 无独立词条暂列待复核，见 [079](docs/batch079-research.json)，运行 `node tools/check_batch079.js` 检查。批次 080 完成雅思 despair 至 justification 100 词，enrollment 因 OALD 以 enrolment 立目暂列待复核，见 [080](docs/batch080-research.json)，运行 `node tools/check_batch080.js` 检查。批次 081 完成雅思 kidney 至 pharmaceutical 100 词，layoff 因 OALD 以 lay-off 立目、marks、mills 因 OALD 无独立词条暂列待复核，见 [081](docs/batch081-research.json)，运行 `node tools/check_batch081.js` 检查。批次 082 完成雅思 pharmacy 至 uneven 100 词，printed、recycled、roommate、sleeping、traveling 暂列待复核，见 [082](docs/batch082-research.json)，运行 `node tools/check_batch082.js` 检查。批次 083 完成雅思 unhealthy 至 gloss 100 词，birds、forbes 暂列待复核，见 [083](docs/batch083-research.json)，运行 `node tools/check_batch083.js` 检查。批次 084 完成雅思 guild 至 piety 100 词，irrespective、memorise 暂列待复核，见 [084](docs/batch084-research.json)，运行 `node tools/check_batch084.js` 检查。批次 085 完成雅思 pimple 至 whilst 100 词，rivers、speaking、stairs、touring、walls 暂列待复核，见 [085](docs/batch085-research.json)，运行 `node tools/check_batch085.js` 检查。批次 086 完成雅思 wording 至 sulphur 100 词，见 [086](docs/batch086-research.json)，运行 `node tools/check_batch086.js` 检查。批次 087 完成雅思 superintend 至 tours 100 词；其中 73 个复数或变形词按用户确认的方式处理：来源指向 OALD 原形词条，读音由原形音标加规则词尾推导并在标签中注明，见 [087](docs/batch087-research.json)，运行 `node tools/check_batch087.js` 检查。批次 088 完成雅思及托福变形词 products 至 blocks 100 词（来源指向 OALD 原形词条，读音由原形音标加规则词尾推导），见 [088](docs/batch088-research.json)，运行 `node tools/check_batch088.js` 检查。批次 089 完成雅思及托福变形词 bones 至 residents 100 词（来源指向 OALD 原形词条，读音由原形音标加规则词尾推导），见 [089](docs/batch089-research.json)，运行 `node tools/check_batch089.js` 检查。批次 090 完成雅思及托福变形词 resources 至 rows 81 词（来源指向 OALD 原形词条，读音由原形音标加规则词尾推导），以及 favor 至 tranquility 19 个美式拼写（来源指向 OALD 英式立目词条，音标照录），见 [090](docs/batch090-research.json)，运行 `node tools/check_batch090.js` 检查。批次 091 为收尾批次，完成 53 词（用户 2026-11-28 同意）：clamor 等 15 个美式拼写、homemade 等 21 个拼写变体（来源指向 OALD 立目词条，音标照录），以及 children、geographic 等 17 个不规则复数或变体（音标照录 OALD 原形词条所列读音）；其余约 150 词 OALD 无词条，继续待复核，见 [091](docs/batch091-research.json)，运行 `node tools/check_batch091.js` 检查。

词库来源与核查记录见 [释义来源检查](docs/definition-audit.md)。ECDICT 导入释义和 AI 精编释义均存在尚未逐词核实的内容；已核对的修订及词典链接保存在 `js/definition-reviews.js`。运行 `node tools/audit_definitions.js --write` 可重新扫描全部内置词条，生成来源和待核查项报告。

面向 2026 新版托福（TOEFL iBT）的备考网页，同时提供雅思词汇，并可以导入课程老师布置的单词。纯静态页面，不需要安装任何东西，也不需要注册账号，用浏览器打开即可。

**在线使用**：https://looffeeuu.github.io/toefl-ielts-prep/

**产品介绍**：[托福雅思备考工作台 · 产品介绍](https://claude.ai/artifact/X1xbT1wKjELevyxXd6xuqM)（第一次用建议先看这篇：功能一览、快速开始、常见问题和反馈方式）

## 给同学的使用说明

- 完整的使用介绍见上面的[产品介绍](https://claude.ai/artifact/X1xbT1wKjELevyxXd6xuqM)，下面是要点
- 直接打开上面的网址就能用。第一次打开时选择托福或雅思，页面上只显示这个考试的内容，之后可以在右上角随时切换。也可以直接打开 https://looffeeuu.github.io/toefl-ielts-prep/#ielts/vocab 或 `#toefl/vocab` 进入对应考试
- 每个人的背词进度和练习记录只保存在自己的浏览器里，互不影响，也不会上传到任何服务器
- 换电脑或换浏览器前，在「设置 → 学习数据」导出备份，到新地方再导入
- 背老师布置的单词：词汇页左栏「我的词表 · 导入老师布置的单词」，粘贴单词或选择 txt / csv 文件。导入后点「只背这个」就会按随机顺序背
- 把词表发给同学：在「我的词表」里点「分享链接」，把链接发出去；对方打开后先预览，确认后保存到他自己的浏览器。也可以点「下载」把词表存成 txt 文件发送
- AI 讲解和批改需要自己的 Claude API Key（在「设置」里填写），不填也能使用其他所有功能

## 内测与反馈

- 右上角可以切换外观：跟随系统、浅色、深色（设置页「外观」里也能改），选择会记住
- 字体大小有小、中、大三档：在设置页「外观」里选，手机背单词时顶栏也能直接切换，对所有页面生效
- 手机上背单词是全屏模式：点「开始背单词」进入，单词固定从顶部显示，打分按钮固定在底部，只有中间的释义滚动；点左上角「退出」或手机返回键随时退出，已经背过的都会保存
- 手机上的词库是上下滚动的列表，不用左右滑：每个词显示音标、释义和同义替换，点开看完整词条；词表用下拉框选，搜索框滚动时固定在顶部
- 手机上做测验也是全屏：「确认 / 下一题」固定在底部，拼写题弹出键盘时按钮停在键盘上方；中途退出后可以「继续测验」（刷新或关掉页面也不会丢，保留 3 天）
- 第一次打开时，选择考试的页面下方有「使用前请先看一下」，设置页里也有同样的说明
- 在微信、QQ、微博、支付宝、钉钉、飞书里打开时，页面顶部会提示改用浏览器打开（这些内置浏览器不支持朗读和录音）
- 有学习记录、且超过 7 天没有导出备份时，页面顶部会提醒备份，可以一键导出或推迟 7 天
- 每道题的解析里有「这题有问题」，词条详情里有「词条有误」，写作复盘页有「题目或范文有问题」：点击后自动复制题目信息、你的答案、正确答案、版本号和浏览器信息，测试者粘贴到微信发给你即可；设置页可以「复制环境信息」
- 维护者：发布新版本时修改 `js/beta.js` 里的 `App.VERSION`；如果有问卷或邮箱，把地址填进 `App.FEEDBACK_URL`，提示里会出现「打开反馈页」
- 打开时先加载约 0.5 MB（压缩后，含词库的单词和释义），随后在后台加载音标、例句和其他模块，共约 1.7 MB。之后再打开直接用本机保存的文件，不用等网络。8 秒还没加载完会提示可能是网络问题，文件加载失败会直接说明原因

## 离线使用与添加到主屏幕

- 联网打开一次、等几秒，设置页「离线使用」显示「已可离线使用」后，没有网络也能打开、背单词和做题。AI 讲解和语音识别仍需要联网
- **iPhone / iPad**：用 Safari 打开，点「分享」→「添加到主屏幕」。主屏幕版和 Safari 的学习记录是分开的，已有记录的话先导出备份，再到主屏幕版里导入
- **安卓**：用 Chrome 或 Edge 打开，在设置页点「添加到主屏幕」，或者用浏览器菜单里的「添加到主屏幕 / 安装应用」。学习记录和浏览器里共用
- 有新版本时会在后台下载，下载完页面顶部提示刷新
- 维护者：**改了任何 js 或 css 后都要运行 `node tools/stamp_versions.js`**，否则用户会一直用旧文件（`node tools/build_lexicon.js` 会顺带运行）。本地调试默认不启用离线缓存，要测试时在网址后加 `?sw=1`

## 已有模块

页面按考试分开：托福有词汇、口语、阅读、听力、写作、考点；雅思有词汇、口语、阅读、听力、写作和考点（雅思考试结构、评分规则、官方资源和各部分考点）。「我的词表」和设置两边共用。

### 词汇
- 词库跟随右上角选择的考试：托福页面用托福词库，雅思页面用雅思词库，本轮词库、测验范围、词库浏览和进度统计都只针对当前考试；两套词库共有的词（约 2,700 个）共用同一张卡片，背过一次两边都算
- **雅思词库**：5,026 词，整理自 ECDICT 中标注为雅思的词条，按词频分为高频、次高频、中频、低频，每 200 词一组。和托福重复的词带托福词库里的例句与同义替换
- **我的词表**（导入自定义词表）：
  - 粘贴文字或上传 txt / csv 文件，每行一个词，可以带词性和中文释义（如 `abandon 放弃`、`1. abandon v. 放弃`），也可以从 Excel 复制两列直接粘贴，或者只给单词。csv 文件 UTF-8 和 GBK 编码都能识别
  - 导入前先预览：内置词库里有的词直接使用词库的释义、例句和背词进度；其他词用离线词典（约 1.9 万词，打开导入窗口时才加载）补全释义；仍然查不到的可以手动填写，或者用 AI 补全。词表里自带的释义和词库不同时，卡片上会额外显示「词表释义」
  - 导入后可以「只背这个」（随机顺序），也可以在「本轮词库」里和内置词表一起勾选；测验和词库浏览里也能选到
  - 词表可以重命名、删除、下载成 txt，或生成分享链接（词表压缩后放在网址里，不经过服务器）；词表随背词进度一起导出备份
- 托福共 6,973 词，分为五组：
  - **核心精编** 350 词：按阅读常考话题分为 10 组，每个词带中文释义、同义替换和学术例句
  - **高频 / 次高频 / 中频 / 低频**：6,623 词，整理自开源词典 ECDICT 中标注为托福的词条，按词频排序，每 200 词一组，带音标和中文释义。其中 3,850 个学术常用词另外补写了同义替换和例句（高频、次高频和中频的学术词基本覆盖，低频补写了 376 个偏学术的词）
- 多词性的词（vt. 和 vi. 也分开算）每个常用词性都有一句例句，卡片上按词性分行显示释义和例句，目前共 718 个词
- 托福和雅思词库的 9,075 个词全部有例句：原来只有释义的 4,875 个词由 `js/words-ex-*.js` 补上（原创例句，只补例句、不改释义）
- **记忆线索**：1,816 个词（核心精编 314 个、精编补充 1,068 个、扩展词库和雅思词库里的学术词 434 个）有人工编写的记忆线索，只给词根真正有助于记忆的词——拆分（如 re · tain）、各部分的意思怎样串成词义、以及常见的同根词（词库里有的可以点开）。背词时翻开答案前只显示拆分，翻开后显示完整线索（`js/words-memo-*.js`，`tools/check_memo.js` 检查）
- 其他派生词和合成词（如 un + happy、class + room）自动拆成词库里已有的词，只在两者释义对得上时显示（`js/word-parts.js`）
- **不规则动词**：词库里约 140 个不规则动词（go、undergo、withdraw…）在音标下面标出过去式和过去分词，两种写法都常见的都列出（learned / learnt），用法不同时加说明（hang 表示「绞死」时用 hanged）；做题查词时 underwent 这类变形也能找到原形（`js/irregular-verbs.js`）
- **常用搭配**：6306 个词列出常用搭配和中文释义。动词给介词、副词搭配和动宾搭配（live up to / make a decision），名词、形容词给固定搭配（provide evidence / vulnerable to … / reach a consensus），一个词兼有多种词性时各种用法都列；没有常用搭配的词不写（`js/words-phrase-*.js`）
- **一词多义例句**：1484 个同一词性下意思差别很大的词（bank 银行 / 河岸、shed 流泪 / 蜕皮 / 裁员），每个意思配一句例句并标出是哪个意思，近义的义项不算（`js/words-sense-*.js`）。`tools/check_phrases.js` 检查每条搭配里都有这个词（或它的变形）、每句例句都包含这个词
- 「本轮设置」里可以多选本轮要背的词表（整组或单个 200 词词表），新词可按词表顺序或随机出现（随机顺序固定，点「重新打乱」才会变）
- 新词默认跳过中考词汇（可以在学习设置里改成同时跳过高考词汇，或不跳过）
- 间隔重复背词：翻卡后选「不认识 / 模糊 / 认识 / 太简单」，自动安排下次复习时间
- 已经会的词可以直接点卡片下方的「这个词我已经掌握了」（快捷键 M），不用等复习间隔累积到 21 天；新词这样跳过不占当天的新词名额，60 天后再抽查一次，可以撤销。词详情里也能标为已掌握或取消
- **分析**标签页：已学、已掌握（含手动）、学习中、近 7 天复习记住率、测验正确率，以及经常忘记的词、经常拼错的词（附你写错的拼法）、容易混淆的词、还不稳的词、做题时查过的词，每组可以一键「集中复习」；词详情里也会显示这个词的个人记录
- 做题后的复盘：托福阅读、托福听力原文，雅思阅读和听力交卷后的原文，以及托福和雅思写作的范文里，词库单词（含「我的词表」）用虚线标出，正在学的词用实线标出，点击即可查看释义、加入背词
- 三种测验：看词选义、同义替换（仿托福阅读词汇题）、听写拼写；答错的词自动回到复习队列。选择题先选中、再按 Enter（或再点一次）确认，避免手滑；拼写题可以「提示一个字母」或「忘记了，看答案」
- 打分点错了可以撤销上一次：词会回到答案页，重新打分即可，当天的统计也会还原（电脑上快捷键 Z）
- 手机全屏背词时，点卡片空白处也能翻开答案
- 快捷键：空格翻卡，1–4 打分，Z 撤销，P 发音

### 口语（新版题型）
- **听后复述 Listen and Repeat**：9 套场景，每套 7 句由短到长；每句只播放一次，提示音后 8–12 秒复述。练完后逐词对比，标出漏掉的词并给出完整度
- **模拟面试 Take an Interview**：11 个话题，每个 4 题，无准备时间，每题 45 秒。练完后可以回放录音、修改识别文字、查看词数和语速，每题附参考思路
- 录音只保存在当前页面里，关掉页面就没有了

### 托福模考（考场模式）
- 导航栏「模考」：可以考完整的四个部分（阅读 → 听力 → 写作 → 口语，约 75 分钟），也可以只考其中一部分
- 仿照机考的流程和界面：全屏进行，顶部状态栏显示部分、模块、题号和倒计时（可以 Hide Time），一屏一题
  - 阅读：两个自适应模块各 12 分钟，模块内可以 Back / Next，Review 页面查看哪些题没答并跳转
  - 听力：两个自适应模块，录音只播放一次，每题有作答时限，只能往后
  - 写作：组句 10 题（6 分 50 秒）、写邮件（7 分钟）、学术讨论（10 分钟），编辑框有 Cut / Paste / Undo / Redo 和隐藏字数
  - 口语：听后复述 7 句、模拟面试 4 题，提示音后自动录音
- 结束后显示各部分结果，可以逐题看解析、回放口语录音；阅读、听力、组句结果计入各模块的题型统计
- 界面是本站自己设计的，不使用 ETS 的标志和品牌样式；新版托福没有公开的分数换算，这里只给正确率

### 雅思模考（考场模式）
- 雅思导航栏「模考」：完整模考按 听力 → 阅读 → 写作 的顺序连续进行（约 2 小时 30 分钟），也可以只考其中一部分；口语在「口语」里做完整模拟
- 仿照雅思机考界面：全屏，顶部倒计时（可隐藏）、A−/A+ 调字号、一键切换深浅色
  - 底部按 Part 排列的题号导航：已答的题会标出，点题号跳到对应的题，勾选 Review 标记待检查的题，左右箭头逐题移动
  - 阅读：左文右题，中间分隔条可以拖动；选中文章里的文字可以高亮，切换 Part 后仍然保留；60 分钟到时自动交卷
  - 听力：每部分 30 秒看题时间，录音只播放一次，可以边听边答、查看其他 Part；四部分结束后 2 分钟检查时间
  - 写作：Task 1 与 Task 2 共用 60 分钟，底部切换并显示字数，左边题目和图表、右边作答
- 结束后显示听力、阅读的大致分数段和逐题解析，写作的自动检查和范文；结果计入雅思各模块的记录

### 剑桥真题答题卡
- 雅思导航栏「真题」：对照自己手上的《剑桥雅思》1–21 做题。选书、套题和部分（听力 / 学术类阅读 / 培训类阅读），在 40 格答题卡上计时填写答案
- 交卷后录入书上的答案（可以一次粘贴全部，多个可接受答案用 / 分开，题型可按范围批量设置），自动判分；听力和学术类阅读按参考分数线换算分数段
- 判断题可以写 T / F / NG、Y / N / NG；同一套题再做时自动判分
- 错题可以选错因（拼写、超字数、没认出同义替换、没定位到等），首页汇总常见错因和各题型正确率，并用表格显示 21 本书每套题的完成情况
- **本站不收录也不分发书中的文章、录音、题目或答案**，需要用户自己有纸质书或正版电子版；录入的答案只保存在用户自己的浏览器里

### 雅思口语
- **Part 1 日常问答**：16 个话题，每个 4 题（学习或工作、家乡、住所三个是考试开头常问的身份类话题）。考官提问只有声音，每题最多录 40 秒，说完按空格进入下一题
- **Part 2 话题卡**：13 张。1 分钟准备时间，旁边可以记笔记（陈述时笔记仍然可见）；然后最多讲 2 分钟，进度条上标出 1 分钟的位置；讲完有一个简短追问
- **Part 3 深入讨论**：13 组，每组 4 题，接对应的 Part 2 话题，每题最多 75 秒
- **完整模拟**：按真实顺序随机抽题，Part 1 先问一个身份类话题 4 题、再问两个其他话题各 3 题，然后 Part 2 和同一主题的 Part 3，共 16 题，约 12–15 分钟
- 练完按部分分组回放录音，显示时长、词数、语速和填充词，可以修改识别文字；Part 2 不到 1 分钟会提示；每组附中文答题思路
- 填写 API Key 后可以让 Claude 按雅思口语评分标准估分（流利与连贯、词汇、语法三项；发音无法从文字判断），逐题点评并给出改进版回答
- 题目和考官的话都是原创的，不是考试真题或网传题库

### 雅思阅读（学术类）
- 9 篇原创文章、120 题，按难度分三档（对应考试中的第 1、2、3 篇）。每篇约 450–560 词，比真题（约 700–900 词）短
- 题型：判断（True / False / Not Given、Yes / No / Not Given）、段落标题、段落信息配对、人物观点配对、句子结尾配对、摘要和笔记填空（限制字数）、单选、简答
- **单篇练习**：建议 20 分钟，超时继续计时但不强制交卷
- **完整模拟**：每档各抽一篇，题号 1–40 连续，可以在三篇之间切换，60 分钟到时自动交卷
- 交卷后逐题显示你的答案、正确答案和中文解析（指出依据在哪一段）；填空超出字数限制按错误计算

### 雅思听力
- 三套原创练习、每套 4 个部分共 40 题：Part 1 日常对话（表格填空）、Part 2 日常独白（单选、配对）、Part 3 学术讨论（单选、配对）、Part 4 学术讲座（笔记填空）
- 录音由浏览器朗读，每个说话人用不同的声音；每部分开头有旁白介绍
- **单个部分练习**：30 秒看题时间（可以提前开始）→ 播放录音，边听边作答 → 提交。题号和真实考试一致（Part 3 是 21–30 题）
- **整套模拟**：四个部分连续进行，最后有 2 分钟检查时间，时间到自动交卷
- 录音只播放一次；做完后可以看原文、点句子重听、播放全文
- 交卷后按 British Council 公布的参考分数线（答对 16 / 23 / 30 / 35 题约对应 5 / 6 / 7 / 8 分；阅读为 15 / 23 / 30 / 35）给出大致分数段，题目没有经过难度校准，只作参考

### 雅思写作（学术类）
- **Task 1 图表描述**：8 道，覆盖折线图、柱状图、饼图、表格和流程图，至少 150 词、建议 20 分钟。图表用 SVG 画出，带图例、直接标签和可展开的数据表；数据是虚构的
- **Task 2 议论文**：11 道，覆盖同意与否、讨论双方观点、原因与对策、利弊比较、双问题五种题型，至少 250 词、建议 40 分钟
- **完整模拟**：随机抽一道 Task 1 和一道 Task 2，60 分钟，可以在两篇之间切换
- 写作时实时显示字数和最低要求；没交卷的草稿保存在本机；可以关闭限时
- 交卷后自动检查：字数、概述（Task 1）、是否加入个人观点（Task 1）、观点和结论（Task 2）、举例、分段、照抄题目、连接词、过长句子、重复用词；附写作要点、范文和常用句型
- 填写 API Key 后可以让 Claude 按雅思写作四项评分标准估分（Task 1 会把图表数据一起发给 AI），逐句改错并给出修改版

### 阅读（新版题型）
- **补全单词 Complete the Words**：13 篇学术短文，第一句完整，之后每隔一个词缺后半部分字母，共 10 空
- **例句补全**（加练）：用词库例句自动出题，每题 4–5 句互不相关的例句分行显示，规则和正式考试一样（第一句完整，之后每隔一个词去掉后半部分，共 10 个空），起点选在让每句要复习的词正好是空；可以只用自己背过的词出题，交卷后列出本题的词，可以点开加入复习（`js/sentence-gen.js`）
- **日常阅读 Read in Daily Life**：16 篇邮件、通知、告示，每篇 2–3 题，考目的、细节、语气和推断
- **学术文章 Read an Academic Passage**：9 篇，每篇 5 题，覆盖主旨、细节、词汇、推断、作者意图、否定事实和文章结构
- 每道选择题都有中文解析；首页按题型统计正确率，帮你找出薄弱题型
- **完整模拟**：两个模块，每模块 4 个任务、限时 12 分钟。第二模块根据第一模块的正确率（60% 为界）切换到提高或基础难度
- 文章里出现词库单词时会用虚线标出，点击可以查看释义、加入当天背词（模拟作答时不标出）

### 听力（新版题型）
- **听后选回应 Listen and Choose a Response**：6 套共 60 句。只听一句话，从四个文字选项中选最自然的回应，常考间接回答、委婉拒绝、建议句型和重复用词陷阱
- **对话 Listen to a Conversation**：15 段校园对话，每段 2 题
- **通知 Listen to an Announcement**：13 则校园广播和课堂通知，每则 2 题
- **学术讲座 Listen to an Academic Talk**：11 段（天文、环境、生物、艺术史、经济、心理、地质、语言学、农业），每段约 180–235 词、4 题，考主旨、细节、说话意图、推断、组织结构和态度
- 音频由浏览器朗读，按句播放；对话中男女说话人自动用不同的声音（只有一种声音时用音高区分）。和考试一样只播放一次，可以边听边记笔记；单项练习可以在首页打开「允许重听」
- 答完显示原文和逐题中文解析，点原文里任意一句可以重听；原文里的词库单词可以点击查看
- **完整模拟**：两个模块，每模块 4 句选回应、1 段对话、1 则通知、1 段讲座，共 12 题。第二模块根据第一模块的正确率（60% 为界）切换难度。听完后限时作答（选回应每题 20 秒，其他每题 35 秒，本站设定），不能返回
- 首页按题型统计正确率

### 写作（新版题型）
- **组句 Build a Sentence**：8 套共 80 题。先读 A 说的话，再用词块拼出 B 的回答；词块里有干扰项，部分词块已固定。每题全对才得分，答完显示正确句子和语法提示（间接疑问句语序、助动词后接原形等）。每套限时 6 分 50 秒（备考机构给出的时长）
- **例句组句**（加练）：用词库例句自动出题，约 4,800 句可用，每次 10 题。程序把例句切成词块（功能词、形容词连到后面的词上），加一个语法干扰块，句末状语固定；背过 10 个以上的词后可以只用自己背过的词出题。自动切块可能有别的合理顺序，判错时可以点「我的也通顺」算对。切块规则在 `js/sentence-gen.js`，`tools/check_sentence_gen.js` 检查每题都能拼回原句
- **写邮件 Write an Email**：11 题，限时 7 分钟，建议 100–150 词
- **学术讨论 Academic Discussion**：11 题，限时 10 分钟，至少 100 词
- 交卷后自动检查字数、称呼和结尾（邮件）、是否点名回应同学和举例（讨论）、连接词、过长句子和重复用词；每题附范文和常用句型；填写 API Key 后可以让 Claude 估分并逐句改错
- 写到一半退出，草稿会保留在本机，下次打开同一题时自动恢复；可以关闭限时模式

### 考点地图
- 新版考试结构（各部分题型、题量、时长）和 1–6 分制计分方式，数据来自 ETS 官网
- ETS 官方资源链接：备考总页、TestReady 与官方样题、考试内容说明、考试规格 PDF、分数说明，以及中国考区报名网站
- 阅读、听力、写作、口语每种题型的考点和常见陷阱
- 按考点统计个人正确率：阅读各题型、听力各题型、组句的 10 个语法考点（间接疑问句语序、时态、被动语态等）、复述完整度
- 本站不收录 ETS 真题或网传「机经」：真实考题受版权保护且未公开发布

## 打开方式

- **线上**：用 GitHub Pages 地址打开（仓库 Settings → Pages 里能看到）
- **本地**：麦克风只能在 https 或 localhost 下使用，直接双击 `index.html` 打不开录音。在本目录运行：

  ```bash
  python -m http.server 8000
  ```

  然后访问 http://localhost:8000

## 浏览器建议

推荐 **Microsoft Edge**：
- 朗读题目时可以选择 “Online (Natural)” 声音，最接近真人
- 语音识别在国内一般可以使用；Chrome 的语音识别需要访问 Google 服务，在国内通常连不上。识别失败时，录音和回放不受影响，复述题可以对照原句自评

## AI 讲解与口语点评（可选）

在「设置」里填写自己的 Claude API Key 后：
- 背词卡片上出现「AI 讲解」：词根词缀、记忆方法、搭配、例句
- 托福模拟面试和雅思口语练完后可以生成估分、逐题点评和示范回答
- 写邮件和学术讨论交卷后可以生成估分、改错和修改版

Key 只保存在你自己浏览器的 localStorage 里，请求从浏览器直接发到设置中的 API 地址，不经过任何其他服务器。使用模型为 `claude-opus-5-5`，并开启了服务端兜底（`fallbacks: "default"`），如果请求被拒会自动换用其他模型重试。

## 数据与备份

背词进度、自定义词表，以及托福和雅思各部分的练习记录保存在浏览器的 localStorage 中，只存在于当前这台电脑的当前浏览器。换设备前，在「设置 → 学习数据」导出备份，再到新设备导入。

## 文件结构

```
index.html            页面骨架与导航
assets/style.css      样式（自动适配浅色 / 深色模式）
js/core.js            存储、朗读、提示音、Claude API、路由
js/beta.js            内测：版本号、顶部提醒（应用内打开、备份）、「这题有问题」反馈
js/lex-core.js        合并好的词库基础数据（自动生成，不要手改）
js/lex-detail.js      音标、例句、搭配等详情，页面打开后加载（自动生成，不要手改）
js/lexicon.js         读取上面两个文件
sw.js                 离线缓存与后台更新
manifest.webmanifest  添加到主屏幕用的名称、图标（assets/icons/）
js/offline.js         离线状态、添加到主屏幕、新版本提醒
tools/stamp_versions.js  按内容更新 index.html 里的文件版本号，改完 js / css 后运行
tools/build_lexicon.js  修改下面任何词库源文件后都要运行，重新生成上面两个文件；加 --check 只检查是不是最新
tools/lexicon/        词库源文件清单（sources.html）和合并逻辑（merge.js）
js/words.js           核心精编词库（350 词）
js/words-ext.js       扩展词库（整理自 ECDICT，见 THIRD_PARTY_NOTICES.md）
js/words-rich*.js     扩展词库中 3,850 个词的补充例句与同义替换（分十批）
js/words-pos-*.js     多词性词条：按词性分开的释义和例句（覆盖上面两类文件中的同名词）
js/words-ex-*.js      补充例句：原来没有例句的词（分十二批，tools/check_examples.js 检查）
js/words-memo-*.js    记忆线索：人工编写的词根拆分、联想和同根词
js/word-parts.js      派生词 / 合成词的自动拆分
js/irregular-verbs.js 不规则动词的过去式和过去分词
js/words-phrase-*.js  各词性的常用搭配
js/words-sense-*.js   一词多义：按意思分开的例句
js/words-ielts.js     雅思词库（整理自 ECDICT）
js/dict-lookup.js     导入词表时补全释义用的离线查词表（整理自 ECDICT，按需加载）
js/wordlist-io.js     导入词表的解析、文件编码识别、分享链接编解码
tools/build_ext.py    从 ECDICT 重新生成托福扩展词库的脚本
tools/build_ielts.py  从 ECDICT 重新生成雅思词库和离线查词表的脚本
tools/ecdict_common.py  上面两个脚本共用的释义整理函数
tools/check_wordlist.js  导入词表解析的测试用例
js/vocab.js           词汇模块
js/recorder.js        录音公共部分：麦克风、音量条、录音、语音识别（托福和雅思口语共用）
js/ielts-speaking-data.js  雅思口语题库（Part 1 话题、Part 2 话题卡及对应的 Part 3）
js/ielts-speaking.js  雅思口语模块
js/tts.js             多人朗读：按句播放、男女声区分（托福和雅思听力共用）
js/ielts-qs.js        雅思题组的作答界面、判分和解析（雅思阅读和听力共用）
js/ielts-reading-data.js / ielts-reading.js      雅思阅读题库与模块
js/ielts-listening-data.js / ielts-listening.js  雅思听力题库与模块
js/ielts-writing-data.js / ielts-writing.js      雅思写作题库（含范文）与模块，Task 1 图表在 ielts-writing.js 里用 SVG 绘制
tools/check_ielts_writing.js  检查雅思写作题库（范文字数、图表数据、范文能否通过自动检查）
tools/check_ielts.js  检查雅思阅读、听力题库（题量、选项、填空答案是否出现在原文中）
js/speaking-data.js   口语题库
js/speaking.js        口语模块
js/reading-data.js    阅读题库
js/reading.js         阅读模块
tools/check_reading.js  检查阅读题库格式、补全单词空数和选项长度
js/listening-data.js 听力题库（选回应、对话、通知、学术讲座及解析）
js/listening.js       听力模块
tools/check_listening.js  检查听力题库格式和选项长度
js/writing-data.js    写作题库（组句、邮件、学术讨论及范文）
js/sentence-gen.js    例句组句、例句补全：用词库例句自动出 Build a Sentence 和 Complete the Words 题
js/writing.js         写作模块
js/toefl-exam.js      托福模考（考场模式），复用各模块的题库、判分和记录
js/ielts-exam.js      雅思模考（机考风格界面），复用雅思阅读、听力、写作模块
js/cambridge.js       剑桥真题答题卡（不含任何书中内容）
js/guide.js           考点地图
js/settings.js        设置页
```

题目均为原创练习题，按新版考试题型编写，不是 ETS 官方真题。
