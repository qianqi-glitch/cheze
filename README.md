# 车择 CheZe

车择是一个面向中文用户的 AI 购车决策产品。它先通过结构化问卷收集购车需求，再由后端确定性推荐引擎筛选车型，最后使用 DeepSeek 生成专业解释和购车建议。

DeepSeek 不参与车型排序。车型顺序始终由后端推荐引擎决定。

## 用户流程

```text
用户填写购车问卷
↓
后端推荐引擎筛选 Top 10 车型
↓
前端进入决策报告页
↓
DeepSeek AI 顾问解释推荐结果
↓
用户查看购车决策报告
```

## 系统架构

```text
Frontend / Next.js
├── /questionnaire
│   └── 收集用户画像和购车偏好
├── /recommendation
│   └── 展示用户画像、车型推荐、AI 顾问分析
└── sessionStorage
    └── 页面跳转时暂存推荐结果

Backend / FastAPI
├── /api/v1/health
├── /api/v1/recommendations
│   └── 确定性车型推荐引擎
└── /api/v1/ai-consultant
    └── DeepSeek 专业解释，不改变推荐排序
```

## AI 工作流

```text
User Profile
↓
Recommendation Engine
↓
DeepSeek AI Consultant
↓
Decision Report
```

AI 顾问只负责：

- 专业分析
- 个性化解释
- 购车建议
- 潜在风险提醒
- 最终顾问意见

AI 顾问不会：

- 重新排序车型
- 推荐额外车型
- 替代规则推荐引擎

## 技术栈

- 前端：Next.js 15、TypeScript、TailwindCSS、shadcn/ui 风格组件
- 后端：FastAPI、Python 3.12
- 数据库：SQLite
- AI：DeepSeek Chat Completions API

## 环境变量

复制 `.env.example` 并配置：

```bash
DATABASE_URL=sqlite:///./cheze.sqlite3
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
DEEPSEEK_API_KEY=your_deepseek_api_key
```

## 本地启动

前端：

```bash
cd frontend
npm install
npm run dev
```

后端：

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

## API

健康检查：

```bash
curl http://localhost:8000/api/v1/health
```

车型推荐：

```bash
curl -X POST http://localhost:8000/api/v1/recommendations ^
  -H "Content-Type: application/json" ^
  -d "{\"answers\":{\"basicInfo\":{\"budget\":\"20万-30万\",\"city\":\"上海\"},\"vehiclePreference\":{\"vehicleType\":\"SUV\",\"energyType\":\"混动\",\"brandPreference\":\"中国品牌\"},\"priorities\":{\"price\":4,\"comfort\":5,\"technology\":4,\"performance\":3,\"space\":5,\"safety\":5,\"brand\":3,\"maintenanceCost\":4}}}"
```

AI 顾问：

```bash
curl -X POST http://localhost:8000/api/v1/ai-consultant ^
  -H "Content-Type: application/json" ^
  -d "{\"user_profile\":{\"city\":\"上海\",\"budget\":\"20万-30万\"},\"recommendations\":[{\"brand\":\"Tesla\",\"model\":\"Model Y\",\"score\":92,\"reasons\":[\"预算匹配度高\"]}]}"
```

## 演示模式

如果后端暂时不可用，问卷页会提示：

```text
服务暂时不可用，请稍后重试
```

用户仍可进入示例推荐报告，查看完整产品演示体验。

