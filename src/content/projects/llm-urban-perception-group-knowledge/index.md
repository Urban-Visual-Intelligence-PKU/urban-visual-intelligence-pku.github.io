---
title:
  en: "Transferring group knowledge from LLMs: The case of urban perception"
short: LLM group knowledge
theme: perception
type: model
year: 2026
date: 2026-11-23
venue: Cities
authors: Ce Hou, Fan Zhang, Yuhao Kang, Zhuangyuan Fan, Sen Li
members: [ce-hou, fan-zhang, yuhao-kang]
summary:
  en: >-
    To overcome the inability of conventional vision models to capture group-specific urban perceptions, this study proposes a large language model (LLM) framework that zero-shot adapts general safety perception models to target demographics and scenarios via generated street-view descriptions and pseudo-label fine-tuning. On individual-level Stockholm data, general model accuracy declines by 19.7–25% across specific groups, whereas our fine-tuned model improves accuracy by 14.9–24%. The framework is further applied to map safety perceptions of four demographic groups across traffic accident and crime scenarios in Hong Kong.
  zh: >-
    针对传统计算机视觉模型难以刻画特定群体城市感知的局限，本研究提出一种基于大语言模型（LLM）的框架，通过生成街景影像的通用及群体场景专属文本描述并结合伪标签微调，实现通用安全感知模型向特定人群与场景的零样本迁移。在斯德哥尔摩个体级安全感知数据上的验证表明，通用模型针对特定群体的准确率下降19.7%–25%，而经本框架微调后的模型准确率提升了14.9%–24%。该框架还被进一步用于绘制香港四类人口群体在交通事故与犯罪两种场景下的安全感知地图。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the three-stage framework, from LLM-generated descriptions to a general safety model and group-specific fine-tuning."
  zh: "论文图 1：三阶段框架，从大语言模型生成描述，到训练通用安全感知模型，再到针对人群的微调。"
links:
  paper: https://doi.org/10.1016/j.cities.2026.107745
---
