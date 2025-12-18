# 芯程之旅 (Chip Odyssey) - 一颗沙子的逆袭 🚀

**芯程之旅** 是一个专为初中生设计的芯片制造全流程互动科普页面。通过生动的动画演示、深度的技术细节说明以及集成 Google Gemini 3 的 AI 导师，带领学生探索从普通的石英砂到人类工业皇冠——集成电路的奇幻旅程。

[English Description below]

## ✨ 项目亮点

- **全流程互动动画**: 包含从硅提纯、单晶拉制到光刻、封装的 10 个核心步骤。
- **高保真模拟**: 深度还原了 **EUV 光刻机扫描曝光**、**CVD 薄膜沉积**、**CMP 抛光**等关键工艺细节。
- **AI 智能导师**: 基于 Google Gemini 3 模型，提供风趣幽默的科普问答和知识挑战。
- **响应式设计**: 完美适配桌面与移动端，采用赛博朋克深色系风格。

## 🛠️ 技术栈

- **Frontend**: React (ESM Modules)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Engine**: Google GenAI SDK (Gemini 3 Flash/Pro)

---

# Chip Odyssey - A Grain of Sand's Epic Journey 🚀

**Chip Odyssey** is an interactive educational web application designed for junior high students to learn the entire semiconductor manufacturing process.

## ✨ Key Features

- **10-Step Interactive Workflow**: Covers everything from sand purification to final packaging.
- **High-Fidelity Simulations**: Realistic animations for **EUV Scanning Lithography**, **CVD Deposition**, **CMP Polishing**, and more.
- **AI Tutor**: Integrated Google Gemini 3 for engaging Q&A and knowledge quizzes.
- **Aesthetic UI**: A sleek, dark-themed "Cyber" design using Tailwind CSS.

## 🚀 快速开始 / Quick Start

1. **获取 API Key**: 前往 [Google AI Studio](https://aistudio.google.com/) 获取。
2. **本地运行**:
   由于项目采用 ESM 导入，你可以直接使用任何静态文件服务器运行：
   ```bash
   # 使用 python
   python -m http.server 8000
   # 或使用 npx
   npx serve .
   ```
3. **设置**: 在运行环境中配置 `API_KEY` 环境变量。

## 📜 许可协议
MIT License
