(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{title:`智能评估中心`,summary:`多模态评估，读懂体质倾向`,description:`拍摄面部或舌象，补充最近的身体感受。千问多模态模型结合图文线索整理体质报告，分项呈现日常调护建议与风险提示。`,screens:[[`AI 望闻问切`,`选择面部、舌象或文本入口。按提示调整光线和拍摄距离，照片模糊时可以重拍。`],[`体质报告`,`用人物图解说明体质倾向和相关表现，方便对照自身感受。报告保存在本地，可供后续调护参考。`],[`调理建议`,`将报告拆成饮食、起居、运动等日常建议，逐项查看具体做法，并保留必要的风险提示。`],[`文本问诊`,`用自己的话描述不适、持续时间和生活习惯，通过追问补充图片无法表达的信息。`]]},{title:`女神专区`,summary:`结合生理周期，定制日常调护`,description:`把最近一次体质报告与生理周期记录放在一起，为不同阶段提供饮食、运动和护理参考。回看历次报告，了解自己的状态变化。`,screens:[[`女神专区`,`在同一页查看周期日历和当日护理重点，切换饮食方案、运动计划与护理建议。`],[`生理周期记录`,`记录经期起止日期和当日感受，回看历史周期。阶段推算仅作参考，以个人实际情况为准。`],[`养生茶饮推荐`,`根据当前阶段和体质倾向筛选饮品，查看适合自己口味与日常习惯的茶饮搭配。`],[`体质演化图`,`按时间回看评估报告，通过雷达图对比不同维度的记录，了解前后变化。`]]},{title:`心灵栖息地`,summary:`五音与冥想，陪伴情绪舒缓`,description:`在工作间隙或睡前，按当下感受选择五音音乐或呼吸冥想。设计预留了心率与睡眠数据入口，没有穿戴设备也能自主选择内容。`,screens:[[`身心状态`,`结合自评和最近的调护计划选择放松方式。穿戴数据仅作情境参考，不用于判断心理疾病。`],[`五音曲库`,`按宫、商、角、徵、羽浏览曲目，也可以直接选择森林、海边等不同场景的冥想练习。`],[`冥想引导`,`跟随画面中的呼吸节奏和分步文字提示，逐步放慢呼吸，随时暂停或进入下一步。`],[`五音播放器`,`用起伏的声波呈现音乐节奏。根据自己的感受暂停、继续或更换曲目。`]]},{title:`智能运动纠错`,summary:`实时识别姿态，辅助居家跟练`,description:`选择八段锦、瑜伽或太极拳，在手机端用 ML Kit 提取人体关键点。DTW 对齐不同快慢的动作，让跟练者及时知道哪里需要调整。`,screens:[[`动作库`,`在八段锦、瑜伽、太极拳中选择练习，先了解动作内容、难度和预计时长。`],[`运动评分`,`回看近期练习次数和单次评分，找到需要反复练习的动作，再安排下一次训练。`],[`八段锦跟练`,`对照标准示范，将全身放入镜头。识别到起势后再开始比对，减少准备动作的干扰。`],[`实时动作分析`,`在手机上对齐实际动作和示范节奏，用相似度和关节提示指出具体偏差，例如“双手再向上伸展”。`]]}],t=[[`92`,`%`,`中医知识检索召回率`],[`200`,`+`,`标准动作测试组数`],[`95.8`,`%`,`动作识别准确率`],[`< 60`,`ms`,`端侧推理延迟`]],n=`数据引自项目复盘手册。检索召回率不代表回答正确率，端侧推理延迟不包含完整反馈流程。`,r=`灵枢仅提供日常健康管理参考，不能替代医生诊断或治疗。`,i=`<img class="brand-mark" src="/images/lingshu-mark.webp" alt="" width="80" height="68">`,a=[{title:`捕捉关键点`,detail:`ML Kit 在手机端提取关节位置，按身体尺度归一化，减少拍摄距离的影响。`,path:`M2 8V2h6m8 0h6v6m0 8v6h-6M8 22H2v-6M6 8l6 3 6-3m-6 3v4l-4 4m4-4 4 4M14 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0`},{title:`确认起势`,detail:`连续多帧满足起势条件后才开始比对，避免把整理衣服等准备动作计入评分。`,path:`M4 20V4m0 16h18M7 16h3l3-9 3 4 5-8M17 3h4v4`},{title:`对齐动作节奏`,detail:`用滑动窗口截取近期动作，DTW 将快慢不同的动作与示范中的对应阶段对齐。`,path:`M2 9h4l4-6 4 6h8M2 21h9l4-6 4 6h3M10 6l4 7M6 12l3 6M16 10l3 8`},{title:`给出纠正提示`,detail:`平滑连续帧的分数，再结合关节角度判断偏差，将误差转成能照做的提示。`,path:`M6 18H3V3h18v15H11l-5 4zM8 10l3 3 5-6`}];function o(e,t){return`<img src="/lab/${e}" alt="${t}">`}function s(e,t,n){return`<div class="chapter"><span>${e}</span><h3>${t}</h3><i></i><small>${n}</small></div>`}function c(e,t,n){return`<figure>${o(e,t)}<figcaption><strong>${t}</strong>${n}</figcaption></figure>`}function l(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function u(e,t=0){return`<ol style="counter-reset:line ${t}">${e.map(e=>`<li>${function(e){let t=e.indexOf(`//`),n=t>=0?e.slice(0,t):e,r=t>=0?`<span class="cm">${l(e.slice(t))}</span>`:``;return l(n).replace(/\b(static|double|if|return|final|for|int|continue)\b/g,`<span class="kw">$1</span>`).replace(/\b(List)\b/g,`<span class="ty">$1</span>`).replace(/\b(dtwDistance|_vecDistSq|math|filled|from|toInt|isEmpty|isInfinite|abs|max|min)\b/g,`<span class="fn">$1</span>`).replace(/\b(\d+)\b/g,`<span class="num">$1</span>`)+r}(e)||`&nbsp;`}</li>`).join(``)}</ol>`}var d=`static double dtwDistance(
  List<List<double>> a,
  List<List<double>> b, {
  int window = 20,
  List<int>? dimsToUse,
}) {
  if (a.isEmpty || b.isEmpty) {
    return double.infinity;
  }
  final n = a.length;
  final m = b.length;
  final w = math.max(
      window, (n - m).abs()) + 2;
  // dp[j] = 行 i 对应 j 的最小距离
  List<double> prev = List<double>
      .filled(m, double.infinity);
  List<double> curr = List<double>
      .filled(m, double.infinity);
  prev[0] = _vecDistSq(
      a[0], b[0], dimsToUse: dimsToUse);

  for (int i = 0; i < n; i++) {
    final jStart = math.max(0, i - w)
        .toInt();
    final jEnd = math.min(m - 1, i + w)
        .toInt();
    for (int j = jStart; j <= jEnd;
        j++) {
      final cost = _vecDistSq(a[i], b[j],
          dimsToUse: dimsToUse);
      if (i == 0 && j == 0) {
        curr[j] = cost;
        continue;
      }
      // min(对角, 上方, 左侧)
      final diag = (i > 0 && j > 0)
          ? prev[j - 1] : double.infinity;
      final up = (i > 0) ? prev[j]
          : double.infinity;
      final left = (j > 0) ? curr[j - 1]
          : double.infinity;
      curr[j] = cost + math.min(diag,
          math.min(up, left));
    }
    for (int j = 0; j < jStart; j++) {
      curr[j] = double.infinity;
    }
    for (int j = jEnd + 1; j < m; j++) {
      curr[j] = double.infinity;
    }
    prev = List<double>.from(curr);
    curr = List<double>.filled(m,
        double.infinity);
  }
  final end = prev[m - 1];
  return end.isInfinite
      ? double.infinity : end;
}`.split(`
`),f=Math.ceil(d.length/2),ee=`<aside class="code" aria-label="DTW 核心代码">
  <div class="code-bar"><i></i><i></i><i></i><span>dtw_pose_matcher.dart</span><small>Code Structure</small></div>
  <div class="code-head">
    <h4>DTW 动态时间规整</h4>
    <p>用受限窗口比较用户动作与标准模板，对齐不同快慢的节奏，避免逐帧错位。</p>
  </div>
  <div class="code-body">${u(d.slice(0,f))}${u(d.slice(f),f)}</div>
</aside>`,p=`<section class="motion">
  ${s(`01`,`智能运动纠错`,`MOTION TRACKING`)}
  <div class="motion-grid">
    <div class="bench">
      <h4>八段锦 · 真机调试</h4>
      <p>跟练者不必和示范视频完全同步。手机先识别动作进行到了哪一步，再判断肩、肘、腕的位置是否合适。</p>
      ${o(`debug.jpg`,`电脑上的 DTW 模板代码与真机骨架识别画面`)}
      <div class="readings">${t.slice(1).map(([e,t,n])=>`<div><b>${e}<small>${t}</small></b>${n}</div>`).join(``)}
      </div>
    </div>
    <div class="feedback">
      <h4>从关节读数到跟练反馈</h4>
      <div class="examples">
        ${c(`pose.jpg`,`骨架识别`,`在画面上标出关节角度，检查左右两侧是否对称。`)}
        ${c(`adjust.jpg`,`偏差提示`,`开弓时肩线不稳，提示放松双肩，保持肩线稳定。`)}
        ${c(`pass.jpg`,`动作通过`,`下落呼气时达到要求，提示切换到下一式继续练习。`)}
      </div>
    </div>
  </div>
  <div class="algorithm">
    <div class="pipeline">${a.map(({title:e,detail:t,path:n})=>`
      <div><h4><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${n}"/></svg>${e}</h4><p>${t}</p></div>`).join(``)}
    </div>
    ${ee}
  </div>
  <p class="source">项目指标引自复盘手册，图中百分比为单次跟练界面读数。端侧推理延迟不含完整反馈流程。代码为端侧 DTW 匹配的核心实现。</p>
</section>`,m=`<section class="wearable">
  ${s(`02`,`心灵栖息地 · 穿戴设备联动方案`,`WEARABLE DESIGN`)}
  <div class="wear-grid">
    <div class="sensors">
      <h4>腕端观察 <span>设备实拍</span></h4>
      <p>睡眠和心率记录可以补充用户的自我感受。设备评分只作参考，不能直接用于判断焦虑或失眠。</p>
      <div class="examples">
        ${c(`hrv.jpg`,`睡眠 HRV`,`对照个人历史范围`)}
        ${c(`pulse.jpg`,`心率变化`,`结合活动情境理解`)}
        ${c(`status.jpg`,`状态概览`,`留意最近更新时间`)}
      </div>
    </div>
    <div class="bridge">
      <h4>内容匹配 <span>预留接入</span></h4>
      <ol>
        <li><strong>确认授权</strong>预留 OPPO 健康 SDK 入口，经授权后读取必要数据。</li>
        <li><strong>选择情境</strong>结合周期和主观感受，区分工作间隙放松或睡前舒缓。</li>
        <li><strong>自主选择</strong>推荐呼吸冥想或五音曲目。未连接设备时也能手动选择。</li>
      </ol>
    </div>
    <div class="players">
      ${c(`haven-top.jpg`,`状态评估`,`压力指数与放松度`)}
      ${c(`haven-list.jpg`,`五音与冥想`,`曲目分类与冥想入口`)}
    </div>
  </div>
</section>`,h=`<section class="experience">
  ${s(`03`,`线下试用与 IP 延展`,`TRIAL & IP`)}
  <div class="experience-grid">
    <div>
      <h4>线下试用 · 从手机到手边</h4>
      <p>参与者在手机上浏览体质报告，对照界面中的角色与手边的挂件。体验观察聚焦两个问题：能否读懂报告？能否找到下一步的调护建议？</p>
      <div class="examples">
        ${c(`trial.jpg`,`界面试用`,`查看体质报告与人物图解`)}
        ${c(`group.jpg`,`用户体验`,`交流使用感受，体验角色挂件`)}
      </div>
    </div>
    <div class="merch">
      <h4>灵枢小伙伴 · 形象应用</h4>
      <p>保留双髻、金冠与青绿衣裙，将问候、习练、休憩等场景延伸到手办包装和随身挂件。</p>
      <div class="collection">
        ${o(`doll.webp`,`灵枢角色手办包装`)}
        ${o(`charms.jpg`,`五款不同姿态的灵枢角色挂件`)}
      </div>
    </div>
  </div>
</section>`;function g(){return`<article class="study">
    <div class="study-cover">
      <div>
        <div class="study-brand">${i}灵枢 <span>AI</span><small>养生</small></div>
        <h2>开发调试</h2>
        <p>八段锦姿态识别　 /　 穿戴设备联动　 /　 线下试用</p>
      </div>
      ${o(`practice.jpg`,`灵枢小伙伴演示预备、托举与舒展`)}
    </div>
    ${p}${m}${h}
    <div class="folio"><span>LINGSHU AI　 /　产品设计作品集</span><i></i>2026.03 — 2026.05　　<b>02</b></div>
  </article>`}function _(e,t){return`<img src="/lab/${e}" alt="${t}">`}function v(e,t,n){return`<div class="chapter"><span>${e}</span><h3>${t}</h3><i></i><small>${n}</small></div>`}var y=[[`01`,`标准化采集`,`保证面部和舌象图片质量，不合格即重拍。`],[`02`,`特征识别`,`分别验证面部与舌象可观察特征的识别效果。`],[`03`,`多模态融合`,`四组消融实验计算加入各模态后的增益。`],[`04`,`综合验证`,`核对最终体质辅助判断是否有依据，信息不足则拒绝下判断。`],[`05`,`Badcase 优化`,`定位错误环节，用独立测试集回归。`]],te=[[`清晰度`,`是否对焦，面部细节是否清楚。`],[`光照`,`是否过曝、过暗，或光线不均。`],[`色彩`,`白平衡偏差、滤镜导致的颜色失真。`],[`完整性`,`面部关键区域是否拍全。`],[`干扰因素`,`化妆、遮挡、反光等。`]],ne=[[`面色`,`面部整体颜色表现`],[`面部光泽`,`光泽及视觉状态`],[`区域特征`,`额头、鼻部、两颊、下颌`],[`局部差异`,`不同区域的颜色差异`],[`图像异常`,`遮挡、偏色、无法判断`]],b=[[`Accuracy`,`总体识别准确率`],[`Precision`,`识别为某特征的结果有多少正确`],[`Recall`,`实际存在的特征有多少被识别出来`],[`Macro-F1`,`综合评估不同类别的识别效果`],[`Confusion Matrix`,`分析不同特征之间的误判情况`]],re=[[`A`,`仅面部照片`,`验证面部望诊单独识别能力。`],[`B`,`仅舌象照片`,`验证舌诊单独识别能力。`],[`C`,`面部 + 舌象`,`验证双视觉模态融合效果。`],[`D`,`面部 + 舌象 + 问诊`,`验证完整多模态体质辅助辨识效果。`]],ie=[{tag:`第一层 · 输入质量`,title:`面部图像与舌象图像质量评估`,detail:`光照、清晰度、色彩还原、拍摄角度、目标区域完整性。`,tone:`in`},{tag:`第二层 A`,title:`面部特征识别`,detail:`面色、光泽、区域颜色特征等。`,tone:`face`},{tag:`第二层 B`,title:`舌象特征识别`,detail:`舌色、舌形、舌苔、润燥等。`,tone:`tongue`},{tag:`第三层 · 综合辨识`,title:`中医体质 / 证候辅助评估`,detail:`面部特征 + 舌象特征 + 用户问诊信息，多模态融合。`,tone:`mix`},{tag:`第四层 · 报告质量`,title:`RAG 知识检索 + 大模型生成`,detail:`检查知识依据、结果一致性、报告完整性和建议合理性。`,tone:`rag`},{tag:`第五层 · 整体效果`,title:`端到端效果与安全边界`,detail:`端到端合格率、稳定性、安全性、不同人群泛化能力。`,tone:`all`}],ae=[[`图片模糊、偏色`,`图像质量检测、颜色校准`],[`面部特征识别错误`,`图像预处理、视觉模型`],[`舌象特征误判`,`舌体分割、特征提取`],[`综合体质判断偏差`,`多模态融合、辨识逻辑`],[`检索知识不相关`,`RAG、Embedding、Rerank`],[`报告生成不准确`,`Prompt、结构化输出、结果校验`]],oe=`<div class="study-cover scheme-cover">
  <div>
    <div class="study-brand">${i}灵枢 <span>AI</span><small>养生</small></div>
    <h2>多模态拍照识别体质</h2>
    <p class="scheme-kicker">面部望诊准确性评估核心方案</p>
    <p>面试时按数据采集、特征识别、准确性验证、多模态融合、迭代优化五个环节讲清评估闭环。输入不可靠就不让模型强行下判断；先验证可观察特征，再验证融合是否带来增益；信息不足时拒绝给出确定结论。</p>
  </div>
  ${_(`report.webp`,`灵枢体质报告从手机界面延展为可阅读的卷轴`)}
</div>`,se=`<ol class="loop">${y.map(([e,t,n])=>`<li><b>${e}</b><h4>${t}</h4><p>${n}</p></li>`).join(``)}</ol>`,x=`<section class="collect">
  ${v(`01`,`面部图像采集与质量控制`,`IMAGE ACQUISITION`)}
  <div class="pair">
    <figure class="shot">
      ${_(`capture.jpg`,`用户对着自然光拍摄面部，手机画面中可见正面人像`)}
      <figcaption><strong>实拍采集</strong>自然光、正面、完整五官，避免强行推断。</figcaption>
    </figure>
    <div>
      <h4>先保证输入可靠</h4>
      <p>图片质量会直接影响后续识别。系统先检测清晰度、光照、色彩、完整性和干扰因素。不合格即提示重新拍摄，不让模型在模糊、偏色或遮挡条件下生成判断。</p>
      <ul class="checks">${te.map(([e,t])=>`<li><strong>${e}</strong>${t}</li>`).join(``)}</ul>
    </div>
  </div>
</section>`,ce=`<section class="recognize">
  ${v(`02`,`面部特征识别准确性评估`,`FEATURE RECOGNITION`)}
  <div class="split">
    <div>
      <h4>把望诊拆成可验证的识别任务</h4>
      <p>采集通过之后，先评估模型能否稳定读出可观察特征，再谈体质辅助判断。图像异常单独成类，避免把“看不清”误当成某种面色。</p>
      <table class="sheet">
        <thead><tr><th>识别维度</th><th>具体内容</th></tr></thead>
        <tbody>${ne.map(([e,t])=>`<tr><th>${e}</th><td>${t}</td></tr>`).join(``)}</tbody>
      </table>
    </div>
    <div>
      <h4>评估指标</h4>
      <ul class="metrics">${b.map(([e,t])=>`<li><b>${e}</b>${t}</li>`).join(``)}</ul>
      <p class="hint">本页给出评估方案，不展示未公开的测试集分数。面试时先讲清指标含义，再说明用独立测试集计算。</p>
    </div>
  </div>
</section>`,le=`<section class="fusion">
  ${v(`03`,`多模态融合效果评估`,`ABLATION STUDY`)}
  <p class="lead">这是灵枢最重要的评估环节之一。四组使用同一批受试者，比较 Macro-F1、各类别识别效果和置信度校准情况。</p>
  <div class="groups">${re.map(([e,t,n])=>`<article><b>${e}</b><h4>${t}</h4><p>${n}</p></article>`).join(``)}</div>
  <div class="gain">
    <p class="formula" aria-label="融合增益"><em>Δ</em>F1 = F1<sub>融合</sub> − F1<sub>单模态</sub></p>
    <p>通过消融实验判断加入面部、舌象和问诊信息是否真正提高辨识效果。增益不明显时，不把多模态写成既成结论。</p>
  </div>
</section>`,ue=`<section class="stack">
  ${v(`04`,`最终体质辨识准确性验证`,`END-TO-END CHECK`)}
  <div class="split stack-grid">
    <div>
      <h4>五层望诊准确性评估体系</h4>
      <p>不能只验证视觉特征，还要验证最终输出的体质辅助判断，并检查模型是否出现无依据推断、能否识别信息不足。</p>
      <ol class="layers">${ie.map(({tag:e,title:t,detail:n,tone:r})=>`<li class="tone-${r}"><small>${e}</small><h4>${t}</h4><p>${n}</p></li>`).join(``)}</ol>
    </div>
    <figure class="portal">
      ${_(`inquiry.webp`,`手持望闻问切：面部望诊、舌象分析与语音问诊三条入口`)}
      <figcaption><strong>望闻问切入口</strong>面部、舌象和问诊收在同一条路径里。端到端验证时检查三条信息是否都被用上；缺一项时不得硬给出确定结论。</figcaption>
    </figure>
  </div>
</section>`,S=`<section class="review">
  ${v(`05`,`Badcase 分析与持续优化`,`ERROR ANALYSIS`)}
  <p class="lead">每次出现错误，都要定位问题发生在哪个环节。建立 Badcase 数据库，每次优化后使用固定独立测试集回归验证，避免修好一个问题却引入新的问题。</p>
  <table class="sheet wide">
    <thead><tr><th>问题</th><th>优化方向</th></tr></thead>
    <tbody>${ae.map(([e,t])=>`<tr><th>${e}</th><td>${t}</td></tr>`).join(``)}</tbody>
  </table>
</section>`,C=`<section class="recap-loop">
  <h4>面试时必须记住的核心逻辑 · 五步评估闭环</h4>
  <ol>${y.map(([,e])=>`<li>${e}</li>`).join(``)}</ol>
  <p class="source">${r} 本页为评估方案与实验设计，指标需在独立测试集上计算后才能对外陈述。</p>
</section>`;function w(){return`<article class="study scheme">
    ${oe}${se}${x}${ce}${le}${ue}${S}${C}
    <div class="folio"><span>LINGSHU AI　 /　产品设计作品集</span><i></i>2026.03 — 2026.05　　<b>03</b></div>
  </article>`}function T(e,t,n){return`<div class="chapter"><span>${e}</span><h3>${t}</h3><i></i><small>${n}</small></div>`}function E(e,t,n){return`<article class="box tone-${e}"><b>${t}</b><ul>${n.map(e=>`<li>${e}</li>`).join(``)}</ul></article>`}function D(e){let t=e[0]?.cells.length??0;return`<div class="journey" style="--cols:${t}">${Array.from({length:Math.max(t-1,0)},(e,t)=>`<i class="vrule" style="--i:${t+1}"></i>`).join(``)}${e.map(e=>`<div class="lane ${e.tone}">${e.cells.map(e=>`<article>${e}</article>`).join(``)}</div>`).join(``)}</div>`}var de=`<section class="chart" aria-label="RAG 知识库与问答架构">
  ${T(`01`,`RAG 知识库构建`,`KNOWLEDGE GROUNDING`)}
  <p class="lead">中医体质与周期调护属于专业领域，通用大模型容易出现幻觉和依据不明。RAG 把专业知识库接到生成过程里，提高专业性、可追溯性和准确性。手册中的 <strong>92% 是知识召回率（Recall@K）</strong>，不能说成回答准确率。</p>
  <div class="board">
    <h4>灵枢 RAG 知识库与问答架构图</h4>
    <p class="sub">基于通义千问多模态 + RAG 的中医体质辅助问答</p>
    ${D([{tone:`fill`,cells:[`用户提出体质或调护问题`,`系统先理解问的是什么`,`从知识库召回相关条文`,`把证据注入生成上下文`,`通义千问组织成结构化回答`,`用户看到建议、依据和注意事项`]},{tone:`mute`,cells:[`文本或评估结果作为输入，例如怕冷、容易疲倦`,`意图识别与关键词抽取，套用专用 Prompt 模板`,`向量检索 Top-K，必要时关键词补召回，再过滤与重排`,`注入检索片段，并控制上下文长度`,`按模板生成可追溯的调护说明`,`输出回答内容、参考来源与使用边界`]},{tone:`mute`,cells:[`不让通用模型空答专业问题`,`Prompt 约束任务，避免无依据推断`,`Chunk 按章节与语义切分，不机械按字数`,`只用检索到的证据，证据不足则拒绝强行结论`,`要求引用可对应到书名、章节或类别`,`仅作日常健康管理参考，不能替代就医`]}])}
    <div class="base">
      <div>
        <h5>知识数据源</h5>
        ${E(`ask`,`中医经典文献`,[])}
        ${E(`ask`,`《女科经纶》`,[])}
        ${E(`ask`,`《黄帝内经》`,[])}
        ${E(`ask`,`专业调护资料`,[])}
      </div>
      <div>
        <h5>知识处理与向量化</h5>
        ${E(`orange`,`文档解析`,[`PDF、OCR、去噪、格式清洗`])}
        ${E(`orange`,`Chunk 切分`,[`按章节、段落和语义边界，不机械按字数切`])}
        ${E(`orange`,`Embedding`,[`文本转为高维语义向量`])}
        ${E(`orange`,`Metadata`,[`书名、章节、页码、知识类别`])}
      </div>
      <div class="silo-col">
        <h5>向量数据库（RAG 核心）</h5>
        <div class="silo"><b>向量索引</b><span>Query → Top-K → Context</span></div>
      </div>
      <div>
        <h5>辅助组件</h5>
        ${E(`pink`,`检查结果筛选`,[`提升检索相关性`])}
        ${E(`pink`,`Prompt 模板`,[`体质评估与调护建议专用`])}
        ${E(`pink`,`安全与合规`,[`可追溯；仅健康管理参考；不适请就医`])}
      </div>
    </div>
    <ol class="legend">
      <li class="tone-green">主流程</li>
      <li class="tone-ask">支撑模块</li>
    </ol>
    <p class="hint">关键细节：Chunk 保持语义完整；Embedding 用相似度找相关知识；Rerank 对召回结果二次排序；Prompt 把问题、证据和任务要求一起交给模型。</p>
  </div>
  <table class="sheet">
    <thead><tr><th>指标</th><th>含义</th></tr></thead>
    <tbody>
      <tr><th>Recall@K</th><td>相关知识是否被召回</td></tr>
      <tr><th>Precision@K</th><td>召回结果中相关内容占比</td></tr>
      <tr><th>MRR / nDCG</th><td>相关结果的排序质量</td></tr>
      <tr><th>Faithfulness</th><td>回答是否忠于检索证据</td></tr>
      <tr><th>引用准确率</th><td>引用内容能否支持回答</td></tr>
    </tbody>
  </table>
</section>`,et=`<section class="chart" aria-label="Agent 智能体构建">
  ${T(`02`,`Agent 智能体构建`,`AGENT ORCHESTRATION`)}
  <p class="lead">一个 Agent 统一调度，多个专业工具协同执行，实现个性化健康陪伴。Chatbot 只能问答；Agent 把复杂需求拆成可执行步骤，再交给工具。</p>
  <div class="board">
    <h4>整体架构：四层设计</h4>
    ${D([{tone:`fill`,cells:[`① 多模态输入层`,`② Agent 决策层`,`③ 专业工具层`,`④ 输出反馈层`]},{tone:`mute`,cells:[`接收需求`,`理解与调度`,`执行任务`,`整合结果`]},{tone:`mute`,cells:[`文本、面部图片、舌象图片、周期记录、运动数据`,`意图识别、风险判断、上下文管理、任务规划与路由`,`RAG、多模态视觉模型、周期规则引擎、内容推荐、运动算法`,`结构化报告、个性化建议、风险提示、用户反馈与记录`]}])}
    <div class="split-note">
      <div>
        <h4>意图识别</h4>
        <p>通过 LLM 理解需求，分类后路由到对应工具。</p>
        <ul class="marks">
          <li><strong>体质评估</strong>多模态视觉模型</li>
          <li><strong>中医问答</strong>RAG 知识检索</li>
          <li><strong>周期调理</strong>规则引擎 + RAG</li>
          <li><strong>情绪疗愈</strong>内容推荐服务</li>
          <li><strong>运动纠错</strong>ML Kit + DTW</li>
          <li><strong>综合需求</strong>多工具协同编排</li>
        </ul>
      </div>
      <div>
        <h4>上下文管理</h4>
        <p>用用户 ID 关联历史数据，授权后按需读取，而不是每次从零开始。</p>
        <ul class="marks">
          <li><strong>基础档案</strong>用户主动提供的基础信息</li>
          <li><strong>体质档案</strong>历史望诊、舌诊、问诊报告</li>
          <li><strong>周期档案</strong>周期日期与阶段记录</li>
          <li><strong>偏好档案</strong>音乐偏好、运动习惯及历史反馈</li>
        </ul>
      </div>
    </div>
    <h4>任务规划</h4>
    <p class="case">例如：「最近睡不好，而且快来例假了，有什么调理建议？」</p>
    ${D([{tone:`fill`,cells:[`获取体质报告`,`查询周期记录`,`规则引擎计算周期阶段`,`RAG 检索相关知识`,`LLM 整合生成建议`,`输出个性化方案及风险提示`]},{tone:`mute`,cells:[`读取历史望诊、舌诊、问诊`,`读取周期日期与阶段档案`,`按规则计算当前所处阶段`,`召回睡眠与经前期调护条文`,`组织饮食、运动、茶饮建议`,`一并给出使用边界和就医提示`]},{tone:`mute`,cells:[`授权后按用户 ID 读取，不从零开始`,`时间上下文来自档案而非猜测`,`确定性计算，不靠模型估算周期`,`证据增强，避免空泛建议`,`多工具结果再生成，而不是一次作答`,`必要业务数据落库，便于下次调用`]}])}
    <p class="hint">把复杂需求拆成多个可执行步骤，而不是让大模型一次性回答。</p>
    <h4>Function Calling</h4>
    ${D([{tone:`fill`,cells:[`LLM 判断需要什么工具`,`生成工具名称和结构化参数`,`系统校验权限和参数`,`调用对应业务接口`,`返回结构化 Tool Result`,`模型根据结果生成最终回答`]},{tone:`mute`,cells:[`路由到 RAG、视觉、规则、推荐、运动或档案`,`按 Schema 给出可执行参数`,`越权、缺参或越界则拒绝调用`,`由专业工具执行，模型不代替计算`,`把工具结果回注入上下文`,`整合成面向用户的自然语言`]},{tone:`mute`,cells:[`理解与决策留在 LLM`,`Function Calling 连接业务工具`,`系统负责校验和管理`,`RAG / 视觉 / 规则 / DTW 各司其职`,`只接受结构化返回，便于前端解析`,`输出可展示、可存储、可追溯`]}])}
    <table class="sheet">
      <thead><tr><th>工具</th><th>作用</th></tr></thead>
      <tbody>
        <tr><th>RAG</th><td>检索中医专业知识</td></tr>
        <tr><th>视觉模型</th><td>面部、舌象特征分析</td></tr>
        <tr><th>周期引擎</th><td>计算周期阶段</td></tr>
        <tr><th>推荐服务</th><td>匹配音乐、冥想内容</td></tr>
        <tr><th>运动算法</th><td>姿态识别、DTW 动作匹配</td></tr>
        <tr><th>用户档案</th><td>获取历史报告和偏好</td></tr>
      </tbody>
    </table>
    <h4>核心技术分工</h4>
    <div class="roles">${[[`LLM`,`理解需求、任务规划、内容生成`],[`Agent`,`任务调度、多工具协同、流程管理`],[`Function Calling`,`连接大模型与外部业务工具`],[`RAG`,`专业知识检索、证据增强`],[`规则引擎`,`周期计算等确定性任务`],[`数据库`,`用户档案、历史报告、偏好持久化`],[`专业算法`,`多模态识别、实时运动纠错`]].map(([e,t])=>`<article><b>${e}</b><p>${t}</p></article>`).join(``)}</div>
  </div>
</section>`,tt=`<section class="chart" aria-label="四大模块技术应用">
  ${T(`03`,`四大模块中的 AI 技术`,`MODULE PIPELINES`)}
  <div class="mods">${[[`望闻问切`,`Qwen 多模态 + RAG + Agent`,`面部、舌象图片理解，结合文本问诊和中医知识，生成体质辅助评估。`],[`女神专区`,`Agent + RAG + 规则引擎`,`结合体质报告、周期阶段和用户偏好，生成个性化调理计划。`],[`心灵栖息地`,`Agent + 内容匹配 + 媒体服务`,`理解情绪需求，匹配五音音乐与冥想内容。穿戴数据仅作情境参考。`],[`智能运动纠错`,`ML Kit + DTW + 滑动窗口`,`提取人体关键点，与标准动作序列匹配，实时反馈偏差。`]].map(([e,t,n])=>`<article><h4>${e}</h4><small>${t}</small><p>${n}</p></article>`).join(``)}</div>
  <div class="board">
    <h4>望闻问切 · 多模态技术流程</h4>
    ${D([{tone:`fill`,cells:[`上传面部或舌象`,`图像质量检测`,`Qwen 多模态理解`,`提取可观察特征`,`RAG 检索中医知识`,`Agent 整合分析`,`输出结构化辅助评估`]},{tone:`mute`,cells:[`面诊、舌诊入口，可同时补充问诊`,`模糊、过曝或遮挡则提示重拍`,`图像与文本一起交给通义千问`,`只描述画面中可见的特征`,`召回经典与专业调护资料`,`综合问诊、图像与知识依据`,`生成可保存的体质辅助报告`]},{tone:`mute`,cells:[`用户授权后使用图片`,`保证后续识别可用`,`多模态理解，不编造未见信息`,`不把特征直接写成诊断`,`引用可追溯到来源`,`多源协同，而不是一次判断`,`标明仅健康管理参考`]}])}
    <p class="hint">评估报指标名称，不编造未公开分数：特征识别 Macro-F1、Kappa、图片可用率、引用准确率、端到端报告合格率。</p>
    <h4>女神专区 · 技术流程</h4>
    ${D([{tone:`fill`,cells:[`读取体质报告`,`获取周期日期`,`规则引擎计算阶段`,`RAG 检索调理知识`,`LLM 生成饮食 / 运动 / 茶饮建议`,`保存计划并追踪反馈`]},{tone:`mute`,cells:[`以历史评估作为个性化起点`,`来自用户填写或周期档案`,`计算经期前、中、后等阶段`,`召回对应阶段的调护条文`,`组织成可读的调理方案`,`记录反馈，更新偏好档案`]},{tone:`mute`,cells:[`Agent 调度，不从零问答`,`时间上下文来自记录`,`确定性计算，阶段仅作参考`,`知识由 RAG 提供`,`生成由 LLM 完成，Agent 协调`,`形成可追踪的调理闭环`]}])}
    <p class="hint">规则负责计算，RAG 负责知识，LLM 负责生成，Agent 负责协调。阶段推算仅作参考。</p>
    <h4>智能运动纠错 · 技术流程</h4>
    ${D([{tone:`fill`,cells:[`摄像头采集跟练画面`,`ML Kit 提取人体关键点`,`滑动窗口构建动作序列`,`DTW 动态时间规整`,`计算与标准动作的匹配程度`,`输出纠错或通过反馈`]},{tone:`mute`,cells:[`跟练者按自己的节奏完成动作`,`标出肩、肘、腕等关节位置`,`截取当前动作片段，而不是逐帧硬对齐`,`用动态规划寻找最优时间对齐路径`,`量化左右对称与关节角度偏差`,`提示调整，或切换到下一式`]},{tone:`mute`,cells:[`端侧采集，不依赖云端跟练`,`姿态估计只用于动作核对`,`处理用户与示范快慢不同`,`解决序列长度不一致`,`不要求与示范视频完全同步`,`端侧推理延迟不含完整反馈流程`]}])}
    <p class="hint">DTW 解决用户与标准动作快慢不同、序列长度不一致的问题，用动态规划寻找最优时间对齐路径。端侧推理延迟不含完整反馈流程。</p>
  </div>
</section>`,nt=`<section class="chart" aria-label="效果评估与优化">
  ${T(`04`,`效果评估与优化`,`EVALUATION LOOP`)}
  <div class="board">
    <h4>Badcase 优化闭环</h4>
    ${D([{tone:`fill`,cells:[`发现错误回答`,`定位问题环节`,`分析根因`,`针对性优化`,`固定测试集回归`,`对比版本效果`]},{tone:`mute`,cells:[`评测或用户反馈暴露 Badcase`,`区分检索、生成、工具或输出`,`判断是知识、Prompt 还是路由问题`,`只改对应环节，避免全局重写`,`用同一批 Badcase 回归`,`看召回、引用和任务完成是否回升`]},{tone:`mute`,cells:[`检索不到 → 优化 Chunk、Embedding、检索策略`,`检索对但回答错 → 优化 Prompt 与生成约束`,`工具调用错误 → 优化意图路由与参数校验`,`输出不稳定 → 优化 JSON Schema 与异常处理`,`回归集不随版本随意更换`,`通过才进入下一版本`]}])}
  </div>
  <div class="split-note">
    <div>
      <h4>分层评估</h4>
      <ul class="marks">
        <li><strong>RAG</strong>Recall@K、Precision@K、MRR</li>
        <li><strong>LLM</strong>事实一致性、引用准确率、内容完整性</li>
        <li><strong>Agent</strong>意图路由准确率、工具调用成功率、任务完成率</li>
        <li><strong>多模态</strong>Macro-F1、Kappa（需独立测试集后才能报数）</li>
        <li><strong>系统</strong>响应延迟、异常率、端到端合格率</li>
      </ul>
    </div>
    <div>
      <h4>优化对应关系</h4>
      <ul class="marks">
        <li><strong>检索不到</strong>优化 Chunk、Embedding、检索策略</li>
        <li><strong>检索对但回答错</strong>优化 Prompt 和生成约束</li>
        <li><strong>工具调用错误</strong>优化意图路由、参数校验</li>
        <li><strong>输出不稳定</strong>优化 JSON Schema 和异常处理</li>
      </ul>
    </div>
  </div>
  <p class="source">${n} ${r}</p>
</section>`;function O(){return`<article class="study arch">
    <div class="study-cover">
      <div>
        <div class="study-brand">${i}灵枢 <span>AI</span><small>养生</small></div>
        <h2>RAG · Agent · 技术架构</h2>
        <p>知识检索　 /　 智能体调度　 /　 四大模块技术流程</p>
      </div>
    </div>
    ${de}${et}${tt}${nt}
    <div class="folio"><span>LINGSHU AI　 /　产品设计作品集</span><i></i>2026.03 — 2026.05　　<b>04</b></div>
  </article>`}var k=[{id:`period`,index:`痛点一`,tag:`供需错配`,title:`女性日常调理的医疗门槛过高`,image:`period`,alt:`经期腹痛，日历提醒生理周期到来`,body:`现代医疗资源高度集中于“治已病”。宫寒、气血不足、原发性痛经等周期性亚健康，去三甲挂号的时间与金钱成本极高。多数年轻女性只能选择小痛隐忍、盲目吃止痛药或喝红糖水，缺少日常、专业且低成本的干预手段。`},{id:`sleep`,index:`痛点二`,tag:`身心孤岛`,title:`生理周期与情绪疗愈严重割裂`,image:`sleep`,alt:`夜间失眠，独自坐在床边`,body:`女性生理周期与情绪波动高度绑定。经期 App 只做日子记录，医疗 App 只管开药，心理 App 只做通用冥想。市场上缺少能洞察周期规律，并把运动、药膳等生理调理与五音、助眠等情绪安抚双向耦合的身心同治方案。`},{id:`stress`,index:`痛点三`,tag:`技术鸿沟`,title:`中医妇科“治未病”数字化滞后`,image:`stress`,alt:`学业与工作压力下双手捂住面部`,body:`中医在调理气血、暖宫固本方面有独特优势，却高度依赖专家的望闻问切，缺少客观化、标准化的移动端手段。年轻女性很难在居家场景中，低门槛获得基于自身真实体质——而非泛化标签——的专业调理参考。`}],rt=[{file:`meetyou`,name:`美柚`,alias:`MeetYou`,value:`女性周期记录、经期内容与社区，用户心智明确。`,gap:`周期记录不等于完整健康管理，情绪、知识与运动场景仍可连接。`},{file:`dxy`,name:`丁香医生`,alias:`DXY`,value:`专业健康科普与医疗信息服务，内容可信度强。`,gap:`日常陪伴式习惯管理并非主线，持续跟练与情境支持较弱。`},{file:`keep`,name:`Keep`,alias:`Fitness`,value:`运动课程、训练计划与动作指导，行为反馈及时。`,gap:`运动是核心场景，周期、中医知识与情绪管理并非主线。`}];function A(e,t){return`<article class="float pain-${e.id}">
    <img class="orb" src="/research/pain-${e.image}.webp" alt="${e.alt}">
    <div class="bubble">
      <b>${t} ${e.index} · ${e.tag}</b>
      <h4>${e.title}</h4>
      <p>${e.body}</p>
    </div>
  </article>`}function j(){return`<div class="research">
  <div class="research-lead">
    <p class="kicker">1.1 项目背景</p>
    <p>职场节奏加快与“内卷”加剧，年轻女性面临身心双重压力。据相关调研与《中国女性健康白皮书》，超过 <strong>70%</strong> 的职场女性长期被痛经、经前期综合征（PMS）、内分泌失调及伴随的睡眠、情绪焦虑所困扰。现有健康管理暴露出三大痛点。</p>
  </div>
  <div class="research-collage">
    <img class="research-wash" src="/research/wash.webp" alt="">
    <div class="research-center">
      <img src="/research/center.webp" alt="年轻女性因皮肤与身心不适双手托腮">
    </div>
    ${A(k[0],`①`)}
    ${A(k[1],`②`)}
    ${A(k[2],`③`)}
    <aside class="research-stat"><b>70%</b><span>职场女性长期被痛经、PMS 与情绪焦虑困扰</span></aside>
  </div>
  <div class="positioning">
    <p class="kicker">1.2 项目定位</p>
    <div class="position-grid">
      <article>
        <h4>1.2.1 应用场景</h4>
        <p>聚焦居家生活与碎片化办公。以手机为算力终端，结合智能穿戴，覆盖全天候四段情境。</p>
        <ul>
          <li>晨间健康自测</li>
          <li>办公间隙解压</li>
          <li>经期特殊护理</li>
          <li>睡前深度疗愈</li>
        </ul>
      </article>
      <article>
        <h4>1.2.2 目标人群</h4>
        <p>核心锁定 <strong>18–35 岁</strong>的“新养生”女性群体：关注周期与情绪，需要低门槛、可坚持的日常调护，而不是一次性问诊。</p>
        <ul>
          <li>18–35 岁</li>
          <li>新养生</li>
          <li>居家与办公碎片时间</li>
          <li>周期 × 情绪 × 运动</li>
        </ul>
      </article>
    </div>
  </div>
  <div class="rivals-block">
    <p class="kicker">竞品分析 · 从用户任务找机会</p>
    <div class="rivals">
      ${rt.map(e=>`<article class="rival">
        <header>
          <img src="/research/${e.file}.webp" alt="${e.name} 应用图标">
          <h4>${e.name}<small>${e.alias}</small></h4>
        </header>
        <p><b>主要价值</b>${e.value}</p>
        <p><b>体验边界</b>${e.gap}</p>
      </article>`).join(``)}
    </div>
    <div class="rival-note">
      <h4>竞品结论</h4>
      <p>美柚提醒我们：周期是女性用户的重要个人上下文。丁香医生提醒我们：健康内容必须重视专业依据和风险边界。Keep 提醒我们：行为反馈要及时、可执行。灵枢的机会假设是——围绕个人状态，把周期信息、知识解释、情境支持和运动反馈串成连续体验。</p>
    </div>
    <blockquote>
      <p>被问“怎么做竞品调研”</p>
      <q>我先确定目标用户和关键任务，再选直接竞品与跨场景参考产品。按用户流程拆解输入、系统理解、结果呈现和持续使用机制。最后不是比较功能数量，而是找现有方案没有覆盖好的任务断点，再判断我们的能力是否能补上。</q>
    </blockquote>
  </div>
</div>`}var M=[{id:`look`,no:`①`,when:`晨间`,tag:`望闻问切`,title:`先让镜子里的信号被接住`,story:`周一早晨，她对着新起的痘和发沉的眼睑停了一秒。打开灵枢，把脸和舌象交给窗边的光线——不用排队，也不用一次说清那些说不清的不舒服。几张照片，像把身体轻轻放到桌上。`,benefits:[`面舌采集`,`多模态问诊`,`体质报告`],images:[[`look.webp`,`对着手机拍摄面部，完成望闻问切`]]},{id:`tea`,no:`②`,when:`午间`,tag:`一盏茶`,title:`一杯对上体质的热`,story:`报告写着气虚质，正值经前。灵枢没有甩下一串寒热名词，只推来红枣姜茶的做法与忌口。她在工位把杯子捧热，香气先到，肩才慢慢松下来。`,benefits:[`体质 × 周期`,`个性化茶饮`,`日常可做`],images:[[`tea.webp`,`按体质与周期推荐的红枣姜茶`]]},{id:`motion`,no:`③`,when:`傍晚`,tag:`跟练`,title:`肩线被轻轻纠正`,story:`她把手机架上支架，跟着八段锦做到「双手托天」。肩往前送了。屏幕没有打分羞辱，只提醒沉肩、气沉丹田。她放慢再做一遍，这一次，动作被点亮通过。`,benefits:[`实时骨架`,`节奏对齐`,`可执行提示`],images:[[`motion.webp`,`手机支架前练习八段锦并接受实时纠错`]]},{id:`heal`,no:`④`,when:`夜里`,tag:`五音`,title:`腕间先开口`,story:`临睡前，腕表里的心率比平日高了一点。灵枢对照她的气虚质和周期阶段，主动推来一段羽调。她戴上耳机，房间里只剩下很轻的声音——不是强制入睡，只是把这一天轻轻放下。`,benefits:[`穿戴情境`,`五音推送`,`随时可关`],images:[[`music.webp`,`戴耳机收听五音疗愈`],[`watch.webp`,`腕表记录心率并触发推送`]]}],N=`<span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`;function P(e){return`<article class="beat beat-${e.id}">
    <div class="beat-visual${e.images.length>1?` pair`:``}">
      ${e.images.map(([e,t])=>`<img src="/journey/${e}" alt="${t}">`).join(``)}
    </div>
    <div class="beat-copy">
      <b>${e.no} ${e.when} · ${e.tag}</b>
      <h4>${e.title}</h4>
      <p>${e.story}</p>
      <aside>
        <small>这一步</small>
        <ul>${e.benefits.map(e=>`<li>${e}</li>`).join(``)}</ul>
      </aside>
    </div>
  </article>`}function F(){return`<article class="study journey">
    <div class="study-cover">
      <div>
        <div class="study-brand">${i}灵枢 <span>AI</span><small>养生</small></div>
        <h2>用户使用流程</h2>
        <p>望闻问切　 /　 一盏茶　 /　 跟练纠错　 /　 五音疗愈</p>
      </div>
    </div>
    <section>
      <div class="chapter"><span>01</span><h3>一日四候</h3><i></i><small>STORYBOARD</small></div>
      <p class="journey-lead">她很少把身体的不适说成病。灵枢跟着她从早到夜：先看清，再喝一杯对得上的热，把肩线放对，最后让腕表和五音把这一天轻轻放下。</p>
      <div class="storyboard">
        ${P(M[0])}
        ${N}
        ${P(M[1])}
        ${P(M[2])}
        ${N}
        ${P(M[3])}
      </div>
    </section>
    <div class="folio"><span>LINGSHU AI　 /　产品设计作品集</span><i></i>2026.03 — 2026.05　　<b>05</b></div>
  </article>`}var I={download:`M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4`,date:`M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4`,user:`M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a8 6 0 0 1 16 0v1`,next:`m9 5 7 7-7 7`,right:`M3 12h17m-6-6 6 6-6 6`,close:`m5 5 14 14M19 5 5 19`,up:`M12 21V3m-7 7 7-7 7 7`,back:`M19 12H5m7-7-7 7 7 7`,menu:`M3 5h18M3 12h18M3 19h18`,zoom:`M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM7 10.5h7m-3.5-3.5v7`};function L(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[e]}"/></svg>`}var R=`<a class="brand" href="#overview">${i}灵枢<span>LINGSHU AI</span></a>`,z=`https://github.com/Vic6521/linshu`,it=`<a class="github-back" href="${z}">${L(`back`)}返回 GitHub 仓库</a>`,B=`<button class="download" data-download>${L(`download`)}下载展板</button>`,V=`<button class="circle close" aria-label="关闭">${L(`close`)}</button>`,H=`<svg class="sprig" viewBox="0 0 108 24" fill="currentColor" aria-hidden="true">
  <path d="M0 13Q82 14 106 9Q90 15 0 13M98 11Q98 4 107 2Q105 9 98 11M95 12Q91 20 82 18Q86 13 95 12M88 12Q82 4 74 6Q78 12 88 12"/>
  <path d="M67 13l-4 2-5-2 5-2Z"/></svg>`,U=[[`overview`,`项目概览`],[`research`,`项目背景`,`PROJECT BACKGROUND`],[`features`,`核心功能`,`CORE FEATURES`],[`screens`,`界面展示`,`INTERFACE GALLERY`],[`results`,`项目成果`,`PROJECT RESULTS`],[`evaluation`,`评估方案`,`EVALUATION SCHEME`],[`architecture`,`技术架构`,`TECH ARCHITECTURE`],[`journey`,`用户体验`,`USER JOURNEY`],[`development`,`开发调试`,`DEVELOPMENT`]];function W(e){let[,t,n]=U[e];return`<div class="heading"><h2>${H}${t}${H}</h2><span>${n}</span></div>`}var G=`<section id="overview">
  <picture>
    <source media="(max-width: 700px)" srcset="/images/tea.webp">
    <img class="scene" src="/images/hero.webp" alt="灵枢的汉服小伙伴与年轻女性在暖阳中共饮红枣姜茶" fetchpriority="high">
  </picture>
  <div class="intro">
    <h1>灵枢 <span>AI</span><small>养生</small></h1>
    <h2>中医多模态女性身心健康智能体</h2>
    <p>面向 18–35 岁女性，将中医体质评估与周期调护、<br class="wide">情绪舒缓和运动指导融入日常生活。</p>
    <div class="tags"><span>AI 产品设计</span><span>交互设计</span><span>UI / UX</span><span>端云协同</span></div>
    <div class="meta">${L(`date`)}2026.03 — 2026.05<i></i>${L(`user`)}AI 产品经理 / 全栈开发</div>
  </div>
</section>`;function K(t,n){return`<img class="phone" src="/images/${t+1}-${n+1}.webp" width="266" height="572" alt="${e[t].screens[n][0]}">`}function q(t){return`<img class="wash" src="/images/ink-${t+1}.webp" alt="">
    <span class="index">0${t+1}</span><h3>${e[t].title}</h3>`}var J=`<dl>${t.map(([e,t,n])=>`<div><dt>${n}</dt><dd>${e}<small>${t}</small></dd></div>`).join(``)}</dl>`;function Y(t){let n=e[t];return`<p>${n.description}</p><div class="screen-grid">${n.screens.map(([e,n],r)=>`
    <button class="screen" data-screen="${r}" aria-label="放大查看${e}">
      <span class="device">${K(t,r)}<span>${L(`zoom`)}</span></span>
      <b>${e}</b><span>${n}</span>
    </button>`).join(``)}</div>`}var X=[{title:`产品概览`,file:`lingshu`,preview:`preview`},{title:`开发调试`,file:`lingshu-02`,preview:`preview-02`},{title:`评估方案`,file:`lingshu-03`,preview:`preview-03`},{title:`技术架构`,file:`lingshu-04`,preview:`preview-04`},{title:`用户体验`,file:`lingshu-05`,preview:`preview-05`}];function Z(e){return e.replace(/(src|href)="\/(?!\/)/g,`$1="./`)}var Q=document.querySelector(`#app`),$=new URLSearchParams(location.search).get(`poster`);$===null?(Q.innerHTML=Z(`<header><div class="wrap">${R}
    <nav id="nav" aria-label="展板导航">${U.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(``)}</nav>
    ${B}<button class="menu" aria-label="导航菜单" aria-controls="nav" aria-expanded="false">${L(`menu`)}</button>
  </div></header>
  ${it}
  <main>${G}
    <section class="wrap" id="research">${W(1)}${j()}</section>
    <section class="wrap" id="features">${W(2)}
      <div class="cards">${e.map((e,t)=>`
        <a href="#screens" class="card tone-${t}" data-feature="${t}">
          ${q(t)}<p>${e.summary}</p>
          <div class="fan" aria-hidden="true">${K(t,1)}${K(t,2)}${K(t,0)}</div>
          <span class="more">查看详情 ${L(`right`)}</span>
        </a>`).join(``)}
      </div>
    </section>
    <section id="screens">
      <div class="wrap">${W(3)}
        <div class="selector" aria-label="选择功能模块">${e.map((e,t)=>`
          <button data-feature="${t}" aria-pressed="${t===0}">${e.title}</button>`).join(``)}
        </div><div id="gallery" aria-live="polite">${Y(0)}</div>
      </div>
    </section>
    <section id="results">
      <div class="wrap">
        <img class="home" src="/images/home.webp" alt="灵枢 AI 首页与功能入口">
        <div>${W(4)}
          <p>中医问答通过知识检索为回答提供依据，动作跟练则在手机端完成姿态识别与比对，减少视频传输，让用户及时得到反馈。</p>
          ${J}<p class="note">${n}</p>${B}
        </div>
      </div>
    </section>
    <section id="evaluation" class="wrap lab-sheet">
      ${w()}
    </section>
    <section id="architecture" class="wrap lab-sheet">
      ${O()}
    </section>
    <section id="journey" class="wrap lab-sheet">
      ${F()}
    </section>
    <section id="development" class="wrap lab-sheet">
      ${g()}
    </section>
  </main>
  <footer class="wrap">${R}<p>${r}</p><span class="footer-links"><a href="${z}">返回 GitHub 仓库</a><a href="#overview">返回顶部 ${L(`up`)}</a></span></footer>
  <dialog id="viewer" aria-label="界面大图">${V}
    <button class="circle previous" aria-label="上一张">${L(`next`)}</button>
    <div class="slide" aria-live="polite"></div>
    <button class="circle next" aria-label="下一张">${L(`next`)}</button>
  </dialog>
  <dialog id="files" aria-labelledby="file-heading">${V}
    <h2 id="file-heading">下载展板</h2>
    <div class="selector" aria-label="选择展板">${X.map(({title:e},t)=>`<button data-board="${t}">0${t+1} ${e}</button>`).join(``)}</div>
    <section aria-live="polite"></section>
  </dialog>`),function(){let e=document.querySelector(`nav`),t=document.querySelector(`.menu`);function n(n){e.classList.toggle(`open`,n),t.setAttribute(`aria-expanded`,String(n))}document.addEventListener(`click`,r=>{n(t.contains(r.target)&&!e.classList.contains(`open`))}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&n(!1)});let r=U.map(([e])=>document.getElementById(e));function i(){let t=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?r.length-1:r.findLastIndex(e=>e.getBoundingClientRect().top<=innerHeight*.35);r.forEach((n,r)=>{t===r?e.children[r].setAttribute(`aria-current`,`location`):e.children[r].removeAttribute(`aria-current`)})}i(),window.addEventListener(`scroll`,i,{passive:!0}),window.addEventListener(`resize`,i)}(),function(){let t=document.querySelector(`#gallery`),n=document.querySelector(`#viewer`),r=document.querySelector(`#files`),i=0,a=0;document.querySelectorAll(`[data-feature]`).forEach(e=>{e.onclick=()=>{i=Number(e.dataset.feature),document.querySelectorAll(`.selector button`).forEach((e,t)=>{e.setAttribute(`aria-pressed`,String(t===i))}),t.innerHTML=Z(Y(i))}});function o(t){let r=e[i];a=(t+r.screens.length)%r.screens.length;let[o,s]=r.screens[a];n.querySelector(`.slide`).innerHTML=Z(`
      ${K(i,a)}<h3>${o}</h3><p>${s}</p><span>${a+1} / ${r.screens.length}</span>`)}t.onclick=e=>{let t=e.target.closest(`[data-screen]`);t&&(o(Number(t.dataset.screen)),n.showModal())},n.querySelector(`.previous`).addEventListener(`click`,()=>o(a-1)),n.querySelector(`.next`).addEventListener(`click`,()=>o(a+1)),n.onkeydown=e=>{e.key===`ArrowLeft`&&o(a-1),e.key===`ArrowRight`&&o(a+1)};let s=0;n.ontouchstart=e=>{s=e.touches[0].clientX},n.ontouchend=e=>{let t=e.changedTouches[0].clientX-s;Math.abs(t)>55&&o(a+(t>0?-1:1))};let c=r.querySelectorAll(`[data-board]`);function l(e){c.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),r.querySelector(`section`).innerHTML=Z(function(e){let{title:t,file:n,preview:r}=X[e];return`<img src="/board/${r}.webp" alt="灵枢 AI ${t}展板预览">
    <div>${[`PDF`,`PNG`].map(e=>`<a class="download" href="/__cursor/assets/board/${n}.${e.toLowerCase()}" download>${L(`download`)}${e} ${e===`PDF`?`文档`:`原图`}</a>`).join(``)}</div>`}(e))}c.forEach((e,t)=>e.onclick=()=>l(t)),document.querySelectorAll(`[data-download]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=document.querySelector(`nav [aria-current]`)?.getAttribute(`href`),n=e.dataset.download;l(n===`5`||t===`#journey`?4:n===`4`||t===`#architecture`?3:n===`3`||t===`#evaluation`?2:+(n===`2`||t===`#development`)),r.showModal()})});for(let e of[n,r])e.querySelector(`.close`).addEventListener(`click`,()=>e.close()),e.onclick=t=>{t.target===e&&e.close()}}(),function(){let e=document.querySelector(`.github-back`);if(e)try{window.self!==window.top&&e.remove()}catch{e.remove()}}()):Q.innerHTML=Z($===`2`?`<main class="poster lab-sheet">${g()}</main>`:$===`3`?`<main class="poster lab-sheet">${w()}</main>`:$===`4`?`<main class="poster lab-sheet">${O()}</main>`:$===`5`?`<main class="poster lab-sheet">${F()}</main>`:`<main class="poster">${G}${W(1)}${j()}${W(2)}
    <div class="boards">${e.map((e,t)=>`
      <section class="panel tone-${t}">
        ${q(t)}
        <p>${e.description}</p>
        <div class="lineup">${e.screens.map(([e],n)=>`
          <figure>${K(t,n)}<figcaption>${e}</figcaption></figure>`).join(``)}</div>
      </section>`).join(``)}</div>
    <section class="recap">
      <img class="home" src="/images/home.webp" alt="灵枢 AI 首页">
      <div><h2>项目成果</h2>${J}<p>${n}<br>${r}</p></div>
    </section>
  </main>`);