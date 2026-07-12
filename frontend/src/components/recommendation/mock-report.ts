export type ReportVehicle = {
  id: string;
  brand: string;
  model: string;
  score: number;
  priceRange: string;
  energyType: string;
  vehicleType: string;
  tags: string[];
  reasons: string[];
};

export type UserProfile = {
  age: string;
  city: string;
  budget: string;
  family: string;
  mainPurpose: string;
  vehiclePreference: string;
  priorityTags: string[];
};

export const mockUserProfile: UserProfile = {
  age: "25-35岁",
  city: "上海",
  budget: "20万-30万",
  family: "有孩子家庭",
  mainPurpose: "日常通勤与家庭出行",
  vehiclePreference: "新能源 SUV",
  priorityTags: ["预算20万+", "上海", "每天通勤50km", "新能源", "SUV", "科技配置"],
};

export const mockRecommendations: ReportVehicle[] = [
  {
    id: "tesla-model-y",
    brand: "Tesla",
    model: "Model Y",
    score: 92,
    priceRange: "24.99万-35.49万",
    energyType: "纯电",
    vehicleType: "SUV",
    tags: ["城市通勤", "家庭", "智能驾驶"],
    reasons: ["预算匹配度高", "符合 SUV 偏好", "适合城市用车", "科技配置表现突出"],
  },
  {
    id: "xpeng-g7",
    brand: "小鹏",
    model: "G7",
    score: 89,
    priceRange: "22万-30万",
    energyType: "纯电",
    vehicleType: "SUV",
    tags: ["智能座舱", "长续航", "年轻家庭"],
    reasons: ["能源类型匹配", "智能化体验强", "空间适合家庭", "综合用车成本较低"],
  },
  {
    id: "li-auto-l6",
    brand: "理想",
    model: "L6",
    score: 87,
    priceRange: "24.98万-27.98万",
    energyType: "增程混动",
    vehicleType: "SUV",
    tags: ["家庭舒适", "长途", "大空间"],
    reasons: ["适合家庭成员结构", "长途补能压力低", "后排空间表现好", "舒适性评分高"],
  },
];

export const mockWarnings = [
  {
    title: "充电条件",
    description: "如选择纯电车型，建议确认小区或公司附近的固定补能条件。",
  },
  {
    title: "后排空间",
    description: "家庭用车需要实车体验后排坐垫长度、儿童座椅安装和进出便利性。",
  },
  {
    title: "保值率",
    description: "新能源车型价格波动较快，购车前可关注近一年同级别二手成交趋势。",
  },
  {
    title: "维修成本",
    description: "建议对比保险价格、轮胎规格、保养周期和品牌售后网点密度。",
  },
];
