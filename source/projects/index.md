---
title: 项目展示
date: 2026-07-19 22:00:00
description: 我的项目展示
top_img:
---

<style>
  .article-sort-item {
    padding: 16px 0;
  }
  .article-sort-item-info {
    display: flex; flex-direction: column; justify-content: center;
  }
  .project-stack {
    display: flex; flex-wrap: wrap; gap: 6px;
    margin: 8px 0;
  }
  .project-stack span {
    padding: 2px 10px;
    border-radius: 10px;
    font-size: .78em;
  }
  .project-stack span.be  { background: rgba(152,195,121,.14); color: #6a9b4a; }
  .project-stack span.db  { background: rgba(229,192,123,.16); color: #b8860b; }
  .project-stack span.fe  { background: rgba(91,155,213,.12); color: #4a8ac5; }
  .project-stack span.ai  { background: rgba(198,120,221,.14); color: #a05db5; }
  .project-stack span.tool{ background: rgba(224,108,117,.12); color: #c55767; }
  .project-links { margin-top: 8px; }
  .project-links a {
    margin-right: 16px;
    color: #5b9bd5;
    font-size: .88em;
  }
</style>

<div class="article-sort-title">我的项目</div>

<div class="article-sort">
  <div class="article-sort-item year">2026</div>

  <div class="article-sort-item">
    <div class="article-sort-item-info">
      <div class="article-sort-item-time"><i class="far fa-calendar-alt"></i> 2026.06</div>
      <a class="article-sort-item-title" href="https://github.com/fshl384404/electric-billing-system" target="_blank">搭载AI客服的居民用电缴费系统</a>
      <div class="project-stack">
        <span class="be">Java 24</span><span class="be">Spring Boot 3.4</span><span class="db">Oracle</span>
        <span class="fe">Vue 3</span><span class="fe">Element Plus</span><span class="be">MyBatis-Plus</span>
        <span class="ai">Ollama + qwen2.5</span>
      </div>
      <div style="font-size:.88em;color:var(--meta-color);line-height:1.6;">
        基于Spring Boot + Vue 3构建的居民电费管理平台，搭载了本地智能客服。</br>
        功能：房产电表管理、智能抄表、账单生成、在线缴费、异常检测、工单系统、AI 客服
      </div>
      <div class="project-links">
        <a href="https://github.com/fshl384404/electric-billing-system" target="_blank">GitHub →</a>
      </div>
    </div>
  </div>

  <div class="article-sort-item">
    <div class="article-sort-item-info">
      <div class="article-sort-item-time"><i class="far fa-calendar-alt"></i> 2026-07</div>
      <a class="article-sort-item-title" href="https://fshl384404.github.io" target="_blank">风声鹤唳的Island</a>
      <div class="project-stack">
        <span class="be">Hexo</span><span class="fe">Butterfly</span><span class="db">GitHub Pages</span><span class="tool">GitHub Actions</span>
      </div>
      <div style="font-size:.88em;color:var(--meta-color);line-height:1.6;">
        个人技术博客，基于 Hexo + Butterfly 主题搭建，部署于 GitHub Pages。</br>
        功能：代码高亮、暗色模式、本地搜索、Giscus 评论、GA 统计、CI/CD 部署
      </div>
      <div class="project-links">
        <a href="https://fshl384404.github.io" target="_blank">Live →</a>
        <a href="https://github.com/fshl384404/fshl384404.github.io" target="_blank">GitHub →</a>
      </div>
    </div>

  </div>
  <div class="article-sort-item">
    <div class="article-sort-item-info">
      <div class="article-sort-item-time"><i class="far fa-calendar-alt"></i> 2026.12</div>
      <a class="article-sort-item-title" href="https://github.com/fshl384404/dsh-hippocampus" target="_blank">dsh-hippocampus</a>
      <div class="project-stack">
        <span class="be">Node.js</span><span class="db">SQLite / JSONL</span><span class="ai">BGE-small / ONNX</span><span class="tool">本地优先</span>
      </div>
      <div style="font-size:.88em;color:var(--meta-color);line-height:1.6;">
        本地优先的记忆服务与 DSH 工具适配器，采用单一写者与单一记忆源，索引、视图与摘要均为可重建的派生数据。</br>
        功能：SQLite/JSONL 存储、本地向量检索、夜间索引整理、检索评估、可选遗忘开关
      </div>
      <div class="project-links">
        <a href="https://github.com/fshl384404/dsh-hippocampus" target="_blank">GitHub →</a>
      </div>
    </div>
  </div>

  <div class="article-sort-item">
    <div class="article-sort-item-info">
      <div class="article-sort-item-time"><i class="far fa-calendar-alt"></i> 2026.12</div>
      <a class="article-sort-item-title" href="https://github.com/fshl384404/taobao-behavior-analytics" target="_blank">Taobao User Behavior Analytics</a>
      <div class="project-stack">
        <span class="be">Hadoop</span><span class="db">Hive</span><span class="ai">Spark ML</span><span class="db">HBase</span><span class="fe">Flask + ECharts</span>
      </div>
      <div style="font-size:.88em;color:var(--meta-color);line-height:1.6;">
        面向公开淘宝用户行为数据的离线分析与实时流式分析项目，覆盖数据入湖、特征构建、模型训练、实时评分和可视化看板。<br>
        功能：转化漏斗分析、用户行为画像、Spark ML 购买预测、实时会话评分、HBase 存储、RFM 分群和业务机会分析
      </div>
      <div class="project-links">
        <a href="https://github.com/fshl384404/taobao-behavior-analytics" target="_blank">GitHub →</a>
      </div>
    </div>
  </div>

  <div class="article-sort-item">
    <div class="article-sort-item-info">
      <div class="article-sort-item-time"><i class="far fa-calendar-alt"></i> 2026.12</div>
      <a class="article-sort-item-title" href="https://github.com/fshl384404/ai-safety-incident-platform" target="_blank">AI 安全事件通报平台</a>
      <div class="project-stack">
        <span class="fe">Vue 3</span><span class="ai">Spring Boot 3.5</span><span class="be">Java 24</span><span class="db">MySQL 8.4</span><span class="db">Redis 7.4</span><span class="tool">Docker Compose</span>
      </div>
      <div style="font-size:.88em;color:var(--meta-color);line-height:1.6;">
        面向 AI 安全事件的公开通报与协作平台，集中展示事件摘要、来源、时间线和修订历史，并支持社区线索与讨论。<br>
        功能：多条件事件检索、威胁统计、公开修订记录、线索提交与处理、标签订阅通知、社区讨论和管理审核
      </div>
      <div class="project-links">
        <a href="https://github.com/fshl384404/ai-safety-incident-platform" target="_blank">GitHub →</a>
      </div>
    </div>
  </div>
</div>

---

> 舜耕历山，若终不免；及受尧禅，若卒自得。
