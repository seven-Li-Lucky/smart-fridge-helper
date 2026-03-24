// ==============================
// 一、存储键与默认数据
// ==============================

// 食材库存 localStorage 键名。
const INGREDIENTS_STORAGE_KEY = "smartFridgeIngredients";

// 菜谱库 localStorage 键名。
const RECIPES_STORAGE_KEY = "smartFridgeRecipes";

// 菜谱库版本键名：用于把旧来源菜谱库迁移到“八大菜系+家常菜”新版本。
const RECIPE_LIBRARY_VERSION_STORAGE_KEY = "smartFridgeRecipeLibraryVersion";

// 当前菜谱库版本号：当版本变化时，自动迁移到“八大菜系 + 家常菜扩展版”。
const CURRENT_RECIPE_LIBRARY_VERSION = "eight-cuisine-home-v8-expanded";

// 用户设置 localStorage 键名。
const SETTINGS_STORAGE_KEY = "smartFridgeSettings";

// 标准食材库 localStorage 键名：用于存储标准名、默认单位和别名。
const INGREDIENT_CATALOG_STORAGE_KEY = "smartFridgeIngredientCatalog";

// 标准食材库版本键名：用于把旧版小词库平滑升级为“高频扩容词库”。
const INGREDIENT_CATALOG_VERSION_STORAGE_KEY = "smartFridgeIngredientCatalogVersion";

// 当前标准食材库版本号：升级后会自动合并新食材，不覆盖用户自定义条目。
const CURRENT_INGREDIENT_CATALOG_VERSION = "ingredient-catalog-v3-expanded";

// 旧版网络菜谱缓存 localStorage 键名（历史遗留）。
// 说明：当前版本已切换为“内置八大菜系 + 家常菜”方案，不再使用该缓存；
// 该键仅用于启动时清理旧数据，避免老版本数据混入。
const NETWORK_RECIPE_CACHE_STORAGE_KEY = "smartFridgeNetworkRecipeCache";

// 入库历史 localStorage 键名：用于展示最近入库并支持撤销。
const STOCK_IN_HISTORY_STORAGE_KEY = "smartFridgeStockInHistory";

// 菜谱流程缓存 localStorage 键名：用于缓存联网获取到的“做法步骤”。
const RECIPE_FLOW_CACHE_STORAGE_KEY = "smartFridgeRecipeFlowCache";

// 用户“隐式偏好画像”localStorage 键名：用于记录用户实际做过哪些菜以及频次。
const RECIPE_PREFERENCE_PROFILE_STORAGE_KEY = "smartFridgeRecipePreferenceProfile";

// 天气与时令上下文缓存键名：用于减少重复定位和天气请求频率。
const SEASONAL_CONTEXT_CACHE_STORAGE_KEY = "smartFridgeSeasonalContextCache";

// 首次定位授权触发标记键名：用于确保“首次交互触发定位授权”只执行一次，不反复打扰用户。
const SEASONAL_LOCATION_PROMPT_ONCE_STORAGE_KEY = "smartFridgeSeasonalLocationPromptOnce";

// Open-Meteo 天气接口（免 key）：用于读取当前温度、天气码和降水信息。
const OPEN_METEO_FORECAST_API_URL = "https://api.open-meteo.com/v1/forecast";

// TheMealDB API：当前用于“做菜流程”联网兜底拉取。
const NETWORK_RECIPE_API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// 中文菜谱联网源：当前用于“做菜流程”按菜名联网拉取步骤。说明：
// 1) 按顺序依次尝试，任一源成功返回后即停止；
// 2) 不同接口返回结构不统一，因此后续会走“通用解析器”；
// 3) 若全部失败，再自动回退到 TheMealDB 作为兜底源。
const CHINESE_RECIPE_SOURCE_LIST = [
    {
        id: "cn_source_pearktrue",
        name: "中文菜谱源A",
        urlTemplate: "https://api.pearktrue.cn/api/caipu/?msg={keyword}"
    },
    {
        id: "cn_source_vvhan",
        name: "中文菜谱源B",
        urlTemplate: "https://api.vvhan.com/api/caipu?name={keyword}"
    }
];

// 中文联网请求超时时间（毫秒）。
const CHINESE_RECIPE_FETCH_TIMEOUT_MS = 8000;

// “做这道菜”流程联网请求超时时间（毫秒）。
// 说明：
// 1) 该值只用于“做法步骤”拉取，不影响其它网络功能；
// 2) 比历史 8000ms 更短，避免单次点击等待过久。
const RECIPE_FLOW_REQUEST_TIMEOUT_MS = 5000;

// “做这道菜”按钮的界面等待预算（毫秒）。
// 说明：
// 1) 超过该时间仍未拿到联网结果时，先展示本地兜底步骤；
// 2) 联网任务继续在后台执行，成功后写入缓存，下次点击会更快更准。
const RECIPE_FLOW_UI_MAX_WAIT_MS = 1800;

// 单个中文源最多保留多少条菜谱，避免一次拉取过多导致页面臃肿。
const CHINESE_RECIPE_MAX_COUNT_PER_SOURCE = 8;

// 推荐区最多展示多少张菜品卡片：保持信息丰富，同时避免横向滚动过长造成卡顿。
const RECOMMENDED_RECIPE_MAX_COUNT = 10;

// 网络菜谱缓存最大有效天数：超过后会重新拉取。
const NETWORK_RECIPE_CACHE_MAX_AGE_DAYS = 7;

// 菜谱流程缓存最大有效天数：超过该天数会重新联网拉取最新流程。
const RECIPE_FLOW_CACHE_MAX_AGE_DAYS = 30;

// 偏好画像中“近期制作日期”最多保留条数：限制本地体积，避免长期使用后存储膨胀。
const RECIPE_PREFERENCE_RECENT_DATE_LIMIT = 30;

// 自动识别到期日时的默认保鲜天数：当食材未知时回退该值。
const DEFAULT_AUTO_SHELF_LIFE_DAYS = 5;

// 权威保鲜数据表（可维护）：
// 设计说明：
// 1) 每条记录都保留来源信息（机构、文档、链接、复核日期），便于后续维护和替换；
// 2) baseShelfLifeDays 使用“冷藏家庭场景的保守估值”，再叠加季节温度修正；
// 3) 若某食材没有命中本表，会自动回退到食材库/关键字兜底规则，不会影响可用性。
const authoritativeShelfLifeTable = [
    {
        name: "鸡蛋",
        baseShelfLifeDays: 21,
        storageType: "refrigerated-protein",
        referenceTempC: 4,
        sourceOrg: "USDA FSIS",
        sourceDoc: "Refrigeration and Food Safety",
        sourceUrl: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration-and-food-safety",
        lastReviewed: "2026-03-21"
    },
    {
        name: "番茄",
        baseShelfLifeDays: 5,
        storageType: "refrigerated-produce",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "黄瓜",
        baseShelfLifeDays: 5,
        storageType: "refrigerated-produce",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "土豆",
        baseShelfLifeDays: 14,
        storageType: "cool-dry-produce",
        referenceTempC: 15,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "洋葱",
        baseShelfLifeDays: 21,
        storageType: "cool-dry-produce",
        referenceTempC: 15,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "胡萝卜",
        baseShelfLifeDays: 10,
        storageType: "refrigerated-produce",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "青椒",
        baseShelfLifeDays: 5,
        storageType: "refrigerated-produce",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "大米",
        baseShelfLifeDays: 180,
        storageType: "dry-goods",
        referenceTempC: 25,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "面条",
        baseShelfLifeDays: 180,
        storageType: "dry-goods",
        referenceTempC: 25,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "牛奶",
        baseShelfLifeDays: 6,
        storageType: "refrigerated-dairy",
        referenceTempC: 4,
        sourceOrg: "US FDA",
        sourceDoc: "Food Safety for Consumers",
        sourceUrl: "https://www.fda.gov/food/buy-store-serve-safe-food",
        lastReviewed: "2026-03-21"
    },
    {
        name: "豆腐",
        baseShelfLifeDays: 3,
        storageType: "refrigerated-protein",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    },
    {
        name: "猪肉",
        baseShelfLifeDays: 2,
        storageType: "refrigerated-protein",
        referenceTempC: 4,
        sourceOrg: "USDA FSIS",
        sourceDoc: "Refrigeration and Food Safety",
        sourceUrl: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration-and-food-safety",
        lastReviewed: "2026-03-21"
    },
    {
        name: "鸡胸肉",
        baseShelfLifeDays: 2,
        storageType: "refrigerated-protein",
        referenceTempC: 4,
        sourceOrg: "USDA FSIS",
        sourceDoc: "Refrigeration and Food Safety",
        sourceUrl: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration-and-food-safety",
        lastReviewed: "2026-03-21"
    },
    {
        name: "虾仁",
        baseShelfLifeDays: 2,
        storageType: "refrigerated-protein",
        referenceTempC: 4,
        sourceOrg: "US FDA",
        sourceDoc: "Selecting and Serving Fresh and Frozen Seafood Safely",
        sourceUrl: "https://www.fda.gov/food/buy-store-serve-safe-food/selection-and-service-safe-seafood",
        lastReviewed: "2026-03-21"
    },
    {
        name: "生菜",
        baseShelfLifeDays: 4,
        storageType: "refrigerated-produce",
        referenceTempC: 4,
        sourceOrg: "USDA / FoodKeeper",
        sourceDoc: "FoodKeeper App Guidance",
        sourceUrl: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app",
        lastReviewed: "2026-03-21"
    }
];

// 默认食材数据。
const defaultIngredients = [
    {
        id: 1,
        name: "鸡蛋",
        quantity: 6,
        unit: "个",
        purchaseDate: "2026-03-20",
        storageLocation: { type: "fridge", zone: "middle" }
    },
    {
        id: 2,
        name: "番茄",
        quantity: 3,
        unit: "个",
        purchaseDate: "2026-03-19",
        storageLocation: { type: "fridge", zone: "vegetable_drawer" }
    },
    {
        id: 3,
        name: "黄瓜",
        quantity: 2,
        unit: "根",
        purchaseDate: "2026-03-18",
        storageLocation: { type: "fridge", zone: "vegetable_drawer" }
    }
];

// 核心默认菜谱库（八大菜系 + 家常菜精品集，约 30 道）。
// 说明：完整内置库会在后续通过“核心库 + 扩展菜名库”合并生成。
const defaultRecipeLibrary = [
    {
        id: 101,
        name: "宫保鸡丁",
        category: "川菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡胸肉", quantity: 180, unit: "克" },
            { name: "青椒", quantity: 1, unit: "个" },
            { name: "花生", quantity: 30, unit: "克" }
        ],
        nutritionTip: "蛋白质丰富，搭配坚果口感更有层次。",
        nutritionTags: ["川菜", "高蛋白", "下饭"]
    },
    {
        id: 102,
        name: "鱼香肉丝",
        category: "川菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 180, unit: "克" },
            { name: "胡萝卜", quantity: 1, unit: "根" },
            { name: "青椒", quantity: 1, unit: "个" }
        ],
        nutritionTip: "荤素搭配均衡，适合日常家庭正餐。",
        nutritionTags: ["川菜", "均衡", "家常"]
    },
    {
        id: 103,
        name: "麻婆豆腐",
        category: "川菜",
        baseServings: 1,
        ingredients: [
            { name: "豆腐", quantity: 1, unit: "块" },
            { name: "猪肉", quantity: 100, unit: "克" }
        ],
        nutritionTip: "植物蛋白和动物蛋白组合，营养更全面。",
        nutritionTags: ["川菜", "高蛋白", "快手"]
    },
    {
        id: 104,
        name: "白切鸡",
        category: "粤菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡胸肉", quantity: 220, unit: "克" },
            { name: "生菜", quantity: 1, unit: "棵" }
        ],
        nutritionTip: "低油烹饪方式，保留食材原味。",
        nutritionTags: ["粤菜", "低脂", "清淡"]
    },
    {
        id: 105,
        name: "虾仁滑蛋",
        category: "粤菜",
        baseServings: 1,
        ingredients: [
            { name: "虾仁", quantity: 120, unit: "克" },
            { name: "鸡蛋", quantity: 2, unit: "个" }
        ],
        nutritionTip: "优质蛋白组合，适合健身和轻食人群。",
        nutritionTags: ["粤菜", "高蛋白", "快手"]
    },
    {
        id: 106,
        name: "豉汁蒸排骨",
        category: "粤菜",
        baseServings: 1,
        ingredients: [
            { name: "排骨", quantity: 260, unit: "克" },
            { name: "洋葱", quantity: 1, unit: "个" }
        ],
        nutritionTip: "蒸制方式更少油，适合作为家庭主菜。",
        nutritionTags: ["粤菜", "蒸菜", "家宴"]
    },
    {
        id: 107,
        name: "糖醋里脊",
        category: "鲁菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 220, unit: "克" },
            { name: "番茄", quantity: 1, unit: "个" }
        ],
        nutritionTip: "酸甜开胃，能提升进食欲望。",
        nutritionTags: ["鲁菜", "开胃", "经典"]
    },
    {
        id: 108,
        name: "葱烧豆腐",
        category: "鲁菜",
        baseServings: 1,
        ingredients: [
            { name: "豆腐", quantity: 1, unit: "块" },
            { name: "洋葱", quantity: 1, unit: "个" }
        ],
        nutritionTip: "植物蛋白和膳食纤维搭配，负担较轻。",
        nutritionTags: ["鲁菜", "素菜", "家常"]
    },
    {
        id: 109,
        name: "油爆虾",
        category: "鲁菜",
        baseServings: 1,
        ingredients: [
            { name: "虾仁", quantity: 160, unit: "克" },
            { name: "青椒", quantity: 1, unit: "个" }
        ],
        nutritionTip: "海鲜蛋白丰富，注意控制油量。",
        nutritionTags: ["鲁菜", "海鲜", "高蛋白"]
    },
    {
        id: 110,
        name: "红烧狮子头",
        category: "苏菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 240, unit: "克" },
            { name: "鸡蛋", quantity: 1, unit: "个" }
        ],
        nutritionTip: "高能量主菜，适合搭配蔬菜同食。",
        nutritionTags: ["苏菜", "经典", "宴客"]
    },
    {
        id: 111,
        name: "清炖鸡汤",
        category: "苏菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡胸肉", quantity: 220, unit: "克" },
            { name: "胡萝卜", quantity: 1, unit: "根" }
        ],
        nutritionTip: "炖煮方式更易消化，适合日常滋补。",
        nutritionTags: ["苏菜", "汤品", "滋补"]
    },
    {
        id: 112,
        name: "扬州炒饭",
        category: "苏菜",
        baseServings: 1,
        ingredients: [
            { name: "大米", quantity: 180, unit: "克" },
            { name: "鸡蛋", quantity: 1, unit: "个" },
            { name: "虾仁", quantity: 80, unit: "克" }
        ],
        nutritionTip: "主食搭配蛋白和海鲜，适合快速正餐。",
        nutritionTags: ["苏菜", "主食", "快手"]
    },
    {
        id: 113,
        name: "西湖醋鱼",
        category: "浙菜",
        baseServings: 1,
        ingredients: [
            { name: "鲫鱼", quantity: 1, unit: "条" },
            { name: "姜", quantity: 10, unit: "克" }
        ],
        nutritionTip: "鱼类优质蛋白丰富，脂肪相对较低。",
        nutritionTags: ["浙菜", "鱼类", "经典"]
    },
    {
        id: 114,
        name: "龙井虾仁",
        category: "浙菜",
        baseServings: 1,
        ingredients: [
            { name: "虾仁", quantity: 150, unit: "克" },
            { name: "生菜", quantity: 1, unit: "棵" }
        ],
        nutritionTip: "虾仁蛋白含量高，适合轻负担饮食。",
        nutritionTags: ["浙菜", "海鲜", "清爽"]
    },
    {
        id: 115,
        name: "东坡肉",
        category: "浙菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 260, unit: "克" },
            { name: "洋葱", quantity: 1, unit: "个" }
        ],
        nutritionTip: "风味浓郁，建议搭配清炒蔬菜平衡。",
        nutritionTags: ["浙菜", "经典", "肉菜"]
    },
    {
        id: 116,
        name: "荔枝肉",
        category: "闽菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 220, unit: "克" },
            { name: "番茄", quantity: 1, unit: "个" }
        ],
        nutritionTip: "酸甜风味明显，适合开胃场景。",
        nutritionTags: ["闽菜", "开胃", "经典"]
    },
    {
        id: 117,
        name: "沙茶面",
        category: "闽菜",
        baseServings: 1,
        ingredients: [
            { name: "面条", quantity: 130, unit: "克" },
            { name: "虾仁", quantity: 80, unit: "克" },
            { name: "豆腐", quantity: 1, unit: "块" }
        ],
        nutritionTip: "主食与蛋白结合，适合一人餐。",
        nutritionTags: ["闽菜", "主食", "海鲜"]
    },
    {
        id: 118,
        name: "花生炖猪蹄",
        category: "闽菜",
        baseServings: 1,
        ingredients: [
            { name: "猪蹄", quantity: 260, unit: "克" },
            { name: "花生", quantity: 40, unit: "克" }
        ],
        nutritionTip: "胶原蛋白较高，建议适量食用。",
        nutritionTags: ["闽菜", "炖菜", "家宴"]
    },
    {
        id: 119,
        name: "剁椒鱼头",
        category: "湘菜",
        baseServings: 1,
        ingredients: [
            { name: "鱼头", quantity: 1, unit: "个" },
            { name: "青椒", quantity: 1, unit: "个" }
        ],
        nutritionTip: "鱼类蛋白丰富，风味偏辣更下饭。",
        nutritionTags: ["湘菜", "香辣", "蒸菜"]
    },
    {
        id: 120,
        name: "小炒肉",
        category: "湘菜",
        baseServings: 1,
        ingredients: [
            { name: "猪肉", quantity: 200, unit: "克" },
            { name: "青椒", quantity: 2, unit: "个" }
        ],
        nutritionTip: "荤素比例合理，适合作为快手主菜。",
        nutritionTags: ["湘菜", "香辣", "快手"]
    },
    {
        id: 121,
        name: "辣椒炒蛋",
        category: "湘菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡蛋", quantity: 2, unit: "个" },
            { name: "青椒", quantity: 1, unit: "个" }
        ],
        nutritionTip: "蛋白和蔬菜搭配，制作简单。",
        nutritionTags: ["湘菜", "快手", "家常"]
    },
    {
        id: 122,
        name: "臭鳜鱼",
        category: "徽菜",
        baseServings: 1,
        ingredients: [
            { name: "鳜鱼", quantity: 1, unit: "条" },
            { name: "姜", quantity: 10, unit: "克" }
        ],
        nutritionTip: "特色风味菜，蛋白质含量较高。",
        nutritionTags: ["徽菜", "经典", "鱼类"]
    },
    {
        id: 123,
        name: "毛豆腐烧肉",
        category: "徽菜",
        baseServings: 1,
        ingredients: [
            { name: "豆腐", quantity: 1, unit: "块" },
            { name: "猪肉", quantity: 160, unit: "克" }
        ],
        nutritionTip: "蛋白质组合丰富，适合正餐。",
        nutritionTags: ["徽菜", "家常", "肉菜"]
    },
    {
        id: 124,
        name: "黄山炖鸡",
        category: "徽菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡胸肉", quantity: 240, unit: "克" },
            { name: "香菇", quantity: 80, unit: "克" }
        ],
        nutritionTip: "炖菜更温和，适合家庭晚餐。",
        nutritionTags: ["徽菜", "炖菜", "滋补"]
    },
    {
        id: 125,
        name: "番茄炒蛋",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡蛋", quantity: 2, unit: "个" },
            { name: "番茄", quantity: 1, unit: "个" }
        ],
        nutritionTip: "富含蛋白质和维生素C",
        nutritionTags: ["高蛋白", "维生素C", "快手菜"]
    },
    {
        id: 126,
        name: "青椒土豆丝",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "土豆", quantity: 1, unit: "个" },
            { name: "青椒", quantity: 1, unit: "个" }
        ],
        nutritionTip: "高纤维家常素菜，口感爽脆。",
        nutritionTags: ["家常菜", "素菜", "高纤维"]
    },
    {
        id: 127,
        name: "凉拌黄瓜",
        category: "家常菜",
        baseServings: 1,
        ingredients: [{ name: "黄瓜", quantity: 1, unit: "根" }],
        nutritionTip: "清爽低卡，富含维生素",
        nutritionTags: ["低热量", "高水分", "清口"]
    },
    {
        id: 128,
        name: "洋葱炒蛋",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "鸡蛋", quantity: 2, unit: "个" },
            { name: "洋葱", quantity: 1, unit: "个" }
        ],
        nutritionTip: "快手下饭，蛋白和蔬菜组合均衡。",
        nutritionTags: ["家常菜", "快手", "均衡"]
    },
    {
        id: 129,
        name: "黄瓜炒蛋",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "黄瓜", quantity: 1, unit: "根" },
            { name: "鸡蛋", quantity: 2, unit: "个" }
        ],
        nutritionTip: "膳食纤维与蛋白质搭配均衡",
        nutritionTags: ["家常", "均衡", "下饭"]
    },
    {
        id: 130,
        name: "番茄蛋花汤",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "番茄", quantity: 1, unit: "个" },
            { name: "鸡蛋", quantity: 1, unit: "个" }
        ],
        nutritionTip: "补水易消化，适合日常清淡饮食",
        nutritionTags: ["汤品", "易消化", "清淡"]
    },
    {
        id: 131,
        name: "清蒸南瓜",
        category: "家常菜",
        baseServings: 1,
        ingredients: [{ name: "南瓜", quantity: 400, unit: "克" }],
        nutritionTip: "低油少盐，保留南瓜天然甜味。",
        nutritionTags: ["家常菜", "低脂", "轻食"]
    },
    {
        id: 132,
        name: "南瓜炒蛋",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "南瓜", quantity: 250, unit: "克" },
            { name: "鸡蛋", quantity: 2, unit: "个" }
        ],
        nutritionTip: "南瓜碳水与鸡蛋蛋白组合，适合早餐或简餐。",
        nutritionTags: ["家常菜", "均衡", "快手"]
    },
    {
        id: 133,
        name: "南瓜排骨汤",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "南瓜", quantity: 280, unit: "克" },
            { name: "排骨", quantity: 260, unit: "克" }
        ],
        nutritionTip: "汤品温和，适合家庭晚餐。",
        nutritionTags: ["家常菜", "汤品", "滋补"]
    },
    {
        id: 134,
        name: "南瓜粥",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "南瓜", quantity: 220, unit: "克" },
            { name: "大米", quantity: 90, unit: "克" }
        ],
        nutritionTip: "温润易消化，适合早餐与晚间轻食。",
        nutritionTags: ["家常菜", "主食", "清淡"]
    },
    {
        id: 135,
        name: "咸蛋黄焗南瓜",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "南瓜", quantity: 300, unit: "克" },
            { name: "鸡蛋", quantity: 1, unit: "个" }
        ],
        nutritionTip: "风味浓郁，建议搭配清炒蔬菜平衡口味。",
        nutritionTags: ["家常菜", "下饭", "风味菜"]
    },
    {
        id: 136,
        name: "芹菜炒牛肉",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "芹菜", quantity: 150, unit: "克" },
            { name: "牛肉", quantity: 180, unit: "克" }
        ],
        nutritionTip: "高蛋白搭配膳食纤维，口感爽脆。",
        nutritionTags: ["家常菜", "高蛋白", "下饭"]
    },
    {
        id: 137,
        name: "西葫芦炒蛋",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "西葫芦", quantity: 1, unit: "个" },
            { name: "鸡蛋", quantity: 2, unit: "个" }
        ],
        nutritionTip: "清爽快手，适合作为日常家常小炒。",
        nutritionTags: ["家常菜", "快手", "清淡"]
    },
    {
        id: 138,
        name: "香菇豆腐煲",
        category: "家常菜",
        baseServings: 1,
        ingredients: [
            { name: "香菇", quantity: 120, unit: "克" },
            { name: "豆腐", quantity: 1, unit: "块" }
        ],
        nutritionTip: "植物蛋白丰富，适合清淡饮食。",
        nutritionTags: ["家常菜", "素菜", "高蛋白"]
    }
];

// 扩展菜谱名称库（八大菜系 + 家常菜）：
// 说明：
// 1) defaultRecipeLibrary 保留为“核心精品库（约 30 道）”；
// 2) 这里补充“更完整的菜名池”，用于生成扩展版内置菜谱；
// 3) 最终会与核心库按菜名去重合并，保证数量提升且不重复。
const expandedCuisineRecipeNameMap = {
    "川菜": ["麻婆豆腐", "回锅肉", "水煮鱼", "水煮肉片", "夫妻肺片", "口水鸡", "辣子鸡", "毛血旺", "酸菜鱼", "担担面", "蒜泥白肉", "干煸四季豆", "鱼香茄子", "重庆小面"],
    "粤菜": ["白切鸡", "蜜汁叉烧", "豉汁蒸排骨", "清蒸鲈鱼", "虾饺皇", "干炒牛河", "菠萝咕咾肉", "烧鹅", "豉油鸡", "椒盐虾", "云吞面", "避风塘炒蟹", "瑶柱蒸蛋", "艇仔粥"],
    "鲁菜": ["葱烧海参", "糖醋鲤鱼", "九转大肠", "德州扒鸡", "爆炒腰花", "油焖大虾", "一品豆腐", "四喜丸子", "溜肝尖", "锅塌豆腐", "木须肉", "奶汤蒲菜", "糟溜鱼片", "葱爆羊肉"],
    "苏菜": ["松鼠鳜鱼", "盐水鸭", "大煮干丝", "狮子头", "樱桃肉", "无锡酱排骨", "扬州炒饭", "三套鸭", "平桥豆腐羹", "银鱼炒蛋", "碧螺虾仁", "文思豆腐", "苏式焖肉", "桂花糖藕"],
    "浙菜": ["西湖醋鱼", "龙井虾仁", "东坡肉", "叫花鸡", "干炸响铃", "宋嫂鱼羹", "雪菜大黄鱼", "油焖笋", "杭椒牛柳", "清汤越鸡", "宁波烤菜", "苔菜小方烤", "西施豆腐", "葱油海瓜子"],
    "闽菜": ["佛跳墙", "荔枝肉", "沙茶面", "海蛎煎", "福州鱼丸汤", "红糟肉", "醉排骨", "同安封肉", "太极芋泥", "闽南卤面", "面线糊", "花生汤", "白灼章鱼", "葱油海蛏"],
    "湘菜": ["剁椒鱼头", "小炒黄牛肉", "农家小炒肉", "腊味合蒸", "口味虾", "毛氏红烧肉", "永州血鸭", "辣椒炒肉", "擂辣椒皮蛋", "干锅花菜", "香辣田鸡", "酸辣鸡杂", "剁椒茄子", "湘味啤酒鸭"],
    "徽菜": ["臭鳜鱼", "毛豆腐", "黄山炖鸽", "李鸿章杂烩", "徽州一品锅", "问政山笋", "石耳炖鸡", "徽州刀板香", "笋干烧肉", "绩溪一品锅", "黄山双石", "火腿炖甲鱼", "屯溪醉蟹", "徽州圆子"],
    "家常菜": ["可乐鸡翅", "红烧肉", "红烧排骨", "土豆炖牛肉", "茄子炒肉末", "蒜蓉西兰花", "青椒肉丝", "西红柿炖牛腩", "虾仁蒸蛋", "糖醋里脊", "豆角焖面", "香菇炒青菜", "清炒生菜", "木耳炒鸡蛋", "芹菜炒香干", "黄瓜炒虾仁", "番茄鸡蛋面", "青椒鸡蛋", "洋葱炒牛肉", "香煎豆腐", "蒜蓉粉丝娃娃菜", "冬瓜排骨汤", "紫菜蛋花汤", "青菜豆腐汤", "土豆丝炒肉", "蒜苔炒肉丝", "椒盐土豆块", "胡萝卜炒肉片", "家常炖豆腐", "清炒四季豆", "清蒸南瓜", "南瓜炒蛋", "南瓜排骨汤", "咸蛋黄焗南瓜", "南瓜粥", "南瓜饼", "南瓜炖牛腩", "蒜蓉蒸南瓜", "南瓜小米粥", "南瓜鸡肉焖饭", "西葫芦炒蛋", "芹菜炒牛肉", "香菇豆腐煲", "白菜炖豆腐", "卷心菜炒粉丝", "番茄牛肉汤", "白萝卜炖排骨", "山药排骨汤", "玉米排骨汤", "蒜香茄子", "冬瓜虾仁汤", "香菇鸡汤", "土豆烧鸡", "青椒土豆片", "豆角炒肉丝", "花菜炒肉片", "西兰花炒虾仁"]
};

// 进阶扩容菜名库（v7）：用于继续提升“八大菜系 + 家常菜”覆盖面。
// 说明：
// 1) 本库以真实菜名为主，强调“像菜单”的体验；
// 2) 与已有内置库按菜名自动去重，不会产生重复卡片；
// 3) 食材仍复用关键词规则推断，保持现有业务逻辑不变。
const premiumCuisineRecipeNameMap = {
    "川菜": [
        "豆花鱼",
        "水煮牛肉",
        "麻辣香锅",
        "宫保虾球",
        "干锅土豆片",
        "泡椒牛蛙",
        "鱼香鸡丝",
        "椒麻鸡",
        "辣子肥肠",
        "酸汤肥牛",
        "泡菜炒肉末",
        "川味回锅排骨",
        "青椒回锅肉",
        "香辣啤酒鸭",
        "麻辣豆腐煲",
        "豉椒牛柳",
        "香辣藕片",
        "蒜香小龙虾",
        "椒盐排骨",
        "陈皮牛肉丝"
    ],
    "粤菜": [
        "豉汁蒸凤爪",
        "白灼虾",
        "广式蒸鲈鱼",
        "豉油皇炒面",
        "广式腊味煲仔饭",
        "荷叶蒸鸡",
        "清蒸排骨",
        "陈皮牛肉丸",
        "广式豉汁牛肉",
        "香煎马鲛鱼",
        "广式滑蛋牛肉",
        "豉汁蒸南瓜",
        "蚝油生菜",
        "蒜蓉粉丝蒸虾",
        "粤式冬瓜盅",
        "姜葱炒蟹",
        "豉椒炒花甲",
        "粤式罗汉斋",
        "南乳焖猪手",
        "瑶柱冬瓜汤"
    ],
    "鲁菜": [
        "鲁味红烧鱼",
        "葱烧牛腩",
        "酱爆鸡丁",
        "酱香茄子",
        "锅塌里脊",
        "家常烧豆腐",
        "糖醋丸子",
        "葱香排骨",
        "焦溜豆腐",
        "鲁式烧茄子",
        "酱焖鲫鱼",
        "鲁味三鲜汤",
        "干炸里脊",
        "蒜香羊肉片",
        "炝拌土豆丝",
        "鲁式红烧排骨",
        "黄焖鸡块",
        "木耳炒肉",
        "醋溜白菜",
        "奶汤鸡丝"
    ],
    "苏菜": [
        "清炖狮子头",
        "苏式红烧肉",
        "糖醋小排",
        "虾仁豆腐羹",
        "苏式酱鸭",
        "金陵盐水鸭",
        "荷塘小炒",
        "清炒虾仁",
        "苏式焖鲫鱼",
        "桂花糯米藕",
        "葱烤鲫鱼",
        "家常烩三鲜",
        "银鱼蒸蛋",
        "苏式清蒸鸡",
        "雪菜毛豆炒肉丝",
        "笋干烧肉",
        "青菜豆腐汤",
        "苏式什锦炒饭",
        "黄豆炖猪蹄",
        "清炒河虾仁"
    ],
    "浙菜": [
        "杭州酱鸭",
        "笋干老鸭煲",
        "雪菜黄鱼",
        "清炒虾仁",
        "绍兴醉鸡",
        "三丝敲鱼",
        "浙式红烧肉",
        "椒盐带鱼",
        "干菜焖肉",
        "西湖牛肉羹",
        "家常炒年糕",
        "浙味清蒸鱼",
        "蒜香茄盒",
        "葱油海鲈鱼",
        "梅干菜烧肉",
        "酱爆螺片",
        "杭椒炒牛柳",
        "香菇烧面筋",
        "清炒芦笋",
        "浙式冬瓜排骨汤"
    ],
    "闽菜": [
        "闽南姜母鸭",
        "红糟鸡",
        "闽南烧肉粽",
        "海蛎豆腐汤",
        "福州荔枝肉",
        "闽式醉排骨",
        "沙茶牛肉",
        "花生猪脚汤",
        "闽南海鲜羹",
        "福州太平燕",
        "葱烧海蛏",
        "闽南炒米粉",
        "红糟鳗鱼",
        "萝卜焖牛腩",
        "香菇炖鸡汤",
        "闽式蒸排骨",
        "闽南芋头扣肉",
        "海带排骨汤",
        "沙茶虾仁炒面",
        "闽南白菜炖豆腐"
    ],
    "湘菜": [
        "辣椒炒鸡",
        "湘味红烧肉",
        "剁椒蒸茄子",
        "酸辣土豆丝",
        "豆豉蒸排骨",
        "湘西外婆菜炒蛋",
        "干锅土豆片",
        "青椒炒牛肉",
        "香辣虾",
        "小炒黄牛肉",
        "湘味蒸鱼块",
        "尖椒炒肉丝",
        "韭菜炒蛋",
        "酸豆角炒肉末",
        "湘味冬瓜汤",
        "剁椒豆腐",
        "香辣藕丁",
        "湘味口蘑炒肉片",
        "蒜苗回锅肉",
        "辣椒炒南瓜"
    ],
    "徽菜": [
        "徽州毛豆腐烧肉",
        "笋干烧鸡",
        "黄山双冬",
        "徽州红烧肉",
        "徽式炖排骨",
        "臭鳜鱼豆腐煲",
        "石耳土鸡汤",
        "问政山笋烧肉",
        "徽州一品豆腐",
        "徽式蒸南瓜",
        "徽州粉蒸肉",
        "徽州木耳炒肉片",
        "山药炖鸡",
        "香菇焖鸭",
        "徽式清炒时蔬",
        "笋尖炒肉丝",
        "蒜香豆角",
        "徽州南瓜粥",
        "徽式萝卜炖牛腩",
        "黄豆焖猪手"
    ],
    "家常菜": [
        "番茄炒西葫芦",
        "香菇炒西兰花",
        "土豆炖排骨",
        "青椒炒牛肉丝",
        "白菜炒豆腐",
        "冬瓜虾皮汤",
        "南瓜蒸鸡蛋",
        "家常豆角焖肉",
        "玉米胡萝卜排骨汤",
        "青椒洋葱炒蛋",
        "番茄牛腩汤",
        "茄子豆角煲",
        "香菇青菜面",
        "家常萝卜炖牛肉",
        "南瓜小米粥",
        "清炒卷心菜",
        "西兰花鸡胸肉",
        "虾仁豆腐羹",
        "豆腐白菜炖粉丝",
        "土豆鸡腿焖饭",
        "蒜香四季豆",
        "胡萝卜炒肉丝",
        "洋葱炒鸡蛋",
        "黄瓜拌木耳",
        "香菇蒸鸡",
        "番茄鸡蛋汤",
        "冬瓜排骨煲",
        "青椒土豆牛肉片",
        "芹菜香干炒肉",
        "南瓜焖牛肉"
    ]
};

// 自动扩容：高频蔬菜池（用于批量生成家常菜）。
const GENERATED_HOME_RECIPE_VEGETABLES = [
    "南瓜",
    "冬瓜",
    "茄子",
    "芹菜",
    "西兰花",
    "花菜",
    "卷心菜",
    "白菜",
    "娃娃菜",
    "菠菜",
    "油麦菜",
    "香菇",
    "豆角",
    "四季豆",
    "西葫芦",
    "土豆",
    "黄瓜",
    "番茄",
    "青椒",
    "洋葱",
    "胡萝卜"
];

// 自动扩容：高频蛋白池（用于和蔬菜做组合菜）。
const GENERATED_HOME_RECIPE_PROTEINS = ["鸡蛋", "豆腐", "猪肉", "鸡胸肉", "牛肉", "虾仁"];

// 自动扩容：汤品组合池（提升“汤菜”覆盖）。
const GENERATED_HOME_RECIPE_SOUP_PROTEINS = ["排骨", "鸡胸肉", "豆腐", "虾仁"];

/**
 * 生成蛋白在菜名里的显示文本。
 * @param {string} proteinName - 蛋白食材名
 * @returns {string}
 */
function getGeneratedProteinDishText(proteinName) {
    const map = {
        鸡蛋: "蛋",
        豆腐: "豆腐",
        猪肉: "肉",
        鸡胸肉: "鸡丝",
        牛肉: "牛肉",
        虾仁: "虾仁",
        排骨: "排骨"
    };
    return map[proteinName] || proteinName;
}

/**
 * 自动生成一批“家常组合菜”。
 * 说明：
 * 1) 用固定模板组合高频食材，快速扩大菜谱覆盖；
 * 2) 不改任何业务逻辑，只扩展本地内置数据；
 * 3) 后续可继续扩池子，保持线性增长。
 * @param {number} startId - 起始 id
 * @returns {Array<object>}
 */
function buildGeneratedHomeRecipes(startId = 30000) {
    const generatedList = [];
    let recipeId = startId;

    // 模板一：蔬菜 + 蛋白的炒/烧类组合。
    GENERATED_HOME_RECIPE_VEGETABLES.forEach((vegetableName) => {
        GENERATED_HOME_RECIPE_PROTEINS.forEach((proteinName) => {
            let dishName = `${vegetableName}炒${getGeneratedProteinDishText(proteinName)}`;
            if (proteinName === "鸡蛋") {
                dishName = `${vegetableName}炒蛋`;
            } else if (proteinName === "豆腐") {
                dishName = `${vegetableName}烧豆腐`;
            }

            const proteinQuantityMap = {
                鸡蛋: { quantity: 2, unit: "个" },
                豆腐: { quantity: 1, unit: "块" },
                猪肉: { quantity: 160, unit: "克" },
                鸡胸肉: { quantity: 150, unit: "克" },
                牛肉: { quantity: 150, unit: "克" },
                虾仁: { quantity: 140, unit: "克" }
            };
            const proteinSpec = proteinQuantityMap[proteinName] || { quantity: 120, unit: "克" };

            generatedList.push({
                id: recipeId++,
                name: dishName,
                category: "家常菜",
                baseServings: 1,
                ingredients: [
                    { name: vegetableName, quantity: 180, unit: "克" },
                    { name: proteinName, quantity: proteinSpec.quantity, unit: proteinSpec.unit }
                ],
                nutritionTip: "由高频食材模板自动扩容生成，适合家庭日常快手烹饪。",
                nutritionTags: ["家常菜", "自动扩容", "库存友好"]
            });
        });
    });

    // 模板二：蔬菜 + 蛋白的汤品组合。
    GENERATED_HOME_RECIPE_VEGETABLES.slice(0, 12).forEach((vegetableName) => {
        GENERATED_HOME_RECIPE_SOUP_PROTEINS.forEach((proteinName) => {
            generatedList.push({
                id: recipeId++,
                name: `${vegetableName}${getGeneratedProteinDishText(proteinName)}汤`,
                category: "家常菜",
                baseServings: 1,
                ingredients: [
                    { name: vegetableName, quantity: 220, unit: "克" },
                    { name: proteinName, quantity: proteinName === "豆腐" ? 1 : 180, unit: proteinName === "豆腐" ? "块" : "克" }
                ],
                nutritionTip: "由高频食材模板自动扩容生成，优先满足家常汤品需求。",
                nutritionTags: ["家常菜", "汤品", "自动扩容"]
            });
        });
    });

    return generatedList;
}

// 进阶自动扩容：常见蔬菜池（用于第二层组合生成）。
const ADVANCED_GENERATED_VEGETABLES = [
    "南瓜",
    "冬瓜",
    "茄子",
    "芹菜",
    "西兰花",
    "花菜",
    "卷心菜",
    "白菜",
    "香菇",
    "土豆",
    "番茄",
    "青椒",
    "洋葱",
    "胡萝卜",
    "豆角",
    "四季豆"
];

// 进阶自动扩容：常见蛋白池（用于第二层组合生成）。
const ADVANCED_GENERATED_PROTEINS = ["鸡蛋", "豆腐", "猪肉", "鸡胸肉", "牛肉", "虾仁", "排骨"];

// 进阶自动扩容：菜名风格模板。
const ADVANCED_RECIPE_STYLE_LIST = [
    { prefix: "家常", action: "炒", tag: "快手" },
    { prefix: "蒜香", action: "焖", tag: "下饭" },
    { prefix: "清爽", action: "煮", tag: "清淡" }
];

/**
 * 生成“进阶自动扩容家常菜”。
 * 说明：
 * 1) 基于蔬菜×蛋白×风格模板组合，继续提高菜谱覆盖；
 * 2) 命名上尽量贴近家常菜表达，减少“机械菜名”；
 * 3) 最终仍由总合并函数按菜名去重，不会重复显示。
 * @param {number} startId - 起始 id
 * @returns {Array<object>}
 */
function buildAdvancedGeneratedHomeRecipes(startId = 70000) {
    const result = [];
    let recipeId = startId;

    ADVANCED_GENERATED_VEGETABLES.forEach((vegetableName) => {
        ADVANCED_GENERATED_PROTEINS.forEach((proteinName) => {
            ADVANCED_RECIPE_STYLE_LIST.forEach((styleItem) => {
                // “豆腐”做主料时避免生成“豆腐炒豆腐”这种不自然命名。
                if (vegetableName === "豆腐" && proteinName === "豆腐") {
                    return;
                }

                let dishName = `${styleItem.prefix}${vegetableName}${styleItem.action}${getGeneratedProteinDishText(proteinName)}`;
                if (proteinName === "鸡蛋") {
                    dishName = `${styleItem.prefix}${vegetableName}${styleItem.action}蛋`;
                }
                if (proteinName === "豆腐") {
                    dishName = `${styleItem.prefix}${vegetableName}豆腐煲`;
                }
                if (proteinName === "排骨" && styleItem.action === "煮") {
                    dishName = `${styleItem.prefix}${vegetableName}排骨汤`;
                }

                const proteinSpecMap = {
                    鸡蛋: { quantity: 2, unit: "个" },
                    豆腐: { quantity: 1, unit: "块" },
                    猪肉: { quantity: 150, unit: "克" },
                    鸡胸肉: { quantity: 150, unit: "克" },
                    牛肉: { quantity: 150, unit: "克" },
                    虾仁: { quantity: 130, unit: "克" },
                    排骨: { quantity: 240, unit: "克" }
                };
                const proteinSpec = proteinSpecMap[proteinName] || { quantity: 120, unit: "克" };

                result.push({
                    id: recipeId++,
                    name: dishName,
                    category: "家常菜",
                    baseServings: 1,
                    ingredients: [
                        { name: vegetableName, quantity: styleItem.action === "煮" ? 220 : 180, unit: "克" },
                        { name: proteinName, quantity: proteinSpec.quantity, unit: proteinSpec.unit }
                    ],
                    nutritionTip: "进阶自动扩容菜谱，按家庭常备食材组合生成。",
                    nutritionTags: ["家常菜", "进阶自动扩容", styleItem.tag]
                });
            });
        });
    });

    // 额外补一批“主食类”组合，提升一餐式菜谱覆盖。
    const stapleList = ["大米", "面条"];
    ADVANCED_GENERATED_VEGETABLES.slice(0, 10).forEach((vegetableName) => {
        stapleList.forEach((stapleName) => {
            result.push({
                id: recipeId++,
                name: `家常${vegetableName}${stapleName === "大米" ? "焖饭" : "汤面"}`,
                category: "家常菜",
                baseServings: 1,
                ingredients: [
                    { name: vegetableName, quantity: 160, unit: "克" },
                    { name: stapleName, quantity: stapleName === "大米" ? 120 : 100, unit: "克" }
                ],
                nutritionTip: "主食与蔬菜组合的一餐式家常方案。",
                nutritionTags: ["家常菜", "主食", "进阶自动扩容"]
            });
        });
    });

    return result;
}

// 菜名到食材的轻量规则：
// 说明：
// 1) 扩展库以“菜名”为主，食材采用规则推断；
// 2) 目的是让扩展菜谱可被系统正常渲染和推荐流程识别；
// 3) 后续你可以继续手工精修具体菜谱食材。
const builtInRecipeIngredientKeywordRules = [
    { keyword: "鸡", ingredients: [{ name: "鸡腿肉", quantity: 250, unit: "克" }] },
    { keyword: "牛", ingredients: [{ name: "牛肉", quantity: 220, unit: "克" }] },
    { keyword: "猪", ingredients: [{ name: "猪肉", quantity: 220, unit: "克" }] },
    { keyword: "羊", ingredients: [{ name: "羊肉", quantity: 220, unit: "克" }] },
    { keyword: "鱼", ingredients: [{ name: "鲈鱼", quantity: 1, unit: "条" }] },
    { keyword: "虾", ingredients: [{ name: "虾仁", quantity: 180, unit: "克" }] },
    { keyword: "蟹", ingredients: [{ name: "螃蟹", quantity: 1, unit: "只" }] },
    { keyword: "豆腐", ingredients: [{ name: "豆腐", quantity: 1, unit: "盒" }] },
    { keyword: "南瓜", ingredients: [{ name: "南瓜", quantity: 1, unit: "个" }] },
    { keyword: "冬瓜", ingredients: [{ name: "冬瓜", quantity: 300, unit: "克" }] },
    { keyword: "茄子", ingredients: [{ name: "茄子", quantity: 1, unit: "个" }] },
    { keyword: "芹菜", ingredients: [{ name: "芹菜", quantity: 120, unit: "克" }] },
    { keyword: "白菜", ingredients: [{ name: "白菜", quantity: 200, unit: "克" }] },
    { keyword: "卷心菜", ingredients: [{ name: "卷心菜", quantity: 200, unit: "克" }] },
    { keyword: "香菇", ingredients: [{ name: "香菇", quantity: 100, unit: "克" }] },
    { keyword: "土豆", ingredients: [{ name: "土豆", quantity: 1, unit: "个" }] },
    { keyword: "青椒", ingredients: [{ name: "青椒", quantity: 1, unit: "个" }] },
    { keyword: "黄瓜", ingredients: [{ name: "黄瓜", quantity: 1, unit: "根" }] },
    { keyword: "西兰花", ingredients: [{ name: "西兰花", quantity: 1, unit: "朵" }] },
    { keyword: "洋葱", ingredients: [{ name: "洋葱", quantity: 1, unit: "个" }] },
    { keyword: "排骨", ingredients: [{ name: "排骨", quantity: 300, unit: "克" }] },
    { keyword: "鸡蛋", ingredients: [{ name: "鸡蛋", quantity: 2, unit: "个" }] },
    { keyword: "面", ingredients: [{ name: "面条", quantity: 120, unit: "克" }] },
    { keyword: "汤", ingredients: [{ name: "姜", quantity: 10, unit: "克" }] }
];

/**
 * 根据菜名推断扩展菜谱食材。
 * @param {string} dishName - 菜名
 * @returns {Array<{name:string,quantity:number,unit:string}>}
 */
function buildBuiltInIngredientsByDishName(dishName) {
    const nameText = String(dishName || "").trim();
    const inferredList = [];

    // 按关键字规则匹配，命中则追加对应食材。
    builtInRecipeIngredientKeywordRules.forEach((ruleItem) => {
        if (nameText.includes(ruleItem.keyword)) {
            inferredList.push(...deepClone(ruleItem.ingredients));
        }
    });

    // 保底：若完全未命中规则，则给出通用家常组合，确保菜谱结构完整可用。
    if (!inferredList.length) {
        inferredList.push(
            { name: "鸡蛋", quantity: 2, unit: "个" },
            { name: "青椒", quantity: 1, unit: "个" }
        );
    }

    // 通用辅料：蒜和食用油，保证“最小可做性”。
    inferredList.push(
        { name: "蒜", quantity: 8, unit: "克" },
        { name: "食用油", quantity: 10, unit: "毫升" }
    );

    // 去重：按食材名去重，避免同类规则重复叠加。
    const dedupedMap = new Map();
    inferredList.forEach((ingredientItem) => {
        if (!dedupedMap.has(ingredientItem.name)) {
            dedupedMap.set(ingredientItem.name, ingredientItem);
        }
    });

    // 仅保留前 6 项，避免食材列表过长影响可读性。
    return Array.from(dedupedMap.values()).slice(0, 6);
}

/**
 * 按“扩展菜名映射表”构建扩展版菜谱对象列表。
 * @param {number} startId - 起始 id，避免与核心库 id 冲突
 * @returns {Array<object>}
 */
function buildExpandedRecipeLibraryByNameMap(startId = 10000) {
    const result = [];
    let nextId = startId;

    Object.entries(expandedCuisineRecipeNameMap).forEach(([categoryName, dishNameList]) => {
        dishNameList.forEach((dishName) => {
            result.push({
                id: nextId++,
                name: dishName,
                category: categoryName,
                baseServings: 1,
                ingredients: buildBuiltInIngredientsByDishName(dishName),
                nutritionTip: `${categoryName}风味菜，建议按家庭口味调整咸淡与辣度。`,
                nutritionTags: [categoryName, "内置扩展", "家常可做"]
            });
        });
    });

    return result;
}

/**
 * 按“进阶扩容菜名映射表”构建菜谱对象列表。
 * @param {number} startId - 起始 id，避免与其它内置库冲突
 * @returns {Array<object>}
 */
function buildPremiumCuisineRecipeLibraryByNameMap(startId = 50000) {
    const result = [];
    let nextId = startId;

    Object.entries(premiumCuisineRecipeNameMap).forEach(([categoryName, dishNameList]) => {
        dishNameList.forEach((dishName) => {
            result.push({
                id: nextId++,
                name: dishName,
                category: categoryName,
                baseServings: 1,
                ingredients: buildBuiltInIngredientsByDishName(dishName),
                nutritionTip: `${categoryName}进阶扩容菜，适合家庭日常与节日场景。`,
                nutritionTags: [categoryName, "进阶扩容", "可持续扩展"]
            });
        });
    });

    return result;
}

/**
 * 获取“完整内置菜谱库”（核心精品库 + 扩展菜名库 + 进阶扩容库 + 自动生成库 + 进阶自动生成库）。
 * @returns {Array<object>}
 */
function getMergedBuiltInRecipeLibrary() {
    const mergedMap = new Map();
    const rawLibrary = [
        ...deepClone(defaultRecipeLibrary),
        ...buildExpandedRecipeLibraryByNameMap(),
        ...buildPremiumCuisineRecipeLibraryByNameMap(),
        ...buildGeneratedHomeRecipes(),
        ...buildAdvancedGeneratedHomeRecipes()
    ];

    rawLibrary.forEach((recipeItem) => {
        const normalizedRecipe = normalizeRecipe(recipeItem);
        if (!normalizedRecipe.name || !normalizedRecipe.ingredients.length) {
            return;
        }

        // 以菜名去重：优先保留先进入的版本（核心库优先，扩展库补充）。
        if (!mergedMap.has(normalizedRecipe.name)) {
            mergedMap.set(normalizedRecipe.name, normalizedRecipe);
        }
    });

    return Array.from(mergedMap.values());
}

// 食材联动菜谱模板库：
// 说明：
// 1) 这些菜谱不会直接写死在“用户菜谱库”里，而是根据当前库存动态出现；
// 2) 这样用户新增某食材（如鸡胸肉）后，页面可立即出现相关菜品；
// 3) triggerIngredients 表示“触发显示”所需食材，只要库存包含这些名称即可展示该菜。
const inventoryDrivenRecipeTemplates = [
    {
        name: "香煎鸡胸肉",
        category: "鸡胸肉精选",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉"],
        ingredients: [{ name: "鸡胸肉", quantity: 200, unit: "克" }],
        nutritionTip: "高蛋白、低脂肪，适合作为轻食主菜",
        nutritionTags: ["高蛋白", "低脂", "鸡胸肉"]
    },
    {
        name: "鸡胸肉炒黄瓜",
        category: "鸡胸肉精选",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉", "黄瓜"],
        ingredients: [
            { name: "鸡胸肉", quantity: 180, unit: "克" },
            { name: "黄瓜", quantity: 1, unit: "根" }
        ],
        nutritionTip: "蛋白质与高水分蔬菜搭配，清爽不腻",
        nutritionTags: ["高蛋白", "清爽", "均衡"]
    },
    {
        name: "番茄鸡胸肉",
        category: "鸡胸肉精选",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉", "番茄"],
        ingredients: [
            { name: "鸡胸肉", quantity: 180, unit: "克" },
            { name: "番茄", quantity: 1, unit: "个" }
        ],
        nutritionTip: "番茄酸甜开胃，帮助提升鸡胸肉口感",
        nutritionTags: ["高蛋白", "维生素C", "家常"]
    },
    {
        name: "黄瓜鸡蛋饼",
        category: "快手早餐",
        baseServings: 1,
        triggerIngredients: ["鸡蛋", "黄瓜"],
        ingredients: [
            { name: "鸡蛋", quantity: 2, unit: "个" },
            { name: "黄瓜", quantity: 1, unit: "根" }
        ],
        nutritionTip: "快手早餐选择，兼顾蛋白和蔬菜纤维",
        nutritionTags: ["早餐", "快手", "均衡"]
    }
];

// 家常菜知识库：
// 说明：
// 1) 这是系统内置“扩展菜品池”，用于让更多食材都能联动出菜；
// 2) 触发规则为 triggerIngredients 全满足时，菜谱自动进入“全部菜品”；
// 3) 这批数据是本地常驻，不依赖网络。
const homeRecipeKnowledgeBase = [
    {
        name: "青椒鸡丝",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉", "青椒"],
        ingredients: [{ name: "鸡胸肉", quantity: 180, unit: "克" }, { name: "青椒", quantity: 1, unit: "个" }],
        nutritionTip: "高蛋白搭配维生素，口感清爽",
        nutritionTags: ["高蛋白", "家常", "下饭"]
    },
    {
        name: "洋葱炒鸡胸肉",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉", "洋葱"],
        ingredients: [{ name: "鸡胸肉", quantity: 180, unit: "克" }, { name: "洋葱", quantity: 1, unit: "个" }],
        nutritionTip: "蛋白质与膳食纤维组合，饱腹感好",
        nutritionTags: ["高蛋白", "均衡", "家常"]
    },
    {
        name: "土豆炖鸡胸肉",
        category: "炖菜",
        baseServings: 1,
        triggerIngredients: ["鸡胸肉", "土豆"],
        ingredients: [{ name: "鸡胸肉", quantity: 220, unit: "克" }, { name: "土豆", quantity: 1, unit: "个" }],
        nutritionTip: "碳水与蛋白搭配，适合正餐",
        nutritionTags: ["饱腹", "炖菜", "家常"]
    },
    {
        name: "番茄鸡蛋面",
        category: "主食",
        baseServings: 1,
        triggerIngredients: ["番茄", "鸡蛋", "面条"],
        ingredients: [{ name: "番茄", quantity: 1, unit: "个" }, { name: "鸡蛋", quantity: 1, unit: "个" }, { name: "面条", quantity: 120, unit: "克" }],
        nutritionTip: "酸甜开胃，适合一人份快手主食",
        nutritionTags: ["主食", "快手", "均衡"]
    },
    {
        name: "黄瓜鸡蛋炒饭",
        category: "主食",
        baseServings: 1,
        triggerIngredients: ["黄瓜", "鸡蛋", "大米"],
        ingredients: [{ name: "黄瓜", quantity: 1, unit: "根" }, { name: "鸡蛋", quantity: 1, unit: "个" }, { name: "大米", quantity: 150, unit: "克" }],
        nutritionTip: "主食加蛋白，适合快速解决一餐",
        nutritionTags: ["主食", "快手", "家常"]
    },
    {
        name: "土豆丝炒青椒",
        category: "素菜",
        baseServings: 1,
        triggerIngredients: ["土豆", "青椒"],
        ingredients: [{ name: "土豆", quantity: 1, unit: "个" }, { name: "青椒", quantity: 1, unit: "个" }],
        nutritionTip: "清脆爽口，膳食纤维丰富",
        nutritionTags: ["素菜", "高纤维", "家常"]
    },
    {
        name: "胡萝卜炒鸡蛋",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["胡萝卜", "鸡蛋"],
        ingredients: [{ name: "胡萝卜", quantity: 1, unit: "根" }, { name: "鸡蛋", quantity: 2, unit: "个" }],
        nutritionTip: "富含胡萝卜素和优质蛋白",
        nutritionTags: ["维生素A", "高蛋白", "家常"]
    },
    {
        name: "洋葱炒蛋",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["洋葱", "鸡蛋"],
        ingredients: [{ name: "洋葱", quantity: 1, unit: "个" }, { name: "鸡蛋", quantity: 2, unit: "个" }],
        nutritionTip: "快手下饭，香气足",
        nutritionTags: ["快手", "家常", "下饭"]
    },
    {
        name: "虾仁滑蛋",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["虾仁", "鸡蛋"],
        ingredients: [{ name: "虾仁", quantity: 120, unit: "克" }, { name: "鸡蛋", quantity: 2, unit: "个" }],
        nutritionTip: "优质蛋白组合，口感嫩滑",
        nutritionTags: ["高蛋白", "低脂", "海鲜"]
    },
    {
        name: "虾仁炒黄瓜",
        category: "清爽热菜",
        baseServings: 1,
        triggerIngredients: ["虾仁", "黄瓜"],
        ingredients: [{ name: "虾仁", quantity: 120, unit: "克" }, { name: "黄瓜", quantity: 1, unit: "根" }],
        nutritionTip: "高蛋白低负担，适合晚餐",
        nutritionTags: ["高蛋白", "低脂", "清爽"]
    },
    {
        name: "猪肉炒青椒",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["猪肉", "青椒"],
        ingredients: [{ name: "猪肉", quantity: 180, unit: "克" }, { name: "青椒", quantity: 1, unit: "个" }],
        nutritionTip: "经典家常组合，开胃下饭",
        nutritionTags: ["家常", "下饭", "肉菜"]
    },
    {
        name: "洋葱猪肉片",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["猪肉", "洋葱"],
        ingredients: [{ name: "猪肉", quantity: 180, unit: "克" }, { name: "洋葱", quantity: 1, unit: "个" }],
        nutritionTip: "蛋白质与蔬菜搭配，口感有层次",
        nutritionTags: ["家常", "肉菜", "均衡"]
    },
    {
        name: "豆腐番茄汤",
        category: "汤品",
        baseServings: 1,
        triggerIngredients: ["豆腐", "番茄"],
        ingredients: [{ name: "豆腐", quantity: 1, unit: "块" }, { name: "番茄", quantity: 1, unit: "个" }],
        nutritionTip: "清淡补水，适合日常家常汤",
        nutritionTags: ["汤品", "清淡", "低脂"]
    },
    {
        name: "生菜鸡蛋汤",
        category: "汤品",
        baseServings: 1,
        triggerIngredients: ["生菜", "鸡蛋"],
        ingredients: [{ name: "生菜", quantity: 1, unit: "棵" }, { name: "鸡蛋", quantity: 1, unit: "个" }],
        nutritionTip: "补水清口，做法简单",
        nutritionTags: ["汤品", "轻食", "快手"]
    },
    {
        name: "牛奶蒸蛋",
        category: "早餐",
        baseServings: 1,
        triggerIngredients: ["牛奶", "鸡蛋"],
        ingredients: [{ name: "牛奶", quantity: 120, unit: "毫升" }, { name: "鸡蛋", quantity: 1, unit: "个" }],
        nutritionTip: "口感细腻，蛋白质补充友好",
        nutritionTags: ["早餐", "高蛋白", "快手"]
    },
    {
        name: "胡萝卜土豆炖菜",
        category: "炖菜",
        baseServings: 1,
        triggerIngredients: ["胡萝卜", "土豆"],
        ingredients: [{ name: "胡萝卜", quantity: 1, unit: "根" }, { name: "土豆", quantity: 1, unit: "个" }],
        nutritionTip: "高纤维高饱腹，适合清淡饮食",
        nutritionTags: ["炖菜", "素食", "高纤维"]
    },
    {
        name: "清蒸南瓜",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["南瓜"],
        ingredients: [{ name: "南瓜", quantity: 300, unit: "克" }],
        nutritionTip: "做法简单，适合低负担饮食场景。",
        nutritionTags: ["南瓜", "清淡", "快手"]
    },
    {
        name: "南瓜炒蛋",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["南瓜", "鸡蛋"],
        ingredients: [{ name: "南瓜", quantity: 220, unit: "克" }, { name: "鸡蛋", quantity: 2, unit: "个" }],
        nutritionTip: "碳水和蛋白搭配，适合早餐或简餐。",
        nutritionTags: ["南瓜", "家常", "均衡"]
    },
    {
        name: "南瓜粥",
        category: "主食",
        baseServings: 1,
        triggerIngredients: ["南瓜", "大米"],
        ingredients: [{ name: "南瓜", quantity: 200, unit: "克" }, { name: "大米", quantity: 80, unit: "克" }],
        nutritionTip: "口感软糯，适合老人小孩与肠胃轻负担场景。",
        nutritionTags: ["南瓜", "主食", "清淡"]
    },
    {
        name: "冬瓜排骨汤",
        category: "汤品",
        baseServings: 1,
        triggerIngredients: ["冬瓜", "排骨"],
        ingredients: [{ name: "冬瓜", quantity: 300, unit: "克" }, { name: "排骨", quantity: 260, unit: "克" }],
        nutritionTip: "口味清爽，适合家庭日常汤品。",
        nutritionTags: ["汤品", "家常", "冬瓜"]
    },
    {
        name: "蒜香茄子",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["茄子", "蒜"],
        ingredients: [{ name: "茄子", quantity: 1, unit: "个" }, { name: "蒜", quantity: 3, unit: "瓣" }],
        nutritionTip: "低成本高风味的经典家常菜。",
        nutritionTags: ["家常", "快手", "茄子"]
    },
    {
        name: "西兰花炒虾仁",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["西兰花", "虾仁"],
        ingredients: [{ name: "西兰花", quantity: 200, unit: "克" }, { name: "虾仁", quantity: 140, unit: "克" }],
        nutritionTip: "高蛋白和高纤维组合，适合轻食晚餐。",
        nutritionTags: ["高蛋白", "家常", "西兰花"]
    },
    {
        name: "香菇炒青菜",
        category: "素菜",
        baseServings: 1,
        triggerIngredients: ["香菇", "生菜"],
        ingredients: [{ name: "香菇", quantity: 100, unit: "克" }, { name: "生菜", quantity: 1, unit: "棵" }],
        nutritionTip: "菌菇鲜味提升蔬菜口感，适合清淡饮食。",
        nutritionTags: ["素菜", "清淡", "快手"]
    },
    {
        name: "白菜炖豆腐",
        category: "炖菜",
        baseServings: 1,
        triggerIngredients: ["白菜", "豆腐"],
        ingredients: [{ name: "白菜", quantity: 220, unit: "克" }, { name: "豆腐", quantity: 1, unit: "块" }],
        nutritionTip: "植物蛋白丰富，炖煮方式更温和。",
        nutritionTags: ["炖菜", "素菜", "家常"]
    },
    {
        name: "芹菜炒牛肉",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["芹菜", "牛肉"],
        ingredients: [{ name: "芹菜", quantity: 140, unit: "克" }, { name: "牛肉", quantity: 180, unit: "克" }],
        nutritionTip: "脆嫩口感和蛋白组合，适合工作日晚餐。",
        nutritionTags: ["家常", "高蛋白", "下饭"]
    },
    {
        name: "卷心菜炒粉丝",
        category: "家常热菜",
        baseServings: 1,
        triggerIngredients: ["卷心菜", "面条"],
        ingredients: [{ name: "卷心菜", quantity: 180, unit: "克" }, { name: "面条", quantity: 90, unit: "克" }],
        nutritionTip: "高饱腹快手菜，适合简餐场景。",
        nutritionTags: ["家常", "主食", "快手"]
    }
];

// 网络食材映射表：
// key 为中文标准食材名，value 为 TheMealDB 可识别的英文食材关键词。
const networkIngredientQueryMap = {
    鸡胸肉: "chicken_breast",
    鸡蛋: "egg",
    番茄: "tomato",
    黄瓜: "cucumber",
    南瓜: "pumpkin",
    冬瓜: "winter_melon",
    茄子: "eggplant",
    芹菜: "celery",
    西兰花: "broccoli",
    香菇: "mushroom",
    土豆: "potato",
    洋葱: "onion",
    胡萝卜: "carrot",
    青椒: "bell_pepper",
    大米: "rice",
    面条: "pasta",
    牛奶: "milk",
    豆腐: "tofu",
    猪肉: "pork",
    虾仁: "shrimp",
    生菜: "lettuce"
};

// 默认设置：2 人餐，无忌口。
const defaultSettings = {
    householdSize: 2,
    tabooIngredients: []
};

// 忌口语义关键词：用于把“偏好描述”映射到可过滤的菜谱特征。
// 说明：
// 1) 不替代“精确食材忌口”，而是作为补充，支持“不要辣/海鲜过敏”等自然输入；
// 2) 仅用于推荐过滤，不会改动库存数据。
const tabooSemanticKeywordMap = {
    spicy: [
        "辣",
        "麻辣",
        "香辣",
        "辛辣",
        "剁椒",
        "辣子",
        "红油",
        "花椒",
        "小米椒",
        "朝天椒",
        "川菜",
        "湘菜"
    ],
    seafood: [
        "海鲜",
        "鱼",
        "虾",
        "蟹",
        "贝",
        "蛤",
        "蚝",
        "鱿鱼",
        "墨鱼",
        "扇贝",
        "生蚝",
        "花甲",
        "海产"
    ]
};

// 二十四节气近似日期表（公历）：用于在不引入额外依赖的情况下识别“今日节气”。
// 说明：
// 1) 每个节气给出两个常见日期，覆盖年份间 1 天浮动；
// 2) 只用于“推荐偏好”提示，不参与严肃天文计算。
const solarTermDateMap = {
    小寒: ["01-05", "01-06"],
    大寒: ["01-20", "01-21"],
    立春: ["02-03", "02-04"],
    雨水: ["02-18", "02-19"],
    惊蛰: ["03-05", "03-06"],
    春分: ["03-20", "03-21"],
    清明: ["04-04", "04-05"],
    谷雨: ["04-19", "04-20"],
    立夏: ["05-05", "05-06"],
    小满: ["05-20", "05-21"],
    芒种: ["06-05", "06-06"],
    夏至: ["06-21", "06-22"],
    小暑: ["07-06", "07-07"],
    大暑: ["07-22", "07-23"],
    立秋: ["08-07", "08-08"],
    处暑: ["08-22", "08-23"],
    白露: ["09-07", "09-08"],
    秋分: ["09-22", "09-23"],
    寒露: ["10-08", "10-09"],
    霜降: ["10-23", "10-24"],
    立冬: ["11-07", "11-08"],
    小雪: ["11-22", "11-23"],
    大雪: ["12-06", "12-07"],
    冬至: ["12-21", "12-22"]
};

// 固定公历节日表：用于增强“人情味”推荐。
const fixedFestivalDateMap = {
    元旦: ["01-01"],
    劳动节: ["05-01"],
    国庆节: ["10-01"],
    圣诞节: ["12-25"]
};

// 农历节日映射：通过 Intl 的中文农历格式识别，不依赖第三方库。
const lunarFestivalLabelMap = {
    正月初一: "春节",
    正月十五: "元宵节",
    五月初五: "端午节",
    七月初七: "七夕",
    八月十五: "中秋节",
    九月初九: "重阳节",
    腊月初八: "腊八节",
    十二月初八: "腊八节"
};

// 天气标签到“口味关键词”的映射：用于给推荐菜谱增加天气适配得分。
const weatherKeywordHintMap = {
    cold: ["羊肉汤", "饺子", "炖", "汤", "火锅", "面"],
    hot: ["凉拌", "清蒸", "沙拉", "凉面", "粥"],
    rainy: ["汤", "面", "煲", "炖"],
    windy: ["温补", "炖", "汤"]
};

// 节气到“口味关键词”的映射：突出时令感。
const solarTermKeywordHintMap = {
    立春: ["春饼", "时蔬", "清炒"],
    清明: ["青团", "时蔬", "蒸"],
    立夏: ["凉面", "凉拌", "时蔬"],
    夏至: ["凉面", "清爽", "汤"],
    立秋: ["润燥", "汤", "炖"],
    白露: ["温润", "汤", "银耳"],
    霜降: ["牛肉", "炖", "热汤"],
    立冬: ["羊肉", "炖", "火锅", "饺子"],
    大雪: ["羊肉", "炖", "汤"],
    冬至: ["饺子", "羊肉汤", "炖", "热汤"]
};

// 节日到“口味关键词”的映射：提升节日仪式感。
const festivalKeywordHintMap = {
    春节: ["饺子", "全鸡", "鱼", "团圆"],
    元宵节: ["汤圆", "甜品"],
    端午节: ["粽子"],
    中秋节: ["月饼", "家宴"],
    冬至: ["饺子", "羊肉汤"],
    国庆节: ["家常", "聚餐", "炖"]
};

// 默认标准食材库：用于别名纠错、快速入库和单位推荐。
// 说明：
// 1) 这一版做了“高频扩容”，覆盖更多家庭常见食材（含南瓜）；
// 2) 名称命中后会直接识别为标准食材，不再被当作“新食材”；
// 3) aliases 用于同义词归并，减少“同物不同名”导致的重复录入。
const defaultIngredientCatalog = [
    { name: "鸡蛋", defaultUnit: "个", shelfLifeDays: 21, aliases: ["蛋", "鸡子", "鸡蛋儿"] },
    { name: "番茄", defaultUnit: "个", shelfLifeDays: 5, aliases: ["西红柿", "番茄果"] },
    { name: "黄瓜", defaultUnit: "根", shelfLifeDays: 4, aliases: ["青瓜"] },
    { name: "土豆", defaultUnit: "个", shelfLifeDays: 15, aliases: ["马铃薯", "洋芋"] },
    { name: "洋葱", defaultUnit: "个", shelfLifeDays: 20, aliases: ["圆葱"] },
    { name: "胡萝卜", defaultUnit: "根", shelfLifeDays: 10, aliases: ["红萝卜"] },
    { name: "青椒", defaultUnit: "个", shelfLifeDays: 5, aliases: ["尖椒", "菜椒"] },
    { name: "大米", defaultUnit: "克", shelfLifeDays: 180, aliases: ["米"] },
    { name: "面条", defaultUnit: "克", shelfLifeDays: 180, aliases: ["挂面"] },
    { name: "牛奶", defaultUnit: "毫升", shelfLifeDays: 7, aliases: ["奶"] },
    { name: "豆腐", defaultUnit: "块", shelfLifeDays: 3, aliases: ["北豆腐", "嫩豆腐"] },
    { name: "猪肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["瘦肉"] },
    { name: "鸡胸肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["鸡胸"] },
    { name: "虾仁", defaultUnit: "克", shelfLifeDays: 2, aliases: ["虾"] },
    { name: "生菜", defaultUnit: "棵", shelfLifeDays: 3, aliases: ["油麦菜"] },
    { name: "南瓜", defaultUnit: "个", shelfLifeDays: 14, aliases: ["倭瓜", "金瓜", "贝贝南瓜"] },
    { name: "冬瓜", defaultUnit: "块", shelfLifeDays: 10, aliases: ["白瓜"] },
    { name: "茄子", defaultUnit: "个", shelfLifeDays: 5, aliases: ["长茄", "圆茄"] },
    { name: "芹菜", defaultUnit: "把", shelfLifeDays: 6, aliases: ["西芹", "香芹"] },
    { name: "西兰花", defaultUnit: "朵", shelfLifeDays: 6, aliases: ["绿花椰"] },
    { name: "花菜", defaultUnit: "朵", shelfLifeDays: 6, aliases: ["菜花", "白花椰"] },
    { name: "卷心菜", defaultUnit: "个", shelfLifeDays: 10, aliases: ["包菜", "圆白菜", "甘蓝"] },
    { name: "白菜", defaultUnit: "棵", shelfLifeDays: 8, aliases: ["大白菜", "黄芽白"] },
    { name: "娃娃菜", defaultUnit: "棵", shelfLifeDays: 6, aliases: ["小白菜心"] },
    { name: "菠菜", defaultUnit: "把", shelfLifeDays: 4, aliases: ["波菜"] },
    { name: "油麦菜", defaultUnit: "把", shelfLifeDays: 4, aliases: ["莜麦菜"] },
    { name: "香菇", defaultUnit: "克", shelfLifeDays: 5, aliases: ["冬菇"] },
    { name: "平菇", defaultUnit: "克", shelfLifeDays: 4, aliases: ["侧耳根菇"] },
    { name: "金针菇", defaultUnit: "把", shelfLifeDays: 5, aliases: ["金菇"] },
    { name: "杏鲍菇", defaultUnit: "个", shelfLifeDays: 7, aliases: ["刺芹侧耳"] },
    { name: "蒜苔", defaultUnit: "把", shelfLifeDays: 8, aliases: ["蒜台"] },
    { name: "豆角", defaultUnit: "把", shelfLifeDays: 6, aliases: ["四季豆", "长豆角"] },
    { name: "四季豆", defaultUnit: "把", shelfLifeDays: 6, aliases: ["芸豆角"] },
    { name: "西葫芦", defaultUnit: "个", shelfLifeDays: 7, aliases: ["角瓜"] },
    { name: "玉米", defaultUnit: "根", shelfLifeDays: 5, aliases: ["甜玉米"] },
    { name: "红薯", defaultUnit: "个", shelfLifeDays: 20, aliases: ["地瓜", "番薯"] },
    { name: "山药", defaultUnit: "根", shelfLifeDays: 12, aliases: ["淮山"] },
    { name: "莲藕", defaultUnit: "节", shelfLifeDays: 10, aliases: ["藕"] },
    { name: "白萝卜", defaultUnit: "根", shelfLifeDays: 12, aliases: ["萝卜"] },
    { name: "牛肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["黄牛肉"] },
    { name: "羊肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["羊腿肉"] },
    { name: "排骨", defaultUnit: "克", shelfLifeDays: 2, aliases: ["猪排骨"] },
    { name: "鸡腿肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["鸡腿"] },
    { name: "鱼肉", defaultUnit: "克", shelfLifeDays: 2, aliases: ["鱼片"] },
    { name: "鲈鱼", defaultUnit: "条", shelfLifeDays: 2, aliases: ["花鲈"] },
    { name: "鲫鱼", defaultUnit: "条", shelfLifeDays: 2, aliases: ["鲫壳鱼"] },
    { name: "带鱼", defaultUnit: "段", shelfLifeDays: 2, aliases: ["刀鱼"] },
    { name: "鸡翅", defaultUnit: "个", shelfLifeDays: 2, aliases: ["翅中"] },
    { name: "牛腩", defaultUnit: "克", shelfLifeDays: 2, aliases: ["牛肋条"] },
    { name: "花生", defaultUnit: "克", shelfLifeDays: 120, aliases: ["花生米"] },
    { name: "木耳", defaultUnit: "克", shelfLifeDays: 30, aliases: ["黑木耳"] },
    { name: "腐竹", defaultUnit: "克", shelfLifeDays: 90, aliases: ["豆筋"] },
    { name: "海带", defaultUnit: "克", shelfLifeDays: 30, aliases: ["昆布"] },
    { name: "紫菜", defaultUnit: "克", shelfLifeDays: 120, aliases: ["海苔"] },
    { name: "蒜", defaultUnit: "瓣", shelfLifeDays: 30, aliases: ["大蒜"] },
    { name: "姜", defaultUnit: "克", shelfLifeDays: 20, aliases: ["生姜"] },
    { name: "葱", defaultUnit: "根", shelfLifeDays: 7, aliases: ["小葱", "大葱"] },
    { name: "面粉", defaultUnit: "克", shelfLifeDays: 180, aliases: ["小麦粉"] },
    { name: "食用油", defaultUnit: "毫升", shelfLifeDays: 365, aliases: ["植物油"] },
    { name: "盐", defaultUnit: "克", shelfLifeDays: 365, aliases: ["食盐"] }
];

// 存储位置类型枚举：用于校验和渲染下拉选项。
const STORAGE_LOCATION_TYPE_LIST = ["room_temp", "fridge", "freezer"];

// 冷藏分区标签映射：用于界面显示中文描述。
const FRIDGE_ZONE_LABEL_MAP = {
    upper: "冷藏上层",
    middle: "冷藏中层",
    lower: "冷藏下层",
    vegetable_drawer: "果蔬抽屉",
    door: "冷藏门架"
};

// 冷冻分区标签映射：用于界面显示中文描述。
const FREEZER_ZONE_LABEL_MAP = {
    meat: "冷冻肉类区",
    seafood: "冷冻海鲜区",
    veg: "冷冻蔬菜区"
};

// 冷藏分区可选列表：用于下拉渲染和数据校验。
const FRIDGE_ZONE_OPTION_LIST = Object.keys(FRIDGE_ZONE_LABEL_MAP);

// 冷冻分区可选列表：用于下拉渲染和数据校验。
const FREEZER_ZONE_OPTION_LIST = Object.keys(FREEZER_ZONE_LABEL_MAP);

// 快速添加预设按钮：点击后直接入库，减少重复输入。
const QUICK_ONE_TAP_INGREDIENT_PRESETS = [
    { name: "鸡蛋", unit: "个" },
    { name: "牛奶", unit: "毫升" },
    { name: "番茄", unit: "个" },
    { name: "黄瓜", unit: "根" },
    { name: "南瓜", unit: "个" }
];

// 规则匹配用别名映射：把常见同义词统一到规则标准名。
const STORAGE_RULE_ALIAS_MAP = {
    西红柿: "番茄",
    番茄果: "番茄",
    倭瓜: "南瓜",
    金瓜: "南瓜",
    贝贝南瓜: "南瓜",
    白瓜: "冬瓜",
    包菜: "卷心菜",
    圆白菜: "卷心菜",
    菜花: "花菜",
    西芹: "芹菜",
    鸡胸: "鸡胸肉",
    鲜奶: "牛奶",
    牛乳: "牛奶",
    虾: "虾仁",
    鲜虾: "虾仁",
    鱼片: "鱼肉",
    三文鱼: "鱼肉",
    带鱼: "鱼肉",
    豆干: "豆腐"
};

// 食材名“前缀修饰词”白名单：用于把“冷冻南瓜块”归一为“南瓜”。
const INGREDIENT_NAME_PREFIX_DECORATORS = [
    "新鲜",
    "有机",
    "本地",
    "精品",
    "优选",
    "冷冻",
    "冷藏",
    "常温",
    "散装",
    "现切",
    "去皮",
    "切片",
    "切丝",
    "切块",
    "洗净",
    "老",
    "嫩",
    "小",
    "大"
];

// 食材名“后缀修饰词”白名单：用于把“南瓜块/南瓜丁/南瓜片”归一到标准食材名。
const INGREDIENT_NAME_SUFFIX_DECORATORS = [
    "食材",
    "原料",
    "块",
    "丁",
    "片",
    "丝",
    "段",
    "条",
    "末",
    "碎",
    "去皮",
    "切片",
    "切丝",
    "切块"
];

// 食材保存规则表：按“食材名 + 存储位置”返回 warningDays / expiredDays。
// 说明：
// 1) 未命中的食材会走统一默认规则；
// 2) 冷藏支持按分区细化规则（如门架温度波动更大）；
// 3) 冷冻支持按分区细化规则（肉类/海鲜/蔬菜）。
const STORAGE_RULES_BY_FOOD = {
    黄瓜: {
        room_temp: { warningDays: 2, expiredDays: 4 },
        fridge: {
            default: { warningDays: 4, expiredDays: 6 },
            vegetable_drawer: { warningDays: 5, expiredDays: 7 }
        },
        freezer: {
            default: { warningDays: 90, expiredDays: 180 },
            veg: { warningDays: 120, expiredDays: 240 }
        }
    },
    番茄: {
        room_temp: { warningDays: 3, expiredDays: 5 },
        fridge: {
            default: { warningDays: 4, expiredDays: 7 },
            vegetable_drawer: { warningDays: 5, expiredDays: 8 }
        }
    },
    南瓜: {
        room_temp: { warningDays: 10, expiredDays: 20 },
        fridge: {
            default: { warningDays: 7, expiredDays: 12 },
            vegetable_drawer: { warningDays: 8, expiredDays: 14 }
        },
        freezer: {
            default: { warningDays: 60, expiredDays: 120 },
            veg: { warningDays: 90, expiredDays: 180 }
        }
    },
    冬瓜: {
        room_temp: { warningDays: 5, expiredDays: 9 },
        fridge: {
            default: { warningDays: 6, expiredDays: 10 },
            vegetable_drawer: { warningDays: 7, expiredDays: 12 }
        }
    },
    茄子: {
        room_temp: { warningDays: 2, expiredDays: 4 },
        fridge: {
            default: { warningDays: 4, expiredDays: 6 },
            vegetable_drawer: { warningDays: 5, expiredDays: 7 }
        }
    },
    芹菜: {
        fridge: {
            default: { warningDays: 5, expiredDays: 8 },
            vegetable_drawer: { warningDays: 6, expiredDays: 9 }
        }
    },
    西兰花: {
        fridge: {
            default: { warningDays: 4, expiredDays: 7 },
            vegetable_drawer: { warningDays: 5, expiredDays: 8 }
        },
        freezer: {
            default: { warningDays: 60, expiredDays: 120 },
            veg: { warningDays: 90, expiredDays: 180 }
        }
    },
    香菇: {
        fridge: {
            default: { warningDays: 3, expiredDays: 6 },
            vegetable_drawer: { warningDays: 4, expiredDays: 7 }
        },
        freezer: {
            default: { warningDays: 60, expiredDays: 120 },
            veg: { warningDays: 90, expiredDays: 180 }
        }
    },
    鸡蛋: {
        room_temp: { warningDays: 3, expiredDays: 7 },
        fridge: {
            default: { warningDays: 14, expiredDays: 21 },
            door: { warningDays: 10, expiredDays: 14 },
            middle: { warningDays: 14, expiredDays: 21 }
        }
    },
    猪肉: {
        fridge: {
            default: { warningDays: 2, expiredDays: 3 }
        },
        freezer: {
            default: { warningDays: 90, expiredDays: 180 },
            meat: { warningDays: 90, expiredDays: 180 }
        }
    },
    鸡胸肉: {
        fridge: {
            default: { warningDays: 1, expiredDays: 2 }
        },
        freezer: {
            default: { warningDays: 90, expiredDays: 180 },
            meat: { warningDays: 90, expiredDays: 180 }
        }
    },
    鱼肉: {
        fridge: {
            default: { warningDays: 1, expiredDays: 2 }
        },
        freezer: {
            default: { warningDays: 60, expiredDays: 120 },
            seafood: { warningDays: 60, expiredDays: 120 }
        }
    },
    虾仁: {
        fridge: {
            default: { warningDays: 1, expiredDays: 2 }
        },
        freezer: {
            default: { warningDays: 60, expiredDays: 120 },
            seafood: { warningDays: 60, expiredDays: 120 }
        }
    },
    牛奶: {
        fridge: {
            default: { warningDays: 3, expiredDays: 7 },
            door: { warningDays: 2, expiredDays: 5 }
        }
    },
    豆腐: {
        fridge: {
            default: { warningDays: 1, expiredDays: 3 }
        },
        freezer: {
            default: { warningDays: 30, expiredDays: 90 },
            veg: { warningDays: 30, expiredDays: 90 }
        }
    }
};

// ==============================
// 二、运行时状态
// ==============================

// 食材库存状态数组。
let ingredients = [];

// 菜谱库状态数组。
let recipes = [];

// 用户设置状态对象。
let appSettings = { householdSize: 2, tabooIngredients: [] };

// 标准食材库状态：用于纠错、联想和推荐单位。
let ingredientCatalog = [];

// 网络菜谱缓存：key 为食材名，value 为缓存记录（更新时间 + 菜谱数组）。
let networkRecipeCache = {};

// 是否正在进行网络菜谱同步，避免重复并发请求。
let isNetworkRecipeSyncing = false;

// 最近入库记录状态：用于展示历史并支持撤销。
let stockInHistory = [];

// 最近一次删除的食材记录：用于“撤销删除”恢复。
let lastDeletedIngredientRecord = null;

// 菜谱流程缓存状态：key 为标准化菜名，value 为流程记录（步骤 + 来源 + 更新时间）。
let recipeFlowCache = {};

// 用户隐式偏好画像状态：key 为标准化菜名，value 为偏好统计（次数/最近制作时间等）。
let recipePreferenceProfile = {};

// 当前入库模式：quick 为快速入库，manual 为手动入库。
let currentStockInMode = "quick";

// 推荐区刷新调度句柄：用于把“加载状态卡片”和“真实内容渲染”分帧执行，减少体感卡顿。
let recommendationRefreshFrameId = null;

// “全部菜谱”分帧渲染句柄：用于把大批量卡片拆分到多帧，避免刷新时主线程长时间阻塞。
let allRecipesRenderFrameId = null;

// “全部菜谱”分帧任务令牌：每次新任务都会递增，旧任务会自动失效，防止旧结果覆盖新结果。
let allRecipesRenderToken = 0;

// “全部菜谱”每帧渲染条数：控制单帧工作量，平衡“首屏速度”和“整体完成速度”。
const ALL_RECIPES_RENDER_CHUNK_SIZE = 10;

// 天气+节气+节日上下文：用于给“今日推荐”增加时令化、人情味排序信号。
let seasonalContext = {
    weatherLabel: "未获取天气",
    weatherTags: [],
    temperatureText: "",
    solarTerm: "",
    festivals: [],
    contextHints: [],
    summaryText: "正在准备天气与时令信息...",
    sourceLabel: "local",
    updatedAt: ""
};

// 菜谱库“全部分类”内部标识：仅用于逻辑，不渲染为可点击栏。
const RECIPE_LIBRARY_ALL_CATEGORY = "__all__";

// 菜谱库当前激活分类：默认显示全部分类。
let recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;

// 菜谱库当前激活菜系：默认显示“全部菜系”。
let recipeLibraryActiveCuisine = "全部菜系";

// 页面转场状态锁：防止用户连续点击导致重复触发跳转。
let isPageTransitionNavigating = false;

// ==============================
// 三、通用工具函数
// ==============================

/**
 * 深拷贝数据，避免引用联动。
 * @param {any} value - 原始数据
 * @returns {any}
 */
function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
}

/**
 * 带柔和离场动画的页面跳转。
 * 说明：
 * 1) 先给 body 添加离场类名；
 * 2) 等动画结束后再真正跳转地址，替代“硬切页”。
 * @param {string} targetUrl - 目标地址
 */
function navigateWithPageTransition(targetUrl) {
    if (!targetUrl || isPageTransitionNavigating) {
        return;
    }

    isPageTransitionNavigating = true;
    document.body.classList.add("page-transition-out");

    window.setTimeout(() => {
        window.location.href = targetUrl;
    }, 230);
}

/**
 * 获取当前滚动行为。
 * 说明：
 * 1) 默认使用 smooth，让页内跳转不再“硬切”；
 * 2) 若用户开启系统“减少动态效果”，则退回 auto，保证可访问性。
 * @returns {"smooth"|"auto"}
 */
function getPreferredScrollBehavior() {
    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    return reduceMotionQuery.matches ? "auto" : "smooth";
}

/**
 * 给锚点目标添加一次轻高亮，帮助用户确认落点位置。
 * @param {HTMLElement} targetElement - 锚点命中的目标元素
 */
function flashAnchorTarget(targetElement) {
    if (!targetElement) {
        return;
    }

    // 优先高亮模块容器（卡片/分区），比只高亮标题更易被观察到。
    const focusContainer =
        targetElement.closest(".panel, .secondary-panel, .hero-card, .control-card, section") || targetElement;

    focusContainer.classList.remove("section-soft-focus");
    // 强制回流，确保连续多次点击都能重新触发动画。
    void focusContainer.offsetWidth;
    focusContainer.classList.add("section-soft-focus");

    window.setTimeout(() => {
        focusContainer.classList.remove("section-soft-focus");
    }, 920);
}

/**
 * 处理页内锚点跳转（例如“先看今日推荐”）。
 * 说明：
 * 1) 统一走 JS 平滑滚动，避免浏览器默认跳转的“突然感”；
 * 2) 跳转后触发一次轻高亮，提供视觉反馈。
 * @param {string} hashValue - 链接中的 hash 值（如 #recommend-title）
 * @returns {boolean} - 是否成功处理了锚点
 */
function smoothScrollToHashTarget(hashValue) {
    if (!hashValue || hashValue === "#") {
        return false;
    }

    const targetId = decodeURIComponent(hashValue.slice(1));
    if (!targetId) {
        return false;
    }

    const targetElement = document.getElementById(targetId);
    if (!targetElement) {
        return false;
    }

    // 顶部留少量视觉呼吸空间，避免标题贴边。
    const topOffset = 12;
    const targetTop = targetElement.getBoundingClientRect().top + window.scrollY - topOffset;

    window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: getPreferredScrollBehavior()
    });

    flashAnchorTarget(targetElement);
    return true;
}

/**
 * 绑定全局链接转场：
 * 1) 仅接管同源、同窗口、非锚点链接；
 * 2) 页内锚点（#xxx）继续走平滑滚动，不做离场跳转。
 */
function bindGlobalNavigationTransitions() {
    document.addEventListener("click", (event) => {
        const linkElement = event.target.closest("a[href]");
        if (!linkElement || event.defaultPrevented) {
            return;
        }

        if (linkElement.target && linkElement.target !== "_self") {
            return;
        }

        if (linkElement.hasAttribute("download")) {
            return;
        }

        const hrefValue = linkElement.getAttribute("href");
        if (!hrefValue || hrefValue.startsWith("javascript:") || hrefValue.startsWith("mailto:") || hrefValue.startsWith("tel:")) {
            return;
        }

        // 场景 A：形如 "#recommend-title" 的纯锚点链接。
        if (hrefValue.startsWith("#")) {
            if (smoothScrollToHashTarget(hrefValue)) {
                event.preventDefault();
            }
            return;
        }

        const resolvedUrl = new URL(hrefValue, window.location.href);
        if (resolvedUrl.origin !== window.location.origin) {
            return;
        }

        // 场景 B：形如 "index.html#recommend-title" 的同页 hash 链接。
        const currentUrl = new URL(window.location.href);
        const isSameDocument = resolvedUrl.pathname === currentUrl.pathname && resolvedUrl.search === currentUrl.search;
        if (isSameDocument && resolvedUrl.hash) {
            if (smoothScrollToHashTarget(resolvedUrl.hash)) {
                event.preventDefault();
            }
            return;
        }

        event.preventDefault();
        navigateWithPageTransition(resolvedUrl.href);
    });
}

/**
 * 安全解析 JSON，失败时返回兜底值。
 * @param {string|null} rawText - JSON 字符串
 * @param {any} fallbackValue - 兜底值
 * @returns {any}
 */
function safeParseJSON(rawText, fallbackValue) {
    if (!rawText) {
        return fallbackValue;
    }

    try {
        return JSON.parse(rawText);
    } catch (error) {
        console.error("JSON 解析失败：", error);
        return fallbackValue;
    }
}

/**
 * 解析 YYYY-MM-DD 为本地时区 Date。
 * @param {string} dateString - 日期字符串
 * @returns {Date|null}
 */
function parseLocalDate(dateString) {
    if (typeof dateString !== "string") {
        return null;
    }

    const [year, month, day] = dateString.split("-").map(Number);
    if (!year || !month || !day) {
        return null;
    }

    return new Date(year, month - 1, day);
}

/**
 * 获取今天零点时间。
 * @returns {Date}
 */
function getTodayStart() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * 获取当天 YYYY-MM-DD 字符串，用于缓存分日判断。
 * @param {Date} dateObject - 日期对象
 * @returns {string}
 */
function formatDateToYmd(dateObject) {
    const year = dateObject.getFullYear();
    const month = String(dateObject.getMonth() + 1).padStart(2, "0");
    const day = String(dateObject.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

/**
 * 获取当天 MM-DD 字符串，用于匹配节气和固定公历节日。
 * @param {Date} dateObject - 日期对象
 * @returns {string}
 */
function formatDateToMonthDay(dateObject) {
    const month = String(dateObject.getMonth() + 1).padStart(2, "0");
    const day = String(dateObject.getDate()).padStart(2, "0");
    return `${month}-${day}`;
}

/**
 * 获取中文农历“月日”文本（例如：正月初一）。
 * 说明：
 * 1) 使用浏览器内置 Intl 的中文农历历法；
 * 2) 若当前浏览器不支持，则返回空字符串，不影响主流程。
 * @param {Date} dateObject - 日期对象
 * @returns {string}
 */
function getLunarMonthDayLabel(dateObject) {
    try {
        const formatter = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", { month: "long", day: "numeric" });
        return formatter.format(dateObject).replace(/\s+/g, "");
    } catch (error) {
        console.warn("当前浏览器不支持中文农历格式化：", error);
        return "";
    }
}

/**
 * 识别当天节气名称。
 * @param {Date} dateObject - 日期对象
 * @returns {string}
 */
function getTodaySolarTerm(dateObject) {
    const monthDayText = formatDateToMonthDay(dateObject);
    const termName = Object.keys(solarTermDateMap).find((currentTermName) => {
        return Array.isArray(solarTermDateMap[currentTermName]) && solarTermDateMap[currentTermName].includes(monthDayText);
    });
    return termName || "";
}

/**
 * 识别当天节日列表（固定公历 + 农历节日）。
 * @param {Date} dateObject - 日期对象
 * @returns {Array<string>}
 */
function getTodayFestivalList(dateObject) {
    const festivalSet = new Set();
    const monthDayText = formatDateToMonthDay(dateObject);

    Object.keys(fixedFestivalDateMap).forEach((festivalName) => {
        if (fixedFestivalDateMap[festivalName].includes(monthDayText)) {
            festivalSet.add(festivalName);
        }
    });

    const lunarLabel = getLunarMonthDayLabel(dateObject);
    if (lunarLabel && lunarFestivalLabelMap[lunarLabel]) {
        festivalSet.add(lunarFestivalLabelMap[lunarLabel]);
    }

    return Array.from(festivalSet);
}

/**
 * 将 Open-Meteo 天气码转换为可读天气文案。
 * @param {number} weatherCode - 天气码
 * @returns {string}
 */
function getWeatherDescriptionByCode(weatherCode) {
    if (weatherCode === 0) {
        return "晴朗";
    }
    if ([1, 2, 3].includes(weatherCode)) {
        return "多云";
    }
    if ([45, 48].includes(weatherCode)) {
        return "有雾";
    }
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) {
        return "降雨";
    }
    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
        return "降雪";
    }
    if ([95, 96, 99].includes(weatherCode)) {
        return "雷雨";
    }
    return "天气多变";
}

/**
 * 根据温度、降水和天气码生成天气标签。
 * @param {{temperature:number,weatherCode:number,precipitation:number}} weatherData - 归一化天气数据
 * @returns {Array<string>}
 */
function getWeatherTags(weatherData) {
    const weatherTags = [];

    if (Number.isFinite(weatherData.temperature) && weatherData.temperature <= 8) {
        weatherTags.push("cold");
    }

    if (Number.isFinite(weatherData.temperature) && weatherData.temperature >= 30) {
        weatherTags.push("hot");
    }

    if (Number.isFinite(weatherData.precipitation) && weatherData.precipitation > 0.1) {
        weatherTags.push("rainy");
    }

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(Number(weatherData.weatherCode))) {
        if (!weatherTags.includes("rainy")) {
            weatherTags.push("rainy");
        }
    }

    if ([45, 48].includes(Number(weatherData.weatherCode))) {
        weatherTags.push("windy");
    }

    return weatherTags;
}

/**
 * 构建“天气/节气/节日”关键词提示数组，后续用于推荐打分。
 * @param {{weatherTags:Array<string>,solarTerm:string,festivals:Array<string>}} contextSource - 上下文来源
 * @returns {Array<{sourceType:string,sourceLabel:string,keywords:Array<string>,weight:number}>}
 */
function buildSeasonalContextHints(contextSource) {
    const hints = [];

    contextSource.weatherTags.forEach((weatherTag) => {
        const weatherKeywords = weatherKeywordHintMap[weatherTag];
        if (!Array.isArray(weatherKeywords) || weatherKeywords.length === 0) {
            return;
        }

        hints.push({
            sourceType: "weather",
            sourceLabel: weatherTag === "cold" ? "天气偏冷" : weatherTag === "hot" ? "天气炎热" : weatherTag === "rainy" ? "下雨天气" : "天气湿冷",
            keywords: weatherKeywords,
            weight: 2
        });
    });

    if (contextSource.solarTerm && solarTermKeywordHintMap[contextSource.solarTerm]) {
        hints.push({
            sourceType: "solarTerm",
            sourceLabel: `节气 ${contextSource.solarTerm}`,
            keywords: solarTermKeywordHintMap[contextSource.solarTerm],
            weight: 3
        });
    }

    contextSource.festivals.forEach((festivalName) => {
        if (!festivalKeywordHintMap[festivalName]) {
            return;
        }

        hints.push({
            sourceType: "festival",
            sourceLabel: `节日 ${festivalName}`,
            keywords: festivalKeywordHintMap[festivalName],
            weight: 4
        });
    });

    return hints;
}

/**
 * 组装时令摘要文案，展示在“今日推荐”标题下方。
 * @param {{weatherLabel:string,temperatureText:string,solarTerm:string,festivals:Array<string>}} contextObject - 上下文对象
 * @returns {string}
 */
function buildSeasonalContextSummaryText(contextObject) {
    const textParts = [];

    if (contextObject.weatherLabel && contextObject.weatherLabel !== "未获取天气") {
        textParts.push(`${contextObject.weatherLabel}${contextObject.temperatureText ? ` · ${contextObject.temperatureText}` : ""}`);
    }

    if (contextObject.solarTerm) {
        textParts.push(`今日节气：${contextObject.solarTerm}`);
    }

    if (Array.isArray(contextObject.festivals) && contextObject.festivals.length > 0) {
        textParts.push(`今日节日：${contextObject.festivals.join("、")}`);
    }

    if (textParts.length === 0) {
        return "暂无天气定位，已按节气和节日偏好推荐家常菜。";
    }

    return `时令参考：${textParts.join("｜")}。推荐会优先考虑更应景的菜品。`;
}

/**
 * 从缓存读取天气与时令上下文。
 * @returns {object|null}
 */
function loadSeasonalContextCache() {
    let parsed = null;
    try {
        parsed = safeParseJSON(localStorage.getItem(SEASONAL_CONTEXT_CACHE_STORAGE_KEY), null);
    } catch (error) {
        console.error("读取时令上下文缓存失败：", error);
    }

    if (!parsed || typeof parsed !== "object") {
        return null;
    }
    return parsed;
}

/**
 * 保存天气与时令上下文到缓存。
 * @param {object} contextObject - 上下文对象
 */
function saveSeasonalContextCache(contextObject) {
    try {
        localStorage.setItem(SEASONAL_CONTEXT_CACHE_STORAGE_KEY, JSON.stringify(contextObject));
    } catch (error) {
        console.error("保存时令上下文缓存失败：", error);
    }
}

/**
 * 读取“是否已执行过首次定位授权触发”标记。
 * 说明：
 * 1) 标记保存在 localStorage，因此刷新/重启浏览器后仍然生效；
 * 2) 返回 true 表示已经触发过一次，不再重复弹授权。
 * @returns {boolean}
 */
function hasSeasonalLocationPromptTriggeredOnce() {
    try {
        return String(localStorage.getItem(SEASONAL_LOCATION_PROMPT_ONCE_STORAGE_KEY) || "") === "1";
    } catch (error) {
        console.error("读取首次定位触发标记失败：", error);
        return false;
    }
}

/**
 * 写入“首次定位授权已触发”标记。
 * 说明：一旦写入成功，后续任何进入都不会再自动触发授权弹窗。
 */
function markSeasonalLocationPromptTriggeredOnce() {
    try {
        localStorage.setItem(SEASONAL_LOCATION_PROMPT_ONCE_STORAGE_KEY, "1");
    } catch (error) {
        console.error("保存首次定位触发标记失败：", error);
    }
}

/**
 * 绑定“首次交互后自动触发一次定位授权”。
 * 设计目标：
 * 1) 首屏加载阶段不主动弹窗，避免打断用户浏览；
 * 2) 用户第一次真实交互（点击/触摸/按键）后再触发；
 * 3) 只触发一次，后续不再打扰。
 */
function setupOneTimeLocationPromptOnFirstInteraction() {
    // 若已触发过一次，直接退出，确保“只触发一次”。
    if (hasSeasonalLocationPromptTriggeredOnce()) {
        return;
    }

    // 用会话内标记防止同一时刻多事件（例如 touchstart + pointerdown）重复执行。
    let hasTriggeredInCurrentSession = false;

    // 统一移除监听器，避免首触发后继续占用事件处理。
    const removeInteractionListeners = () => {
        document.removeEventListener("pointerdown", handleFirstInteraction);
        document.removeEventListener("touchstart", handleFirstInteraction);
        document.removeEventListener("keydown", handleFirstInteraction);
    };

    const handleFirstInteraction = () => {
        if (hasTriggeredInCurrentSession) {
            return;
        }
        hasTriggeredInCurrentSession = true;

        // 先写入“已触发”标记，严格保证只触发一次（即便用户拒绝授权也不再反复弹窗）。
        markSeasonalLocationPromptTriggeredOnce();
        removeInteractionListeners();

        // 放到下一轮事件循环执行，避免和当前点击逻辑互相抢占主线程。
        setTimeout(() => {
            refreshSeasonalContext(true);
        }, 0);
    };

    // 监听几类常见首次交互：鼠标/触屏点击、触摸开始、键盘操作。
    document.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    document.addEventListener("touchstart", handleFirstInteraction, { passive: true });
    document.addEventListener("keydown", handleFirstInteraction);
}

/**
 * 根据天气文案推导 Hero 时令卡的“插画贴图”和主题色类型。
 * 说明：
 * 1) weatherType 会映射到 CSS 的 data-weather-type，用于切换柔和背景色；
 * 2) stickerText 先用 Emoji 做轻插画占位，后续可无痛替换为正式插画资源。
 * @param {{weatherLabel:string,weatherTags:Array<string>}} contextObject - 当前天气时令上下文
 * @returns {{weatherType:string,stickerText:string,fallbackTag:string}}
 */
function getSeasonalWeatherVisualMeta(contextObject) {
    const weatherLabelText = String(contextObject.weatherLabel || "");
    const weatherTagList = Array.isArray(contextObject.weatherTags) ? contextObject.weatherTags : [];

    if (weatherLabelText.includes("雷雨")) {
        return { weatherType: "thunder", stickerText: "⛈️", fallbackTag: "雷雨提醒" };
    }
    if (weatherLabelText.includes("降雨") || weatherTagList.includes("rainy")) {
        return { weatherType: "rainy", stickerText: "🌧️", fallbackTag: "雨天暖胃" };
    }
    if (weatherLabelText.includes("降雪")) {
        return { weatherType: "snowy", stickerText: "❄️", fallbackTag: "雪日滋补" };
    }
    if (weatherLabelText.includes("有雾")) {
        return { weatherType: "foggy", stickerText: "🌫️", fallbackTag: "雾天清淡" };
    }
    if (weatherLabelText.includes("多云")) {
        return { weatherType: "cloudy", stickerText: "☁️", fallbackTag: "多云日常" };
    }
    if (weatherLabelText.includes("晴朗")) {
        return { weatherType: "sunny", stickerText: "☀️", fallbackTag: "晴日轻食" };
    }
    if (weatherTagList.includes("cold")) {
        return { weatherType: "cloudy", stickerText: "🧣", fallbackTag: "降温保暖" };
    }
    if (weatherTagList.includes("hot")) {
        return { weatherType: "sunny", stickerText: "🍉", fallbackTag: "炎热清爽" };
    }
    return { weatherType: "cloudy", stickerText: "🌤️", fallbackTag: "时令参考" };
}

/**
 * 渲染“天气/节气/节日”摘要条。
 */
function renderSeasonalContextSummary() {
    const seasonalSummaryElement = document.getElementById("seasonal-context-summary");
    if (!seasonalSummaryElement) {
        return;
    }

    seasonalSummaryElement.textContent = seasonalContext.summaryText || "正在准备天气与时令信息...";

    // 如果出现雷雨等强风险天气，用红色提示；一般天气波动使用橙色提示。
    if (String(seasonalContext.weatherLabel).includes("雷雨")) {
        applyStateLevelClass(seasonalSummaryElement, "danger");
    } else if (seasonalContext.weatherTags.includes("cold") || seasonalContext.weatherTags.includes("hot") || seasonalContext.weatherTags.includes("rainy")) {
        applyStateLevelClass(seasonalSummaryElement, "warning");
    } else {
        applyStateLevelClass(seasonalSummaryElement, "normal");
    }

    // Hero 时令卡：与摘要文案同步更新日期、贴图和节气标签，保证首页首屏信息前置。
    const heroSeasonalCard = document.getElementById("hero-seasonal-card");
    const heroSeasonalDateElement = document.getElementById("hero-seasonal-date");
    const heroSeasonalTagElement = document.getElementById("hero-seasonal-tag");
    const heroSeasonalStickerElement = document.getElementById("hero-seasonal-sticker");

    if (!heroSeasonalCard || !heroSeasonalDateElement || !heroSeasonalTagElement || !heroSeasonalStickerElement) {
        return;
    }

    // 通过天气文本映射贴图和主题类型，让“晴天/多云/雨天”等状态有可视差异。
    const weatherVisualMeta = getSeasonalWeatherVisualMeta(seasonalContext);
    heroSeasonalCard.dataset.weatherType = weatherVisualMeta.weatherType;
    heroSeasonalStickerElement.textContent = weatherVisualMeta.stickerText;

    // 日期行固定展示“月/日 + 星期 + 天气”，帮助用户一眼建立当天场景感。
    const nowDate = new Date();
    const dateText = nowDate.toLocaleDateString("zh-CN", {
        month: "numeric",
        day: "numeric",
        weekday: "short"
    });
    const weatherText = seasonalContext.weatherLabel && seasonalContext.weatherLabel !== "未获取天气"
        ? `${seasonalContext.weatherLabel}${seasonalContext.temperatureText ? ` ${seasonalContext.temperatureText}` : ""}`
        : "未获取天气";
    heroSeasonalDateElement.textContent = `今天 · ${dateText} · ${weatherText}`;

    // 标签优先显示“节气/节日”，若当天无特殊节点则回退到天气主题文案。
    const seasonalTagParts = [];
    if (seasonalContext.solarTerm) {
        seasonalTagParts.push(seasonalContext.solarTerm);
    }
    if (Array.isArray(seasonalContext.festivals) && seasonalContext.festivals.length > 0) {
        seasonalTagParts.push(seasonalContext.festivals[0]);
    }
    heroSeasonalTagElement.textContent = seasonalTagParts.length > 0
        ? seasonalTagParts.join(" · ")
        : weatherVisualMeta.fallbackTag;
}

/**
 * 渲染 Hero 副标题中的“当前日期”信息。
 * 说明：只改文案展示，不影响任何业务数据。
 */
function renderHeroSubtitleDate() {
    const heroSubtitleElement = document.getElementById("hero-subtitle");
    if (!heroSubtitleElement) {
        return;
    }

    // 首次渲染时缓存原始文案，避免重复拼接日期导致文本越来越长。
    const baseText = String(heroSubtitleElement.dataset.baseText || heroSubtitleElement.textContent || "").trim();
    if (!baseText) {
        return;
    }
    heroSubtitleElement.dataset.baseText = baseText;

    const nowDate = new Date();
    const todayText = nowDate.toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long"
    });
    heroSubtitleElement.textContent = `今天是 ${todayText}。${baseText}`;
}

/**
 * 尝试获取当前位置。
 * 说明：
 * 1) allowPrompt=false 时，只在已授权定位权限下读取位置；
 * 2) allowPrompt=true 时，允许浏览器弹窗请求定位权限。
 * @param {boolean} allowPrompt - 是否允许主动触发定位授权
 * @returns {Promise<{latitude:number,longitude:number}>}
 */
async function tryGetCurrentCoordinates(allowPrompt) {
    if (!navigator.geolocation) {
        throw new Error("当前浏览器不支持定位");
    }

    if (!allowPrompt && (!navigator.permissions || !navigator.permissions.query)) {
        throw new Error("当前浏览器无法无弹窗判断定位权限");
    }

    if (!allowPrompt && navigator.permissions && navigator.permissions.query) {
        let permissionState = "";
        try {
            const permissionStatus = await navigator.permissions.query({ name: "geolocation" });
            permissionState = permissionStatus.state;
        } catch (error) {
            // permissions API 不可用时，不阻断后续流程。
            console.warn("定位权限状态读取失败：", error);
        }

        // 非手动刷新场景下，仅在已授权时读取定位，避免初始化时弹窗打断体验。
        if (permissionState && permissionState !== "granted") {
            throw new Error("定位权限未授权");
        }
    }

    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: Number(position.coords.latitude),
                    longitude: Number(position.coords.longitude)
                });
            },
            (error) => reject(error),
            {
                enableHighAccuracy: false,
                timeout: 7000,
                maximumAge: 15 * 60 * 1000
            }
        );
    });
}

/**
 * 按坐标请求天气数据（Open-Meteo）。
 * @param {number} latitude - 纬度
 * @param {number} longitude - 经度
 * @returns {Promise<{temperature:number,weatherCode:number,precipitation:number}>}
 */
async function fetchWeatherByCoordinates(latitude, longitude) {
    const apiUrl = `${OPEN_METEO_FORECAST_API_URL}?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m,weather_code,precipitation&timezone=auto`;
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error(`天气接口请求失败：${response.status}`);
    }

    const weatherPayload = await response.json();
    const currentWeather = weatherPayload?.current;

    if (!currentWeather) {
        throw new Error("天气接口未返回 current 数据");
    }

    return {
        temperature: Number(currentWeather.temperature_2m),
        weatherCode: Number(currentWeather.weather_code),
        precipitation: Number(currentWeather.precipitation)
    };
}

/**
 * 刷新天气与时令上下文。
 * @param {boolean} allowLocationPrompt - 是否允许弹出定位授权
 */
async function refreshSeasonalContext(allowLocationPrompt = false) {
    // 先给用户一个即时反馈，避免点击后无感知。
    if (allowLocationPrompt) {
        seasonalContext.summaryText = "正在刷新天气与时令信息...";
        renderSeasonalContextSummary();
    }

    const todayDate = getTodayStart();
    const todayKey = formatDateToYmd(todayDate);
    const solarTermName = getTodaySolarTerm(todayDate);
    const festivalList = getTodayFestivalList(todayDate);

    const cachedContext = loadSeasonalContextCache();
    const canUseTodayCache =
        cachedContext &&
        cachedContext.dateKey === todayKey &&
        !allowLocationPrompt;

    // 当天已有缓存且本次不是主动刷新，直接复用缓存，减少重复网络请求。
    if (canUseTodayCache) {
        seasonalContext = {
            ...seasonalContext,
            ...cachedContext,
            solarTerm: solarTermName || cachedContext.solarTerm || "",
            festivals: festivalList.length > 0 ? festivalList : cachedContext.festivals || []
        };
        seasonalContext.contextHints = buildSeasonalContextHints({
            weatherTags: seasonalContext.weatherTags || [],
            solarTerm: seasonalContext.solarTerm || "",
            festivals: seasonalContext.festivals || []
        });
        seasonalContext.summaryText = buildSeasonalContextSummaryText(seasonalContext);
        renderSeasonalContextSummary();
        // 天气/节气变化只影响“推荐排序”，不需要重绘“全部菜谱”列表。
        refreshRecommendations(false, { rerenderAllRecipes: false });
        return;
    }

    let weatherData = null;
    let sourceLabel = "season-only";
    let weatherLabelText = "未获取天气";
    let temperatureLabelText = "";
    let weatherTags = [];

    try {
        const coordinates = await tryGetCurrentCoordinates(allowLocationPrompt);
        weatherData = await fetchWeatherByCoordinates(coordinates.latitude, coordinates.longitude);
        weatherLabelText = getWeatherDescriptionByCode(weatherData.weatherCode);
        temperatureLabelText = Number.isFinite(weatherData.temperature) ? `${weatherData.temperature.toFixed(1)}°C` : "";
        weatherTags = getWeatherTags(weatherData);
        sourceLabel = "geo-weather";
    } catch (error) {
        console.warn("天气获取失败，已回退到节气/节日推荐：", error);
    }

    seasonalContext = {
        weatherLabel: weatherLabelText,
        weatherTags,
        temperatureText: temperatureLabelText,
        solarTerm: solarTermName,
        festivals: festivalList,
        contextHints: [],
        summaryText: "",
        sourceLabel,
        updatedAt: new Date().toISOString(),
        dateKey: todayKey
    };

    seasonalContext.contextHints = buildSeasonalContextHints({
        weatherTags: seasonalContext.weatherTags,
        solarTerm: seasonalContext.solarTerm,
        festivals: seasonalContext.festivals
    });
    seasonalContext.summaryText = buildSeasonalContextSummaryText(seasonalContext);

    saveSeasonalContextCache(seasonalContext);
    renderSeasonalContextSummary();
    // 天气/节气变化只影响“推荐排序”，不需要重绘“全部菜谱”列表。
    refreshRecommendations(false, { rerenderAllRecipes: false });
}

/**
 * 计算食材到期状态（兼容旧字符串和新食材对象两种入参）。
 * @param {string|{name?:string,purchaseDate?:string,storageLocation?:object,expiryDate?:string}} expiryOrIngredient - 到期日期或食材对象
 * @returns {"expired"|"expiring-soon"|"fresh"}
 */
function getExpiryStatus(expiryOrIngredient) {
    // 新模型：传入完整食材对象时，按“购买日+存储规则”计算状态。
    if (expiryOrIngredient && typeof expiryOrIngredient === "object") {
        return getIngredientFreshnessState(expiryOrIngredient);
    }

    // 旧模型兼容：传入到期日字符串时，沿用原来的日期差值判断。
    const expiry = parseLocalDate(String(expiryOrIngredient ?? "").trim());
    if (!expiry) {
        return "fresh";
    }

    const diffDays = Math.floor((expiry.getTime() - getTodayStart().getTime()) / (24 * 60 * 60 * 1000));
    if (diffDays < 0) {
        return "expired";
    }
    if (diffDays <= 3) {
        return "expiring-soon";
    }
    return "fresh";
}

/**
 * 计算距离到期还剩多少天（兼容旧字符串和新食材对象两种入参）。
 * 说明：
 * 1) 返回 0 表示今天到期；
 * 2) 返回负数表示已过期；
 * 3) 返回 null 表示日期无效。
 * @param {string|{name?:string,purchaseDate?:string,storageLocation?:object,expiryDate?:string}} expiryOrIngredient - 到期日期或食材对象
 * @returns {number|null}
 */
function getDaysUntilExpiry(expiryOrIngredient) {
    // 新模型：传入完整食材对象时，按“购买日+存储规则”计算剩余天数。
    if (expiryOrIngredient && typeof expiryOrIngredient === "object") {
        return getIngredientDaysUntilSuggestedExpiry(expiryOrIngredient);
    }

    // 先把日期字符串转为本地日期对象。
    const expiry = parseLocalDate(String(expiryOrIngredient ?? "").trim());
    if (!expiry) {
        return null;
    }

    // 用“到期日 - 今天零点”换算成天数，避免时分秒影响判断。
    const diffMilliseconds = expiry.getTime() - getTodayStart().getTime();
    const dayMilliseconds = 24 * 60 * 60 * 1000;
    return Math.floor(diffMilliseconds / dayMilliseconds);
}

/**
 * 格式化数量显示，避免长小数。
 * @param {number} quantity - 数量
 * @returns {string}
 */
function formatQuantity(quantity) {
    const safeNumber = Number(quantity);
    if (!Number.isFinite(safeNumber)) {
        return String(quantity);
    }
    if (Number.isInteger(safeNumber)) {
        return String(safeNumber);
    }
    return safeNumber.toFixed(2);
}

/**
 * 获取下一条食材 id。
 * @returns {number}
 */
function getNextIngredientId() {
    if (ingredients.length === 0) {
        return 1;
    }
    return Math.max(...ingredients.map((item) => Number(item.id) || 0)) + 1;
}

/**
 * 获取下一条菜谱 id。
 * @returns {number}
 */
function getNextRecipeId() {
    if (recipes.length === 0) {
        return 1;
    }
    return Math.max(...recipes.map((item) => Number(item.id) || 0)) + 1;
}

/**
 * 规范化食材对象。
 * @param {object} item - 原始食材对象
 * @returns {{id:number,name:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},expiryDate:string}}
 */
function normalizeIngredient(item) {
    const quantity = Number(item?.quantity);
    const name = String(item?.name ?? "").trim();
    const normalizedStorageLocation = normalizeStorageLocation(item?.storageLocation, name);

    // 迁移兼容：
    // 1) 新数据优先使用 purchaseDate；
    // 2) 若是旧数据（仅有 expiryDate），反推一个 purchaseDate，尽量保持原状态口径；
    // 3) 若两者都缺失，回退为今天。
    let purchaseDate = String(item?.purchaseDate ?? "").trim();
    if (!parseLocalDate(purchaseDate)) {
        purchaseDate = inferPurchaseDateFromLegacyExpiryDate(name, String(item?.expiryDate ?? "").trim(), normalizedStorageLocation);
    }

    if (!parseLocalDate(purchaseDate)) {
        purchaseDate = formatDateToISO(getTodayStart());
    }

    const normalizedIngredient = {
        id: Number(item?.id) || 0,
        name,
        quantity: Number.isFinite(quantity) ? quantity : 0,
        unit: String(item?.unit ?? "").trim(),
        purchaseDate,
        storageLocation: normalizedStorageLocation,
        // 兼容字段：继续保留 expiryDate，值由“购买日+规则”实时推导。
        expiryDate: ""
    };

    normalizedIngredient.expiryDate = getIngredientSuggestedExpiryDate(normalizedIngredient);

    return {
        ...normalizedIngredient
    };
}

/**
 * 规范化菜谱对象。
 * @param {object} item - 原始菜谱对象
 * @returns {{id:number,name:string,category:string,baseServings:number,ingredients:Array,nutritionTip:string,nutritionTags:Array<string>}}
 */
function normalizeRecipe(item) {
    const baseServings = Number(item?.baseServings);

    const recipeIngredients = Array.isArray(item?.ingredients)
        ? item.ingredients
              .map((ingredientItem) => ({
                  name: String(ingredientItem?.name ?? "").trim(),
                  quantity: Number(ingredientItem?.quantity),
                  unit: String(ingredientItem?.unit ?? "").trim()
              }))
              .filter((ingredientItem) => ingredientItem.name && ingredientItem.unit && Number.isFinite(ingredientItem.quantity) && ingredientItem.quantity > 0)
        : [];

    const nutritionTags = Array.isArray(item?.nutritionTags)
        ? item.nutritionTags.map((tag) => String(tag).trim()).filter(Boolean)
        : [];

    return {
        id: Number(item?.id) || 0,
        name: String(item?.name ?? "").trim(),
        category: String(item?.category ?? "家常菜").trim() || "家常菜",
        baseServings: Number.isFinite(baseServings) && baseServings > 0 ? baseServings : 1,
        ingredients: recipeIngredients,
        nutritionTip: String(item?.nutritionTip ?? "").trim() || "均衡搭配，注意少油少盐。",
        nutritionTags
    };
}

/**
 * 规范化设置对象。
 * @param {object} settings - 原始设置
 * @returns {{householdSize:number, tabooIngredients:Array<string>}}
 */
function normalizeSettings(settings) {
    const householdSize = Number(settings?.householdSize);
    const tabooIngredients = Array.isArray(settings?.tabooIngredients)
        ? Array.from(new Set(settings.tabooIngredients.map((item) => String(item).trim()).filter(Boolean)))
        : [];

    return {
        householdSize: Number.isFinite(householdSize) && householdSize >= 1 && householdSize <= 20 ? householdSize : 2,
        tabooIngredients
    };
}

/**
 * 规范化标准食材库条目。
 * @param {object} item - 原始食材库条目
 * @returns {{name:string,defaultUnit:string,shelfLifeDays:number,aliases:Array<string>}}
 */
function normalizeIngredientCatalogItem(item) {
    // 标准名去空格，作为后续匹配主键。
    const name = String(item?.name ?? "").trim();

    // 默认单位去空格，无值时回退“个”。
    const defaultUnit = String(item?.defaultUnit ?? "个").trim() || "个";

    // 保鲜天数：优先取配置值；配置无效时按单位推断默认值。
    const shelfLifeDaysRaw = Number(item?.shelfLifeDays);
    const shelfLifeDays = Number.isFinite(shelfLifeDaysRaw) && shelfLifeDaysRaw > 0 ? shelfLifeDaysRaw : getDefaultShelfLifeDaysByUnit(defaultUnit);

    // 别名数组统一清洗并去重，同时排除和标准名完全一致的项。
    const aliases = Array.isArray(item?.aliases)
        ? Array.from(
              new Set(
                  item.aliases
                      .map((aliasItem) => String(aliasItem).trim())
                      .filter((aliasItem) => aliasItem && aliasItem !== name)
              )
          )
        : [];

    return { name, defaultUnit, shelfLifeDays, aliases };
}

/**
 * 规范化入库历史记录条目。
 * @param {object} item - 原始历史对象
 * @returns {{id:string,time:string,description:string,beforeIngredients:Array}|null}
 */
function normalizeStockInHistoryItem(item) {
    // 核心字段校验，缺失时返回 null。
    const id = String(item?.id ?? "").trim();
    const time = String(item?.time ?? "").trim();
    const description = String(item?.description ?? "").trim();
    const beforeIngredients = Array.isArray(item?.beforeIngredients) ? item.beforeIngredients.map(normalizeIngredient) : null;

    if (!id || !time || !description || !beforeIngredients) {
        return null;
    }

    return { id, time, description, beforeIngredients };
}

/**
 * 构建食材库映射表，便于快速匹配标准名和别名。
 * @returns {{nameMap:Map<string, {name:string,defaultUnit:string,aliases:Array<string>}>, aliasMap:Map<string,string>}}
 */
function buildIngredientCatalogMaps() {
    // nameMap：标准名 -> 食材条目。
    const nameMap = new Map();

    // aliasMap：别名 -> 标准名。
    const aliasMap = new Map();

    ingredientCatalog.forEach((catalogItem) => {
        nameMap.set(catalogItem.name, catalogItem);
        catalogItem.aliases.forEach((aliasName) => {
            aliasMap.set(aliasName, catalogItem.name);
        });
    });

    return { nameMap, aliasMap };
}

/**
 * 计算字符串编辑距离（Levenshtein），用于输入纠错建议。
 * @param {string} sourceText - 原文本
 * @param {string} targetText - 目标文本
 * @returns {number}
 */
function calculateLevenshteinDistance(sourceText, targetText) {
    // 先转字符串，避免非字符串输入导致异常。
    const source = String(sourceText);
    const target = String(targetText);

    // 创建二维动态规划矩阵。
    const dp = Array.from({ length: source.length + 1 }, () => new Array(target.length + 1).fill(0));

    // 初始化第一列：删除操作成本。
    for (let i = 0; i <= source.length; i += 1) {
        dp[i][0] = i;
    }

    // 初始化第一行：插入操作成本。
    for (let j = 0; j <= target.length; j += 1) {
        dp[0][j] = j;
    }

    // 逐格计算最小编辑距离。
    for (let i = 1; i <= source.length; i += 1) {
        for (let j = 1; j <= target.length; j += 1) {
            const substitutionCost = source[i - 1] === target[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + substitutionCost
            );
        }
    }

    return dp[source.length][target.length];
}

/**
 * 获取默认到期日期（今天 + 7 天），用于快速入库默认值。
 * @returns {string}
 */
function getDefaultExpiryDateString() {
    // 复制当前时间并加 7 天。
    const date = new Date();
    date.setDate(date.getDate() + 7);

    // 组装 YYYY-MM-DD 字符串。
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

/**
 * 将 Date 对象格式化为 YYYY-MM-DD 字符串。
 * @param {Date} dateValue - 日期对象
 * @returns {string}
 */
function formatDateToISO(dateValue) {
    const year = dateValue.getFullYear();
    const month = String(dateValue.getMonth() + 1).padStart(2, "0");
    const day = String(dateValue.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

/**
 * 规范化规则匹配用食材名。
 * 说明：
 * 1) 先走轻量同义词映射（如“西红柿”=>“番茄”）；
 * 2) 不命中映射时返回原始清洗值。
 * @param {string} rawName - 原始食材名
 * @returns {string}
 */
function normalizeIngredientNameForStorageRule(rawName) {
    const cleanName = String(rawName ?? "").trim();
    if (!cleanName) {
        return "";
    }

    return STORAGE_RULE_ALIAS_MAP[cleanName] || cleanName;
}

/**
 * 根据食材名智能推荐默认存储位置。
 * @param {string} ingredientName - 食材名
 * @returns {{type:"room_temp"|"fridge"|"freezer",zone?:string}}
 */
function getSmartStorageLocationByIngredientName(ingredientName) {
    const normalizedName = normalizeIngredientNameForStorageRule(ingredientName);
    const freezerSeafoodSet = new Set(["鱼肉", "虾仁", "鲈鱼", "鲫鱼", "带鱼"]);
    const freezerMeatSet = new Set(["猪肉", "鸡胸肉", "牛肉", "羊肉", "排骨", "鸡腿肉", "牛腩"]);
    const roomTempSet = new Set(["南瓜", "土豆", "洋葱", "红薯", "蒜"]);
    const fridgeMiddleSet = new Set(["鸡蛋", "牛奶"]);
    const fridgeVegetableSet = new Set([
        "黄瓜",
        "番茄",
        "生菜",
        "豆腐",
        "冬瓜",
        "茄子",
        "芹菜",
        "西兰花",
        "花菜",
        "卷心菜",
        "白菜",
        "娃娃菜",
        "菠菜",
        "油麦菜",
        "香菇",
        "平菇",
        "金针菇",
        "杏鲍菇",
        "西葫芦",
        "白萝卜",
        "玉米"
    ]);

    if (freezerSeafoodSet.has(normalizedName)) {
        return { type: "freezer", zone: "seafood" };
    }

    if (freezerMeatSet.has(normalizedName)) {
        return { type: "freezer", zone: "meat" };
    }

    if (fridgeMiddleSet.has(normalizedName)) {
        return { type: "fridge", zone: "middle" };
    }

    if (roomTempSet.has(normalizedName)) {
        return { type: "room_temp" };
    }

    if (fridgeVegetableSet.has(normalizedName)) {
        return { type: "fridge", zone: "vegetable_drawer" };
    }

    return { type: "fridge", zone: "middle" };
}

/**
 * 规范化存储位置对象。
 * @param {{type?:string,zone?:string}|null|undefined} rawLocation - 原始存储位置
 * @param {string} ingredientName - 食材名（用于智能默认）
 * @returns {{type:"room_temp"|"fridge"|"freezer",zone?:string}}
 */
function normalizeStorageLocation(rawLocation, ingredientName = "") {
    const fallbackLocation = getSmartStorageLocationByIngredientName(ingredientName);
    const rawType = String(rawLocation?.type ?? "").trim();
    const safeType = STORAGE_LOCATION_TYPE_LIST.includes(rawType) ? rawType : fallbackLocation.type;

    if (safeType === "room_temp") {
        return { type: "room_temp" };
    }

    if (safeType === "fridge") {
        const rawZone = String(rawLocation?.zone ?? "").trim();
        const safeZone = FRIDGE_ZONE_OPTION_LIST.includes(rawZone) ? rawZone : fallbackLocation.zone || "middle";
        return { type: "fridge", zone: safeZone };
    }

    const rawZone = String(rawLocation?.zone ?? "").trim();
    const safeZone = FREEZER_ZONE_OPTION_LIST.includes(rawZone) ? rawZone : fallbackLocation.zone || "meat";
    return { type: "freezer", zone: safeZone };
}

/**
 * 获取存储分区下拉选项。
 * @param {"room_temp"|"fridge"|"freezer"} storageType - 存储类型
 * @returns {Array<{value:string,label:string}>}
 */
function getStorageZoneOptionsByType(storageType) {
    if (storageType === "fridge") {
        return FRIDGE_ZONE_OPTION_LIST.map((zoneValue) => ({
            value: zoneValue,
            label: FRIDGE_ZONE_LABEL_MAP[zoneValue]
        }));
    }

    if (storageType === "freezer") {
        return FREEZER_ZONE_OPTION_LIST.map((zoneValue) => ({
            value: zoneValue,
            label: FREEZER_ZONE_LABEL_MAP[zoneValue]
        }));
    }

    return [];
}

/**
 * 获取存储位置显示文本。
 * @param {{type:"room_temp"|"fridge"|"freezer",zone?:string}} location - 存储位置对象
 * @returns {string}
 */
function getStorageLocationLabel(location) {
    const safeLocation = normalizeStorageLocation(location);
    if (safeLocation.type === "room_temp") {
        return "常温";
    }

    if (safeLocation.type === "fridge") {
        const zoneLabel = FRIDGE_ZONE_LABEL_MAP[safeLocation.zone] || "冷藏";
        return `冷藏 · ${zoneLabel}`;
    }

    const zoneLabel = FREEZER_ZONE_LABEL_MAP[safeLocation.zone] || "冷冻";
    return `冷冻 · ${zoneLabel}`;
}

/**
 * 根据食材名和存储位置返回建议保存天数。
 * 默认规则：
 * - 常温：7 天警告 / 14 天过期
 * - 冷藏：5 天警告 / 7 天过期
 * - 冷冻：90 天警告 / 180 天过期
 * @param {string} foodName - 食材名
 * @param {{type:"room_temp"|"fridge"|"freezer",zone?:string}} location - 存储位置
 * @returns {{warningDays:number,expiredDays:number}}
 */
function getStorageDays(foodName, location) {
    const safeName = normalizeIngredientNameForStorageRule(foodName);
    const safeLocation = normalizeStorageLocation(location, safeName);
    const typeDefaultMap = {
        room_temp: { warningDays: 7, expiredDays: 14 },
        fridge: { warningDays: 5, expiredDays: 7 },
        freezer: { warningDays: 90, expiredDays: 180 }
    };

    const defaultRule = typeDefaultMap[safeLocation.type] || typeDefaultMap.fridge;
    const foodRule = STORAGE_RULES_BY_FOOD[safeName];
    if (!foodRule) {
        return defaultRule;
    }

    const typeRule = foodRule[safeLocation.type];
    if (!typeRule) {
        return defaultRule;
    }

    // 兼容两种写法：直接对象（room_temp）或带 default/zone 的对象（fridge/freezer）。
    if (typeof typeRule.warningDays === "number" && typeof typeRule.expiredDays === "number") {
        return typeRule;
    }

    const zoneRule = safeLocation.zone ? typeRule[safeLocation.zone] : null;
    if (zoneRule && typeof zoneRule.warningDays === "number" && typeof zoneRule.expiredDays === "number") {
        return zoneRule;
    }

    if (typeRule.default && typeof typeRule.default.warningDays === "number" && typeof typeRule.default.expiredDays === "number") {
        return typeRule.default;
    }

    return defaultRule;
}

/**
 * 计算食材已购买天数（以“今天零点 - 购买日零点”口径）。
 * @param {{purchaseDate?:string}} ingredient - 食材对象
 * @returns {number}
 */
function getIngredientDaysOld(ingredient) {
    const purchaseDate = parseLocalDate(String(ingredient?.purchaseDate ?? "").trim());
    if (!purchaseDate) {
        return 0;
    }

    const diffMilliseconds = getTodayStart().getTime() - purchaseDate.getTime();
    const dayMilliseconds = 24 * 60 * 60 * 1000;
    return Math.max(0, Math.floor(diffMilliseconds / dayMilliseconds));
}

/**
 * 计算食材距离“建议过期线”还剩多少天。
 * 说明：返回负数表示已过期。
 * @param {{name?:string,purchaseDate?:string,storageLocation?:object}} ingredient - 食材对象
 * @returns {number}
 */
function getIngredientDaysUntilSuggestedExpiry(ingredient) {
    const storageDays = getStorageDays(ingredient?.name, ingredient?.storageLocation);
    return storageDays.expiredDays - getIngredientDaysOld(ingredient);
}

/**
 * 计算食材建议状态（新鲜/临期/过期）。
 * @param {{name?:string,purchaseDate?:string,storageLocation?:object}} ingredient - 食材对象
 * @returns {"fresh"|"expiring-soon"|"expired"}
 */
function getIngredientFreshnessState(ingredient) {
    const storageDays = getStorageDays(ingredient?.name, ingredient?.storageLocation);
    const daysOld = getIngredientDaysOld(ingredient);

    if (daysOld >= storageDays.expiredDays) {
        return "expired";
    }

    if (daysOld >= storageDays.warningDays) {
        return "expiring-soon";
    }

    return "fresh";
}

/**
 * 根据食材信息计算建议过期日期（用于显示与兼容旧逻辑字段）。
 * @param {{name?:string,purchaseDate?:string,storageLocation?:object}} ingredient - 食材对象
 * @returns {string}
 */
function getIngredientSuggestedExpiryDate(ingredient) {
    const purchaseDate = parseLocalDate(String(ingredient?.purchaseDate ?? "").trim()) || getTodayStart();
    const storageDays = getStorageDays(ingredient?.name, ingredient?.storageLocation);
    const expiryDate = new Date(purchaseDate.getTime());
    expiryDate.setDate(expiryDate.getDate() + Number(storageDays.expiredDays));
    return formatDateToISO(expiryDate);
}

/**
 * 根据“旧模型到期日”反推一个购买日期，便于旧数据迁移。
 * @param {string} ingredientName - 食材名
 * @param {string} legacyExpiryDate - 旧到期日期
 * @param {{type:string,zone?:string}} location - 存储位置
 * @returns {string}
 */
function inferPurchaseDateFromLegacyExpiryDate(ingredientName, legacyExpiryDate, location) {
    const parsedExpiry = parseLocalDate(legacyExpiryDate);
    if (!parsedExpiry) {
        return formatDateToISO(getTodayStart());
    }

    const storageDays = getStorageDays(ingredientName, location);
    const inferredPurchaseDate = new Date(parsedExpiry.getTime());
    inferredPurchaseDate.setDate(inferredPurchaseDate.getDate() - Number(storageDays.expiredDays));
    return formatDateToISO(inferredPurchaseDate);
}

/**
 * 根据月份获取季节名称（北半球口径）。
 * @param {Date} dateValue - 日期对象
 * @returns {"spring"|"summer"|"autumn"|"winter"}
 */
function getSeasonByDate(dateValue) {
    const month = dateValue.getMonth() + 1;
    if (month >= 3 && month <= 5) {
        return "spring";
    }
    if (month >= 6 && month <= 8) {
        return "summer";
    }
    if (month >= 9 && month <= 11) {
        return "autumn";
    }
    return "winter";
}

/**
 * 按食材存储类型和季节，计算保鲜天数修正系数。
 * 说明：
 * 1) 夏季默认略缩短保鲜期（开门频率和环境温度更高）；
 * 2) 冬季默认略延长保鲜期；
 * 3) 干货受季节影响最小，冷藏鲜品影响更明显。
 * @param {"refrigerated-protein"|"refrigerated-produce"|"refrigerated-dairy"|"cool-dry-produce"|"dry-goods"|string} storageType - 存储类型
 * @param {Date} nowDate - 当前日期
 * @returns {number}
 */
function getSeasonalShelfLifeFactor(storageType, nowDate) {
    const season = getSeasonByDate(nowDate);

    // 先按存储类型给一组“夏/冬”基础修正，其余季节保持 1。
    const factorPreset = {
        "refrigerated-protein": { summer: 0.85, winter: 1.08 },
        "refrigerated-produce": { summer: 0.88, winter: 1.06 },
        "refrigerated-dairy": { summer: 0.88, winter: 1.05 },
        "cool-dry-produce": { summer: 0.9, winter: 1.08 },
        "dry-goods": { summer: 0.95, winter: 1.03 }
    };

    const typePreset = factorPreset[storageType] || { summer: 0.9, winter: 1.06 };

    if (season === "summer") {
        return typePreset.summer;
    }
    if (season === "winter") {
        return typePreset.winter;
    }

    // 春秋使用参考值，不做额外修正。
    return 1;
}

/**
 * 对基础保鲜天数应用季节温度修正。
 * @param {number} baseDays - 基础保鲜天数
 * @param {string} storageType - 存储类型
 * @returns {number}
 */
function applySeasonalTemperatureCorrection(baseDays, storageType) {
    const safeBaseDays = Number(baseDays);
    if (!Number.isFinite(safeBaseDays) || safeBaseDays <= 0) {
        return DEFAULT_AUTO_SHELF_LIFE_DAYS;
    }

    // 用当前日期推算季节系数，再四舍五入成整数天，且至少保留 1 天。
    const seasonalFactor = getSeasonalShelfLifeFactor(storageType, new Date());
    return Math.max(1, Math.round(safeBaseDays * seasonalFactor));
}

/**
 * 从权威保鲜表中按食材名查找记录（支持标准名/别名）。
 * @param {string} ingredientName - 食材名称
 * @returns {null|{name:string,baseShelfLifeDays:number,storageType:string,referenceTempC:number,sourceOrg:string,sourceDoc:string,sourceUrl:string,lastReviewed:string}}
 */
function getAuthoritativeShelfLifeRecord(ingredientName) {
    const cleanName = String(ingredientName).trim();
    if (!cleanName) {
        return null;
    }

    // 先把输入转成标准名，再去权威表匹配，确保别名也能命中。
    const matchResult = resolveIngredientNameFromCatalog(cleanName);
    const canonicalName = matchResult.canonicalName || cleanName;
    const record = authoritativeShelfLifeTable.find((item) => item.name === canonicalName);
    return record || null;
}

/**
 * 获取自动到期识别的来源说明文本。
 * 说明：用于界面提示“该估算来自哪里”，便于用户理解和后续维护。
 * @param {string} ingredientName - 食材名称
 * @returns {string}
 */
function getShelfLifeSourceText(ingredientName) {
    const record = getAuthoritativeShelfLifeRecord(ingredientName);
    if (record) {
        return `来源：${record.sourceOrg} / ${record.sourceDoc}，基准 ${record.baseShelfLifeDays} 天（${record.referenceTempC}°C）并已按季节修正`;
    }

    // 未命中权威表时给出清晰兜底说明，避免用户误以为是固定权威值。
    return "来源：本地食材库与规则估算（未命中权威表）";
}

/**
 * 根据单位推断默认保鲜天数。
 * 说明：
 * 1) 该函数用于未知食材兜底；
 * 2) 规则并非医学标准，而是面向家庭冰箱场景的估算值。
 * @param {string} unitText - 食材单位
 * @returns {number}
 */
function getDefaultShelfLifeDaysByUnit(unitText) {
    const cleanUnit = String(unitText).trim();

    if (cleanUnit === "克" || cleanUnit === "毫升") {
        return 3;
    }
    if (cleanUnit === "棵" || cleanUnit === "根" || cleanUnit === "个") {
        return 7;
    }
    if (cleanUnit === "盒" || cleanUnit === "袋") {
        return 10;
    }

    return DEFAULT_AUTO_SHELF_LIFE_DAYS;
}

/**
 * 根据食材名和单位推断保鲜天数。
 * 说明：
 * 1) 优先读取“权威保鲜数据表”，并叠加季节温度修正；
 * 2) 权威表未命中时读取本地食材库 shelfLifeDays；
 * 3) 再未命中时按关键字规则推断；
 * 4) 最后按单位兜底。
 * @param {string} ingredientName - 食材名（建议为标准名）
 * @param {string} unitText - 单位文本
 * @returns {number}
 */
function inferShelfLifeDaysByIngredient(ingredientName, unitText) {
    const cleanName = String(ingredientName).trim();
    const matchResult = resolveIngredientNameFromCatalog(cleanName);
    const canonicalName = matchResult.canonicalName || cleanName;

    // 第一优先级：权威保鲜表 + 季节修正。
    const authoritativeRecord = getAuthoritativeShelfLifeRecord(canonicalName);
    if (authoritativeRecord) {
        return applySeasonalTemperatureCorrection(authoritativeRecord.baseShelfLifeDays, authoritativeRecord.storageType);
    }

    // 第二优先级：本地食材库中维护的 shelfLifeDays（历史兼容）。
    const catalogItem = ingredientCatalog.find((item) => item.name === canonicalName);
    if (catalogItem && Number.isFinite(Number(catalogItem.shelfLifeDays)) && Number(catalogItem.shelfLifeDays) > 0) {
        return Number(catalogItem.shelfLifeDays);
    }

    // 第三优先级：关键字规则（未知食材快速估算）。
    const keywordRules = [
        { keywords: ["肉", "鸡", "猪", "牛", "羊", "鱼", "虾", "蟹"], days: 2 },
        { keywords: ["豆腐", "豆芽"], days: 3 },
        { keywords: ["叶", "菜", "生菜", "菠菜", "油麦"], days: 3 },
        { keywords: ["奶", "酸奶"], days: 7 },
        { keywords: ["米", "面", "粉", "干"], days: 180 },
        { keywords: ["蛋"], days: 21 },
        { keywords: ["葱", "姜", "蒜", "土豆", "洋葱"], days: 14 }
    ];

    for (const rule of keywordRules) {
        if (rule.keywords.some((keywordItem) => canonicalName.includes(keywordItem))) {
            return rule.days;
        }
    }

    // 最终兜底：按单位估算。
    return getDefaultShelfLifeDaysByUnit(unitText);
}

/**
 * 根据食材自动计算到期日期。
 * @param {string} ingredientName - 食材名
 * @param {string} unitText - 单位文本
 * @returns {string}
 */
function getAutoExpiryDateByIngredient(ingredientName, unitText) {
    // 先推断保鲜天数。
    const shelfLifeDays = inferShelfLifeDaysByIngredient(ingredientName, unitText);

    // 基于今天日期推算到期日。
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + shelfLifeDays);
    return formatDateToISO(targetDate);
}

/**
 * 格式化时间（用于最近入库列表显示）。
 * @param {string|number|Date} timeValue - 时间值
 * @returns {string}
 */
function formatDateTime(timeValue) {
    // 创建日期对象。
    const date = new Date(timeValue);

    // 无效日期时返回空文本占位。
    if (Number.isNaN(date.getTime())) {
        return "-";
    }

    // 输出简洁的本地时间文本。
    return date.toLocaleString("zh-CN", { hour12: false });
}

/**
 * 清洗食材输入文本中的“括号说明、空格和标点”。
 * @param {string} rawName - 原始食材名
 * @returns {string}
 */
function cleanIngredientNameText(rawName) {
    return String(rawName ?? "")
        .trim()
        .replace(/[（(【\[][^）)】\]]*[）)】\]]/g, "")
        .replace(/\s+/g, "")
        .replace(/[，,。．·、]/g, "");
}

/**
 * 生成“可能的食材名候选集合”。
 * 说明：
 * 1) 保留原名，避免误清洗导致漏识别；
 * 2) 同时给出“去修饰词”版本，提升像“老南瓜/南瓜块”的识别率；
 * 3) 仅做轻量规则，不会直接覆盖用户输入。
 * @param {string} rawName - 用户原始输入
 * @returns {Array<string>}
 */
function buildIngredientNameCandidates(rawName) {
    const cleanName = cleanIngredientNameText(rawName);
    if (!cleanName) {
        return [];
    }

    const candidateSet = new Set([cleanName]);
    let simplifiedName = cleanName;

    // 循环剥离前缀修饰词，直到不再命中。
    let hasPrefixChanged = true;
    while (hasPrefixChanged) {
        hasPrefixChanged = false;
        for (const prefixText of INGREDIENT_NAME_PREFIX_DECORATORS) {
            if (simplifiedName.startsWith(prefixText) && simplifiedName.length > prefixText.length + 1) {
                simplifiedName = simplifiedName.slice(prefixText.length);
                candidateSet.add(simplifiedName);
                hasPrefixChanged = true;
                break;
            }
        }
    }

    // 循环剥离后缀修饰词，直到不再命中。
    let hasSuffixChanged = true;
    while (hasSuffixChanged) {
        hasSuffixChanged = false;
        for (const suffixText of INGREDIENT_NAME_SUFFIX_DECORATORS) {
            if (simplifiedName.endsWith(suffixText) && simplifiedName.length > suffixText.length + 1) {
                simplifiedName = simplifiedName.slice(0, simplifiedName.length - suffixText.length);
                candidateSet.add(simplifiedName);
                hasSuffixChanged = true;
                break;
            }
        }
    }

    return Array.from(candidateSet).filter(Boolean);
}

/**
 * 根据输入获取标准食材名匹配结果（精确名/别名）。
 * @param {string} rawName - 用户输入名
 * @returns {{canonicalName:string|null,matchType:\"exact\"|\"alias\"|\"none\"}}
 */
function resolveIngredientNameFromCatalog(rawName) {
    // 输入先做基础清洗。
    const cleanName = cleanIngredientNameText(rawName);

    // 空值直接返回 none。
    if (!cleanName) {
        return { canonicalName: null, matchType: "none" };
    }

    const { nameMap, aliasMap } = buildIngredientCatalogMaps();

    // 依次尝试原始名 + 去修饰词候选，提升“老南瓜/南瓜块”识别成功率。
    const candidates = buildIngredientNameCandidates(cleanName);
    for (const candidateName of candidates) {
        // 精确命中标准名。
        if (nameMap.has(candidateName)) {
            return { canonicalName: candidateName, matchType: "exact" };
        }

        // 命中别名映射。
        if (aliasMap.has(candidateName)) {
            return { canonicalName: aliasMap.get(candidateName), matchType: "alias" };
        }
    }

    // 未命中。
    return { canonicalName: null, matchType: "none" };
}

/**
 * 获取食材的推荐单位。
 * @param {string} ingredientName - 标准食材名
 * @returns {string}
 */
function getRecommendedUnitByIngredientName(ingredientName) {
    // 从食材库中找到对应条目。
    const target = ingredientCatalog.find((catalogItem) => catalogItem.name === ingredientName);

    // 命中则返回配置单位，否则回退“个”。
    return target?.defaultUnit || "个";
}

/**
 * 将新的标准食材加入食材库（或更新已有条目单位）。
 * @param {string} ingredientName - 标准食材名
 * @param {string} defaultUnit - 默认单位
 */
function upsertIngredientCatalogItem(ingredientName, defaultUnit) {
    // 输入清洗。
    const cleanName = String(ingredientName).trim();
    const cleanUnit = String(defaultUnit).trim() || "个";

    // 空名称不处理。
    if (!cleanName) {
        return;
    }

    // 查找是否已有同名条目。
    const existing = ingredientCatalog.find((catalogItem) => catalogItem.name === cleanName);
    if (existing) {
        // 已有条目时只更新默认单位（别名保持不变）。
        existing.defaultUnit = cleanUnit;
        // 若历史条目没有保鲜天数，则补一个按单位推断的默认值。
        if (!Number.isFinite(Number(existing.shelfLifeDays)) || Number(existing.shelfLifeDays) <= 0) {
            existing.shelfLifeDays = getDefaultShelfLifeDaysByUnit(cleanUnit);
        }
        return;
    }

    // 新增条目时别名先置空，后续可自动学习添加。
    ingredientCatalog.push({
        name: cleanName,
        defaultUnit: cleanUnit,
        shelfLifeDays: getDefaultShelfLifeDaysByUnit(cleanUnit),
        aliases: []
    });
}

/**
 * 给某个标准食材追加别名（用于自动学习用户输入习惯）。
 * @param {string} canonicalName - 标准食材名
 * @param {string} aliasName - 别名
 */
function appendIngredientAlias(canonicalName, aliasName) {
    // 清洗输入。
    const cleanCanonicalName = String(canonicalName).trim();
    const cleanAliasName = String(aliasName).trim();

    // 任一为空或别名和标准名相同都不处理。
    if (!cleanCanonicalName || !cleanAliasName || cleanCanonicalName === cleanAliasName) {
        return;
    }

    // 找到目标条目后追加别名（不重复添加）。
    const target = ingredientCatalog.find((catalogItem) => catalogItem.name === cleanCanonicalName);
    if (!target) {
        return;
    }

    if (!target.aliases.includes(cleanAliasName)) {
        target.aliases.push(cleanAliasName);
        // 别名变化后立即持久化，保证下次输入能直接命中。
        saveIngredientCatalogToLocalStorage();
    }
}

/**
 * 生成联想建议列表（精确匹配、包含匹配、近似匹配）。
 * @param {string} keyword - 用户输入关键词
 * @param {number} maxCount - 最多返回数量
 * @returns {Array<string>}
 */
function getIngredientSuggestions(keyword, maxCount = 8) {
    // 输入清洗。
    const cleanKeyword = cleanIngredientNameText(keyword);

    // 空关键词时返回食材库前 N 个常用项。
    if (!cleanKeyword) {
        return ingredientCatalog.slice(0, maxCount).map((catalogItem) => catalogItem.name);
    }

    const keywordCandidates = buildIngredientNameCandidates(cleanKeyword);
    const lowerKeywordList = keywordCandidates.map((item) => item.toLowerCase());

    // 先做“包含匹配”：标准名或别名含关键词的条目优先返回。
    const containsMatches = ingredientCatalog
        .filter((catalogItem) => {
            if (lowerKeywordList.some((keywordItem) => catalogItem.name.toLowerCase().includes(keywordItem))) {
                return true;
            }
            return catalogItem.aliases.some((aliasName) => lowerKeywordList.some((keywordItem) => aliasName.toLowerCase().includes(keywordItem)));
        })
        .map((catalogItem) => catalogItem.name);

    // 若包含匹配已足够，则直接去重后截断返回。
    const uniqueContains = Array.from(new Set(containsMatches));
    if (uniqueContains.length >= maxCount) {
        return uniqueContains.slice(0, maxCount);
    }

    // 再做“编辑距离匹配”，用于纠错（如“西虹柿”接近“西红柿”）。
    const distanceMatches = ingredientCatalog
        .map((catalogItem) => {
            const nameDistance = calculateLevenshteinDistance(cleanKeyword, catalogItem.name);
            const aliasDistances = catalogItem.aliases.map((aliasName) => calculateLevenshteinDistance(cleanKeyword, aliasName));
            const minAliasDistance = aliasDistances.length ? Math.min(...aliasDistances) : Number.MAX_SAFE_INTEGER;
            return {
                name: catalogItem.name,
                distance: Math.min(nameDistance, minAliasDistance)
            };
        })
        .filter((matchItem) => matchItem.distance <= 2)
        .sort((itemA, itemB) => itemA.distance - itemB.distance)
        .map((matchItem) => matchItem.name);

    // 合并两类建议并去重后截断。
    return Array.from(new Set([...uniqueContains, ...distanceMatches])).slice(0, maxCount);
}

/**
 * 打开“食材识别决策”对话框。
 * 作用：
 * 1) 当系统检测到“你可能想输入已有食材”时，不再自动替换；
 * 2) 默认推荐“作为新食材添加”，只有用户明确点击才改为已有食材；
 * 3) 这是“防误触”核心策略，避免用户被自动纠错误导。
 * @param {{inputName:string,suspectedName:string,reasonText:string}} options - 对话框参数
 * @returns {Promise<"new"|"existing"|"cancel">}
 */
function openIngredientRecognitionDecisionDialog(options) {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const inputName = String(options?.inputName ?? "").trim();
        const suspectedName = String(options?.suspectedName ?? "").trim();
        const reasonText = String(options?.reasonText ?? "").trim() || "系统检测到可能命中已有食材";

        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";

        dialog.innerHTML = `
            <div class="app-dialog__body">
                <h3 class="app-dialog__title">食材识别确认</h3>
                <p class="app-dialog__helper">${reasonText}</p>

                <div class="app-dialog__field">
                    <span>你的输入</span>
                    <p>${inputName}</p>
                </div>

                <div class="app-dialog__field">
                    <span>可能对应已有食材</span>
                    <p>${suspectedName}</p>
                </div>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__new">作为新食材添加（推荐）</button>
                    <button type="button" class="app-dialog__existing">改为已有食材</button>
                    <button type="button" class="app-dialog__cancel">取消</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const newButton = dialog.querySelector(".app-dialog__new");
        const existingButton = dialog.querySelector(".app-dialog__existing");
        const cancelButton = dialog.querySelector(".app-dialog__cancel");

        const closeDialog = (result) => {
            dialog.close();
            dialog.remove();
            resolve(result);
        };

        newButton.addEventListener("click", () => closeDialog("new"));
        existingButton.addEventListener("click", () => closeDialog("existing"));
        cancelButton.addEventListener("click", () => closeDialog("cancel"));

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog("cancel");
        });

        dialog.showModal();
    });
}

/**
 * 在食材库中为用户输入解析“可用标准名”。
 * 解析策略：精确名 -> 别名 -> 近似词建议 -> 新增到食材库。
 * @param {string} rawName - 用户输入的原始食材名
 * @param {string} unitText - 当前输入单位（用于新增条目默认单位）
 * @returns {Promise<string|null>}
 */
async function resolveIngredientNameForStockIn(rawName, unitText) {
    // 先做基础清洗。
    const cleanName = String(rawName).trim();
    const cleanUnit = String(unitText).trim() || "个";

    // 空名称直接返回 null。
    if (!cleanName) {
        return null;
    }

    // 先尝试标准名/别名命中。
    const directMatch = resolveIngredientNameFromCatalog(cleanName);
    if (directMatch.matchType === "exact" && directMatch.canonicalName) {
        // 完全同名时直接使用，不弹窗，保证常规录入效率。
        return directMatch.canonicalName;
    }

    if (directMatch.matchType === "alias" && directMatch.canonicalName) {
        // 命中别名时，不再自动改名，交给用户明确选择，默认“新食材优先”。
        const aliasDecision = await openIngredientRecognitionDecisionDialog({
            inputName: cleanName,
            suspectedName: directMatch.canonicalName,
            reasonText: "检测到你的输入是已有食材的别名。为避免误触，默认按新食材添加。"
        });

        if (aliasDecision === "cancel") {
            return null;
        }

        if (aliasDecision === "existing") {
            // 用户明确同意“改为已有食材”后，才走已有食材路径。
            appendIngredientAlias(directMatch.canonicalName, cleanName);
            return directMatch.canonicalName;
        }

        // 用户选择“作为新食材添加（推荐）”时，直接按新条目入库。
        upsertIngredientCatalogItem(cleanName, cleanUnit);
        saveIngredientCatalogToLocalStorage();
        renderQuickCommonIngredients();
        return cleanName;
    }

    // 未命中时尝试近似建议。
    const suggestions = getIngredientSuggestions(cleanName, 1);
    if (suggestions.length > 0) {
        const suggestedName = suggestions[0];
        const suggestionDecision = await openIngredientRecognitionDecisionDialog({
            inputName: cleanName,
            suspectedName: suggestedName,
            reasonText: "系统检测到一个可能的相近食材。为避免误触，默认按新食材添加。"
        });

        if (suggestionDecision === "cancel") {
            return null;
        }

        if (suggestionDecision === "existing") {
            // 用户明确接受建议时，把原输入学习成别名，减少下次重复纠错。
            appendIngredientAlias(suggestedName, cleanName);
            return suggestedName;
        }
    }

    // 默认策略：作为新食材加入食材库，不再增加二次确认，减少录入阻力。
    upsertIngredientCatalogItem(cleanName, cleanUnit);
    saveIngredientCatalogToLocalStorage();
    renderQuickCommonIngredients();

    return cleanName;
}

/**
 * 获取当前几人餐倍率。
 * @returns {number}
 */
function getHouseholdSizeMultiplier() {
    const size = Number(appSettings.householdSize);
    return Number.isFinite(size) && size > 0 ? size : 1;
}

/**
 * 按“菜谱基准份数”计算当前份量缩放倍率。
 * 公式：当前就餐人数 / 菜谱基准份数。
 * @param {number} baseServings - 菜谱基准份数（例如 1 人份、2 人份）
 * @returns {number}
 */
function getRecipeServingScale(baseServings) {
    const normalizedBaseServings = Number(baseServings);
    const safeBaseServings = Number.isFinite(normalizedBaseServings) && normalizedBaseServings > 0 ? normalizedBaseServings : 1;
    return getHouseholdSizeMultiplier() / safeBaseServings;
}

/**
 * 计算按当前几人餐换算后的数量。
 * @param {number} baseQuantity - 基准数量
 * @param {number} baseServings - 菜谱基准份数
 * @returns {number}
 */
function getScaledQuantity(baseQuantity, baseServings = 1) {
    return Number(baseQuantity) * getRecipeServingScale(baseServings);
}

/**
 * 获取按当前几人餐换算后的菜谱食材清单。
 * @param {{baseServings?:number,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱
 * @returns {Array<{name:string,quantity:number,unit:string}>}
 */
function getScaledRecipeIngredients(recipe) {
    const recipeBaseServings = Number(recipe?.baseServings);
    const safeRecipeBaseServings = Number.isFinite(recipeBaseServings) && recipeBaseServings > 0 ? recipeBaseServings : 1;
    const sourceIngredients = Array.isArray(recipe?.ingredients) ? recipe.ingredients : [];

    return sourceIngredients.map((ingredientItem) => ({
        name: ingredientItem.name,
        quantity: getScaledQuantity(ingredientItem.quantity, safeRecipeBaseServings),
        unit: ingredientItem.unit
    }));
}

// ==============================
// 四、localStorage 读写
// ==============================

/**
 * 保存食材库存。
 */
function saveIngredientsToLocalStorage() {
    try {
        localStorage.setItem(INGREDIENTS_STORAGE_KEY, JSON.stringify(ingredients));
    } catch (error) {
        console.error("保存食材库存失败：", error);
    }
}

/**
 * 加载食材库存。
 */
function loadIngredientsFromLocalStorage() {
    const parsed = safeParseJSON(localStorage.getItem(INGREDIENTS_STORAGE_KEY), null);
    if (Array.isArray(parsed)) {
        ingredients = parsed.map(normalizeIngredient);
        return;
    }

    ingredients = deepClone(defaultIngredients).map(normalizeIngredient);
    saveIngredientsToLocalStorage();
}

/**
 * 保存菜谱库。
 */
function saveRecipesToLocalStorage() {
    try {
        // 保存菜谱数据的同时写入版本号，确保后续加载不会回退旧来源库。
        localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes));
        localStorage.setItem(RECIPE_LIBRARY_VERSION_STORAGE_KEY, CURRENT_RECIPE_LIBRARY_VERSION);
    } catch (error) {
        console.error("保存菜谱库失败：", error);
    }
}

/**
 * 把菜谱库重置为“八大菜系 + 家常菜”内置版本。
 * 说明：该函数会覆盖当前菜谱库内容，用于版本迁移和手动重载。
 */
function resetRecipesToBuiltInLibrary() {
    // 允许的内置分类：八大菜系 + 家常菜。
    // 说明：若历史默认菜谱里残留了旧分类标签，会统一归并为“家常菜”。
    const allowedCategorySet = new Set(["川菜", "粤菜", "鲁菜", "苏菜", "浙菜", "闽菜", "湘菜", "徽菜", "家常菜"]);

    recipes = getMergedBuiltInRecipeLibrary()
        .map(normalizeRecipe)
        .map((recipeItem) => {
            if (!allowedCategorySet.has(recipeItem.category)) {
                recipeItem.category = "家常菜";
            }
            return recipeItem;
        });

    saveRecipesToLocalStorage();
}

/**
 * 把“已保存菜谱”与“最新版内置菜谱库”合并。
 * 合并策略：
 * 1) 先放入最新版内置菜谱，保证八大菜系覆盖面；
 * 2) 再放入用户已有菜谱，同名时以用户版本覆盖，保护手工编辑内容；
 * 3) 最终按菜名去重，避免重复卡片。
 * @param {Array|null} savedRecipesArray - 本地已保存菜谱数组
 */
function mergeSavedRecipesWithLatestBuiltInLibrary(savedRecipesArray) {
    const mergedMap = new Map();

    // 先注入最新版内置菜谱（打基础）。
    getMergedBuiltInRecipeLibrary().forEach((builtInRecipe) => {
        const normalizedBuiltIn = normalizeRecipe(builtInRecipe);
        if (normalizedBuiltIn.name && normalizedBuiltIn.ingredients.length) {
            mergedMap.set(normalizedBuiltIn.name, normalizedBuiltIn);
        }
    });

    // 再注入用户已有菜谱（同名覆盖，保护用户编辑）。
    if (Array.isArray(savedRecipesArray)) {
        savedRecipesArray.forEach((savedRecipeItem) => {
            const normalizedSaved = normalizeRecipe(savedRecipeItem);
            if (normalizedSaved.name && normalizedSaved.ingredients.length) {
                mergedMap.set(normalizedSaved.name, normalizedSaved);
            }
        });
    }

    recipes = Array.from(mergedMap.values());
    saveRecipesToLocalStorage();
}

/**
 * 把“已保存标准食材库”与“最新版默认食材库”合并。
 * 合并策略：
 * 1) 先注入最新版默认食材库，保证高频覆盖（如南瓜）；
 * 2) 再注入用户已有食材库，同名时以用户版本覆盖（保留用户手动维护别名）；
 * 3) 最终去重并落盘，同时写入新版本号。
 * @param {Array|null} savedCatalogArray - 本地已保存标准食材库
 */
function mergeSavedIngredientCatalogWithLatestDefault(savedCatalogArray) {
    const mergedMap = new Map();

    // 先注入最新版默认词库，作为基础覆盖。
    deepClone(defaultIngredientCatalog)
        .map(normalizeIngredientCatalogItem)
        .filter((catalogItem) => catalogItem.name)
        .forEach((catalogItem) => {
            mergedMap.set(catalogItem.name, catalogItem);
        });

    // 再注入用户本地词库，确保用户自定义条目/别名不丢失。
    if (Array.isArray(savedCatalogArray)) {
        savedCatalogArray.forEach((savedCatalogItem) => {
            const normalizedSaved = normalizeIngredientCatalogItem(savedCatalogItem);
            if (normalizedSaved.name) {
                mergedMap.set(normalizedSaved.name, normalizedSaved);
            }
        });
    }

    ingredientCatalog = Array.from(mergedMap.values());
    saveIngredientCatalogToLocalStorage();
}

/**
 * 加载菜谱库。
 */
function loadRecipesFromLocalStorage() {
    // 读取当前本地菜谱库版本。
    const savedVersion = String(localStorage.getItem(RECIPE_LIBRARY_VERSION_STORAGE_KEY) || "").trim();
    const parsed = safeParseJSON(localStorage.getItem(RECIPES_STORAGE_KEY), null);

    // 版本不一致时，说明是旧接入库或旧结构：
    // 这里改为“补齐合并迁移”，避免直接覆盖用户已有菜谱。
    if (savedVersion !== CURRENT_RECIPE_LIBRARY_VERSION) {
        mergeSavedRecipesWithLatestBuiltInLibrary(parsed);
        return;
    }

    if (Array.isArray(parsed)) {
        recipes = parsed.map(normalizeRecipe).filter((recipe) => recipe.name && recipe.ingredients.length > 0);

        // 解析后为空时，回退内置菜谱库，避免页面出现空库。
        if (!recipes.length) {
            resetRecipesToBuiltInLibrary();
        }
        return;
    }

    resetRecipesToBuiltInLibrary();
}

/**
 * 保存用户设置。
 */
function saveSettingsToLocalStorage() {
    try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(appSettings));
    } catch (error) {
        console.error("保存用户设置失败：", error);
    }
}

/**
 * 加载用户设置。
 */
function loadSettingsFromLocalStorage() {
    const parsed = safeParseJSON(localStorage.getItem(SETTINGS_STORAGE_KEY), null);
    if (parsed && typeof parsed === "object") {
        appSettings = normalizeSettings(parsed);
        return;
    }

    appSettings = normalizeSettings(defaultSettings);
    saveSettingsToLocalStorage();
}

/**
 * 保存标准食材库到 localStorage。
 */
function saveIngredientCatalogToLocalStorage() {
    try {
        // 保存前先统一规范化，避免结构污染。
        const normalizedCatalog = ingredientCatalog.map(normalizeIngredientCatalogItem).filter((catalogItem) => catalogItem.name);
        localStorage.setItem(INGREDIENT_CATALOG_STORAGE_KEY, JSON.stringify(normalizedCatalog));
        localStorage.setItem(INGREDIENT_CATALOG_VERSION_STORAGE_KEY, CURRENT_INGREDIENT_CATALOG_VERSION);
    } catch (error) {
        console.error("保存标准食材库失败：", error);
    }
}

/**
 * 加载标准食材库；无有效数据时使用默认食材库。
 */
function loadIngredientCatalogFromLocalStorage() {
    // 读取当前标准食材库版本号。
    const savedCatalogVersion = String(localStorage.getItem(INGREDIENT_CATALOG_VERSION_STORAGE_KEY) || "").trim();
    const parsed = safeParseJSON(localStorage.getItem(INGREDIENT_CATALOG_STORAGE_KEY), null);

    // 版本不一致时执行“合并升级”，避免覆盖用户自定义条目。
    if (savedCatalogVersion !== CURRENT_INGREDIENT_CATALOG_VERSION) {
        mergeSavedIngredientCatalogWithLatestDefault(parsed);
        return;
    }

    if (Array.isArray(parsed)) {
        ingredientCatalog = parsed.map(normalizeIngredientCatalogItem).filter((catalogItem) => catalogItem.name);
        if (ingredientCatalog.length > 0) {
            return;
        }
    }

    ingredientCatalog = deepClone(defaultIngredientCatalog).map(normalizeIngredientCatalogItem);
    saveIngredientCatalogToLocalStorage();
}

/**
 * 清理旧版网络菜谱缓存。
 * 说明：
 * 1) 当前版本已取消旧联网菜谱库接入，不再需要缓存；
 * 2) 启动时执行一次清理，避免历史数据影响当前内置菜谱体验。
 */
function clearLegacyNetworkRecipeCache() {
    try {
        localStorage.removeItem(NETWORK_RECIPE_CACHE_STORAGE_KEY);
        networkRecipeCache = {};
    } catch (error) {
        console.error("清理旧版网络菜谱缓存失败：", error);
    }
}

/**
 * 兼容旧调用：该函数已退化为“清理旧缓存”。
 * 说明：保留函数名是为了避免历史调用点报错。
 */
function loadNetworkRecipeCacheFromLocalStorage() {
    clearLegacyNetworkRecipeCache();
}

/**
 * 保存菜谱流程缓存到 localStorage。
 */
function saveRecipeFlowCacheToLocalStorage() {
    try {
        localStorage.setItem(RECIPE_FLOW_CACHE_STORAGE_KEY, JSON.stringify(recipeFlowCache));
    } catch (error) {
        console.error("保存菜谱流程缓存失败：", error);
    }
}

/**
 * 加载菜谱流程缓存。
 * 说明：缓存结构异常时会自动回退为空对象，避免影响主流程。
 */
function loadRecipeFlowCacheFromLocalStorage() {
    const parsed = safeParseJSON(localStorage.getItem(RECIPE_FLOW_CACHE_STORAGE_KEY), null);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        recipeFlowCache = {};
        return;
    }

    // 只保留结构基本正确的记录，降低坏数据风险。
    const cleanedCache = {};
    Object.entries(parsed).forEach(([cacheKey, cacheValue]) => {
        const keyText = String(cacheKey).trim();
        if (!keyText || !cacheValue || typeof cacheValue !== "object" || Array.isArray(cacheValue)) {
            return;
        }

        const steps = Array.isArray(cacheValue.steps)
            ? cacheValue.steps.map((step) => String(step).trim()).filter(Boolean)
            : [];
        if (!steps.length) {
            return;
        }

        cleanedCache[keyText] = {
            steps,
            source: String(cacheValue.source ?? "缓存").trim() || "缓存",
            updatedAt: String(cacheValue.updatedAt ?? "").trim()
        };
    });

    recipeFlowCache = cleanedCache;
}

/**
 * 规范化单条“菜谱偏好统计”记录，过滤异常值，避免脏数据影响推荐排序。
 * @param {object} rawEntry - 原始偏好记录
 * @param {string} fallbackRecipeName - 兜底菜名（通常来自键名）
 * @returns {{recipeName:string,cookCount:number,recentCookedDates:Array<string>,lastCookedAt:string}}
 */
function normalizeRecipePreferenceEntry(rawEntry, fallbackRecipeName = "") {
    // 将菜名统一成字符串，保证后续展示和调试可读。
    const recipeName = String(rawEntry?.recipeName ?? fallbackRecipeName ?? "").trim();

    // 制作次数只允许正整数；异常值回退为 0，避免 NaN 进入排序计算。
    const rawCookCount = Number(rawEntry?.cookCount);
    const cookCount = Number.isFinite(rawCookCount) && rawCookCount > 0 ? Math.floor(rawCookCount) : 0;

    // 近期制作日期只保留合法 YYYY-MM-DD，并按出现顺序去重。
    const rawRecentDates = Array.isArray(rawEntry?.recentCookedDates) ? rawEntry.recentCookedDates : [];
    const uniqueRecentDates = [];
    const seenDateSet = new Set();
    rawRecentDates.forEach((dateText) => {
        // 先格式化为纯文本，避免 localStorage 里混入非字符串结构。
        const normalizedDateText = String(dateText ?? "").trim();
        // 只保留可解析日期，保证“近 7 天次数”计算可靠。
        if (!parseLocalDate(normalizedDateText)) {
            return;
        }
        if (seenDateSet.has(normalizedDateText)) {
            return;
        }
        seenDateSet.add(normalizedDateText);
        uniqueRecentDates.push(normalizedDateText);
    });

    // 控制历史长度，避免长期使用后偏好画像不断膨胀。
    const recentCookedDates = uniqueRecentDates.slice(0, RECIPE_PREFERENCE_RECENT_DATE_LIMIT);

    // 最近制作时间仅保留合法 ISO 时间；非法值直接清空。
    const rawLastCookedAt = String(rawEntry?.lastCookedAt ?? "").trim();
    const parsedLastCookedAt = rawLastCookedAt ? new Date(rawLastCookedAt) : null;
    const lastCookedAt = parsedLastCookedAt && Number.isFinite(parsedLastCookedAt.getTime()) ? parsedLastCookedAt.toISOString() : "";

    return {
        recipeName,
        cookCount,
        recentCookedDates,
        lastCookedAt
    };
}

/**
 * 规范化整份“菜谱偏好画像”对象。
 * 说明：
 * 1) 键名统一为标准化菜名，避免“网络·宫保鸡丁/宫保鸡丁”被记成两份；
 * 2) 自动清理无效记录，保证排序时性能和稳定性。
 * @param {object|null} rawProfile - 原始画像对象
 * @returns {Record<string,{recipeName:string,cookCount:number,recentCookedDates:Array<string>,lastCookedAt:string}>}
 */
function normalizeRecipePreferenceProfile(rawProfile) {
    if (!rawProfile || typeof rawProfile !== "object" || Array.isArray(rawProfile)) {
        return {};
    }

    const normalizedProfile = {};

    Object.entries(rawProfile).forEach(([rawKey, rawEntry]) => {
        // 优先使用键名，其次使用记录里的菜名，统一生成标准化键。
        const normalizedKey = normalizeRecipeNameForFlowCache(rawKey || rawEntry?.recipeName || "");
        if (!normalizedKey) {
            return;
        }

        const normalizedEntry = normalizeRecipePreferenceEntry(rawEntry, rawEntry?.recipeName || rawKey || "");

        // 没有行为数据的空记录直接跳过，减少无意义存储。
        const hasBehaviorData = normalizedEntry.cookCount > 0 || normalizedEntry.recentCookedDates.length > 0 || Boolean(normalizedEntry.lastCookedAt);
        if (!hasBehaviorData) {
            return;
        }

        // 若菜名缺失，则至少保留一个可读名称，方便后续诊断。
        if (!normalizedEntry.recipeName) {
            normalizedEntry.recipeName = String(rawKey || "").trim() || normalizedKey;
        }

        normalizedProfile[normalizedKey] = normalizedEntry;
    });

    return normalizedProfile;
}

/**
 * 保存“菜谱偏好画像”到 localStorage。
 */
function saveRecipePreferenceProfileToLocalStorage() {
    try {
        // 保存前做一次规范化，确保落盘内容始终整洁可用。
        const normalizedProfile = normalizeRecipePreferenceProfile(recipePreferenceProfile);
        localStorage.setItem(RECIPE_PREFERENCE_PROFILE_STORAGE_KEY, JSON.stringify(normalizedProfile));
    } catch (error) {
        console.error("保存菜谱偏好画像失败：", error);
    }
}

/**
 * 从 localStorage 加载“菜谱偏好画像”。
 */
function loadRecipePreferenceProfileFromLocalStorage() {
    const parsed = safeParseJSON(localStorage.getItem(RECIPE_PREFERENCE_PROFILE_STORAGE_KEY), null);
    // 即使读取为空或损坏，也统一回退为空对象，避免影响推荐主流程。
    recipePreferenceProfile = normalizeRecipePreferenceProfile(parsed);
}

/**
 * 保存入库历史到 localStorage。
 */
function saveStockInHistoryToLocalStorage() {
    try {
        // 只保留最近 10 条，避免本地数据过大。
        stockInHistory = stockInHistory.slice(0, 10);
        localStorage.setItem(STOCK_IN_HISTORY_STORAGE_KEY, JSON.stringify(stockInHistory));
    } catch (error) {
        console.error("保存入库历史失败：", error);
    }
}

/**
 * 加载入库历史。
 */
function loadStockInHistoryFromLocalStorage() {
    const parsed = safeParseJSON(localStorage.getItem(STOCK_IN_HISTORY_STORAGE_KEY), []);
    if (!Array.isArray(parsed)) {
        stockInHistory = [];
        return;
    }

    stockInHistory = parsed
        .map(normalizeStockInHistoryItem)
        .filter(Boolean)
        .slice(0, 10);
}

/**
 * 新增一条入库历史记录。
 * @param {string} description - 操作描述文本
 * @param {Array} beforeIngredientsSnapshot - 入库前快照
 */
function appendStockInHistoryRecord(description, beforeIngredientsSnapshot) {
    // 构造历史对象，保存撤销所需的“入库前库存快照”。
    const record = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        time: new Date().toISOString(),
        description,
        beforeIngredients: deepClone(beforeIngredientsSnapshot).map(normalizeIngredient)
    };

    // 新记录放在最前面，便于展示“最近操作”。
    stockInHistory.unshift(record);
    saveStockInHistoryToLocalStorage();
    renderRecentStockInList();
}

/**
 * 渲染最近入库记录列表。
 */
function renderRecentStockInList() {
    const recentListContainer = document.getElementById("recent-stock-in-list");
    if (!recentListContainer) {
        return;
    }

    recentListContainer.innerHTML = "";

    if (!stockInHistory.length) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "recent-stock-in-item";
        emptyItem.innerHTML = "<span>暂无入库记录</span><span class='recent-stock-in-time'>-</span>";
        recentListContainer.appendChild(emptyItem);
        return;
    }

    stockInHistory.forEach((historyItem) => {
        const item = document.createElement("li");
        item.className = "recent-stock-in-item";

        const descText = document.createElement("span");
        descText.textContent = historyItem.description;

        const timeText = document.createElement("span");
        timeText.className = "recent-stock-in-time";
        timeText.textContent = formatDateTime(historyItem.time);

        item.appendChild(descText);
        item.appendChild(timeText);
        recentListContainer.appendChild(item);
    });
}

/**
 * 撤销最近一次入库操作。
 */
function handleUndoLastStockIn() {
    // 没有历史时提示用户。
    if (!stockInHistory.length) {
        alert("当前没有可撤销的入库记录。");
        return;
    }

    // 取出最近一条历史记录并恢复快照。
    const latestRecord = stockInHistory.shift();
    ingredients = latestRecord.beforeIngredients.map(normalizeIngredient);

    // 保存并刷新界面。
    saveIngredientsToLocalStorage();
    saveStockInHistoryToLocalStorage();
    renderIngredients();
    refreshRecommendations();
    renderRecentStockInList();

    alert(`已撤销：${latestRecord.description}`);
}

// ==============================
// 五、食材渲染与操作
// ==============================

/**
 * 根据到期日计算库存状态标签信息。
 * 说明：
 * 1) 这个函数专门服务库存表“状态”列显示；
 * 2) 与推荐逻辑解耦，便于后续单独调整状态文案和样式；
 * 3) 今天到期会单独标记，满足“今天到期”显式展示需求。
 * @param {{name?:string,purchaseDate?:string,storageLocation?:object,expiryDate?:string}} ingredient - 食材对象
 * @returns {{statusText:string,badgeClass:string,rowClass:string}}
 */
function getInventoryStatusMeta(ingredient) {
    const daysUntilExpiry = getDaysUntilExpiry(ingredient);

    // 日期无效时按“新鲜”处理，避免界面出现空标签。
    if (daysUntilExpiry === null || !Number.isFinite(daysUntilExpiry)) {
        return {
            statusText: "新鲜",
            badgeClass: "status-fresh",
            rowClass: ""
        };
    }

    if (daysUntilExpiry < 0) {
        return {
            statusText: "过期",
            badgeClass: "status-expired",
            rowClass: "expired"
        };
    }

    if (daysUntilExpiry === 0) {
        return {
            statusText: "临期",
            badgeClass: "status-expiring-today",
            rowClass: "expiring-soon"
        };
    }

    if (daysUntilExpiry <= 3) {
        return {
            statusText: "临期",
            badgeClass: "status-expiring-soon",
            rowClass: "expiring-soon"
        };
    }

    return {
        statusText: "新鲜",
        badgeClass: "status-fresh",
        rowClass: ""
    };
}

/**
 * 给元素设置统一状态色 class。
 * 说明：
 * 1) 用于绿色/橙色/红色三种状态切换；
 * 2) 先移除旧状态，再添加新状态，避免 class 堆叠；
 * 3) 若节点不存在则静默退出，保证函数在不同页面都安全。
 * @param {HTMLElement|null} element - 目标元素
 * @param {"normal"|"warning"|"danger"} level - 状态级别
 */
function applyStateLevelClass(element, level) {
    if (!element) {
        return;
    }

    element.classList.remove("state-normal", "state-warning", "state-danger");
    element.classList.add(`state-${level}`);
}

/**
 * 创建首屏临期提醒列表项。
 * @param {string} text - 列表项文案
 * @param {"normal"|"warning"|"danger"} level - 风险级别
 * @returns {HTMLLIElement}
 */
function createFocusReminderListItem(text, level) {
    const listItem = document.createElement("li");
    listItem.className = `state-${level}`;

    // 图标用于增强可读性：绿=正常，橙=临期，红=优先处理。
    const iconSpan = document.createElement("span");
    iconSpan.className = "focus-list-icon";
    iconSpan.textContent = level === "danger" ? "🚨" : level === "warning" ? "⏰" : "🌿";

    const textSpan = document.createElement("span");
    textSpan.textContent = text;

    listItem.appendChild(iconSpan);
    listItem.appendChild(textSpan);
    return listItem;
}

/**
 * 创建通用“空状态卡片”。
 * @param {{title:string,description:string,hint?:string,icon?:string,className?:string}} options - 空状态参数
 * @returns {HTMLElement}
 */
function createEmptyStateCard(options) {
    const emptyCard = document.createElement("article");
    emptyCard.className = options.className || "app-empty-state-card";

    const iconElement = document.createElement("span");
    iconElement.className = "app-empty-illustration";
    iconElement.textContent = options.icon || "🍃";

    const titleElement = document.createElement("p");
    titleElement.className = "app-empty-title";
    titleElement.textContent = options.title;

    const descriptionElement = document.createElement("p");
    descriptionElement.className = "app-empty-desc";
    descriptionElement.textContent = options.description;

    emptyCard.appendChild(iconElement);
    emptyCard.appendChild(titleElement);
    emptyCard.appendChild(descriptionElement);

    if (options.hint) {
        const hintElement = document.createElement("p");
        hintElement.className = "app-empty-hint";
        hintElement.textContent = options.hint;
        emptyCard.appendChild(hintElement);
    }

    return emptyCard;
}

/**
 * 创建“加载中”状态卡片。
 * @returns {HTMLElement}
 */
function createLoadingStateCard() {
    const loadingCard = document.createElement("article");
    loadingCard.className = "app-loading-card";
    loadingCard.setAttribute("aria-hidden", "true");

    const iconPlaceholder = document.createElement("div");
    iconPlaceholder.className = "app-loading-illustration";

    const titlePlaceholder = document.createElement("div");
    titlePlaceholder.className = "skeleton-line skeleton-title";

    const lineOne = document.createElement("div");
    lineOne.className = "skeleton-line";

    const lineTwo = document.createElement("div");
    lineTwo.className = "skeleton-line";

    const pillPlaceholder = document.createElement("div");
    pillPlaceholder.className = "skeleton-pill";

    loadingCard.appendChild(iconPlaceholder);
    loadingCard.appendChild(titlePlaceholder);
    loadingCard.appendChild(lineOne);
    loadingCard.appendChild(lineTwo);
    loadingCard.appendChild(pillPlaceholder);
    return loadingCard;
}

/**
 * 在目标容器中渲染加载状态卡片。
 * @param {HTMLElement|null} container - 目标容器
 * @param {number} count - 卡片数量
 */
function renderLoadingStateCards(container, count = 2) {
    if (!container) {
        return;
    }

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < count; index += 1) {
        fragment.appendChild(createLoadingStateCard());
    }

    container.appendChild(fragment);
}

/**
 * 渲染“快过期提醒区”。
 * 展示内容：
 * 1) 3 天内到期食材数量；
 * 2) 今天到期食材数量；
 * 3) 当前推荐优先菜品（临期优先算法的第一名）。
 * @param {Array|null} recommendedRecipes - 已计算好的推荐菜谱（可选，传入可减少重复计算）
 * @param {boolean} allowFallbackRecommendation - 是否允许函数内部兜底计算推荐（默认 true）
 */
function renderQuickExpiryReminder(recommendedRecipes = null, allowFallbackRecommendation = true) {
    const soonElement = document.getElementById("quick-expiry-summary-soon");
    const todayElement = document.getElementById("quick-expiry-summary-today");
    const recipeElement = document.getElementById("quick-expiry-summary-recipe");
    const reminderCard = document.querySelector(".quick-expiry-reminder");

    // 若页面当前没有提醒区节点，则直接退出，避免报错。
    if (!soonElement || !todayElement || !recipeElement) {
        return;
    }

    // 统计“3 天内到期”数量：包含今天到期（0 天）。
    const soonCount = ingredients.filter((ingredientItem) => {
        const days = getDaysUntilExpiry(ingredientItem);
        return days !== null && days >= 0 && days <= 3;
    }).length;

    // 统计“今天到期”数量：只算 days === 0。
    const todayCount = ingredients.filter((ingredientItem) => getDaysUntilExpiry(ingredientItem) === 0).length;

    // 推荐优先菜名：优先复用外部已算好的推荐列表，避免重复计算。
    // 当 allowFallbackRecommendation=false 时，不做兜底计算，减少进入页和批量刷新时的额外开销。
    const recommendedList = Array.isArray(recommendedRecipes)
        ? recommendedRecipes
        : (allowFallbackRecommendation ? getRecommendedRecipes() : []);
    const topRecipeName = recommendedList.length > 0 ? translateNetworkPhraseToChinese(recommendedList[0].name) : "暂无可制作菜品";

    // 文案中加入轻图标占位，让提醒信息更生活化。
    soonElement.innerHTML = `<span class="expiry-kpi-icon" aria-hidden="true">📦</span>${soonCount} 个食材 3 天内过期`;
    todayElement.innerHTML = `<span class="expiry-kpi-icon" aria-hidden="true">🚨</span>${todayCount} 个食材今天到期`;
    recipeElement.textContent = `推荐优先做：${topRecipeName}`;

    // 应用状态色系统：今天到期 > 临期 > 正常。
    applyStateLevelClass(soonElement, soonCount > 0 ? "warning" : "normal");
    applyStateLevelClass(todayElement, todayCount > 0 ? "danger" : "normal");

    if (reminderCard) {
        reminderCard.dataset.riskLevel = todayCount > 0 ? "danger" : soonCount > 0 ? "warning" : "normal";
    }
}

/**
 * 渲染首屏“快过期提醒”卡片。
 * 目标：
 * 1) 让用户一进入页面就知道是否有风险食材；
 * 2) 用最少文字展示“已过期 + 临期”关键信息；
 * 3) 给出前几条明细，便于立刻处理。
 */
function renderFocusExpiringReminder() {
    // 获取首屏提醒文案节点和明细列表节点。
    const summaryElement = document.getElementById("focus-expiring-summary");
    const listElement = document.getElementById("focus-expiring-list");

    // 若首屏节点不存在（例如未来页面结构调整），直接安全退出。
    if (!summaryElement || !listElement) {
        return;
    }

    // 每次重绘前先清空旧列表，避免重复渲染。
    listElement.innerHTML = "";

    // 没有食材时，给用户明确下一步动作。
    if (!ingredients.length) {
        summaryElement.textContent = "冰箱还是空的，先添加几样食材吧";
        applyStateLevelClass(summaryElement, "normal");
        listElement.appendChild(createFocusReminderListItem("点击“+ 添加食材”，系统就会开始帮你管理库存和临期提醒。", "normal"));
        return;
    }

    // 统计已过期食材列表。
    const expiredItems = ingredients
        .filter((ingredientItem) => getExpiryStatus(ingredientItem) === "expired")
        .sort((itemA, itemB) => (getDaysUntilExpiry(itemA) ?? 9999) - (getDaysUntilExpiry(itemB) ?? 9999));

    // 统计临期食材列表（3 天内）。
    const expiringSoonItems = ingredients
        .filter((ingredientItem) => getExpiryStatus(ingredientItem) === "expiring-soon")
        .sort((itemA, itemB) => (getDaysUntilExpiry(itemA) ?? 9999) - (getDaysUntilExpiry(itemB) ?? 9999));

    // 没有风险食材时，展示积极状态。
    if (!expiredItems.length && !expiringSoonItems.length) {
        summaryElement.textContent = "暂无临期风险，库存状态良好";
        applyStateLevelClass(summaryElement, "normal");
        listElement.appendChild(createFocusReminderListItem("可优先按“今日推荐食谱”安排做菜。", "normal"));
        return;
    }

    // 输出总览文案，让用户先看到整体风险等级。
    summaryElement.textContent = `尽快处理 ${expiredItems.length} 项，临期 ${expiringSoonItems.length} 项`;
    applyStateLevelClass(summaryElement, expiredItems.length > 0 ? "danger" : "warning");

    // 合并风险食材并截取前 5 条，避免首屏列表过长。
    const riskItems = [...expiredItems, ...expiringSoonItems];
    const visibleItems = riskItems.slice(0, 5);

    visibleItems.forEach((ingredientItem) => {
        const days = getDaysUntilExpiry(ingredientItem);
        let itemText = "";
        let itemLevel = "normal";

        // 根据天数输出更易理解的中文提示。
        if (days === null) {
            itemText = `${ingredientItem.name}：到期日无效，请检查`;
            itemLevel = "warning";
        } else if (days < 0) {
            itemText = `${ingredientItem.name}：已过期 ${Math.abs(days)} 天`;
            itemLevel = "danger";
        } else if (days === 0) {
            itemText = `${ingredientItem.name}：今天到期`;
            itemLevel = "danger";
        } else {
            itemText = `${ingredientItem.name}：${days} 天内到期`;
            itemLevel = "warning";
        }

        listElement.appendChild(createFocusReminderListItem(itemText, itemLevel));
    });

    // 若风险项超过 5 条，追加“还有 N 项”的提示，控制首屏信息密度。
    if (riskItems.length > visibleItems.length) {
        listElement.appendChild(createFocusReminderListItem(`还有 ${riskItems.length - visibleItems.length} 项风险食材，请展开库存详情查看。`, "warning"));
    }
}

/**
 * 渲染首屏“当前库存摘要”卡片。
 * 摘要口径：
 * 1) 食材种类：按名称去重后的数量；
 * 2) 库存条目：库存数组总条数；
 * 3) 临期数量：3 天内到期条目数；
 * 4) 已过期：过期条目数。
 */
function renderFocusInventorySummary() {
    // 获取摘要卡的四个指标节点。
    const totalKindsElement = document.getElementById("focus-total-kinds");
    const totalEntriesElement = document.getElementById("focus-total-entries");
    const expiringCountElement = document.getElementById("focus-expiring-count");
    const expiredCountElement = document.getElementById("focus-expired-count");

    // 任一节点缺失时直接退出，避免空指针报错。
    if (!totalKindsElement || !totalEntriesElement || !expiringCountElement || !expiredCountElement) {
        return;
    }

    // 统计种类数（按名称去重）。
    const kindsCount = new Set(ingredients.map((ingredientItem) => ingredientItem.name)).size;

    // 统计库存条目总数。
    const entriesCount = ingredients.length;

    // 统计临期和过期条目数。
    const expiringSoonCount = ingredients.filter((ingredientItem) => getExpiryStatus(ingredientItem) === "expiring-soon").length;
    const expiredCount = ingredients.filter((ingredientItem) => getExpiryStatus(ingredientItem) === "expired").length;

    // 把统计结果写入页面。
    totalKindsElement.textContent = String(kindsCount);
    totalEntriesElement.textContent = String(entriesCount);
    expiringCountElement.textContent = String(expiringSoonCount);
    expiredCountElement.textContent = String(expiredCount);

    // 指标状态上色：绿色=正常，橙色=临期，红色=今天优先处理/尽快处理。
    const kindsMetricCard = totalKindsElement.closest(".focus-metric-item");
    const entriesMetricCard = totalEntriesElement.closest(".focus-metric-item");
    const expiringMetricCard = expiringCountElement.closest(".focus-metric-item");
    const expiredMetricCard = expiredCountElement.closest(".focus-metric-item");

    applyStateLevelClass(kindsMetricCard, "normal");
    applyStateLevelClass(entriesMetricCard, "normal");
    applyStateLevelClass(expiringMetricCard, expiringSoonCount > 0 ? "warning" : "normal");
    applyStateLevelClass(expiredMetricCard, expiredCount > 0 ? "danger" : "normal");
}

/**
 * 统一刷新首屏重点信息。
 * 说明：每次库存数据变化后都调用，保证首屏摘要与真实库存一致。
 */
function renderFocusDashboard() {
    // 更新快过期提醒卡片。
    renderFocusExpiringReminder();
    // 更新库存摘要卡片。
    renderFocusInventorySummary();
}

/**
 * 确保食材列表容器内存在“卡片列表”节点。
 * 说明：
 * 1) 首页库存区已从表格改为卡片式列表；
 * 2) 若旧结构残留（例如历史缓存的 table 结构），这里会自动重建为新结构；
 * 3) 这样可以保证页面在不同版本切换后仍可正常渲染。
 * @returns {HTMLDivElement|null}
 */
function ensureIngredientsCardList() {
    const ingredientsListContainer = document.getElementById("ingredients-list");
    if (!ingredientsListContainer) {
        return null;
    }

    // 查找当前容器中的卡片列表节点。
    let cardList = ingredientsListContainer.querySelector(".ingredients-card-list");
    if (!cardList) {
        // 若不存在，则清空旧节点（例如历史 table）并重建标准卡片列表结构。
        ingredientsListContainer.innerHTML = "";
        cardList = document.createElement("div");
        cardList.className = "ingredients-card-list";
        ingredientsListContainer.appendChild(cardList);
    }

    return cardList;
}

/**
 * 手动调整食材数量（+/-）。
 * @param {number} ingredientId - 食材 id
 * @param {number} delta - 增减值
 */
function handleAdjustIngredientQuantity(ingredientId, delta) {
    const targetIndex = ingredients.findIndex((item) => item.id === ingredientId);
    if (targetIndex === -1) {
        return;
    }

    const newQuantity = Number(ingredients[targetIndex].quantity) + Number(delta);
    if (newQuantity <= 0) {
        // 数量减到 0 时按“删除”处理，并记录可撤销信息。
        lastDeletedIngredientRecord = {
            ingredient: deepClone(ingredients[targetIndex]),
            index: targetIndex,
            deletedAt: new Date().toISOString()
        };
        ingredients.splice(targetIndex, 1);
    } else {
        ingredients[targetIndex].quantity = newQuantity;
    }

    saveIngredientsToLocalStorage();
    renderIngredients();
    refreshRecommendations();
    renderUndoDeleteButtonState();
}

/**
 * 创建单张库存食材卡片（含 + / - / 编辑 / 删除）。
 * @param {{id:number,name:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},expiryDate:string}} ingredient - 食材对象
 * @returns {HTMLElement}
 */
function createIngredientCard(ingredient) {
    // 创建最外层卡片节点。
    const card = document.createElement("article");
    card.className = "ingredient-item-card";

    // 先计算该食材状态元信息，用于卡片底色和状态标签。
    const statusMeta = getInventoryStatusMeta(ingredient);
    if (statusMeta.rowClass) {
        card.classList.add(statusMeta.rowClass);
    }

    // 卡片头部：食材名称 + 状态标签。
    const cardTop = document.createElement("div");
    cardTop.className = "ingredient-card-top";

    const nameElement = document.createElement("h3");
    nameElement.className = "ingredient-name";
    nameElement.textContent = ingredient.name;

    const statusBadge = document.createElement("span");
    statusBadge.className = `ingredient-status-badge ${statusMeta.badgeClass}`;
    statusBadge.textContent = statusMeta.statusText;

    cardTop.appendChild(nameElement);
    cardTop.appendChild(statusBadge);

    // 卡片中部：数量、购买天数、存储位置、建议到期日。
    const metaGrid = document.createElement("div");
    metaGrid.className = "ingredient-meta-grid";

    const quantityBlock = document.createElement("div");
    quantityBlock.className = "ingredient-meta-item";
    quantityBlock.innerHTML = `
        <p class="ingredient-meta-label">数量</p>
        <p class="ingredient-meta-value">${formatQuantity(ingredient.quantity)} ${ingredient.unit}</p>
    `;

    const daysOldBlock = document.createElement("div");
    daysOldBlock.className = "ingredient-meta-item";
    const daysOld = getIngredientDaysOld(ingredient);
    daysOldBlock.innerHTML = `
        <p class="ingredient-meta-label">已存放</p>
        <p class="ingredient-meta-value">${daysOld} 天（购于 ${ingredient.purchaseDate || "-"})</p>
    `;

    const storageBlock = document.createElement("div");
    storageBlock.className = "ingredient-meta-item";
    storageBlock.innerHTML = `
        <p class="ingredient-meta-label">存储位置</p>
        <p class="ingredient-meta-value">${getStorageLocationLabel(ingredient.storageLocation)}</p>
    `;

    const expiryBlock = document.createElement("div");
    expiryBlock.className = "ingredient-meta-item";
    const suggestedExpiryDate = getIngredientSuggestedExpiryDate(ingredient);
    const daysUntilExpiry = getDaysUntilExpiry(ingredient);
    let expiryText = suggestedExpiryDate || "-";
    if (daysUntilExpiry < 0) {
        expiryText = `${suggestedExpiryDate}（已过期 ${Math.abs(daysUntilExpiry)} 天）`;
    } else if (daysUntilExpiry === 0) {
        expiryText = `${suggestedExpiryDate}（今天）`;
    } else if (daysUntilExpiry <= 3) {
        expiryText = `${suggestedExpiryDate}（${daysUntilExpiry} 天内）`;
    }
    expiryBlock.innerHTML = `
        <p class="ingredient-meta-label">建议到期日</p>
        <p class="ingredient-meta-value">${expiryText}</p>
    `;

    metaGrid.appendChild(quantityBlock);
    metaGrid.appendChild(daysOldBlock);
    metaGrid.appendChild(storageBlock);
    metaGrid.appendChild(expiryBlock);

    // 卡片底部操作区：保留原来的 +1 / -1 / 编辑 / 删除逻辑。
    const actionGroup = document.createElement("div");
    actionGroup.className = "ingredient-action-group";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.className = "mini-button secondary-button";
    minusButton.textContent = "-1";
    minusButton.addEventListener("click", () => {
        handleAdjustIngredientQuantity(ingredient.id, -1);
    });

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.className = "mini-button";
    plusButton.textContent = "+1";
    plusButton.addEventListener("click", () => {
        handleAdjustIngredientQuantity(ingredient.id, 1);
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "mini-button secondary-button";
    editButton.textContent = "编辑";
    editButton.addEventListener("click", () => {
        handleEditIngredient(ingredient.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "mini-button secondary-button";
    deleteButton.textContent = "删除";
    deleteButton.addEventListener("click", () => {
        handleDeleteIngredient(ingredient.id);
    });

    actionGroup.appendChild(minusButton);
    actionGroup.appendChild(plusButton);
    actionGroup.appendChild(editButton);
    actionGroup.appendChild(deleteButton);

    // 组装卡片结构。
    card.appendChild(cardTop);
    card.appendChild(metaGrid);
    card.appendChild(actionGroup);

    return card;
}

/**
 * 渲染库存食材卡片列表。
 */
function renderIngredients() {
    const cardList = ensureIngredientsCardList();
    if (!cardList) {
        return;
    }

    // 每次渲染前先清空旧内容，避免重复追加。
    cardList.innerHTML = "";

    if (ingredients.length === 0) {
        // 空状态：给出友好引导文案，避免“空白”带来的不确定感。
        const emptyCard = createEmptyStateCard({
            title: "冰箱还是空的",
            description: "先添加几样食材吧，系统会自动帮你整理库存状态。",
            hint: "可先使用“快速添加”记录今天买到的食材。",
            icon: "🧊",
            className: "ingredient-empty-card app-empty-state-card"
        });
        cardList.appendChild(emptyCard);

        // 同步刷新“临期提醒区”，避免库存清空后仍显示旧摘要。
        // 这里先做轻量更新，不在该函数内触发推荐重算（推荐将在 refreshRecommendations 中统一刷新）。
        renderQuickExpiryReminder(null, false);
        // 库存为空时也刷新首屏摘要，避免显示旧数据。
        renderFocusDashboard();
        return;
    }

    // 有数据时按“过期 -> 临期 -> 新鲜”排序，再渲染卡片。
    const statusRankMap = { expired: 0, "expiring-soon": 1, fresh: 2 };
    const sortedIngredientList = [...ingredients].sort((ingredientA, ingredientB) => {
        const statusA = getExpiryStatus(ingredientA);
        const statusB = getExpiryStatus(ingredientB);
        const rankDiff = (statusRankMap[statusA] ?? 99) - (statusRankMap[statusB] ?? 99);
        if (rankDiff !== 0) {
            return rankDiff;
        }

        // 同状态时，按“离建议过期更近”优先展示。
        const daysA = getDaysUntilExpiry(ingredientA) ?? 9999;
        const daysB = getDaysUntilExpiry(ingredientB) ?? 9999;
        if (daysA !== daysB) {
            return daysA - daysB;
        }

        return String(ingredientA.name || "").localeCompare(String(ingredientB.name || ""), "zh-Hans-CN");
    });

    sortedIngredientList.forEach((ingredient) => {
        cardList.appendChild(createIngredientCard(ingredient));
    });

    // 每次库存渲染后都同步更新“临期提醒区”和首屏摘要。
    // 这里先做轻量更新，不在该函数内触发推荐重算（推荐将在 refreshRecommendations 中统一刷新）。
    renderQuickExpiryReminder(null, false);
    renderFocusDashboard();
}

// ==============================
// 六、几人餐与忌口设置
// ==============================

/**
 * 渲染几人餐下拉框。
 */
function renderHouseholdSizeControl() {
    const householdSizeSelect = document.getElementById("household-size-select");
    if (!householdSizeSelect) {
        return;
    }

    householdSizeSelect.value = String(getHouseholdSizeMultiplier());
}

/**
 * 渲染忌口标签区。
 */
function renderTabooList() {
    const tabooListContainer = document.getElementById("taboo-list");
    if (!tabooListContainer) {
        return;
    }

    tabooListContainer.innerHTML = "";

    if (!appSettings.tabooIngredients.length) {
        const emptyText = document.createElement("span");
        emptyText.className = "taboo-empty";
        emptyText.textContent = "当前未设置忌口。";
        tabooListContainer.appendChild(emptyText);
        return;
    }

    appSettings.tabooIngredients.forEach((tabooName) => {
        const chip = document.createElement("span");
        chip.className = "taboo-chip";

        const label = document.createElement("span");
        label.textContent = tabooName;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "×";
        removeButton.addEventListener("click", () => {
            handleRemoveTabooIngredient(tabooName);
        });

        chip.appendChild(label);
        chip.appendChild(removeButton);
        tabooListContainer.appendChild(chip);
    });
}

/**
 * 添加忌口。
 */
function handleAddTabooIngredient() {
    const tabooInput = document.getElementById("taboo-input");
    if (!tabooInput) {
        return;
    }

    const tabooName = String(tabooInput.value).trim();
    if (!tabooName) {
        return;
    }

    if (appSettings.tabooIngredients.includes(tabooName)) {
        alert("该忌口已存在。");
        return;
    }

    appSettings.tabooIngredients.push(tabooName);
    tabooInput.value = "";

    saveSettingsToLocalStorage();
    renderTabooList();
    refreshRecommendations();
}

/**
 * 删除忌口。
 * @param {string} tabooName - 忌口名称
 */
function handleRemoveTabooIngredient(tabooName) {
    appSettings.tabooIngredients = appSettings.tabooIngredients.filter((item) => item !== tabooName);

    saveSettingsToLocalStorage();
    renderTabooList();
    refreshRecommendations();
}

/**
 * 几人餐发生变化时刷新界面。
 */
function handleHouseholdSizeChange() {
    const householdSizeSelect = document.getElementById("household-size-select");
    if (!householdSizeSelect) {
        return;
    }

    const newSize = Number(householdSizeSelect.value);
    if (!Number.isFinite(newSize) || newSize < 1 || newSize > 20) {
        return;
    }

    appSettings.householdSize = newSize;
    saveSettingsToLocalStorage();

    refreshRecommendations();
}

/**
 * 设置当前入库模式（quick/manual）并刷新模式面板显示。
 * @param {"quick"|"manual"} modeName - 目标模式
 */
function setStockInMode(modeName) {
    // 非法模式值直接忽略。
    if (modeName !== "quick" && modeName !== "manual") {
        return;
    }

    currentStockInMode = modeName;
    renderStockInModePanels();
}

/**
 * 渲染入库模式面板与按钮激活态。
 */
function renderStockInModePanels() {
    const quickModeButton = document.getElementById("stock-in-mode-quick-btn");
    const manualModeButton = document.getElementById("stock-in-mode-manual-btn");
    const quickPanel = document.getElementById("stock-in-quick-panel");
    const manualPanel = document.getElementById("stock-in-manual-panel");

    // 节点任一缺失时不继续，避免空对象异常。
    if (!quickModeButton || !manualModeButton || !quickPanel || !manualPanel) {
        return;
    }

    // 根据当前模式切换按钮高亮态。
    quickModeButton.classList.toggle("is-active", currentStockInMode === "quick");
    manualModeButton.classList.toggle("is-active", currentStockInMode === "manual");

    // 根据模式显示/隐藏对应面板。
    quickPanel.classList.toggle("is-hidden", currentStockInMode !== "quick");
    manualPanel.classList.toggle("is-hidden", currentStockInMode !== "manual");
}

/**
 * 确保快速入库单位下拉包含某单位选项。
 * @param {string} unitText - 单位文本
 */
function ensureQuickUnitOption(unitText) {
    const quickUnitSelect = document.getElementById("quick-unit-select");
    if (!quickUnitSelect) {
        return;
    }

    const cleanUnitText = String(unitText).trim();
    if (!cleanUnitText) {
        return;
    }

    // 若当前下拉不存在该单位，则动态插入新选项。
    const exists = Array.from(quickUnitSelect.options).some((optionItem) => optionItem.value === cleanUnitText);
    if (!exists) {
        const option = document.createElement("option");
        option.value = cleanUnitText;
        option.textContent = cleanUnitText;
        quickUnitSelect.appendChild(option);
    }
}

/**
 * 根据快速添加里“存储类型”刷新分区下拉。
 * @param {string} preferredZone - 优先选中的分区值
 */
function renderQuickStorageZoneOptions(preferredZone = "") {
    const quickStorageTypeSelect = document.getElementById("quick-storage-type");
    const quickStorageZoneSelect = document.getElementById("quick-storage-zone");
    if (!quickStorageTypeSelect || !quickStorageZoneSelect) {
        return;
    }

    const storageType = String(quickStorageTypeSelect.value || "fridge");
    const zoneOptions = getStorageZoneOptionsByType(storageType);

    quickStorageZoneSelect.innerHTML = "";
    if (!zoneOptions.length) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "无需分区";
        quickStorageZoneSelect.appendChild(option);
        quickStorageZoneSelect.value = "";
        quickStorageZoneSelect.disabled = true;
        return;
    }

    zoneOptions.forEach((zoneOption) => {
        const option = document.createElement("option");
        option.value = zoneOption.value;
        option.textContent = zoneOption.label;
        quickStorageZoneSelect.appendChild(option);
    });

    quickStorageZoneSelect.disabled = false;

    if (preferredZone && zoneOptions.some((zoneOption) => zoneOption.value === preferredZone)) {
        quickStorageZoneSelect.value = preferredZone;
        return;
    }

    quickStorageZoneSelect.value = zoneOptions[0].value;
}

/**
 * 快速添加区：根据输入食材智能推荐存储位置。
 * @param {string} ingredientName - 食材名
 */
function applyQuickStorageRecommendationByIngredientName(ingredientName) {
    const quickStorageTypeSelect = document.getElementById("quick-storage-type");
    const quickStorageZoneSelect = document.getElementById("quick-storage-zone");
    if (!quickStorageTypeSelect || !quickStorageZoneSelect) {
        return;
    }

    const recommendedLocation = getSmartStorageLocationByIngredientName(ingredientName);
    quickStorageTypeSelect.value = recommendedLocation.type;
    renderQuickStorageZoneOptions(recommendedLocation.zone || "");
}

/**
 * 设置快速入库输入框的食材名，并同步推荐单位。
 * @param {string} ingredientName - 食材名
 */
function setQuickIngredientValue(ingredientName) {
    const quickInput = document.getElementById("quick-ingredient-input");
    const quickUnitSelect = document.getElementById("quick-unit-select");
    if (!quickInput || !quickUnitSelect) {
        return;
    }

    const cleanName = String(ingredientName).trim();
    if (!cleanName) {
        return;
    }

    // 回填名称输入框。
    quickInput.value = cleanName;

    // 若能解析到标准名，则使用标准名推荐单位。
    const matchResult = resolveIngredientNameFromCatalog(cleanName);
    const canonicalName = matchResult.canonicalName || cleanName;
    const recommendedUnit = getRecommendedUnitByIngredientName(canonicalName);

    ensureQuickUnitOption(recommendedUnit);
    quickUnitSelect.value = recommendedUnit;

    // 同时带出推荐存储位置，减少用户手动选择成本。
    applyQuickStorageRecommendationByIngredientName(canonicalName);

    // 名称和单位确定后，同步刷新保存建议。
    refreshQuickAutoExpiryDate();
}

/**
 * 根据快速添加当前输入，刷新“保存建议”文本。
 */
function refreshQuickAutoExpiryDate() {
    const quickInput = document.getElementById("quick-ingredient-input");
    const quickPurchaseDateInput = document.getElementById("quick-purchase-date");
    const quickStorageTypeSelect = document.getElementById("quick-storage-type");
    const quickStorageZoneSelect = document.getElementById("quick-storage-zone");
    const quickStorageHintInput = document.getElementById("quick-storage-hint");
    if (!quickInput || !quickPurchaseDateInput || !quickStorageTypeSelect || !quickStorageZoneSelect || !quickStorageHintInput) {
        return;
    }

    const typedName = String(quickInput.value).trim() || "食材";
    const storageType = String(quickStorageTypeSelect.value || "fridge");
    const storageZone = String(quickStorageZoneSelect.value || "");
    const normalizedLocation = normalizeStorageLocation({ type: storageType, zone: storageZone }, typedName);
    const storageDays = getStorageDays(typedName, normalizedLocation);

    let purchaseDate = String(quickPurchaseDateInput.value || "").trim();
    if (!parseLocalDate(purchaseDate)) {
        purchaseDate = formatDateToISO(getTodayStart());
        quickPurchaseDateInput.value = purchaseDate;
    }

    const purchaseDateObject = parseLocalDate(purchaseDate) || getTodayStart();
    const estimatedExpiryDateObject = new Date(purchaseDateObject.getTime());
    estimatedExpiryDateObject.setDate(estimatedExpiryDateObject.getDate() + Number(storageDays.expiredDays));
    const estimatedExpiryDate = formatDateToISO(estimatedExpiryDateObject);

    quickStorageHintInput.value = `预警 ${storageDays.warningDays} 天 / 过期 ${storageDays.expiredDays} 天，预计 ${estimatedExpiryDate}`;
}

/**
 * 渲染“一键快速添加”预设按钮。
 * 说明：点击后直接按智能位置和今天日期入库，提升记录效率。
 */
function renderQuickOneTapIngredients() {
    const oneTapContainer = document.getElementById("quick-one-tap-ingredients");
    if (!oneTapContainer) {
        return;
    }

    oneTapContainer.innerHTML = "";

    QUICK_ONE_TAP_INGREDIENT_PRESETS.forEach((presetItem) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "quick-common-chip";
        chip.textContent = presetItem.name;
        chip.addEventListener("click", () => {
            handleQuickOneTapStockIn(presetItem.name, presetItem.unit);
        });
        oneTapContainer.appendChild(chip);
    });
}

/**
 * 渲染快速入库联想建议列表。
 * @param {string} keyword - 用户输入关键词
 */
function renderQuickIngredientSuggestions(keyword) {
    const suggestionContainer = document.getElementById("quick-ingredient-suggestions");
    if (!suggestionContainer) {
        return;
    }

    suggestionContainer.innerHTML = "";

    const suggestions = getIngredientSuggestions(keyword, 8);
    suggestions.forEach((suggestionName) => {
        const suggestionItem = document.createElement("button");
        suggestionItem.type = "button";
        suggestionItem.className = "quick-suggestion-item";
        suggestionItem.textContent = suggestionName;
        suggestionItem.addEventListener("click", () => {
            setQuickIngredientValue(suggestionName);
            renderQuickIngredientSuggestions("");
        });
        suggestionContainer.appendChild(suggestionItem);
    });
}

/**
 * 渲染常用食材快捷按钮。
 */
function renderQuickCommonIngredients() {
    const quickCommonContainer = document.getElementById("quick-common-ingredients");
    if (!quickCommonContainer) {
        return;
    }

    quickCommonContainer.innerHTML = "";

    // 取食材库前 12 项作为“常用快捷项”。
    ingredientCatalog.slice(0, 12).forEach((catalogItem) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "quick-common-chip";
        chip.textContent = catalogItem.name;
        chip.addEventListener("click", () => {
            setQuickIngredientValue(catalogItem.name);
        });
        quickCommonContainer.appendChild(chip);
    });
}

/**
 * 初始化快速入库默认值（数量、购买日期、存储位置与建议列表）。
 */
function initializeQuickStockInDefaults() {
    const quickQuantityInput = document.getElementById("quick-quantity-input");
    const quickUnitSelect = document.getElementById("quick-unit-select");
    const quickPurchaseDateInput = document.getElementById("quick-purchase-date");
    const quickStorageTypeSelect = document.getElementById("quick-storage-type");

    if (quickQuantityInput) {
        quickQuantityInput.value = "1";
    }

    if (quickPurchaseDateInput) {
        quickPurchaseDateInput.value = formatDateToISO(getTodayStart());
    }

    if (quickUnitSelect) {
        ensureQuickUnitOption("个");
        quickUnitSelect.value = "个";
    }

    if (quickStorageTypeSelect) {
        quickStorageTypeSelect.value = "fridge";
        renderQuickStorageZoneOptions("middle");
    }

    renderQuickOneTapIngredients();
    renderQuickIngredientSuggestions("");
    refreshQuickAutoExpiryDate();
}

/**
 * 处理快速入库输入框变化，实时刷新联想建议并尝试自动带单位。
 */
function handleQuickIngredientInputChange() {
    const quickInput = document.getElementById("quick-ingredient-input");
    if (!quickInput) {
        return;
    }

    const keyword = String(quickInput.value).trim();
    renderQuickIngredientSuggestions(keyword);

    // 尝试从标准名/别名中解析并自动带出推荐单位。
    const matchResult = resolveIngredientNameFromCatalog(keyword);
    if (matchResult.canonicalName) {
        const recommendedUnit = getRecommendedUnitByIngredientName(matchResult.canonicalName);
        const quickUnitSelect = document.getElementById("quick-unit-select");
        if (quickUnitSelect) {
            ensureQuickUnitOption(recommendedUnit);
            quickUnitSelect.value = recommendedUnit;
        }

        // 命中标准食材时同步推荐存储位置，减少用户手动选择成本。
        applyQuickStorageRecommendationByIngredientName(matchResult.canonicalName);
    }

    // 每次输入变化都刷新“保存建议”，用户无需手动推算日期。
    refreshQuickAutoExpiryDate();
}

// ==============================
// 七、推荐逻辑与食谱卡片
// ==============================

/**
 * 规范化食材名用于库存匹配（支持简单同义词映射）。
 * @param {string} ingredientName - 原始食材名
 * @returns {string}
 */
function normalizeIngredientNameForInventoryMatch(ingredientName) {
    const cleanName = String(ingredientName ?? "").trim();
    if (!cleanName) {
        return "";
    }

    const catalogMatchResult = resolveIngredientNameFromCatalog(cleanName);
    const canonicalName = catalogMatchResult.canonicalName || cleanName;
    return normalizeIngredientNameForStorageRule(canonicalName);
}

/**
 * 按名称查找库存中的第一个食材。
 * 约定：支持标准名/别名的简单归一化匹配，仍只返回第一个命中条目。
 * @param {string} ingredientName - 食材名
 * @returns {{id:number,name:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},expiryDate:string}|undefined}
 */
function findInventoryIngredientByName(ingredientName) {
    const targetName = normalizeIngredientNameForInventoryMatch(ingredientName);
    return ingredients.find((inventoryItem) => normalizeIngredientNameForInventoryMatch(inventoryItem.name) === targetName);
}

/**
 * 构建“推荐计算专用”的库存索引上下文。
 * 说明：
 * 1) 把原本“每道菜都重复扫描库存”的逻辑改为“一次建索引，多次复用”；
 * 2) 同时保留旧语义：同名食材仍按库存数组里“第一个命中项”作为主判定对象。
 * @returns {{firstItemByName:Map<string,object>,statusByName:Map<string,string>,availableIngredientNameSet:Set<string>}}
 */
function buildInventoryContextForRecommendation() {
    // firstItemByName：模拟 findInventoryIngredientByName 的“第一个命中”行为。
    const firstItemByName = new Map();
    // statusByName：缓存每个标准食材名对应的状态，避免反复计算 getExpiryStatus。
    const statusByName = new Map();
    // availableIngredientNameSet：只记录“新鲜/临期”可参与推荐的食材名。
    const availableIngredientNameSet = new Set();

    ingredients.forEach((inventoryItem) => {
        const normalizedName = normalizeIngredientNameForInventoryMatch(inventoryItem?.name);
        if (!normalizedName) {
            return;
        }

        // 与旧逻辑一致：第一个命中的条目作为主条目。
        if (!firstItemByName.has(normalizedName)) {
            firstItemByName.set(normalizedName, inventoryItem);
        }

        // available 集合按“任一条目为新鲜/临期即算可用”构建，保持旧规则一致。
        const freshnessState = getExpiryStatus(inventoryItem);
        if (freshnessState === "fresh" || freshnessState === "expiring-soon") {
            availableIngredientNameSet.add(normalizedName);
        }
    });

    // 状态缓存基于“第一个命中条目”，和旧的 findInventory 语义完全一致。
    firstItemByName.forEach((inventoryItem, normalizedName) => {
        statusByName.set(normalizedName, getExpiryStatus(inventoryItem));
    });

    return {
        firstItemByName,
        statusByName,
        availableIngredientNameSet
    };
}

/**
 * 基于“库存索引上下文”判断菜谱是否包含过期食材（性能版）。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱对象
 * @param {{statusByName:Map<string,string>}} inventoryContext - 库存上下文
 * @returns {boolean}
 */
function hasExpiredIngredientInRecipeByContext(recipe, inventoryContext) {
    return recipe.ingredients.some((ingredientItem) => {
        const normalizedNeedName = normalizeIngredientNameForInventoryMatch(ingredientItem?.name);
        if (!normalizedNeedName) {
            return false;
        }
        return inventoryContext.statusByName.get(normalizedNeedName) === "expired";
    });
}

/**
 * 基于“库存索引上下文”统计菜谱命中的临期食材数量（性能版）。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱对象
 * @param {{statusByName:Map<string,string>}} inventoryContext - 库存上下文
 * @param {Array<string>|null} normalizedIngredientNameList - 已预处理的标准食材名列表（可选）
 * @returns {number}
 */
function countExpiringSoonIngredientsByContext(recipe, inventoryContext, normalizedIngredientNameList = null) {
    let count = 0;

    const safeNormalizedList = Array.isArray(normalizedIngredientNameList)
        ? normalizedIngredientNameList
        : (Array.isArray(recipe?.ingredients)
            ? recipe.ingredients.map((ingredientItem) => normalizeIngredientNameForInventoryMatch(ingredientItem?.name)).filter(Boolean)
            : []);

    safeNormalizedList.forEach((normalizedNeedName) => {
        if (inventoryContext.statusByName.get(normalizedNeedName) === "expiring-soon") {
            count += 1;
        }
    });

    return count;
}

/**
 * 基于“库存索引上下文”判断菜谱是否可推荐（性能版）。
 * 规则保持与 canRecommendRecipe 一致：不含忌口、不含过期、食材名都能命中可用库存。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱对象
 * @param {{availableIngredientNameSet:Set<string>,statusByName:Map<string,string>}} inventoryContext - 库存上下文
 * @param {Array<string>|null} normalizedIngredientNameList - 已预处理的标准食材名列表（可选）
 * @returns {boolean}
 */
function canRecommendRecipeByContext(recipe, inventoryContext, normalizedIngredientNameList = null) {
    if (!recipe || !Array.isArray(recipe.ingredients) || !recipe.ingredients.length) {
        return false;
    }

    // 优先做忌口判定；若用户没有忌口，getTabooIngredientsInRecipe 已做快速返回。
    if (hasTabooIngredientInRecipe(recipe)) {
        return false;
    }

    // 若包含过期食材，直接排除。
    if (hasExpiredIngredientInRecipeByContext(recipe, inventoryContext)) {
        return false;
    }

    const safeNormalizedList = Array.isArray(normalizedIngredientNameList)
        ? normalizedIngredientNameList
        : recipe.ingredients.map((neededIngredient) => normalizeIngredientNameForInventoryMatch(neededIngredient?.name)).filter(Boolean);

    if (safeNormalizedList.length !== recipe.ingredients.length) {
        return false;
    }

    // 每个所需食材都需要命中“新鲜/临期”库存集合。
    return safeNormalizedList.every((normalizedNeedName) => inventoryContext.availableIngredientNameSet.has(normalizedNeedName));
}

/**
 * 获取“当前有效菜谱列表”。
 * 规则：
 * 1) 仅使用本地菜谱库（八大菜系 + 家常菜 + 用户手动新增）；
 * 2) 不再合并旧的联网/联动来源，彻底切换到内置菜谱池；
 * 3) 保留同名去重，避免用户重复新增导致重复展示。
 * @returns {Array<object>}
 */
function getEffectiveRecipes() {
    // 按名称去重后返回，保证列表干净且稳定。
    const recipeMap = new Map();
    recipes.forEach((recipeItem) => {
        if (!recipeMap.has(recipeItem.name)) {
            recipeMap.set(recipeItem.name, recipeItem);
        }
    });

    // 返回去重后的本地菜谱数组。
    return Array.from(recipeMap.values());
}

/**
 * 根据“模板集合 + 当前库存”构建触发后的联动菜谱。
 * @param {Array<object>} templateSet - 模板数组（需包含 triggerIngredients）
 * @param {string} sourceLabel - 来源标签（用于调试和标识）
 * @returns {Array<object>}
 */
function buildTriggeredRecipesFromTemplateSet(templateSet, sourceLabel) {
    // 先构建库存食材名集合，提升包含判断性能。
    const inventoryNameSet = new Set(ingredients.map((ingredientItem) => ingredientItem.name));
    const result = [];

    templateSet.forEach((template, index) => {
        // 触发条件：模板要求食材全部命中库存。
        const shouldDisplay = Array.isArray(template.triggerIngredients)
            ? template.triggerIngredients.every((ingredientName) => inventoryNameSet.has(ingredientName))
            : false;

        if (!shouldDisplay) {
            return;
        }

        // 规范化模板为统一菜谱结构，并标记为联动来源。
        const normalizedRecipe = normalizeRecipe({
            id: -10000 - index,
            name: template.name,
            category: template.category,
            baseServings: template.baseServings,
            ingredients: template.ingredients,
            nutritionTip: template.nutritionTip,
            nutritionTags: template.nutritionTags
        });
        normalizedRecipe.isInventoryDriven = true;
        normalizedRecipe.inventorySource = sourceLabel;
        result.push(normalizedRecipe);
    });

    return result;
}

/**
 * 根据当前库存“自动兜底生成”联动菜谱。
 * 目标：保证用户新增任意食材后，至少能看到对应食材菜品。
 * @returns {Array<object>}
 */
function buildUniversalInventoryDrivenRecipes() {
    const result = [];

    ingredients.forEach((ingredientItem, index) => {
        const ingredientName = ingredientItem.name;
        const ingredientUnit = ingredientItem.unit || "个";

        // 若食材名为空，跳过。
        if (!ingredientName) {
            return;
        }

        // 根据食材特征决定兜底菜名风格。
        const isProteinLike = ["肉", "鸡", "猪", "牛", "羊", "鱼", "虾", "蟹"].some((keywordText) => ingredientName.includes(keywordText));
        const stirDishName = isProteinLike ? `香煎${ingredientName}` : `清炒${ingredientName}`;
        const soupDishName = `${ingredientName}简易汤`;

        // 数量规则：克/毫升类给定常见份量，个/根/棵类默认 1。
        let quantity = 1;
        if (ingredientUnit === "克") {
            quantity = 180;
        } else if (ingredientUnit === "毫升") {
            quantity = 120;
        }

        // 兜底菜 1：快手炒/煎。
        const stirRecipe = normalizeRecipe({
            id: -20000 - index * 2,
            name: stirDishName,
            category: "食材联动",
            baseServings: 1,
            ingredients: [{ name: ingredientName, quantity, unit: ingredientUnit }],
            nutritionTip: "该菜品由系统按库存自动生成，可作为基础做法参考。",
            nutritionTags: ["联动生成", "库存优先", "基础做法"]
        });
        stirRecipe.isInventoryDriven = true;
        stirRecipe.inventorySource = "兜底生成";
        result.push(stirRecipe);

        // 兜底菜 2：简易汤（同样只依赖当前单食材，确保“新增即有菜”）。
        const soupRecipe = normalizeRecipe({
            id: -20001 - index * 2,
            name: soupDishName,
            category: "食材联动",
            baseServings: 1,
            ingredients: [{ name: ingredientName, quantity, unit: ingredientUnit }],
            nutritionTip: "系统自动生成的简易汤菜方案，可按口味加入调味料。",
            nutritionTags: ["联动生成", "汤品", "基础做法"]
        });
        soupRecipe.isInventoryDriven = true;
        soupRecipe.inventorySource = "兜底生成";
        result.push(soupRecipe);
    });

    return result;
}

/**
 * 判断网络菜谱缓存记录是否仍在有效期内。
 * @param {{updatedAt?:string}} cacheRecord - 缓存记录
 * @returns {boolean}
 */
function isNetworkRecipeCacheFresh(cacheRecord) {
    if (!cacheRecord || !cacheRecord.updatedAt) {
        return false;
    }

    const updatedDate = new Date(cacheRecord.updatedAt);
    if (Number.isNaN(updatedDate.getTime())) {
        return false;
    }

    const diffMilliseconds = Date.now() - updatedDate.getTime();
    const diffDays = diffMilliseconds / (24 * 60 * 60 * 1000);
    return diffDays <= NETWORK_RECIPE_CACHE_MAX_AGE_DAYS;
}

/**
 * 获取当前库存对应的网络缓存菜谱。
 * @returns {Array<object>}
 */
function getCachedNetworkRecipesForCurrentInventory() {
    const result = [];
    const usedNameSet = new Set();

    ingredients.forEach((ingredientItem) => {
        const cacheRecord = networkRecipeCache[ingredientItem.name];
        if (!cacheRecord || !Array.isArray(cacheRecord.recipes)) {
            return;
        }

        cacheRecord.recipes.forEach((recipeItem) => {
            if (usedNameSet.has(recipeItem.name)) {
                return;
            }

            // 历史缓存中可能仍有英文字段，这里先做一次中文化再规范化。
            const localizedRawRecipe = getLocalizedRecipeForDisplay(recipeItem);
            const normalizedRecipe = normalizeRecipe(localizedRawRecipe);
            if (!normalizedRecipe.name || !normalizedRecipe.ingredients.length) {
                return;
            }

            normalizedRecipe.isInventoryDriven = true;
            normalizedRecipe.inventorySource = "网络同步";
            result.push(normalizedRecipe);
            usedNameSet.add(normalizedRecipe.name);
        });
    });

    return result;
}

/**
 * 判断文本是否包含中文字符。
 * @param {string} textValue - 待判断文本
 * @returns {boolean}
 */
function containsChineseText(textValue) {
    return /[\u4e00-\u9fff]/.test(String(textValue ?? ""));
}

/**
 * 将英文短语尽量转换成中文展示文本。
 * 说明：
 * 1) 该函数用于“显示层中文化”，不改动原始存储结构；
 * 2) 优先命中整句词典，再做关键词替换；
 * 3) 若仍是大量英文，则返回“中文译名待完善”，减少页面英文占比。
 * @param {string} rawText - 原始英文或混合文本
 * @returns {string}
 */
function translateNetworkPhraseToChinese(rawText) {
    const originalText = String(rawText ?? "").trim();
    if (!originalText) {
        return "";
    }

    // 纯中文内容直接返回；中英混合内容仍会继续翻译英文片段。
    const hasChinese = containsChineseText(originalText);
    const hasLatin = /[A-Za-z]/.test(originalText);
    if (hasChinese && !hasLatin) {
        return originalText;
    }

    const exactMap = {
        breakfast: "早餐",
        dessert: "甜品",
        seafood: "海鲜",
        vegetarian: "素食",
        goat: "羊肉",
        beef: "牛肉",
        chicken: "鸡肉",
        pork: "猪肉",
        lamb: "羊肉",
        pasta: "意面",
        side: "配菜",
        starter: "前菜",
        misc: "其他",
        unknown: "未知分类"
    };

    const normalizedLower = originalText.toLowerCase();
    if (exactMap[normalizedLower]) {
        return exactMap[normalizedLower];
    }

    // 关键词替换规则：从“长词组”到“短词”，保证替换更稳定。
    const replacementRules = [
        { pattern: /\bchicken\s*breast\b/gi, replacement: "鸡胸肉" },
        { pattern: /\bbell\s*pepper\b/gi, replacement: "青椒" },
        { pattern: /\bsweet\s*and\s*sour\b/gi, replacement: "糖醋" },
        { pattern: /\bstir[\s-]*fry\b/gi, replacement: "清炒" },
        { pattern: /\bdeep[\s-]*fried\b/gi, replacement: "油炸" },
        { pattern: /\bslow[\s-]*cooked\b/gi, replacement: "慢炖" },
        { pattern: /\bgrilled\b/gi, replacement: "烤制" },
        { pattern: /\broasted\b/gi, replacement: "烘烤" },
        { pattern: /\bbaked\b/gi, replacement: "烘焙" },
        { pattern: /\bstew\b/gi, replacement: "炖菜" },
        { pattern: /\bsoup\b/gi, replacement: "汤" },
        { pattern: /\bsalad\b/gi, replacement: "沙拉" },
        { pattern: /\bcurry\b/gi, replacement: "咖喱" },
        { pattern: /\bspicy\b/gi, replacement: "香辣" },
        { pattern: /\bchicken\b/gi, replacement: "鸡肉" },
        { pattern: /\bbeef\b/gi, replacement: "牛肉" },
        { pattern: /\bpork\b/gi, replacement: "猪肉" },
        { pattern: /\blamb\b/gi, replacement: "羊肉" },
        { pattern: /\bgoat\b/gi, replacement: "羊肉" },
        { pattern: /\bshrimp\b/gi, replacement: "虾仁" },
        { pattern: /\bprawn\b/gi, replacement: "虾仁" },
        { pattern: /\beggs?\b/gi, replacement: "鸡蛋" },
        { pattern: /\btomatoes?\b/gi, replacement: "番茄" },
        { pattern: /\bcucumber\b/gi, replacement: "黄瓜" },
        { pattern: /\bpotatoes?\b/gi, replacement: "土豆" },
        { pattern: /\bonions?\b/gi, replacement: "洋葱" },
        { pattern: /\bcarrots?\b/gi, replacement: "胡萝卜" },
        { pattern: /\blettuce\b/gi, replacement: "生菜" },
        { pattern: /\bpepper\b/gi, replacement: "青椒" },
        { pattern: /\bgarlic\b/gi, replacement: "大蒜" },
        { pattern: /\bginger\b/gi, replacement: "生姜" },
        { pattern: /\bmushrooms?\b/gi, replacement: "蘑菇" },
        { pattern: /\bspinach\b/gi, replacement: "菠菜" },
        { pattern: /\bcabbage\b/gi, replacement: "卷心菜" },
        { pattern: /\bbroccoli\b/gi, replacement: "西兰花" },
        { pattern: /\brice\b/gi, replacement: "大米" },
        { pattern: /\bnoodles?\b/gi, replacement: "面条" },
        { pattern: /\bpasta\b/gi, replacement: "意面" },
        { pattern: /\bmilk\b/gi, replacement: "牛奶" },
        { pattern: /\btofu\b/gi, replacement: "豆腐" },
        { pattern: /\bfish\b/gi, replacement: "鱼肉" },
        { pattern: /\bwith\b/gi, replacement: "配" },
        { pattern: /\band\b/gi, replacement: "与" }
    ];

    let translatedText = originalText;
    replacementRules.forEach((rule) => {
        translatedText = translatedText.replace(rule.pattern, rule.replacement);
    });

    // 清理多余空格和符号间距，让展示更自然。
    translatedText = translatedText
        .replace(/\s{2,}/g, " ")
        .replace(/\s*-\s*/g, "·")
        .replace(/\s*\/\s*/g, " / ")
        .trim();

    // 若翻译后仍残留较多英文片段，统一替换为中文占位，避免页面出现大段英文。
    const latinCharacterCount = (translatedText.match(/[A-Za-z]/g) || []).length;
    const latinRatio = translatedText.length > 0 ? latinCharacterCount / translatedText.length : 0;
    if (latinCharacterCount > 0 && latinRatio > 0.35) {
        translatedText = translatedText.replace(/[A-Za-z][A-Za-z0-9\s'&\-]*/g, "中文译名待完善");
        translatedText = translatedText.replace(/(中文译名待完善\s*){2,}/g, "中文译名待完善");
    }

    return translatedText;
}

/**
 * 将网络/英文食材名做中文映射。
 * @param {string} ingredientName - 食材名
 * @returns {string}
 */
function translateNetworkIngredientName(ingredientName) {
    return translateNetworkPhraseToChinese(ingredientName);
}

/**
 * 把菜谱对象转换为“展示层中文化副本”。
 * 说明：只用于界面显示，不会修改原始 recipe 对象。
 * @param {{name:string,category:string,nutritionTip:string,nutritionTags:Array<string>,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 原始菜谱
 * @returns {{name:string,category:string,nutritionTip:string,nutritionTags:Array<string>,ingredients:Array<{name:string,quantity:number,unit:string}>}}
 */
function getLocalizedRecipeForDisplay(recipe) {
    return {
        ...recipe,
        name: translateNetworkPhraseToChinese(recipe.name),
        category: translateNetworkPhraseToChinese(recipe.category),
        nutritionTip: containsChineseText(recipe.nutritionTip)
            ? recipe.nutritionTip
            : "该菜谱来自网络公开数据，建议按实际口味调整。",
        nutritionTags: Array.isArray(recipe.nutritionTags)
            ? recipe.nutritionTags.map((tag) => translateNetworkPhraseToChinese(tag))
            : [],
        ingredients: Array.isArray(recipe.ingredients)
            ? recipe.ingredients.map((ingredientItem) => ({
                  ...ingredientItem,
                  name: translateNetworkIngredientName(ingredientItem.name)
              }))
            : []
    };
}

/**
 * 把网络菜谱 measure 文本解析为数量 + 单位。
 * @param {string} measureText - 如 "1 cup"、"200g"
 * @returns {{quantity:number,unit:string}}
 */
function parseNetworkMeasure(measureText) {
    const text = String(measureText).trim();
    if (!text) {
        return { quantity: 1, unit: "份" };
    }

    // 单位标准化函数：把英文缩写映射到本地常用单位，提升库存匹配成功率。
    const normalizeUnit = (rawUnit) => {
        const unitText = String(rawUnit).trim().toLowerCase();
        if (!unitText) {
            return "份";
        }
        if (unitText === "g" || unitText === "gram" || unitText === "grams") {
            return "克";
        }
        if (unitText === "kg" || unitText === "kilogram" || unitText === "kilograms") {
            return "千克";
        }
        if (unitText === "ml") {
            return "毫升";
        }
        if (unitText === "l" || unitText === "liter" || unitText === "litre") {
            return "升";
        }
        if (unitText === "cup" || unitText === "cups") {
            return "杯";
        }
        if (unitText === "tbsp" || unitText === "tablespoon") {
            return "勺";
        }
        if (unitText === "tsp" || unitText === "teaspoon") {
            return "小勺";
        }
        if (unitText === "piece" || unitText === "pieces") {
            return "个";
        }
        return rawUnit || "份";
    };

    // 先尝试匹配整数或小数。
    const decimalMatch = text.match(/(\d+(\.\d+)?)/);
    if (decimalMatch) {
        const quantity = Number(decimalMatch[1]);
        const rawUnit = text.replace(decimalMatch[1], "").trim();
        const unit = normalizeUnit(rawUnit);
        return { quantity, unit };
    }

    // 再尝试匹配分数（如 1/2）。
    const fractionMatch = text.match(/(\d+)\s*\/\s*(\d+)/);
    if (fractionMatch) {
        const numerator = Number(fractionMatch[1]);
        const denominator = Number(fractionMatch[2]);
        const quantity = denominator > 0 ? numerator / denominator : 1;
        const rawUnit = text.replace(fractionMatch[0], "").trim();
        const unit = normalizeUnit(rawUnit);
        return { quantity, unit };
    }

    return { quantity: 1, unit: normalizeUnit(text) };
}

/**
 * 把 TheMealDB 明细数据转为本地菜谱结构。
 * @param {object} mealDetail - TheMealDB 明细对象
 * @returns {object|null}
 */
function normalizeNetworkMealDetail(mealDetail) {
    if (!mealDetail || !mealDetail.strMeal) {
        return null;
    }

    const ingredientList = [];

    // TheMealDB 使用 strIngredient1..20 / strMeasure1..20 结构，这里逐项解析。
    for (let index = 1; index <= 20; index += 1) {
        const rawIngredient = String(mealDetail[`strIngredient${index}`] ?? "").trim();
        const rawMeasure = String(mealDetail[`strMeasure${index}`] ?? "").trim();
        if (!rawIngredient) {
            continue;
        }

        const translatedName = translateNetworkIngredientName(rawIngredient);
        const parsedMeasure = parseNetworkMeasure(rawMeasure);
        ingredientList.push({
            name: translatedName,
            quantity: parsedMeasure.quantity,
            unit: parsedMeasure.unit
        });
    }

    if (!ingredientList.length) {
        return null;
    }

    const normalizedRecipe = normalizeRecipe({
        id: 0,
        name: `网络·${translateNetworkPhraseToChinese(mealDetail.strMeal)}`,
        category: mealDetail.strCategory ? `网络-${translateNetworkPhraseToChinese(mealDetail.strCategory)}` : "网络菜谱",
        baseServings: 1,
        ingredients: ingredientList,
        nutritionTip: "该菜谱来自网络公开数据，建议按实际口味调整。",
        nutritionTags: ["网络更新", translateNetworkPhraseToChinese(mealDetail.strArea || "国际菜")]
    });

    return normalizedRecipe;
}

/**
 * 根据中文食材名获取 TheMealDB 查询关键词。
 * @param {string} ingredientName - 中文食材名
 * @returns {string|null}
 */
function getNetworkQueryByIngredientName(ingredientName) {
    const cleanName = String(ingredientName).trim();
    const matchResult = resolveIngredientNameFromCatalog(cleanName);
    const canonicalName = matchResult.canonicalName || cleanName;
    return networkIngredientQueryMap[canonicalName] || null;
}

/**
 * 构建中文菜谱源请求地址。
 * @param {string} urlTemplate - URL 模板（含 {keyword} 占位符）
 * @param {string} ingredientName - 食材名称
 * @returns {string}
 */
function buildChineseSourceUrl(urlTemplate, ingredientName) {
    const encodedKeyword = encodeURIComponent(String(ingredientName).trim());
    return String(urlTemplate).replace("{keyword}", encodedKeyword);
}

/**
 * 带超时的 JSON 请求工具函数。
 * @param {string} requestUrl - 请求地址
 * @param {number} timeoutMs - 超时时间
 * @returns {Promise<any>}
 */
async function fetchJsonWithTimeout(requestUrl, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const response = await fetch(requestUrl, { signal: controller.signal });
        if (!response.ok) {
            return null;
        }
        return await response.json();
    } catch (error) {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

/**
 * 从未知 JSON 结构中提取“疑似菜谱对象数组”。
 * 说明：中文开放接口返回格式差异大，此函数用于做通用兜底解析。
 * @param {any} payload - 接口返回数据
 * @returns {Array<object>}
 */
function extractRecipeObjectArrayFromUnknownPayload(payload) {
    const queue = [payload];
    const candidateItems = [];
    let scanCount = 0;

    while (queue.length > 0 && scanCount < 260) {
        const currentNode = queue.shift();
        scanCount += 1;

        if (Array.isArray(currentNode)) {
            currentNode.forEach((item) => {
                if (item && typeof item === "object") {
                    queue.push(item);
                }
            });

            // 若数组项里出现 name/title/ingredients 等字段，判定为菜谱候选数组。
            const recipeLikeItems = currentNode.filter((item) => {
                if (!item || typeof item !== "object") {
                    return false;
                }

                const keys = Object.keys(item).map((keyText) => keyText.toLowerCase());
                return keys.some((keyText) => ["name", "title", "caipu", "menu", "ingredients", "material"].includes(keyText));
            });

            if (recipeLikeItems.length) {
                candidateItems.push(...recipeLikeItems);
            }
            continue;
        }

        if (currentNode && typeof currentNode === "object") {
            Object.values(currentNode).forEach((valueItem) => {
                if (valueItem && typeof valueItem === "object") {
                    queue.push(valueItem);
                }
            });
        }
    }

    return candidateItems;
}

/**
 * 解析“中文接口中的食材字段”为标准食材数组。
 * @param {any} rawIngredientField - 原始食材字段（字符串/数组/对象）
 * @param {string} fallbackIngredientName - 兜底食材名
 * @returns {Array<{name:string,quantity:number,unit:string}>}
 */
function parseChineseIngredientField(rawIngredientField, fallbackIngredientName) {
    // 字段为空时返回兜底食材。
    if (!rawIngredientField) {
        return [{
            name: fallbackIngredientName,
            quantity: 1,
            unit: getRecommendedUnitByIngredientName(fallbackIngredientName)
        }];
    }

    // 若是数组结构，尝试逐项解析。
    if (Array.isArray(rawIngredientField)) {
        const list = rawIngredientField
            .map((item) => {
                if (typeof item === "string") {
                    return { name: item.trim(), quantity: 1, unit: "份" };
                }

                if (item && typeof item === "object") {
                    const ingredientName = String(item.name ?? item.ingredient ?? item.material ?? "").trim();
                    const quantity = Number(item.quantity ?? item.count ?? 1);
                    const unit = String(item.unit ?? item.measure ?? "份").trim() || "份";
                    if (!ingredientName) {
                        return null;
                    }
                    return {
                        name: ingredientName,
                        quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
                        unit
                    };
                }

                return null;
            })
            .filter(Boolean);

        if (list.length) {
            return list;
        }
    }

    // 若是字符串，按常见分隔符拆分（逗号、顿号、分号、换行等）。
    if (typeof rawIngredientField === "string") {
        const chunks = rawIngredientField
            .split(/[\n,，、;；]/)
            .map((textItem) => textItem.trim())
            .filter(Boolean)
            .slice(0, 14);

        const parsedList = chunks
            .map((chunkText) => {
                // 提取“名称 + 数量 + 单位”，例如“鸡胸肉 200克”。
                const matched = chunkText.match(/^([\u4e00-\u9fa5A-Za-z]+)\s*(\d+(\.\d+)?)?\s*([^\d\s]+)?$/);
                if (!matched) {
                    return { name: chunkText, quantity: 1, unit: "份" };
                }

                const ingredientName = String(matched[1] ?? "").trim();
                const quantity = Number(matched[2]);
                const unit = String(matched[4] ?? "份").trim() || "份";
                return {
                    name: ingredientName || chunkText,
                    quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
                    unit
                };
            })
            .filter((item) => item.name);

        if (parsedList.length) {
            return parsedList;
        }
    }

    // 最终兜底。
    return [{
        name: fallbackIngredientName,
        quantity: 1,
        unit: getRecommendedUnitByIngredientName(fallbackIngredientName)
    }];
}

/**
 * 将中文接口菜谱条目规范化为本地菜谱结构。
 * @param {object} rawItem - 原始菜谱对象
 * @param {string} ingredientName - 触发查询的食材名
 * @returns {object|null}
 */
function normalizeChineseNetworkRecipeItem(rawItem, ingredientName) {
    if (!rawItem || typeof rawItem !== "object") {
        return null;
    }

    const rawName = String(
        rawItem.name
        ?? rawItem.title
        ?? rawItem.caipu
        ?? rawItem.menu
        ?? rawItem.recipeName
        ?? ""
    ).trim();

    if (!rawName) {
        return null;
    }

    const rawCategory = String(
        rawItem.category
        ?? rawItem.type
        ?? rawItem.cuisine
        ?? rawItem.caixi
        ?? "网络菜谱"
    ).trim() || "网络菜谱";

    const rawNutritionTip = String(
        rawItem.nutritionTip
        ?? rawItem.description
        ?? rawItem.desc
        ?? rawItem.intro
        ?? "该菜谱来自中文网络公开接口，请结合个人口味调整。"
    ).trim() || "该菜谱来自中文网络公开接口，请结合个人口味调整。";

    const rawTags = rawItem.tags ?? rawItem.tag ?? rawItem.label ?? rawItem.taste ?? [];
    const nutritionTags = Array.isArray(rawTags)
        ? rawTags.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 5)
        : String(rawTags).split(/[，,、]/).map((tag) => tag.trim()).filter(Boolean).slice(0, 5);

    const ingredientField = rawItem.ingredients ?? rawItem.material ?? rawItem.mainIngredient ?? rawItem.food;
    const parsedIngredients = parseChineseIngredientField(ingredientField, ingredientName);

    return normalizeRecipe({
        id: 0,
        name: `网络·${rawName}`,
        category: `网络-${rawCategory}`,
        baseServings: 1,
        ingredients: parsedIngredients,
        nutritionTip: rawNutritionTip,
        nutritionTags: ["网络更新", ...nutritionTags]
    });
}

/**
 * 从单个中文源拉取菜谱。
 * @param {{id:string,name:string,urlTemplate:string}} sourceConfig - 中文源配置
 * @param {string} ingredientName - 查询食材名
 * @returns {Promise<Array<object>>}
 */
async function fetchRecipesFromSingleChineseSource(sourceConfig, ingredientName) {
    const sourceUrl = buildChineseSourceUrl(sourceConfig.urlTemplate, ingredientName);
    const payload = await fetchJsonWithTimeout(sourceUrl, CHINESE_RECIPE_FETCH_TIMEOUT_MS);
    if (!payload) {
        return [];
    }

    const candidateArray = extractRecipeObjectArrayFromUnknownPayload(payload).slice(0, CHINESE_RECIPE_MAX_COUNT_PER_SOURCE);
    if (!candidateArray.length) {
        return [];
    }

    return candidateArray
        .map((rawItem) => normalizeChineseNetworkRecipeItem(rawItem, ingredientName))
        .filter((recipeItem) => recipeItem && recipeItem.name && recipeItem.ingredients.length > 0);
}

/**
 * 优先从中文联网源拉取菜谱。
 * @param {string} ingredientName - 食材名
 * @returns {Promise<Array<object>>}
 */
async function fetchChineseWebsiteRecipesByIngredientName(ingredientName) {
    const cleanName = String(ingredientName).trim();
    if (!cleanName) {
        return [];
    }

    // 按配置顺序轮询中文源，命中即返回。
    for (const sourceConfig of CHINESE_RECIPE_SOURCE_LIST) {
        const result = await fetchRecipesFromSingleChineseSource(sourceConfig, cleanName);
        if (result.length) {
            return result;
        }
    }

    return [];
}

/**
 * 从 TheMealDB 拉取菜谱（作为中文源失败后的兜底）。
 * @param {string} ingredientName - 中文食材名
 * @returns {Promise<Array<object>>}
 */
async function fetchTheMealDBRecipesByIngredientName(ingredientName) {
    const queryText = getNetworkQueryByIngredientName(ingredientName);
    if (!queryText) {
        return [];
    }

    try {
        const filterUrl = `${NETWORK_RECIPE_API_BASE_URL}/filter.php?i=${encodeURIComponent(queryText)}`;
        const filterResponse = await fetch(filterUrl);
        if (!filterResponse.ok) {
            return [];
        }

        const filterData = await filterResponse.json();
        const mealArray = Array.isArray(filterData.meals) ? filterData.meals.slice(0, 6) : [];
        if (!mealArray.length) {
            return [];
        }

        const detailPromiseList = mealArray.map(async (mealItem) => {
            const detailUrl = `${NETWORK_RECIPE_API_BASE_URL}/lookup.php?i=${encodeURIComponent(mealItem.idMeal)}`;
            const detailResponse = await fetch(detailUrl);
            if (!detailResponse.ok) {
                return null;
            }
            const detailData = await detailResponse.json();
            const detail = Array.isArray(detailData.meals) ? detailData.meals[0] : null;
            return normalizeNetworkMealDetail(detail);
        });

        const detailResult = await Promise.all(detailPromiseList);
        return detailResult.filter(Boolean);
    } catch (error) {
        return [];
    }
}

/**
 * 拉取某个食材对应的网络菜谱（中文源优先，TheMealDB 兜底）。
 * @param {string} ingredientName - 中文食材名
 * @returns {Promise<Array<object>>}
 */
async function fetchNetworkRecipesByIngredientName(ingredientName) {
    const cleanName = String(ingredientName).trim();
    if (!cleanName) {
        return [];
    }

    // 第一优先级：中文联网源。
    const chineseRecipes = await fetchChineseWebsiteRecipesByIngredientName(cleanName);
    if (chineseRecipes.length) {
        return chineseRecipes;
    }

    // 第二优先级：TheMealDB 兜底，避免“完全无结果”。
    const fallbackRecipes = await fetchTheMealDBRecipesByIngredientName(cleanName);
    return fallbackRecipes;
}

/**
 * 后台同步网络菜谱缓存。
 * 触发时机：
 * 1) 页面初始化；
 * 2) 食材变化后刷新推荐。
 */
async function triggerNetworkRecipeSync() {
    // 已按需求取消旧的联网菜谱自动同步，这里保留空函数避免历史调用报错。
    return;
}

/**
 * 规范化为“忌口匹配文本”。
 * @param {string} rawText - 原始文本
 * @returns {string}
 */
function normalizeTextForTabooMatch(rawText) {
    return String(rawText ?? "").trim().toLowerCase();
}

/**
 * 构建菜谱忌口检索文本（菜名 + 分类 + 标签 + 食材）。
 * @param {{name?:string,category?:string,nutritionTip?:string,nutritionTags?:Array<string>,ingredients?:Array<{name:string}>}} recipe - 菜谱
 * @returns {string}
 */
function buildRecipeTabooSearchText(recipe) {
    const ingredientNameList = Array.isArray(recipe?.ingredients)
        ? recipe.ingredients.map((ingredientItem) => String(ingredientItem?.name ?? "").trim()).filter(Boolean)
        : [];

    const translatedIngredientNameList = ingredientNameList.map((ingredientName) => translateNetworkIngredientName(ingredientName));
    const nutritionTagList = Array.isArray(recipe?.nutritionTags) ? recipe.nutritionTags.map((tag) => String(tag ?? "").trim()).filter(Boolean) : [];

    return normalizeTextForTabooMatch(
        [
            recipe?.name ?? "",
            translateNetworkPhraseToChinese(recipe?.name ?? ""),
            recipe?.category ?? "",
            recipe?.nutritionTip ?? "",
            ...nutritionTagList,
            ...ingredientNameList,
            ...translatedIngredientNameList
        ].join(" ")
    );
}

/**
 * 判断“忌口输入”是否代表不吃辣。
 * @param {string} tabooText - 规范化后的忌口文本
 * @returns {boolean}
 */
function isSpicyPreferenceTaboo(tabooText) {
    return /(不吃辣|忌辣|怕辣|辛辣|辣口|少辣|辣)/.test(tabooText);
}

/**
 * 判断“忌口输入”是否代表海鲜过敏/不吃海鲜。
 * @param {string} tabooText - 规范化后的忌口文本
 * @returns {boolean}
 */
function isSeafoodPreferenceTaboo(tabooText) {
    if (/(海鲜|海产|贝类|甲壳|虾蟹|鱼虾)/.test(tabooText)) {
        return true;
    }
    return tabooText.includes("过敏") && /(海鲜|鱼|虾|蟹|贝)/.test(tabooText);
}

/**
 * 获取菜谱中命中的忌口项列表（支持“精确食材”+“语义偏好”）。
 * @param {{name?:string,category?:string,nutritionTip?:string,nutritionTags?:Array<string>,ingredients:Array<{name:string}>}} recipe - 菜谱
 * @returns {Array<string>}
 */
function getTabooIngredientsInRecipe(recipe) {
    if (!recipe || !Array.isArray(recipe.ingredients) || !Array.isArray(appSettings.tabooIngredients)) {
        return [];
    }

    // 性能优化：若用户未设置任何忌口，直接返回，避免每张菜谱都做文本拼接与关键词匹配。
    if (appSettings.tabooIngredients.length === 0) {
        return [];
    }

    const ingredientNameList = recipe.ingredients.map((ingredientItem) => String(ingredientItem?.name ?? "").trim()).filter(Boolean);
    const translatedIngredientNameList = ingredientNameList.map((ingredientName) => translateNetworkIngredientName(ingredientName));
    const recipeSearchText = buildRecipeTabooSearchText(recipe);
    const matchedTabooSet = new Set();

    appSettings.tabooIngredients.forEach((tabooItem) => {
        const cleanTabooName = String(tabooItem ?? "").trim();
        if (!cleanTabooName) {
            return;
        }

        const normalizedTabooText = normalizeTextForTabooMatch(cleanTabooName);

        // 规则一：精确食材忌口 + 包含式匹配（例如“辣椒”命中“小米辣”）。
        const ingredientHit = ingredientNameList.some((ingredientName, index) => {
            const normalizedIngredientName = normalizeTextForTabooMatch(ingredientName);
            const normalizedTranslatedName = normalizeTextForTabooMatch(translatedIngredientNameList[index]);
            return (
                normalizedIngredientName === normalizedTabooText
                || normalizedIngredientName.includes(normalizedTabooText)
                || normalizedTabooText.includes(normalizedIngredientName)
                || normalizedTranslatedName === normalizedTabooText
                || normalizedTranslatedName.includes(normalizedTabooText)
            );
        });
        if (ingredientHit) {
            matchedTabooSet.add(cleanTabooName);
            return;
        }

        // 规则二：通用文本命中（菜名、标签、营养提示等）。
        if (normalizedTabooText.length >= 2 && recipeSearchText.includes(normalizedTabooText)) {
            matchedTabooSet.add(cleanTabooName);
            return;
        }

        // 规则三：语义偏好 —— 不吃辣。
        if (isSpicyPreferenceTaboo(normalizedTabooText)) {
            const spicyHit = tabooSemanticKeywordMap.spicy.some((keywordText) => recipeSearchText.includes(normalizeTextForTabooMatch(keywordText)));
            if (spicyHit) {
                matchedTabooSet.add(cleanTabooName);
                return;
            }
        }

        // 规则四：语义偏好 —— 海鲜过敏 / 不吃海鲜。
        if (isSeafoodPreferenceTaboo(normalizedTabooText)) {
            const seafoodHit = tabooSemanticKeywordMap.seafood.some((keywordText) => recipeSearchText.includes(normalizeTextForTabooMatch(keywordText)));
            if (seafoodHit) {
                matchedTabooSet.add(cleanTabooName);
            }
        }
    });

    return Array.from(matchedTabooSet);
}

/**
 * 判断菜谱是否命中忌口。
 * @param {{name?:string,category?:string,nutritionTip?:string,nutritionTags?:Array<string>,ingredients:Array<{name:string}>}} recipe - 菜谱
 * @returns {boolean}
 */
function hasTabooIngredientInRecipe(recipe) {
    return getTabooIngredientsInRecipe(recipe).length > 0;
}

/**
 * 判断菜谱是否包含过期食材。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱
 * @returns {boolean}
 */
function hasExpiredIngredientInRecipe(recipe) {
    return recipe.ingredients.some((ingredientItem) => {
        const inventoryItem = findInventoryIngredientByName(ingredientItem.name);
        if (!inventoryItem) {
            return false;
        }
        return getExpiryStatus(inventoryItem) === "expired";
    });
}

/**
 * 判断菜谱在当前库存和设置下是否可制作。
 * @param {{ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱
 * @returns {boolean}
 */
function canCookRecipe(recipe) {
    // 先做一次忌口总判断：支持“精确食材”与“语义偏好（如不吃辣/海鲜过敏）”。
    if (hasTabooIngredientInRecipe(recipe)) {
        return false;
    }

    const scaledIngredients = getScaledRecipeIngredients(recipe);

    return scaledIngredients.every((neededIngredient) => {
        const inventoryItem = findInventoryIngredientByName(neededIngredient.name);
        if (!inventoryItem) {
            return false;
        }

        if (inventoryItem.unit !== neededIngredient.unit) {
            return false;
        }

        if (getExpiryStatus(inventoryItem) === "expired") {
            return false;
        }

        return Number(inventoryItem.quantity) >= Number(neededIngredient.quantity);
    });
}

/**
 * 统计菜谱中命中的临期食材数量。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱
 * @returns {number}
 */
function countExpiringSoonIngredients(recipe) {
    let count = 0;

    recipe.ingredients.forEach((ingredientItem) => {
        const inventoryItem = findInventoryIngredientByName(ingredientItem.name);
        if (!inventoryItem) {
            return;
        }

        if (getExpiryStatus(inventoryItem) === "expiring-soon") {
            count += 1;
        }
    });

    return count;
}

/**
 * 计算“某个 YYYY-MM-DD 日期距离今天过去了几天”。
 * @param {string} localDateText - 本地日期文本（YYYY-MM-DD）
 * @returns {number|null}
 */
function getDaysSinceLocalDate(localDateText) {
    // 先把字符串解析为本地日期，解析失败直接返回 null，调用方可按“无数据”处理。
    const targetDate = parseLocalDate(String(localDateText ?? "").trim());
    if (!targetDate) {
        return null;
    }

    // 以“今天零点”作基准，避免时分秒导致的跨天误差。
    const diffMilliseconds = getTodayStart().getTime() - targetDate.getTime();
    const dayMilliseconds = 24 * 60 * 60 * 1000;
    // 若日期异常地晚于今天，则按 0 天处理，避免出现负分干扰排序。
    return Math.max(0, Math.floor(diffMilliseconds / dayMilliseconds));
}

/**
 * 记录“用户成功做过这道菜”的隐式偏好行为（无按钮、无额外交互）。
 * @param {{name:string}} recipe - 已成功制作的菜谱对象
 */
function recordRecipeCookBehavior(recipe) {
    // 没有有效菜名时直接返回，避免写入无意义记录。
    const recipeName = String(recipe?.name ?? "").trim();
    const profileKey = normalizeRecipeNameForFlowCache(recipeName);
    if (!profileKey) {
        return;
    }

    // 读取旧记录并做规范化，确保旧版本/坏数据也能平滑升级。
    const previousEntry = normalizeRecipePreferenceEntry(recipePreferenceProfile[profileKey], recipeName);
    // 记录今天日期，后续用于“近 7 天活跃度”计算。
    const todayDateText = formatDateToYmd(getTodayStart());
    // 最近制作时间保存为 ISO，便于后续时间比较。
    const nowIsoText = new Date().toISOString();

    // 把今天放在首位，同时去重，避免一天内重复做同一道菜导致日期列表重复膨胀。
    const mergedRecentDates = [todayDateText, ...previousEntry.recentCookedDates.filter((dateText) => dateText !== todayDateText)]
        .slice(0, RECIPE_PREFERENCE_RECENT_DATE_LIMIT);

    recipePreferenceProfile[profileKey] = {
        recipeName: recipeName || previousEntry.recipeName || profileKey,
        cookCount: Number(previousEntry.cookCount) + 1,
        recentCookedDates: mergedRecentDates,
        lastCookedAt: nowIsoText
    };

    // 每次学习行为都立即落盘，确保刷新后偏好仍然生效。
    saveRecipePreferenceProfileToLocalStorage();
}

/**
 * 计算菜谱的“用户隐式偏好得分”。
 * 说明：
 * 1) 该得分仅作为“临期优先 + 时令优先”之后的第三排序权重；
 * 2) 不新增任何页面按钮，完全通过历史制作行为自动学习。
 * @param {{name:string}} recipe - 菜谱对象
 * @returns {{score:number,reasonText:string}}
 */
function getRecipeUserPreferenceScore(recipe) {
    const profileKey = normalizeRecipeNameForFlowCache(recipe?.name || "");
    if (!profileKey) {
        return { score: 0, reasonText: "" };
    }

    const rawEntry = recipePreferenceProfile[profileKey];
    if (!rawEntry || typeof rawEntry !== "object") {
        return { score: 0, reasonText: "" };
    }

    const preferenceEntry = normalizeRecipePreferenceEntry(rawEntry, recipe?.name || "");
    if (preferenceEntry.cookCount <= 0) {
        return { score: 0, reasonText: "" };
    }

    // 频次分：制作次数越多，偏好越明显；使用对数增长，避免分值无限放大。
    const frequencyScore = Math.min(12, Math.log2(preferenceEntry.cookCount + 1) * 3);

    // 近期活跃分：近 7 天做过的天数越多，说明当前阶段偏好更强。
    let recentCookDaysInWeek = 0;
    preferenceEntry.recentCookedDates.forEach((dateText) => {
        const daysSince = getDaysSinceLocalDate(dateText);
        if (daysSince !== null && daysSince <= 7) {
            recentCookDaysInWeek += 1;
        }
    });
    const recentActivityScore = Math.min(4, recentCookDaysInWeek * 1.2);

    // 最近一次制作加权：最近做过会有一定偏好倾向，但权重保持克制。
    let recencyBonus = 0;
    let repeatPenalty = 0;
    if (preferenceEntry.lastCookedAt) {
        const lastCookedDate = new Date(preferenceEntry.lastCookedAt);
        if (Number.isFinite(lastCookedDate.getTime())) {
            const lastCookedDateText = formatDateToYmd(lastCookedDate);
            const daysSinceLastCook = getDaysSinceLocalDate(lastCookedDateText);

            if (daysSinceLastCook !== null) {
                if (daysSinceLastCook <= 2) {
                    recencyBonus = 1.2;
                } else if (daysSinceLastCook <= 7) {
                    recencyBonus = 0.8;
                } else if (daysSinceLastCook <= 30) {
                    recencyBonus = 0.4;
                }

                // 轻量“防刷屏”机制：今天/昨天刚做过的菜略微降权，避免同菜连续霸榜。
                if (daysSinceLastCook === 0) {
                    repeatPenalty = 2.5;
                } else if (daysSinceLastCook === 1) {
                    repeatPenalty = 1.2;
                }
            }
        }
    }

    const totalScore = Math.max(0, Number((frequencyScore + recentActivityScore + recencyBonus - repeatPenalty).toFixed(2)));

    const reasonParts = [];
    if (preferenceEntry.cookCount >= 3) {
        reasonParts.push(`常做 ${preferenceEntry.cookCount} 次`);
    }
    if (recentCookDaysInWeek >= 2) {
        reasonParts.push("近期偏好");
    }

    return {
        score: totalScore,
        reasonText: reasonParts.slice(0, 2).join(" · ")
    };
}

/**
 * 判断菜谱是否满足“推荐可做”条件（名称存在即可，不做数量硬匹配）。
 * 规则：
 * 1) 食材名匹配走标准化映射（如番茄/西红柿）；
 * 2) 仅使用状态为“新鲜/临期”的库存条目；
 * 3) 忌口或过期会直接排除。
 * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱
 * @returns {boolean}
 */
function canRecommendRecipe(recipe) {
    if (!recipe || !Array.isArray(recipe.ingredients) || !recipe.ingredients.length) {
        return false;
    }

    if (hasTabooIngredientInRecipe(recipe) || hasExpiredIngredientInRecipe(recipe)) {
        return false;
    }

    const availableIngredientNameSet = new Set(
        ingredients
            .filter((inventoryItem) => {
                const freshnessState = getExpiryStatus(inventoryItem);
                return freshnessState === "fresh" || freshnessState === "expiring-soon";
            })
            .map((inventoryItem) => normalizeIngredientNameForInventoryMatch(inventoryItem.name))
            .filter(Boolean)
    );

    return recipe.ingredients.every((neededIngredient) => {
        const normalizedNeedName = normalizeIngredientNameForInventoryMatch(neededIngredient.name);
        return availableIngredientNameSet.has(normalizedNeedName);
    });
}

/**
 * 计算菜谱的“天气/节气/节日”上下文得分。
 * 规则说明：
 * 1) 命中关键词越多，得分越高；
 * 2) 节日权重 > 节气权重 > 天气权重；
 * 3) 得分仅用于同等库存条件下的排序微调，不会覆盖“临期优先”主规则。
 * @param {object} recipe - 菜谱对象
 * @returns {{score:number,reasonText:string}}
 */
function getRecipeSeasonalContextScore(recipe) {
    if (!Array.isArray(seasonalContext.contextHints) || seasonalContext.contextHints.length === 0) {
        return { score: 0, reasonText: "" };
    }

    // 把菜谱可检索字段合并成一段文本，便于关键词匹配。
    const searchableText = [
        recipe.name || "",
        translateNetworkPhraseToChinese(recipe.name || ""),
        recipe.category || "",
        recipe.nutritionTip || "",
        ...(Array.isArray(recipe.nutritionTags) ? recipe.nutritionTags : [])
    ]
        .join(" ")
        .toLowerCase();

    let totalScore = 0;
    const reasonSet = new Set();

    seasonalContext.contextHints.forEach((hintItem) => {
        const keywords = Array.isArray(hintItem.keywords) ? hintItem.keywords : [];
        const matchedKeywords = keywords.filter((keywordText) => searchableText.includes(String(keywordText).toLowerCase()));

        if (matchedKeywords.length === 0) {
            return;
        }

        // 同一来源命中多个关键词时，给一个小幅额外加分，避免单一关键词过度放大。
        totalScore += Number(hintItem.weight) + Math.min(2, matchedKeywords.length - 1);
        reasonSet.add(hintItem.sourceLabel);
    });

    // 冬至场景追加“饺子/羊肉汤”人情味加权。
    if (
        (seasonalContext.solarTerm === "冬至" || (Array.isArray(seasonalContext.festivals) && seasonalContext.festivals.includes("冬至"))) &&
        /(饺子|羊肉汤|羊肉|热汤)/.test(searchableText)
    ) {
        totalScore += 3;
        reasonSet.add("冬至宜温补");
    }

    return {
        score: totalScore,
        reasonText: Array.from(reasonSet).slice(0, 2).join(" · ")
    };
}

/**
 * 计算推荐菜谱列表。
 * 规则：可制作 + 不含过期 + 不含忌口 + 临期优先。
 * @returns {Array}
 */
function getRecommendedRecipes() {
    const effectiveRecipes = getEffectiveRecipes();
    // 一次性构建库存索引，避免后续每道菜都重复扫描库存。
    const inventoryContext = buildInventoryContextForRecommendation();
    // 名称标准化缓存：同一个食材名在本轮推荐中只做一次标准化，降低 CPU 开销。
    const normalizedNameCache = new Map();

    /**
     * 获取单个食材名的标准化结果（带缓存）。
     * @param {string} ingredientName - 原始食材名
     * @returns {string}
     */
    function getCachedNormalizedIngredientName(ingredientName) {
        const rawName = String(ingredientName ?? "");
        if (normalizedNameCache.has(rawName)) {
            return normalizedNameCache.get(rawName);
        }

        const normalizedName = normalizeIngredientNameForInventoryMatch(rawName);
        normalizedNameCache.set(rawName, normalizedName);
        return normalizedName;
    }

    /**
     * 获取某道菜的“标准化食材名列表”。
     * @param {{ingredients:Array<{name:string}>}} recipe - 菜谱对象
     * @returns {Array<string>}
     */
    function getRecipeNormalizedIngredientNameList(recipe) {
        if (!recipe || !Array.isArray(recipe.ingredients)) {
            return [];
        }
        return recipe.ingredients
            .map((ingredientItem) => getCachedNormalizedIngredientName(ingredientItem?.name))
            .filter(Boolean);
    }

    const candidateRecipes = effectiveRecipes.filter((recipe) => {
        const normalizedIngredientNameList = getRecipeNormalizedIngredientNameList(recipe);
        return canRecommendRecipeByContext(recipe, inventoryContext, normalizedIngredientNameList);
    });

    const recipesWithScore = candidateRecipes.map((recipe) => {
        const normalizedIngredientNameList = getRecipeNormalizedIngredientNameList(recipe);
        const seasonalScoreMeta = getRecipeSeasonalContextScore(recipe);
        const userPreferenceScoreMeta = getRecipeUserPreferenceScore(recipe);
        return {
            ...recipe,
            // 临期数量改用“上下文版统计”，减少重复查找开销。
            expiringSoonCount: countExpiringSoonIngredientsByContext(recipe, inventoryContext, normalizedIngredientNameList),
            seasonalScore: seasonalScoreMeta.score,
            seasonalReason: seasonalScoreMeta.reasonText,
            userPreferenceScore: userPreferenceScoreMeta.score,
            userPreferenceReason: userPreferenceScoreMeta.reasonText
        };
    });

    recipesWithScore.sort((recipeA, recipeB) => {
        // 第一优先级：临期优先（严格保持业务主规则）。
        if (recipeB.expiringSoonCount !== recipeA.expiringSoonCount) {
            return recipeB.expiringSoonCount - recipeA.expiringSoonCount;
        }

        // 第二优先级：时令/天气/节气优先。
        if (recipeB.seasonalScore !== recipeA.seasonalScore) {
            return recipeB.seasonalScore - recipeA.seasonalScore;
        }

        // 第三优先级：用户无感偏好学习（只在前两级相同的情况下生效）。
        if (recipeB.userPreferenceScore !== recipeA.userPreferenceScore) {
            return recipeB.userPreferenceScore - recipeA.userPreferenceScore;
        }

        return String(recipeA.name || "").localeCompare(String(recipeB.name || ""), "zh-Hans-CN");
    });
    return recipesWithScore;
}

/**
 * 注入推荐高亮和禁用样式（只注入一次）。
 */
function ensureRecipeHighlightStyle() {
    if (document.getElementById("recipe-highlight-style")) {
        return;
    }

    const style = document.createElement("style");
    style.id = "recipe-highlight-style";
    style.textContent = `
        .recommended-recipe-card {
            border: 1.5px solid #f2d6a6;
            background: linear-gradient(180deg, #fffbf1 0%, #ffffff 100%);
        }

        .recommended-badge {
            display: inline-flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 6px;
            margin: 0 0 8px 0;
            padding: 3px 9px;
            border-radius: 999px;
            font-size: 0.76rem;
            background: #fff3db;
            color: #8c6226;
        }

        .recipe-alert-text {
            margin: 0 0 8px 0;
            font-size: 0.84rem;
            border-radius: 10px;
            padding: 6px 8px;
            border: 1px solid #f1ded0;
            background: #fff8ef;
            color: #9a5f1f;
        }

        .recipe-alert-text.state-warning {
            border-color: #f1dec4;
            background: #fff8ee;
            color: #9a5f1f;
        }

        .recipe-alert-text.state-danger {
            border-color: #ebcdcd;
            background: #fff1f1;
            color: #b34545;
        }

        .recipe-card button:disabled {
            background: #9ca3af;
            cursor: not-allowed;
        }
    `;

    document.head.appendChild(style);
}

/**
 * 创建营养标签容器。
 * @param {Array<string>} tags - 标签数组
 * @returns {HTMLElement|null}
 */
function createNutritionTagsNode(tags) {
    if (!Array.isArray(tags) || tags.length === 0) {
        return null;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "nutrition-tags";

    tags.forEach((tag) => {
        const chip = document.createElement("span");
        chip.className = "nutrition-tag";
        chip.textContent = tag;
        wrapper.appendChild(chip);
    });

    return wrapper;
}

/**
 * 构建“菜谱卡片渲染”用的风险上下文。
 * 目标：在渲染大量卡片时，复用库存索引，减少每张卡片重复计算。
 * @returns {{inventoryContext:{availableIngredientNameSet:Set<string>,statusByName:Map<string,string>},hasTabooPreference:boolean}}
 */
function buildRecipeCardRiskContext() {
    return {
        inventoryContext: buildInventoryContextForRecommendation(),
        hasTabooPreference: Array.isArray(appSettings.tabooIngredients) && appSettings.tabooIngredients.length > 0
    };
}

/**
 * 基于上下文获取菜谱风险元信息（忌口命中 + 是否含过期食材）。
 * @param {object} recipe - 菜谱对象
 * @param {{inventoryContext:{availableIngredientNameSet:Set<string>,statusByName:Map<string,string>},hasTabooPreference:boolean}|null} recipeCardRiskContext - 风险上下文
 * @returns {{tabooHits:Array<string>,containsExpired:boolean}}
 */
function getRecipeRiskMeta(recipe, recipeCardRiskContext = null) {
    // 没有上下文时，回退到原有逐项计算逻辑，保证兼容性。
    if (!recipeCardRiskContext || !recipeCardRiskContext.inventoryContext) {
        return {
            tabooHits: getTabooIngredientsInRecipe(recipe),
            containsExpired: hasExpiredIngredientInRecipe(recipe)
        };
    }

    const tabooHits = recipeCardRiskContext.hasTabooPreference ? getTabooIngredientsInRecipe(recipe) : [];
    const containsExpired = hasExpiredIngredientInRecipeByContext(recipe, recipeCardRiskContext.inventoryContext);

    return {
        tabooHits,
        containsExpired
    };
}

/**
 * 创建食谱卡片节点。
 * @param {object} recipe - 菜谱对象
 * @param {boolean} isRecommended - 是否推荐卡片
 * @param {{inventoryContext:{availableIngredientNameSet:Set<string>,statusByName:Map<string,string>},hasTabooPreference:boolean}|null} recipeCardRiskContext - 风险上下文（可选）
 * @returns {HTMLElement}
 */
function createRecipeCard(recipe, isRecommended, recipeCardRiskContext = null) {
    ensureRecipeHighlightStyle();

    // 生成“仅用于显示”的中文化菜谱副本，避免页面出现大量英文。
    const displayRecipe = getLocalizedRecipeForDisplay(recipe);

    const card = document.createElement("article");
    card.className = "recipe-card";

    if (isRecommended) {
        card.classList.add("recommended-recipe-card");
    }

    if (isRecommended) {
        const badge = document.createElement("p");
        badge.className = "recommended-badge";
        const reasonParts = [];
        if (recipe.expiringSoonCount > 0) {
            reasonParts.push(`含 ${recipe.expiringSoonCount} 个临期食材`);
        }
        if (recipe.seasonalReason) {
            reasonParts.push(recipe.seasonalReason);
        }
        badge.textContent = reasonParts.length > 0 ? `⏰ 优先推荐：${reasonParts.join(" · ")}` : "🌿 可制作推荐";
        card.appendChild(badge);
    }

    // 若菜谱来自“食材联动模板”，额外显示来源提示，告诉用户是按库存自动补充的菜。
    if (recipe.isInventoryDriven) {
        const autoBadge = document.createElement("p");
        autoBadge.className = "recommended-badge";
        autoBadge.textContent = recipe.inventorySource ? `📦 食材联动：${recipe.inventorySource}` : "📦 食材联动菜品";
        card.appendChild(autoBadge);
    }

    const categoryTag = document.createElement("p");
    categoryTag.className = "recipe-category-tag";
    categoryTag.textContent = `${displayRecipe.category || "家常菜"} · ${getHouseholdSizeMultiplier()} 人份`;
    card.appendChild(categoryTag);

    const title = document.createElement("h4");
    title.textContent = displayRecipe.name || "待完善菜谱";
    card.appendChild(title);

    const riskMeta = getRecipeRiskMeta(recipe, recipeCardRiskContext);
    const tabooHits = riskMeta.tabooHits;
    const containsExpired = riskMeta.containsExpired;

    if (tabooHits.length > 0) {
        // 忌口名称也做显示层中文化，避免提示里出现英文食材名。
        const localizedTabooHits = tabooHits.map((nameText) => translateNetworkIngredientName(nameText));
        const tabooAlert = document.createElement("p");
        tabooAlert.className = "recipe-alert-text state-warning";
        tabooAlert.textContent = `含忌口食材：${localizedTabooHits.join("、")}`;
        card.appendChild(tabooAlert);
    }

    if (containsExpired) {
        const expiredAlert = document.createElement("p");
        expiredAlert.className = "recipe-alert-text state-danger";
        expiredAlert.textContent = "含过期食材，当前不建议制作";
        card.appendChild(expiredAlert);
    }

    const scaledIngredients = getScaledRecipeIngredients(recipe);
    const ingredientsList = document.createElement("ul");
    scaledIngredients.forEach((ingredientItem) => {
        const listItem = document.createElement("li");
        const localizedIngredientName = translateNetworkIngredientName(ingredientItem.name);
        listItem.textContent = `${localizedIngredientName} ${formatQuantity(ingredientItem.quantity)}${ingredientItem.unit}`;
        ingredientsList.appendChild(listItem);
    });
    card.appendChild(ingredientsList);

    const nutritionTip = document.createElement("p");
    nutritionTip.className = "recipe-nutrition-tip";
    nutritionTip.textContent = `营养提示：${displayRecipe.nutritionTip}`;
    card.appendChild(nutritionTip);

    const nutritionTagsNode = createNutritionTagsNode(displayRecipe.nutritionTags);
    if (nutritionTagsNode) {
        card.appendChild(nutritionTagsNode);
    }

    const cookButton = document.createElement("button");
    cookButton.type = "button";
    cookButton.className = "cook-button";
    cookButton.textContent = "做这道菜";

    if (tabooHits.length > 0 || containsExpired) {
        cookButton.disabled = true;
    }

    cookButton.addEventListener("click", async () => {
        // 点击后先进入“流程卡片”逻辑：加载步骤 -> 弹出小卡片 -> 用户确认后再扣减库存。
        const originalButtonText = cookButton.textContent;
        cookButton.disabled = true;
        cookButton.textContent = "加载流程中...";

        try {
            await handleCookRecipeWithFlowCard(recipe);
        } catch (error) {
            console.error("打开做菜流程卡片失败：", error);
            alert("流程加载失败，请稍后重试。");
        } finally {
            // 只有在卡片本身可点击的前提下，才恢复按钮交互。
            if (tabooHits.length === 0 && !containsExpired) {
                cookButton.disabled = false;
            }
            cookButton.textContent = originalButtonText;
        }
    });

    card.appendChild(cookButton);
    return card;
}

/**
 * 渲染所有食谱区域。
 */
function renderAllRecipes() {
    const allRecipesContainer = document.getElementById("all-recipes");
    // 每次开始新渲染前先取消旧任务，避免旧帧继续写入导致“闪回”。
    cancelPendingAllRecipesRender();

    if (!allRecipesContainer) {
        return;
    }

    // 读取“用户菜谱 + 食材联动菜谱”的最终展示列表。
    const effectiveRecipes = getEffectiveRecipes();
    // 为本轮卡片渲染构建一次风险上下文，后续每张卡片复用，减少重复计算。
    const recipeCardRiskContext = buildRecipeCardRiskContext();

    allRecipesContainer.innerHTML = "";

    if (!effectiveRecipes.length) {
        const emptyCard = createEmptyStateCard({
            title: "还没有可展示的菜谱",
            description: "可以在“管理菜谱”里添加你常做的家常菜。",
            hint: "添加后会自动参与“今日推荐”计算。",
            icon: "📖",
            className: "recipe-card recipe-placeholder app-empty-state-card"
        });
        allRecipesContainer.appendChild(emptyCard);
        return;
    }

    // 菜谱数量较少时一次性渲染，减少调度开销。
    if (effectiveRecipes.length <= ALL_RECIPES_RENDER_CHUNK_SIZE) {
        const fullFragment = document.createDocumentFragment();
        effectiveRecipes.forEach((recipe) => {
            fullFragment.appendChild(createRecipeCard(recipe, false, recipeCardRiskContext));
        });
        allRecipesContainer.appendChild(fullFragment);
        return;
    }

    // 菜谱数量较多时采用分帧渲染：每帧只处理一小批，提升刷新和进入页面时的流畅度。
    const currentRenderToken = allRecipesRenderToken;
    let currentIndex = 0;

    const appendNextChunk = () => {
        // 如果令牌不一致，说明已经有新任务接管，旧任务直接停止。
        if (currentRenderToken !== allRecipesRenderToken) {
            return;
        }

        const chunkFragment = document.createDocumentFragment();
        const endIndex = Math.min(currentIndex + ALL_RECIPES_RENDER_CHUNK_SIZE, effectiveRecipes.length);
        for (; currentIndex < endIndex; currentIndex += 1) {
            chunkFragment.appendChild(createRecipeCard(effectiveRecipes[currentIndex], false, recipeCardRiskContext));
        }
        allRecipesContainer.appendChild(chunkFragment);

        // 还有剩余卡片时，放到下一帧继续，避免单帧过重。
        if (currentIndex < effectiveRecipes.length) {
            allRecipesRenderFrameId = requestAnimationFrame(appendNextChunk);
        } else {
            allRecipesRenderFrameId = null;
        }
    };

    appendNextChunk();
}

/**
 * 渲染推荐食谱区域。
 * @param {Array} recipesArray - 推荐数组
 */
function renderRecommendedRecipes(recipesArray) {
    const recommendedContainer = document.getElementById("recommended-recipes");
    const recommendSummaryElement = document.getElementById("focus-recommend-summary");
    if (!recommendedContainer) {
        return;
    }

    // 推荐卡片展示上限：横向滑动时控制在 10 张以内，避免首屏渲染和滚动负担过重。
    const safeRecipesArray = Array.isArray(recipesArray) ? recipesArray : [];
    const visibleRecipes = safeRecipesArray.slice(0, RECOMMENDED_RECIPE_MAX_COUNT);
    // 推荐区虽数量较少，但仍复用同一上下文，保证计算路径一致且更轻。
    const recipeCardRiskContext = buildRecipeCardRiskContext();

    recommendedContainer.innerHTML = "";

    if (visibleRecipes.length === 0) {
        // 没有推荐时给出可执行提示，减少用户困惑。
        if (recommendSummaryElement) {
            recommendSummaryElement.textContent = "暂时没有合适推荐，补充食材后再来看看。";
        }

        const emptyCard = createEmptyStateCard({
            title: "今天还没有合适推荐",
            description: "你可以先添加食材，或调整忌口设置后再刷新。",
            hint: "系统会优先推荐可做且临期优先的菜谱。",
            icon: "🍽️",
            className: "recipe-card recipe-placeholder app-empty-state-card"
        });
        recommendedContainer.appendChild(emptyCard);
        return;
    }

    // 有推荐时展示数量摘要，帮助用户快速判断选择空间。
    if (recommendSummaryElement) {
        const festivalCount = Array.isArray(seasonalContext.festivals) ? seasonalContext.festivals.length : 0;
        const weatherTagCount = Array.isArray(seasonalContext.weatherTags) ? seasonalContext.weatherTags.length : 0;
        const seasonalHintText = seasonalContext.solarTerm || festivalCount > 0 || weatherTagCount > 0
            ? "并结合天气/节气/节日偏好优化。"
            : "已按临期优先排序。";
        // 当可制作菜品很多时，明确告诉用户“仅展示前 10 道”，减少“为什么数量变少”的误解。
        const summaryPrefix = safeRecipesArray.length > visibleRecipes.length
            ? `今日可制作 ${safeRecipesArray.length} 道菜，当前展示前 ${visibleRecipes.length} 道`
            : `今日可制作 ${visibleRecipes.length} 道菜`;
        recommendSummaryElement.textContent = `${summaryPrefix}，${seasonalHintText}`;
    }

    visibleRecipes.forEach((recipe) => {
        recommendedContainer.appendChild(createRecipeCard(recipe, true, recipeCardRiskContext));
    });
}

/**
 * 取消“全部菜谱”分帧渲染任务。
 * 说明：
 * 1) 新渲染开始前必须先调用，避免旧任务写回旧数据；
 * 2) 通过“令牌 + cancelAnimationFrame”双保险终止旧任务。
 */
function cancelPendingAllRecipesRender() {
    allRecipesRenderToken += 1;
    if (allRecipesRenderFrameId !== null) {
        cancelAnimationFrame(allRecipesRenderFrameId);
        allRecipesRenderFrameId = null;
    }
}

/**
 * 判断元素当前是否“值得渲染重内容”。
 * 说明：
 * 1) 用于避免在折叠态/不可见区域提前渲染大量卡片；
 * 2) `offsetParent` 覆盖大多数 display:none 场景，`getClientRects` 作为兜底。
 * @param {HTMLElement|null} targetElement - 目标元素
 * @returns {boolean}
 */
function isElementVisibleForHeavyRender(targetElement) {
    if (!targetElement) {
        return false;
    }

    if (targetElement.offsetParent !== null) {
        return true;
    }

    const rectList = targetElement.getClientRects();
    if (!rectList || rectList.length === 0) {
        return false;
    }

    const firstRect = rectList[0];
    return firstRect.width > 0 && firstRect.height > 0;
}

/**
 * 刷新推荐区。
 * @param {boolean} showLoadingState - 是否先显示加载状态卡片
 * @param {{rerenderAllRecipes?:boolean}} options - 刷新选项
 */
function refreshRecommendations(showLoadingState = false, options = {}) {
    const { rerenderAllRecipes = true } = options;
    const allRecipesContainer = document.getElementById("all-recipes");
    const recommendedContainer = document.getElementById("recommended-recipes");
    const quickExpirySummaryElement = document.getElementById("quick-expiry-summary-today");
    const recipeCenterDetails = document.getElementById("recipe-center-details");
    const isRecipesStandalonePage = Boolean(document.querySelector(".recipes-page-wrapper"));
    const isHomeRecipePanelOpen = Boolean(recipeCenterDetails && recipeCenterDetails.open);
    const canRenderAllRecipesNow = isRecipesStandalonePage || isHomeRecipePanelOpen || isElementVisibleForHeavyRender(allRecipesContainer);

    // 按页面上下文决定本次需要做的工作，避免在“菜谱页”计算首页推荐导致无意义耗时。
    const shouldRenderAllRecipes = Boolean(allRecipesContainer) && rerenderAllRecipes && canRenderAllRecipesNow;
    const shouldRenderRecommendedArea = Boolean(recommendedContainer);
    const shouldRenderQuickExpiry = Boolean(quickExpirySummaryElement);
    const shouldComputeRecommendedRecipes = shouldRenderRecommendedArea || shouldRenderQuickExpiry;

    // 当前页面若既没有“全部菜谱”也没有“推荐/提醒区”，则无需执行任何刷新任务。
    if (!shouldRenderAllRecipes && !shouldComputeRecommendedRecipes) {
        return;
    }

    // 每次刷新前先清理待执行的旧任务，避免旧帧覆盖新结果。
    if (recommendationRefreshFrameId !== null) {
        cancelAnimationFrame(recommendationRefreshFrameId);
        recommendationRefreshFrameId = null;
    }

    if (!showLoadingState) {
        // 常规刷新：按需重绘，减少不必要的全量工作。
        if (shouldRenderAllRecipes) {
            renderAllRecipes();
        }

        if (shouldComputeRecommendedRecipes) {
            const recommendedRecipes = getRecommendedRecipes();
            if (shouldRenderRecommendedArea) {
                renderRecommendedRecipes(recommendedRecipes);
            }
            if (shouldRenderQuickExpiry) {
                renderQuickExpiryReminder(recommendedRecipes);
            }
        }
        return;
    }

    // 手动刷新时先显示“加载中”状态组件，减少刷新瞬间的空白和跳变。
    if (shouldRenderAllRecipes) {
        renderLoadingStateCards(allRecipesContainer, 2);
    }
    if (shouldRenderRecommendedArea) {
        renderLoadingStateCards(recommendedContainer, 2);
    }

    // 第二步：在下一帧再做实际渲染，让浏览器先完成一次 UI 绘制。
    recommendationRefreshFrameId = requestAnimationFrame(() => {
        recommendationRefreshFrameId = null;

        if (shouldRenderAllRecipes) {
            // 刷新“全部菜品”区域，保证菜谱展示与当前库存保持一致。
            renderAllRecipes();
        }

        if (shouldComputeRecommendedRecipes) {
            const recommendedRecipes = getRecommendedRecipes();
            if (shouldRenderRecommendedArea) {
                renderRecommendedRecipes(recommendedRecipes);
            }
            if (shouldRenderQuickExpiry) {
                renderQuickExpiryReminder(recommendedRecipes);
            }
        }
    });
}

// ==============================
// 八、菜谱库管理（“菜谱”按钮）
// ==============================

/**
 * 跳转到独立菜谱页。
 * 说明：
 * 1) 用户点击主页“菜谱”按钮后，直接进入单独的菜谱库页面；
 * 2) 新页面与主页共享 localStorage 数据，不会丢失库存与设置。
 */
function goToRecipeLibraryPage() {
    // 菜谱页跳转改为柔和离场过渡，减少“硬切换”体感。
    navigateWithPageTransition("pages/recipes.html");
}

/**
 * 一键直达菜谱库管理面板。
 * 行为说明：
 * 1) 若面板是收起状态，先展开；
 * 2) 自动平滑滚动到面板位置；
 * 3) 给面板加一次高亮动画，帮助用户快速定位。
 */
function toggleRecipeLibraryPanel() {
    // 若“所有食谱与菜谱库管理”折叠区是收起状态，先自动展开。
    const recipeCenterDetails = document.getElementById("recipe-center-details");
    if (recipeCenterDetails && !recipeCenterDetails.open) {
        recipeCenterDetails.open = true;
    }

    const panel = document.getElementById("recipe-library-panel");
    if (!panel) {
        return;
    }

    // 强制展开面板，避免“点击后反而收起”带来的迷惑。
    panel.classList.remove("is-hidden");

    // 触发一次高亮动画：先移除再添加，确保多次点击都能重复播放。
    panel.classList.remove("library-jump-highlight");
    void panel.offsetWidth;
    panel.classList.add("library-jump-highlight");

    // 平滑滚动到菜谱库管理区，让用户无需手动翻页查找。
    panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // 动画结束后移除高亮类，保持样式干净。
    setTimeout(() => {
        panel.classList.remove("library-jump-highlight");
    }, 1000);
}

/**
 * 八大菜系固定顺序：用于菜系筛选按钮展示。
 */
const EIGHT_CUISINE_LIST = ["川菜", "粤菜", "鲁菜", "苏菜", "浙菜", "闽菜", "湘菜", "徽菜"];

/**
 * 菜系筛选候选项（含“全部菜系”“其他”）。
 */
const RECIPE_LIBRARY_CUISINE_OPTIONS = ["全部菜系", ...EIGHT_CUISINE_LIST, "其他"];

/**
 * 菜系关键词规则：用于把现有分类和菜名归类到八大菜系。
 * 说明：由于网络和用户自定义分类较自由，采用“关键词命中”更稳妥。
 */
const CUISINE_KEYWORD_RULES = [
    { cuisineName: "川菜", keywords: ["川", "麻辣", "水煮", "回锅", "宫保", "鱼香", "辣子", "sichuan"] },
    { cuisineName: "粤菜", keywords: ["粤", "广式", "白切", "烧腊", "煲仔", "蒸", "清蒸", "canton"] },
    { cuisineName: "鲁菜", keywords: ["鲁", "葱烧", "爆炒", "九转", "德州", "shandong"] },
    { cuisineName: "苏菜", keywords: ["苏", "淮扬", "松鼠", "狮子头", "扬州", "jiangsu"] },
    { cuisineName: "浙菜", keywords: ["浙", "东坡", "龙井", "西湖", "宁波", "zhejiang"] },
    { cuisineName: "闽菜", keywords: ["闽", "佛跳墙", "荔枝肉", "沙茶", "fujian"] },
    { cuisineName: "湘菜", keywords: ["湘", "剁椒", "腊味", "小炒", "毛氏", "hunan"] },
    { cuisineName: "徽菜", keywords: ["徽", "臭鳜", "毛豆腐", "黄山", "anhui"] }
];

/**
 * 根据菜谱内容推断菜系（八大菜系/其他）。
 * @param {{name:string,category:string,nutritionTags:Array<string>}} recipe - 菜谱对象
 * @returns {string}
 */
function inferCuisineByRecipe(recipe) {
    const mergedText = [
        String(recipe?.name ?? ""),
        String(recipe?.category ?? ""),
        ...(Array.isArray(recipe?.nutritionTags) ? recipe.nutritionTags : [])
    ]
        .join(" ")
        .toLowerCase();

    for (const rule of CUISINE_KEYWORD_RULES) {
        if (rule.keywords.some((keywordItem) => mergedText.includes(String(keywordItem).toLowerCase()))) {
            return rule.cuisineName;
        }
    }

    return "其他";
}

/**
 * 按当前“激活菜系”过滤菜谱列表。
 * @param {Array<object>} recipeList - 原始菜谱数组
 * @returns {Array<object>}
 */
function getRecipesByActiveCuisine(recipeList) {
    const sourceList = Array.isArray(recipeList) ? recipeList : [];

    if (recipeLibraryActiveCuisine === "全部菜系") {
        return sourceList;
    }

    if (recipeLibraryActiveCuisine === "其他") {
        return sourceList.filter((recipe) => inferCuisineByRecipe(recipe) === "其他");
    }

    return sourceList.filter((recipe) => inferCuisineByRecipe(recipe) === recipeLibraryActiveCuisine);
}

/**
 * 获取菜谱库当前菜系下的全部分类（不再附带“全部”按钮）。
 * @returns {Array<string>}
 */
function getRecipeLibraryCategories() {
    // 分类统计改为基于“有效菜谱口径”，与展示口径保持一致，避免“显示数量和筛选数量不一致”。
    const recipeListByCuisine = getRecipesByActiveCuisine(getEffectiveRecipes());

    const categoryList = Array.from(
        new Set(
            recipeListByCuisine
                .map((recipe) => String(recipe.category || "").trim())
                .filter(Boolean)
        )
    );

    return categoryList;
}

/**
 * 设置菜谱库筛选菜系并刷新列表。
 * @param {string} cuisineName - 菜系名
 */
function setRecipeLibraryCuisineFilter(cuisineName) {
    const safeCuisineName = RECIPE_LIBRARY_CUISINE_OPTIONS.includes(cuisineName) ? cuisineName : "全部菜系";
    recipeLibraryActiveCuisine = safeCuisineName;

    // 菜系变化后，分类重置为“全部分类”（内部状态），避免出现“分类与菜系不匹配”的空态。
    recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;
    renderRecipeLibraryList();
}

/**
 * 渲染菜系筛选条（先选菜系，再看菜谱库）。
 */
function renderRecipeCuisineFilters() {
    const cuisineContainer = document.getElementById("recipe-cuisine-filters");
    if (!cuisineContainer) {
        return;
    }

    // 先用文档片段批量构建节点，减少频繁插入导致的重排开销。
    const fragment = document.createDocumentFragment();

    RECIPE_LIBRARY_CUISINE_OPTIONS.forEach((cuisineName) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "recipe-cuisine-chip";
        chip.textContent = cuisineName;
        chip.classList.toggle("is-active", recipeLibraryActiveCuisine === cuisineName);
        chip.addEventListener("click", () => {
            setRecipeLibraryCuisineFilter(cuisineName);
        });

        fragment.appendChild(chip);
    });

    // 一次性替换内容，降低渲染抖动。
    cuisineContainer.replaceChildren(fragment);
}

/**
 * 渲染菜系状态提示条。
 * 作用：
 * 1) 明确告诉用户“当前显示的是哪个菜系”；
 * 2) 显示“当前可见数量 / 总数量”，避免误判为数据丢失；
 * 3) 提供“一键回到全部菜系”入口。
 * @param {number} totalCount - 有效菜谱总数
 * @param {number} visibleCount - 当前菜系可见数量
 */
function renderRecipeCuisineStatus(totalCount, visibleCount) {
    const statusTextElement = document.getElementById("recipe-cuisine-status-text");
    const resetButton = document.getElementById("reset-cuisine-filter-btn");
    if (!statusTextElement) {
        return;
    }

    const activeCuisineName = translateNetworkPhraseToChinese(recipeLibraryActiveCuisine || "全部菜系");
    if (recipeLibraryActiveCuisine === "全部菜系") {
        statusTextElement.textContent = `当前显示：${activeCuisineName} · ${visibleCount} 道菜`;
    } else {
        statusTextElement.textContent = `当前显示：${activeCuisineName} · ${visibleCount} / ${totalCount} 道菜`;
    }

    if (resetButton) {
        // 已经是“全部菜系”时禁用按钮，减少无效点击。
        resetButton.disabled = recipeLibraryActiveCuisine === "全部菜系";
    }
}

/**
 * 设置菜谱库筛选分类并刷新列表。
 * @param {string} categoryName - 分类名
 */
function setRecipeLibraryFilter(categoryName) {
    const allCategories = getRecipeLibraryCategories();
    recipeLibraryActiveCategory = allCategories.includes(categoryName) ? categoryName : RECIPE_LIBRARY_ALL_CATEGORY;
    renderRecipeLibraryList();
}

/**
 * 渲染菜谱库分类筛选条（基于当前已选菜系）。
 */
function renderRecipeLibraryFilters() {
    const filterContainer = document.getElementById("recipe-library-filters");
    if (!filterContainer) {
        return;
    }

    filterContainer.innerHTML = "";

    const categories = getRecipeLibraryCategories();
    if (!categories.length) {
        return;
    }

    if (recipeLibraryActiveCategory !== RECIPE_LIBRARY_ALL_CATEGORY && !categories.includes(recipeLibraryActiveCategory)) {
        recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;
    }

    categories.forEach((categoryName) => {
        const displayCategoryName = translateNetworkPhraseToChinese(categoryName);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "recipe-library-filter-chip";
        chip.textContent = displayCategoryName;
        chip.classList.toggle("is-active", recipeLibraryActiveCategory === categoryName);
        chip.addEventListener("click", () => {
            setRecipeLibraryFilter(categoryName);
        });

        filterContainer.appendChild(chip);
    });
}

/**
 * 渲染菜谱库瀑布流卡片（先按菜系，再按分类过滤）。
 */
function renderRecipeLibraryList() {
    const listContainer = document.getElementById("recipe-library-list");
    if (!listContainer) {
        return;
    }

    // 每次渲染都同步刷新菜系筛选条。
    renderRecipeCuisineFilters();

    listContainer.innerHTML = "";

    // 菜谱页单栏改为使用“有效菜谱口径”，尽量保持与旧版“全部栏”的数量体感一致。
    const effectiveRecipes = getEffectiveRecipes();

    // 第二排分类栏已移除：列表展示只按“菜系”过滤，分类始终回到全部。
    recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;

    // 第一步：按菜系过滤。
    const cuisineFilteredRecipes = getRecipesByActiveCuisine(effectiveRecipes);
    renderRecipeCuisineStatus(effectiveRecipes.length, cuisineFilteredRecipes.length);

    if (!effectiveRecipes.length) {
        const emptyCard = document.createElement("article");
        emptyCard.className = "recipe-library-empty-card";
        emptyCard.textContent = "暂无菜谱，点击“新增菜品”开始创建。";
        listContainer.appendChild(emptyCard);
        return;
    }

    // 当前页仅保留菜系筛选，最终可见列表即菜系过滤结果。
    const visibleRecipes = cuisineFilteredRecipes;

    if (!visibleRecipes.length) {
        const displayCuisineName = translateNetworkPhraseToChinese(recipeLibraryActiveCuisine);
        const emptyCategoryCard = document.createElement("article");
        emptyCategoryCard.className = "recipe-library-empty-card";
        emptyCategoryCard.textContent = `当前“${displayCuisineName}”下暂无菜谱。`;
        listContainer.appendChild(emptyCategoryCard);
        return;
    }

    // 用文档片段批量渲染卡片，减少 100+ 次 appendChild 带来的卡顿。
    const fragment = document.createDocumentFragment();

    visibleRecipes.forEach((recipe) => {
        const displayRecipe = getLocalizedRecipeForDisplay(recipe);
        const recipeCuisine = inferCuisineByRecipe(recipe);

        const card = document.createElement("article");
        card.className = "recipe-library-card";

        const header = document.createElement("div");
        header.className = "recipe-library-card-header";

        const title = document.createElement("h5");
        title.className = "recipe-library-card-title";
        title.textContent = displayRecipe.name;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "mini-button recipe-delete-button";
        deleteButton.textContent = "删除";
        deleteButton.addEventListener("click", () => {
            handleDeleteRecipe(recipe.id);
        });

        header.appendChild(title);
        header.appendChild(deleteButton);

        const tagsWrapper = document.createElement("div");
        tagsWrapper.className = "recipe-library-card-tags";

        const cuisineTag = document.createElement("span");
        cuisineTag.className = "recipe-library-category-tag";
        cuisineTag.textContent = recipeCuisine;
        tagsWrapper.appendChild(cuisineTag);

        const categoryTag = document.createElement("span");
        categoryTag.className = "recipe-library-category-tag";
        categoryTag.textContent = displayRecipe.category || "家常菜";
        tagsWrapper.appendChild(categoryTag);

        (displayRecipe.nutritionTags || []).slice(0, 4).forEach((nutritionTagText) => {
            const nutritionTag = document.createElement("span");
            nutritionTag.className = "recipe-library-nutrition-tag";
            nutritionTag.textContent = nutritionTagText;
            tagsWrapper.appendChild(nutritionTag);
        });

        const ingredientsList = document.createElement("ul");
        // 菜谱库列表也按“当前就餐人数”换算，避免与推荐区出现份量口径不一致。
        const scaledIngredientList = getScaledRecipeIngredients(recipe);
        scaledIngredientList.forEach((ingredientItem) => {
            const listItem = document.createElement("li");
            const localizedIngredientName = translateNetworkIngredientName(ingredientItem.name);
            listItem.textContent = `${localizedIngredientName} ${formatQuantity(ingredientItem.quantity)}${ingredientItem.unit}`;
            ingredientsList.appendChild(listItem);
        });

        const nutritionTip = document.createElement("p");
        nutritionTip.textContent = `营养提示：${displayRecipe.nutritionTip}`;

        card.appendChild(header);
        card.appendChild(tagsWrapper);
        card.appendChild(nutritionTip);
        card.appendChild(ingredientsList);
        fragment.appendChild(card);
    });

    // 一次性挂载全部卡片，提升筛选点击时的响应速度。
    listContainer.appendChild(fragment);
}

/**
 * 解析菜谱食材多行文本（每行：名称,数量,单位）。
 * @param {string} rawText - 原始文本
 * @returns {Array<{name:string,quantity:number,unit:string}>|null}
 */
function parseRecipeIngredientsText(rawText) {
    const lines = String(rawText)
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    if (!lines.length) {
        return null;
    }

    const parsedIngredients = [];

    for (const line of lines) {
        const parts = line.split(",").map((part) => part.trim());
        if (parts.length !== 3) {
            return null;
        }

        const name = parts[0];
        const quantity = Number(parts[1]);
        const unit = parts[2];

        if (!name || !unit || !Number.isFinite(quantity) || quantity <= 0) {
            return null;
        }

        parsedIngredients.push({ name, quantity, unit });
    }

    return parsedIngredients;
}

/**
 * 注入应用对话框样式（食材对话框和菜谱对话框复用）。
 */
function ensureDialogStyle() {
    if (document.getElementById("app-dialog-style")) {
        return;
    }

    const style = document.createElement("style");
    style.id = "app-dialog-style";
    style.textContent = `
        dialog.app-dialog {
            width: min(520px, 92vw);
            border: none;
            border-radius: 14px;
            padding: 0;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        dialog.app-dialog::backdrop {
            background: rgba(15, 23, 42, 0.4);
        }

        .app-dialog__body {
            padding: 16px;
        }

        .app-dialog__title {
            margin: 0 0 12px 0;
            font-size: 1.08rem;
        }

        .app-dialog__field {
            display: block;
            margin-bottom: 10px;
        }

        .app-dialog__field span {
            display: inline-block;
            margin-bottom: 5px;
            color: #374151;
            font-size: 0.9rem;
        }

        .app-dialog__field input,
        .app-dialog__field textarea {
            width: 100%;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 0.92rem;
        }

        .app-dialog__field textarea {
            min-height: 96px;
            resize: vertical;
        }

        .app-dialog__helper {
            margin: -4px 0 8px 0;
            color: #64748b;
            font-size: 0.82rem;
        }

        .app-dialog__actions {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
            margin-top: 14px;
        }

        .app-dialog__cancel {
            background: #9ca3af;
        }

        .app-dialog__cancel:hover {
            background: #6b7280;
        }

        .app-dialog__source-tag {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            margin: -4px 0 10px 0;
            padding: 4px 10px;
            border-radius: 999px;
            background: #eef2ff;
            color: #3730a3;
            font-size: 0.8rem;
        }

        .app-dialog__flow-card {
            margin-bottom: 10px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            padding: 10px;
            background: #f8fafc;
        }

        .app-dialog__flow-card h4 {
            margin: 0 0 8px 0;
            color: #0f172a;
            font-size: 0.92rem;
        }

        .app-dialog__ingredients-list,
        .app-dialog__step-list {
            margin: 0;
            padding-left: 18px;
            color: #334155;
            line-height: 1.6;
        }

        .app-dialog__step-list {
            max-height: 40vh;
            overflow-y: auto;
            padding-right: 6px;
        }

        .app-dialog__step-list li,
        .app-dialog__ingredients-list li {
            margin-bottom: 6px;
        }

        .app-dialog__start {
            background: #0f766e;
        }

        .app-dialog__start:hover {
            background: #115e59;
        }
    `;

    document.head.appendChild(style);
}

/**
 * 打开“新增菜谱”对话框。
 * @returns {Promise<{name:string,category:string,nutritionTip:string,nutritionTags:Array<string>,ingredients:Array}|null>}
 */
function openRecipeDialog() {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";

        dialog.innerHTML = `
            <form class="app-dialog__body" novalidate>
                <h3 class="app-dialog__title">新增菜品</h3>

                <label class="app-dialog__field">
                    <span>菜名</span>
                    <input name="name" type="text" required placeholder="例如：青椒土豆丝">
                </label>

                <label class="app-dialog__field">
                    <span>类别</span>
                    <input name="category" type="text" placeholder="例如：家常热菜">
                </label>

                <label class="app-dialog__field">
                    <span>食材（每行：名称,数量,单位）</span>
                    <textarea name="ingredientsText" required placeholder="土豆,1,个&#10;青椒,1,个"></textarea>
                </label>

                <label class="app-dialog__field">
                    <span>营养提示</span>
                    <input name="nutritionTip" type="text" placeholder="例如：富含膳食纤维">
                </label>

                <label class="app-dialog__field">
                    <span>营养标签（逗号分隔）</span>
                    <input name="nutritionTags" type="text" placeholder="例如：高纤维,低脂,家常">
                </label>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__cancel">取消</button>
                    <button type="submit">确认新增</button>
                </div>
            </form>
        `;

        document.body.appendChild(dialog);

        const form = dialog.querySelector("form");
        const cancelButton = dialog.querySelector(".app-dialog__cancel");

        const closeDialog = (result) => {
            dialog.close();
            dialog.remove();
            resolve(result);
        };

        cancelButton.addEventListener("click", () => {
            closeDialog(null);
        });

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog(null);
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = String(form.elements.name.value).trim();
            const category = String(form.elements.category.value).trim() || "家常菜";
            const ingredientsText = String(form.elements.ingredientsText.value).trim();
            const nutritionTip = String(form.elements.nutritionTip.value).trim() || "均衡搭配，注意少油少盐。";
            const nutritionTags = String(form.elements.nutritionTags.value)
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean);

            if (!name) {
                alert("请输入菜名。");
                form.elements.name.focus();
                return;
            }

            const parsedIngredients = parseRecipeIngredientsText(ingredientsText);
            if (!parsedIngredients) {
                alert("食材格式不正确，请按“名称,数量,单位”逐行填写。");
                form.elements.ingredientsText.focus();
                return;
            }

            closeDialog({ name, category, nutritionTip, nutritionTags, ingredients: parsedIngredients });
        });

        dialog.showModal();
    });
}

/**
 * 打开“食材信息”对话框（添加/编辑复用）。
 * 说明：该对话框已经升级到“购买日期 + 存储位置”模型，不再让用户手填到期日。
 * @param {string} title - 标题
 * @param {string} confirmText - 确认按钮文案
 * @param {{name?:string,quantity?:number,unit?:string,purchaseDate?:string,storageLocation?:{type?:string,zone?:string}}} initialData - 初始值
 * @returns {Promise<{name:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string}}|null>}
 */
function openIngredientDialog(title, confirmText, initialData = {}) {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";

        // 预生成标准食材建议列表，便于手动输入时下拉选择。
        const ingredientNameOptions = ingredientCatalog
            .slice(0, 80)
            .map((catalogItem) => `<option value="${catalogItem.name}"></option>`)
            .join("");

        // 初始化时先构造一份安全的默认位置，避免编辑旧数据时字段缺失。
        const initialName = String(initialData.name ?? "").trim();
        const initialLocation = normalizeStorageLocation(initialData.storageLocation, initialName);
        let initialPurchaseDate = String(initialData.purchaseDate ?? "").trim();
        if (!parseLocalDate(initialPurchaseDate)) {
            initialPurchaseDate = formatDateToISO(getTodayStart());
        }

        // 先按当前存储类型渲染分区选项，后续由事件动态切换。
        const initialZoneOptions = getStorageZoneOptionsByType(initialLocation.type)
            .map((zoneOption) => `<option value="${zoneOption.value}" ${zoneOption.value === initialLocation.zone ? "selected" : ""}>${zoneOption.label}</option>`)
            .join("");
        const zoneSelectHtml = initialLocation.type === "room_temp"
            ? `<option value="">无需分区</option>`
            : initialZoneOptions;

        dialog.innerHTML = `
            <form class="app-dialog__body" novalidate>
                <h3 class="app-dialog__title">${title}</h3>

                <label class="app-dialog__field">
                    <span>名称</span>
                    <input name="name" list="ingredient-name-datalist" type="text" required placeholder="例如：牛奶（支持别名）" value="${initialName}">
                </label>
                <datalist id="ingredient-name-datalist">${ingredientNameOptions}</datalist>

                <label class="app-dialog__field">
                    <span>数量</span>
                    <input name="quantity" type="number" min="0.1" step="0.1" required placeholder="例如：2" value="${initialData.quantity ?? ""}">
                </label>

                <label class="app-dialog__field">
                    <span>单位</span>
                    <input name="unit" type="text" required placeholder="例如：盒 / 个 / 克" value="${initialData.unit ?? ""}">
                </label>

                <label class="app-dialog__field">
                    <span>购买日期</span>
                    <input name="purchaseDate" type="date" value="${initialPurchaseDate}">
                </label>

                <label class="app-dialog__field">
                    <span>存储位置</span>
                    <select name="storageType">
                        <option value="room_temp" ${initialLocation.type === "room_temp" ? "selected" : ""}>常温</option>
                        <option value="fridge" ${initialLocation.type === "fridge" ? "selected" : ""}>冷藏</option>
                        <option value="freezer" ${initialLocation.type === "freezer" ? "selected" : ""}>冷冻</option>
                    </select>
                </label>

                <label class="app-dialog__field">
                    <span>分区</span>
                    <select name="storageZone">${zoneSelectHtml}</select>
                </label>

                <p class="app-dialog__helper" id="ingredient-storage-hint"></p>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__cancel">取消</button>
                    <button type="submit">${confirmText}</button>
                </div>
            </form>
        `;

        document.body.appendChild(dialog);

        const form = dialog.querySelector("form");
        const cancelButton = dialog.querySelector(".app-dialog__cancel");
        const nameInput = form.elements.name;
        const unitInput = form.elements.unit;
        const purchaseDateInput = form.elements.purchaseDate;
        const storageTypeSelect = form.elements.storageType;
        const storageZoneSelect = form.elements.storageZone;
        const storageHintElement = dialog.querySelector("#ingredient-storage-hint");

        /**
         * 根据当前“存储类型”重绘分区下拉。
         * @param {string} preferredZone - 优先选中的分区
         */
        const renderDialogZoneOptions = (preferredZone = "") => {
            const selectedType = String(storageTypeSelect.value || "fridge");
            const zoneOptions = getStorageZoneOptionsByType(selectedType);

            storageZoneSelect.innerHTML = "";
            if (!zoneOptions.length) {
                const noZoneOption = document.createElement("option");
                noZoneOption.value = "";
                noZoneOption.textContent = "无需分区";
                storageZoneSelect.appendChild(noZoneOption);
                storageZoneSelect.value = "";
                storageZoneSelect.disabled = true;
                return;
            }

            zoneOptions.forEach((zoneOption) => {
                const optionElement = document.createElement("option");
                optionElement.value = zoneOption.value;
                optionElement.textContent = zoneOption.label;
                storageZoneSelect.appendChild(optionElement);
            });

            storageZoneSelect.disabled = false;
            if (preferredZone && zoneOptions.some((zoneOption) => zoneOption.value === preferredZone)) {
                storageZoneSelect.value = preferredZone;
                return;
            }
            storageZoneSelect.value = zoneOptions[0].value;
        };

        /**
         * 刷新“保存建议”提示：展示临期线、过期线和建议到期日。
         */
        const refreshStorageHint = () => {
            const typedName = String(nameInput.value).trim() || "食材";
            const matchResult = resolveIngredientNameFromCatalog(typedName);
            const canonicalName = matchResult.canonicalName || typedName;
            const location = normalizeStorageLocation(
                {
                    type: String(storageTypeSelect.value || "fridge"),
                    zone: String(storageZoneSelect.value || "")
                },
                canonicalName
            );
            const storageDays = getStorageDays(canonicalName, location);

            let purchaseDateText = String(purchaseDateInput.value || "").trim();
            if (!parseLocalDate(purchaseDateText)) {
                purchaseDateText = formatDateToISO(getTodayStart());
                purchaseDateInput.value = purchaseDateText;
            }

            const purchaseDateObject = parseLocalDate(purchaseDateText) || getTodayStart();
            const suggestedExpiryDateObject = new Date(purchaseDateObject.getTime());
            suggestedExpiryDateObject.setDate(suggestedExpiryDateObject.getDate() + Number(storageDays.expiredDays));
            const suggestedExpiryDateText = formatDateToISO(suggestedExpiryDateObject);

            if (storageHintElement) {
                storageHintElement.textContent = `规则：${storageDays.warningDays} 天临期，${storageDays.expiredDays} 天过期。建议到期日 ${suggestedExpiryDateText}。`;
            }
        };

        // 名称变更时自动补推荐单位和推荐位置。
        nameInput.addEventListener("change", () => {
            const typedName = String(nameInput.value).trim();
            const matchResult = resolveIngredientNameFromCatalog(typedName);
            const canonicalName = matchResult.canonicalName || typedName;
            const recommendedUnit = getRecommendedUnitByIngredientName(canonicalName);
            const recommendedLocation = getSmartStorageLocationByIngredientName(canonicalName);

            if (!String(unitInput.value).trim() || matchResult.canonicalName) {
                unitInput.value = recommendedUnit;
            }

            storageTypeSelect.value = recommendedLocation.type;
            renderDialogZoneOptions(recommendedLocation.zone || "");
            refreshStorageHint();
        });

        // 类型变化时，先重绘分区，再刷新提示。
        storageTypeSelect.addEventListener("change", () => {
            renderDialogZoneOptions("");
            refreshStorageHint();
        });

        // 其余字段变化也会影响提示文案。
        storageZoneSelect.addEventListener("change", refreshStorageHint);
        purchaseDateInput.addEventListener("change", refreshStorageHint);
        unitInput.addEventListener("change", refreshStorageHint);

        // 首次打开时先同步一次分区与提示。
        renderDialogZoneOptions(initialLocation.zone || "");
        refreshStorageHint();

        const closeDialog = (result) => {
            dialog.close();
            dialog.remove();
            resolve(result);
        };

        cancelButton.addEventListener("click", () => {
            closeDialog(null);
        });

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog(null);
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = String(form.elements.name.value).trim();
            const quantity = Number(form.elements.quantity.value);
            const unit = String(form.elements.unit.value).trim();
            let purchaseDate = String(form.elements.purchaseDate.value).trim();

            if (!name) {
                alert("请输入食材名称。");
                form.elements.name.focus();
                return;
            }

            if (!Number.isFinite(quantity) || quantity <= 0) {
                alert("请输入大于 0 的数量。");
                form.elements.quantity.focus();
                return;
            }

            if (!unit) {
                alert("请输入单位，例如“个”或“克”。");
                form.elements.unit.focus();
                return;
            }

            if (!parseLocalDate(purchaseDate)) {
                purchaseDate = formatDateToISO(getTodayStart());
                purchaseDateInput.value = purchaseDate;
            }

            const storageLocation = normalizeStorageLocation(
                {
                    type: String(form.elements.storageType.value || "fridge"),
                    zone: String(form.elements.storageZone.value || "")
                },
                name
            );

            closeDialog({ name, quantity, unit, purchaseDate, storageLocation });
        });

        dialog.showModal();
    });
}

// ==============================
// 九、菜谱增删、菜谱库重置、食材操作
// ==============================

/**
 * 新增菜谱。
 */
async function handleAddRecipe() {
    const formData = await openRecipeDialog();
    if (!formData) {
        return;
    }

    if (recipes.some((recipe) => recipe.name === formData.name)) {
        alert("菜谱名称已存在，请更换名称。");
        return;
    }

    const newRecipe = normalizeRecipe({
        id: getNextRecipeId(),
        name: formData.name,
        category: formData.category,
        baseServings: 1,
        ingredients: formData.ingredients,
        nutritionTip: formData.nutritionTip,
        nutritionTags: formData.nutritionTags
    });

    recipes.push(newRecipe);
    saveRecipesToLocalStorage();
    renderRecipeLibraryList();
    refreshRecommendations();
}

/**
 * 删除菜谱。
 * @param {number} recipeId - 菜谱 id
 */
function handleDeleteRecipe(recipeId) {
    const targetRecipe = recipes.find((recipe) => recipe.id === recipeId);
    if (!targetRecipe) {
        return;
    }

    const confirmed = confirm(`确定删除菜谱“${targetRecipe.name}”吗？`);
    if (!confirmed) {
        return;
    }

    recipes = recipes.filter((recipe) => recipe.id !== recipeId);
    saveRecipesToLocalStorage();
    renderRecipeLibraryList();
    refreshRecommendations();
}

/**
 * 手动重置菜谱库为“八大菜系 + 家常菜”内置版本。
 */
async function handleUpdateRecipeLibraryOnline() {
    const updateButton = document.getElementById("update-recipe-library-btn");
    if (updateButton) {
        updateButton.disabled = true;
        updateButton.textContent = "重置中...";
    }

    try {
        // 二次确认：明确告知用户会覆盖当前菜谱库。
        const confirmed = confirm("将用“八大菜系 + 家常菜（扩展完整版）”覆盖当前菜谱库，是否继续？");
        if (!confirmed) {
            return;
        }

        // 执行重置并刷新界面。
        resetRecipesToBuiltInLibrary();
        recipeLibraryActiveCuisine = "全部菜系";
        recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;
        renderRecipeLibraryList();
        refreshRecommendations();

        alert(`菜谱库已重置完成，当前内置菜谱共 ${recipes.length} 道。`);
    } catch (error) {
        console.error("重置菜谱库失败：", error);
        alert("重置失败，请稍后重试。");
    } finally {
        if (updateButton) {
            updateButton.disabled = false;
            updateButton.textContent = "重置菜谱库";
        }
    }
}

/**
 * 同名合并时，取更早的购买日期（更保守，避免误判为更“新鲜”）。
 * @param {string} dateA - 日期 A
 * @param {string} dateB - 日期 B
 * @returns {string}
 */
function pickEarlierPurchaseDate(dateA, dateB) {
    const parsedA = parseLocalDate(String(dateA || ""));
    const parsedB = parseLocalDate(String(dateB || ""));

    if (!parsedA) {
        return String(dateB || "");
    }
    if (!parsedB) {
        return String(dateA || "");
    }

    return parsedA.getTime() <= parsedB.getTime() ? formatDateToISO(parsedA) : formatDateToISO(parsedB);
}

/**
 * 打开“入库确认卡片”对话框，用户确认后才真正写入库存。
 * @param {{canonicalName:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},suggestedExpiryDate:string,planType:string,sourceLabel:string,originalName:string}} stockInPlan - 入库计划
 * @returns {Promise<boolean>}
 */
function openStockInConfirmDialog(stockInPlan) {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";

        // 根据计划类型给出更直观的操作说明。
        const planTypeTextMap = {
            merge: "用户已确认：合并到已有库存条目",
            separate: "同名不同单位：新增独立库存条目",
            new: "默认策略：新增独立库存条目（不自动合并）"
        };

        const planTypeText = planTypeTextMap[stockInPlan.planType] || "将执行入库操作";

        dialog.innerHTML = `
            <div class="app-dialog__body">
                <h3 class="app-dialog__title">请确认入库信息</h3>

                <div class="app-dialog__field">
                    <span>入库方式</span>
                    <p>${stockInPlan.sourceLabel}</p>
                </div>

                <div class="app-dialog__field">
                    <span>原始输入</span>
                    <p>${stockInPlan.originalName}</p>
                </div>

                <div class="app-dialog__field">
                    <span>标准食材名</span>
                    <p>${stockInPlan.canonicalName}</p>
                </div>

                <div class="app-dialog__field">
                    <span>入库数量</span>
                    <p>${formatQuantity(stockInPlan.quantity)} ${stockInPlan.unit}</p>
                </div>

                <div class="app-dialog__field">
                    <span>购买日期</span>
                    <p>${stockInPlan.purchaseDate}</p>
                </div>

                <div class="app-dialog__field">
                    <span>存储位置</span>
                    <p>${getStorageLocationLabel(stockInPlan.storageLocation)}</p>
                </div>

                <div class="app-dialog__field">
                    <span>建议到期日</span>
                    <p>${stockInPlan.suggestedExpiryDate}</p>
                </div>

                <div class="app-dialog__field">
                    <span>处理规则</span>
                    <p>${planTypeText}</p>
                </div>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__cancel">取消</button>
                    <button type="button" class="app-dialog__confirm">确认入库</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const cancelButton = dialog.querySelector(".app-dialog__cancel");
        const confirmButton = dialog.querySelector(".app-dialog__confirm");

        const closeDialog = (confirmed) => {
            dialog.close();
            dialog.remove();
            resolve(confirmed);
        };

        cancelButton.addEventListener("click", () => closeDialog(false));
        confirmButton.addEventListener("click", () => closeDialog(true));

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog(false);
        });

        dialog.showModal();
    });
}

/**
 * 打开“同名食材处理方式”选择对话框。
 * 说明：
 * 1) 当库存已存在同名同单位食材时，不再自动合并；
 * 2) 默认推荐“新增独立条目”，减少误触导致库存被覆盖；
 * 3) 用户只有明确点击“合并”才会进入合并逻辑。
 * @param {{canonicalName:string,unit:string,existingQuantity:number,existingPurchaseDate:string,existingStorageLabel:string,existingSuggestedExpiryDate:string}} options - 同名冲突信息
 * @returns {Promise<"new"|"merge"|"cancel">}
 */
function openSameNameStockInDecisionDialog(options) {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const canonicalName = String(options?.canonicalName ?? "").trim();
        const unit = String(options?.unit ?? "").trim();
        const existingQuantity = Number(options?.existingQuantity);
        const existingPurchaseDate = String(options?.existingPurchaseDate ?? "").trim();
        const existingStorageLabel = String(options?.existingStorageLabel ?? "").trim();
        const existingSuggestedExpiryDate = String(options?.existingSuggestedExpiryDate ?? "").trim();

        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";

        dialog.innerHTML = `
            <div class="app-dialog__body">
                <h3 class="app-dialog__title">检测到同名库存</h3>
                <p class="app-dialog__helper">为避免误触，默认不自动合并。请选择本次入库方式。</p>

                <div class="app-dialog__field">
                    <span>食材名称</span>
                    <p>${canonicalName}</p>
                </div>

                <div class="app-dialog__field">
                    <span>已有库存</span>
                    <p>${formatQuantity(existingQuantity)} ${unit}</p>
                </div>

                <div class="app-dialog__field">
                    <span>已有记录信息</span>
                    <p>购于 ${existingPurchaseDate || "-"} · ${existingStorageLabel || "-"} · 建议到期 ${existingSuggestedExpiryDate || "-"}</p>
                </div>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__new">新增独立条目（推荐）</button>
                    <button type="button" class="app-dialog__merge">合并到已有库存</button>
                    <button type="button" class="app-dialog__cancel">取消</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const newButton = dialog.querySelector(".app-dialog__new");
        const mergeButton = dialog.querySelector(".app-dialog__merge");
        const cancelButton = dialog.querySelector(".app-dialog__cancel");

        const closeDialog = (result) => {
            dialog.close();
            dialog.remove();
            resolve(result);
        };

        newButton.addEventListener("click", () => closeDialog("new"));
        mergeButton.addEventListener("click", () => closeDialog("merge"));
        cancelButton.addEventListener("click", () => closeDialog("cancel"));

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog("cancel");
        });

        dialog.showModal();
    });
}

/**
 * 构建入库计划（包含标准名解析、单位冲突处理、状态确认）。
 * @param {{name:string,quantity:number,unit:string,purchaseDate?:string,storageLocation?:{type?:string,zone?:string},storageType?:string,storageZone?:string}} formData - 入库表单数据
 * @param {string} sourceLabel - 入库来源标签
 * @returns {Promise<{canonicalName:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},suggestedExpiryDate:string,planType:\"merge\"|\"separate\"|\"new\",sourceLabel:string,originalName:string}|null>}
 */
async function buildStockInPlan(formData, sourceLabel) {
    // 读取并清洗表单字段。
    const originalName = String(formData?.name ?? "").trim();
    const quantity = Number(formData?.quantity);
    let unit = String(formData?.unit ?? "").trim();
    let purchaseDate = String(formData?.purchaseDate ?? "").trim();
    const rawStorageLocation = formData?.storageLocation || {
        type: String(formData?.storageType ?? "").trim(),
        zone: String(formData?.storageZone ?? "").trim()
    };

    // 名称为空时直接提示并终止。
    if (!originalName) {
        alert("请输入食材名称。");
        return null;
    }

    // 数量必须是有效正数。
    if (!Number.isFinite(quantity) || quantity <= 0) {
        alert("请输入大于 0 的数量。");
        return null;
    }

    // 先解析标准食材名（支持别名、纠错和新增到食材库）。
    const canonicalName = await resolveIngredientNameForStockIn(originalName, unit || "个");
    if (!canonicalName) {
        return null;
    }

    // 若用户未填单位，则用食材库推荐单位兜底。
    if (!unit) {
        unit = getRecommendedUnitByIngredientName(canonicalName);
    }

    // 购买日期非法时回退到今天，避免出现 NaN 日期导致状态错乱。
    if (!parseLocalDate(purchaseDate)) {
        purchaseDate = formatDateToISO(getTodayStart());
    }

    // 存储位置统一规范化，保证规则计算稳定。
    const storageLocation = normalizeStorageLocation(rawStorageLocation, canonicalName);
    const suggestedExpiryDate = getIngredientSuggestedExpiryDate({
        name: canonicalName,
        purchaseDate,
        storageLocation
    });

    // 若当前录入按规则已经过期，二次确认后才允许继续入库（用于盘点场景）。
    const previewIngredient = normalizeIngredient({
        id: -1,
        name: canonicalName,
        quantity,
        unit,
        purchaseDate,
        storageLocation
    });
    if (getExpiryStatus(previewIngredient) === "expired") {
        const keepExpired = confirm("当前录入按规则已过期，是否仍继续入库（用于清点）？");
        if (!keepExpired) {
            return null;
        }
    }

    // 先判断是否存在“同名”库存，再细分同单位/不同单位策略。
    const sameNameIngredient = findInventoryIngredientByName(canonicalName);
    const normalizedCanonicalName = normalizeIngredientNameForInventoryMatch(canonicalName);
    const sameNameSameUnitIngredient = ingredients.find(
        (ingredientItem) => normalizeIngredientNameForInventoryMatch(ingredientItem.name) === normalizedCanonicalName && ingredientItem.unit === unit
    );
    let planType = "new";

    if (sameNameIngredient) {
        if (sameNameSameUnitIngredient) {
            // 同名同单位：不自动合并，改为用户显式选择。
            const sameNameDecision = await openSameNameStockInDecisionDialog({
                canonicalName,
                unit,
                existingQuantity: Number(sameNameSameUnitIngredient.quantity),
                existingPurchaseDate: String(sameNameSameUnitIngredient.purchaseDate || ""),
                existingStorageLabel: getStorageLocationLabel(sameNameSameUnitIngredient.storageLocation),
                existingSuggestedExpiryDate: getIngredientSuggestedExpiryDate(sameNameSameUnitIngredient)
            });

            if (sameNameDecision === "cancel") {
                return null;
            }

            // 默认推荐新增独立条目，只有用户明确选择才合并。
            planType = sameNameDecision === "merge" ? "merge" : "new";
        } else {
            // 同名不同单位：直接新增独立条目，避免不同单位被误合并。
            planType = "separate";
        }
    }

    return {
        canonicalName,
        quantity,
        unit,
        purchaseDate,
        storageLocation,
        suggestedExpiryDate,
        planType,
        sourceLabel,
        originalName
    };
}

/**
 * 执行入库计划并写入历史，支持后续撤销。
 * @param {{canonicalName:string,quantity:number,unit:string,purchaseDate:string,storageLocation:{type:string,zone?:string},planType:\"merge\"|\"separate\"|\"new\",sourceLabel:string,originalName:string}} stockInPlan - 入库计划
 */
function applyStockInPlan(stockInPlan) {
    // 入库前先保存快照，供“撤销最近一次”使用。
    const beforeSnapshot = deepClone(ingredients);
    const normalizedTargetName = normalizeIngredientNameForInventoryMatch(stockInPlan.canonicalName);

    // 按计划类型执行入库。
    if (stockInPlan.planType === "merge") {
        const targetIngredient = ingredients.find(
            (ingredientItem) =>
                normalizeIngredientNameForInventoryMatch(ingredientItem.name) === normalizedTargetName
                && ingredientItem.unit === stockInPlan.unit
        );
        if (targetIngredient) {
            targetIngredient.quantity = Number(targetIngredient.quantity) + Number(stockInPlan.quantity);
            // 合并时取更早购买日期，保证状态判断偏保守。
            targetIngredient.purchaseDate = pickEarlierPurchaseDate(targetIngredient.purchaseDate, stockInPlan.purchaseDate);
        }
    } else {
        ingredients.push(
            normalizeIngredient({
                id: getNextIngredientId(),
                name: stockInPlan.canonicalName,
                quantity: stockInPlan.quantity,
                unit: stockInPlan.unit,
                purchaseDate: stockInPlan.purchaseDate,
                storageLocation: stockInPlan.storageLocation
            })
        );
    }

    // 统一做一次标准化，确保兼容字段（如 expiryDate）始终同步。
    ingredients = ingredients.map(normalizeIngredient);

    // 保存库存并刷新界面。
    saveIngredientsToLocalStorage();
    renderIngredients();
    refreshRecommendations();

    // 记录最近入库历史，便于撤销。
    appendStockInHistoryRecord(
        `${stockInPlan.sourceLabel}：${stockInPlan.canonicalName} +${formatQuantity(stockInPlan.quantity)}${stockInPlan.unit}`,
        beforeSnapshot
    );

    alert("入库成功！");
}

/**
 * 统一入库入口：手动和快速都调用该函数。
 * @param {{name:string,quantity:number,unit:string,purchaseDate?:string,storageLocation?:{type?:string,zone?:string}}} formData - 入库数据
 * @param {string} sourceLabel - 入库来源
 * @returns {Promise<boolean>}
 */
async function handleStockInSubmit(formData, sourceLabel) {
    // 先构建计划（包含纠错、校验、冲突判定）。
    const stockInPlan = await buildStockInPlan(formData, sourceLabel);
    if (!stockInPlan) {
        return false;
    }

    // 弹出确认卡片，用户确认后才写入库存。
    const confirmed = await openStockInConfirmDialog(stockInPlan);
    if (!confirmed) {
        return false;
    }

    applyStockInPlan(stockInPlan);
    return true;
}

/**
 * 从快速入库表单读取数据并执行入库。
 */
async function handleQuickStockInSubmit() {
    const quickNameInput = document.getElementById("quick-ingredient-input");
    const quickQuantityInput = document.getElementById("quick-quantity-input");
    const quickUnitSelect = document.getElementById("quick-unit-select");
    const quickPurchaseDateInput = document.getElementById("quick-purchase-date");
    const quickStorageTypeSelect = document.getElementById("quick-storage-type");
    const quickStorageZoneSelect = document.getElementById("quick-storage-zone");

    if (!quickNameInput || !quickQuantityInput || !quickUnitSelect || !quickPurchaseDateInput || !quickStorageTypeSelect || !quickStorageZoneSelect) {
        return;
    }

    const quickName = String(quickNameInput.value).trim();
    const quickUnit = String(quickUnitSelect.value).trim();
    if (!quickName) {
        alert("请先输入食材名称。");
        quickNameInput.focus();
        return;
    }

    const quickFormData = {
        name: quickName,
        quantity: Number(quickQuantityInput.value),
        unit: quickUnit,
        purchaseDate: String(quickPurchaseDateInput.value || "").trim(),
        storageLocation: {
            type: String(quickStorageTypeSelect.value || "fridge"),
            zone: String(quickStorageZoneSelect.value || "")
        }
    };

    const success = await handleStockInSubmit(quickFormData, "快速添加");

    // 仅在入库成功后重置快速表单，避免用户取消后丢输入。
    if (success) {
        quickNameInput.value = "";
        quickQuantityInput.value = "1";
        quickPurchaseDateInput.value = formatDateToISO(getTodayStart());
        quickStorageTypeSelect.value = "fridge";
        renderQuickStorageZoneOptions("middle");
        renderQuickIngredientSuggestions("");
        refreshQuickAutoExpiryDate();
    }
}

/**
 * 一键快速添加常用食材。
 * 说明：用于“鸡蛋/牛奶/番茄/黄瓜”等高频按钮，一次点击即可触发完整入库流程。
 * @param {string} ingredientName - 食材名称
 * @param {string} preferredUnit - 建议单位
 */
async function handleQuickOneTapStockIn(ingredientName, preferredUnit = "个") {
    const cleanName = String(ingredientName).trim();
    if (!cleanName) {
        return;
    }

    // 一键添加默认使用“今天”作为购买日期，并应用智能推荐存储位置。
    const smartLocation = getSmartStorageLocationByIngredientName(cleanName);
    const oneTapFormData = {
        name: cleanName,
        quantity: 1,
        unit: String(preferredUnit).trim() || getRecommendedUnitByIngredientName(cleanName),
        purchaseDate: formatDateToISO(getTodayStart()),
        storageLocation: smartLocation
    };

    const success = await handleStockInSubmit(oneTapFormData, "一键快速添加");
    if (!success) {
        return;
    }

    // 同步把快速面板回填到本次一键项，方便用户连续添加时少操作。
    setQuickIngredientValue(cleanName);
    const quickQuantityInput = document.getElementById("quick-quantity-input");
    const quickPurchaseDateInput = document.getElementById("quick-purchase-date");
    if (quickQuantityInput) {
        quickQuantityInput.value = "1";
    }
    if (quickPurchaseDateInput) {
        quickPurchaseDateInput.value = formatDateToISO(getTodayStart());
    }
    refreshQuickAutoExpiryDate();
}

/**
 * 添加食材：通过手动对话框录入，并走统一防错入库流程。
 */
async function handleAddIngredient() {
    const formData = await openIngredientDialog("添加食材", "下一步：确认添加", {
        quantity: 1,
        unit: "个",
        purchaseDate: formatDateToISO(getTodayStart()),
        storageLocation: { type: "fridge", zone: "middle" }
    });

    if (!formData) {
        return;
    }

    await handleStockInSubmit(formData, "手动入库");
}

/**
 * 编辑食材。
 * @param {number} ingredientId - 食材 id
 */
async function handleEditIngredient(ingredientId) {
    const target = ingredients.find((item) => item.id === ingredientId);
    if (!target) {
        return;
    }

    const formData = await openIngredientDialog("编辑食材", "保存修改", target);
    if (!formData) {
        return;
    }

    const targetIndex = ingredients.findIndex((item) => item.id === ingredientId);
    if (targetIndex === -1) {
        return;
    }

    ingredients[targetIndex] = normalizeIngredient({ id: ingredientId, ...formData });

    saveIngredientsToLocalStorage();
    renderIngredients();
    refreshRecommendations();
}

/**
 * 根据“是否有可撤销记录”刷新撤销删除按钮状态。
 */
function renderUndoDeleteButtonState() {
    const undoDeleteButton = document.getElementById("undo-delete-ingredient-btn");
    if (!undoDeleteButton) {
        return;
    }

    undoDeleteButton.disabled = !lastDeletedIngredientRecord;
}

/**
 * 删除食材。
 * @param {number} ingredientId - 食材 id
 */
function handleDeleteIngredient(ingredientId) {
    const targetIndex = ingredients.findIndex((item) => item.id === ingredientId);
    if (targetIndex === -1) {
        return;
    }

    const target = ingredients[targetIndex];
    const confirmed = confirm(`确定删除食材“${target.name}”吗？`);
    if (!confirmed) {
        return;
    }

    // 记录最近一次删除，用于“撤销删除”恢复。
    lastDeletedIngredientRecord = {
        ingredient: deepClone(target),
        index: targetIndex,
        deletedAt: new Date().toISOString()
    };

    ingredients.splice(targetIndex, 1);

    saveIngredientsToLocalStorage();
    renderIngredients();
    refreshRecommendations();
    renderUndoDeleteButtonState();
}

/**
 * 撤销最近一次删除食材操作。
 */
function handleUndoDeletedIngredient() {
    if (!lastDeletedIngredientRecord || !lastDeletedIngredientRecord.ingredient) {
        alert("当前没有可撤销的删除记录。");
        return;
    }

    const deletedIngredient = normalizeIngredient(lastDeletedIngredientRecord.ingredient);
    const insertIndex = Number(lastDeletedIngredientRecord.index);
    const safeInsertIndex = Number.isFinite(insertIndex) ? Math.min(Math.max(insertIndex, 0), ingredients.length) : ingredients.length;

    ingredients.splice(safeInsertIndex, 0, deletedIngredient);
    lastDeletedIngredientRecord = null;

    saveIngredientsToLocalStorage();
    renderIngredients();
    refreshRecommendations();
    renderUndoDeleteButtonState();
    alert("已恢复最近删除的食材。");
}

/**
 * 一键清空冰箱库存。
 * 业务说明：
 * 1) 仅清空“冰箱里的食材”数据，不改菜谱库、不改忌口等其它设置；
 * 2) 清空后立即联动刷新“今日推荐”，让推荐区同步变为空状态；
 * 3) 使用二次确认，尽量避免误触导致库存被意外清空。
 */
function handleClearFridge() {
    // 若当前本来就没有库存，则直接提示并结束，避免无效写入 localStorage。
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
        alert("冰箱已经是空的了。");
        return;
    }

    // 二次确认：清空动作不可自动恢复（除非你有手动再录入），因此需要明确确认。
    const confirmed = confirm("确定一键清空冰箱里的所有食材吗？");
    if (!confirmed) {
        return;
    }

    // 核心数据变更：把库存数组清空。
    ingredients = [];
    // 清空后“撤销删除”不再可用，避免恢复到不一致状态。
    lastDeletedIngredientRecord = null;

    // 持久化到 localStorage，确保刷新页面后仍是清空状态。
    saveIngredientsToLocalStorage();

    // 先刷新库存卡片区，让“冰箱还是空的”空状态立即显示。
    renderIngredients();

    // 再刷新推荐区：满足“清空冰箱后同步清空今日推荐”。
    // 仅刷新推荐与提醒区域，避免不必要的全量重绘。
    refreshRecommendations(false, { rerenderAllRecipes: false });
    renderUndoDeleteButtonState();

    alert("已清空冰箱食材，今日推荐已同步更新。");
}

// ==============================
// 十、做菜流程：联网步骤 + 流程卡片
// ==============================

/**
 * 将菜名规范化为“流程缓存键”。
 * 说明：
 * 1) 去掉首尾空格；
 * 2) 去掉“网络·”前缀，避免同一菜名出现两个缓存键；
 * 3) 统一转小写，减少大小写造成的重复缓存。
 * @param {string} recipeName - 菜名
 * @returns {string}
 */
function normalizeRecipeNameForFlowCache(recipeName) {
    return String(recipeName ?? "")
        .trim()
        .replace(/^网络·/, "")
        .toLowerCase();
}

/**
 * 规范化步骤数组：去空、去重、去掉常见步骤编号前缀。
 * @param {Array<string>} rawSteps - 原始步骤数组
 * @returns {Array<string>}
 */
function normalizeRecipeFlowSteps(rawSteps) {
    if (!Array.isArray(rawSteps)) {
        return [];
    }

    const result = rawSteps
        .map((stepText) => String(stepText ?? "").trim())
        .filter(Boolean)
        .map((stepText) => stepText.replace(/^(第?\s*\d+\s*步|步骤?\s*\d+|[\d一二三四五六七八九十]+[、.)）])\s*/i, "").trim())
        .map((stepText) => stepText.replace(/^[-•·]\s*/, "").trim())
        .filter(Boolean);

    return Array.from(new Set(result));
}

/**
 * 将“长文本做法”拆分为步骤数组。
 * @param {string} instructionText - 原始做法文本
 * @returns {Array<string>}
 */
function splitInstructionTextToSteps(instructionText) {
    const text = String(instructionText ?? "").trim();
    if (!text) {
        return [];
    }

    // 第一阶段：先按换行、分号做粗拆分，兼容大多数接口返回格式。
    let chunks = text
        .replace(/\r/g, "\n")
        .split(/\n+|；|;/)
        .map((item) => item.trim())
        .filter(Boolean);

    // 若仍只有一段，再按句号/叹号/问号做二次拆分。
    if (chunks.length <= 1) {
        chunks = text
            .split(/(?<=[。！？!?\.])\s*/)
            .map((item) => item.trim())
            .filter(Boolean);
    }

    // 若仍只有一段，尝试按“1. / 2、 / 第3步”这类编号拆分。
    if (chunks.length <= 1) {
        chunks = text
            .split(/(?:^|\s)(?:第?\s*\d+\s*步|[1-9]\d*\s*[、.)）])/)
            .map((item) => item.trim())
            .filter(Boolean);
    }

    return normalizeRecipeFlowSteps(chunks);
}

/**
 * 从“未知结构的菜谱对象”中提取步骤列表。
 * @param {object} recipeItem - 原始菜谱对象
 * @returns {Array<string>}
 */
function extractRecipeStepsFromUnknownRecipeItem(recipeItem) {
    if (!recipeItem || typeof recipeItem !== "object") {
        return [];
    }

    const candidateFields = [
        "steps",
        "step",
        "methods",
        "method",
        "procedure",
        "procedures",
        "practice",
        "zuofa",
        "cookSteps",
        "instructions",
        "instruction",
        "desc",
        "description",
        "content",
        "process"
    ];

    for (const fieldName of candidateFields) {
        const fieldValue = recipeItem[fieldName];

        if (Array.isArray(fieldValue)) {
            const arraySteps = fieldValue
                .map((item) => {
                    if (typeof item === "string") {
                        return item;
                    }

                    if (item && typeof item === "object") {
                        return item.step ?? item.content ?? item.desc ?? item.text ?? item.method ?? "";
                    }

                    return "";
                })
                .map((item) => String(item).trim())
                .filter(Boolean);

            const normalizedSteps = normalizeRecipeFlowSteps(arraySteps);
            if (normalizedSteps.length > 0) {
                return normalizedSteps;
            }
        }

        if (typeof fieldValue === "string") {
            const normalizedSteps = splitInstructionTextToSteps(fieldValue);
            if (normalizedSteps.length > 0) {
                return normalizedSteps;
            }
        }
    }

    return [];
}

/**
 * 从未知结构对象中读取菜名文本，用于“命中度排序”。
 * @param {object} recipeItem - 原始菜谱对象
 * @returns {string}
 */
function getRecipeNameFromUnknownRecipeItem(recipeItem) {
    if (!recipeItem || typeof recipeItem !== "object") {
        return "";
    }

    return String(
        recipeItem.name
        ?? recipeItem.title
        ?? recipeItem.caipu
        ?? recipeItem.menu
        ?? recipeItem.recipeName
        ?? ""
    ).trim();
}

/**
 * 判断流程缓存是否仍在有效期内。
 * @param {{updatedAt?:string}} cacheRecord - 缓存记录
 * @returns {boolean}
 */
function isRecipeFlowCacheFresh(cacheRecord) {
    if (!cacheRecord || !cacheRecord.updatedAt) {
        return false;
    }

    const updatedDate = new Date(cacheRecord.updatedAt);
    if (Number.isNaN(updatedDate.getTime())) {
        return false;
    }

    const diffMilliseconds = Date.now() - updatedDate.getTime();
    const diffDays = diffMilliseconds / (24 * 60 * 60 * 1000);
    return diffDays <= RECIPE_FLOW_CACHE_MAX_AGE_DAYS;
}

/**
 * 根据菜名读取流程缓存。
 * @param {string} recipeName - 菜名
 * @returns {{steps:Array<string>,source:string,updatedAt:string}|null}
 */
function getRecipeFlowCacheByName(recipeName) {
    const cacheKey = normalizeRecipeNameForFlowCache(recipeName);
    if (!cacheKey) {
        return null;
    }

    const cacheRecord = recipeFlowCache[cacheKey];
    if (!cacheRecord || !Array.isArray(cacheRecord.steps)) {
        return null;
    }

    if (!isRecipeFlowCacheFresh(cacheRecord)) {
        return null;
    }

    const normalizedSteps = normalizeRecipeFlowSteps(cacheRecord.steps);
    if (!normalizedSteps.length) {
        return null;
    }

    return {
        steps: normalizedSteps,
        source: String(cacheRecord.source ?? "本地缓存").trim() || "本地缓存",
        updatedAt: String(cacheRecord.updatedAt ?? "").trim()
    };
}

/**
 * 写入流程缓存并持久化。
 * @param {string} recipeName - 菜名
 * @param {Array<string>} steps - 步骤数组
 * @param {string} source - 来源说明
 */
function setRecipeFlowCacheByName(recipeName, steps, source) {
    const cacheKey = normalizeRecipeNameForFlowCache(recipeName);
    const normalizedSteps = normalizeRecipeFlowSteps(steps);

    if (!cacheKey || !normalizedSteps.length) {
        return;
    }

    recipeFlowCache[cacheKey] = {
        steps: normalizedSteps,
        source: String(source ?? "联网获取").trim() || "联网获取",
        updatedAt: new Date().toISOString()
    };

    saveRecipeFlowCacheToLocalStorage();
}

/**
 * 从单个中文接口按“菜名”拉取流程。
 * @param {{name:string,urlTemplate:string}} sourceConfig - 接口配置
 * @param {string} recipeName - 菜名
 * @param {number} timeoutMs - 请求超时时间（毫秒）
 * @returns {Promise<{steps:Array<string>,source:string}|null>}
 */
async function fetchRecipeFlowFromSingleChineseSource(sourceConfig, recipeName, timeoutMs = RECIPE_FLOW_REQUEST_TIMEOUT_MS) {
    const sourceUrl = buildChineseSourceUrl(sourceConfig.urlTemplate, recipeName);
    const payload = await fetchJsonWithTimeout(sourceUrl, timeoutMs);
    if (!payload) {
        return null;
    }

    // 通用解析器先尝试提取“菜谱对象数组”；若为空，再把 payload 本身也作为候选。
    const candidateItems = extractRecipeObjectArrayFromUnknownPayload(payload);
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        candidateItems.unshift(payload);
    }

    if (!candidateItems.length) {
        return null;
    }

    const targetName = normalizeRecipeNameForFlowCache(recipeName);
    let bestMatch = null;
    let bestScore = -1;

    candidateItems.forEach((item) => {
        const steps = extractRecipeStepsFromUnknownRecipeItem(item);
        if (!steps.length) {
            return;
        }

        const candidateName = normalizeRecipeNameForFlowCache(getRecipeNameFromUnknownRecipeItem(item));
        let score = 1;
        if (candidateName && targetName && candidateName === targetName) {
            score = 3;
        } else if (candidateName && targetName && (candidateName.includes(targetName) || targetName.includes(candidateName))) {
            score = 2;
        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = steps;
        }
    });

    if (!bestMatch) {
        return null;
    }

    return {
        steps: bestMatch,
        source: `${sourceConfig.name}（联网）`
    };
}

/**
 * 从中文接口列表中并发拉取流程。
 * 说明：
 * 1) 旧逻辑是“逐个 source 串行重试”，最坏等待是 N * timeout；
 * 2) 这里改为并发请求，整体等待约等于“最慢那个 source 的 timeout”，显著降时延；
 * 3) 结果仍按 CHINESE_RECIPE_SOURCE_LIST 的顺序优先级挑选，保持来源策略稳定。
 * @param {string} recipeName - 菜名
 * @param {number} timeoutMs - 请求超时时间（毫秒）
 * @returns {Promise<{steps:Array<string>,source:string}|null>}
 */
async function fetchRecipeFlowFromChineseSources(recipeName, timeoutMs = RECIPE_FLOW_REQUEST_TIMEOUT_MS) {
    const cleanName = String(recipeName).trim();
    if (!cleanName) {
        return null;
    }

    // 并发请求所有中文源：单次点击不再因“前一个源超时后才试下一个”而线性变慢。
    const resultList = await Promise.all(
        CHINESE_RECIPE_SOURCE_LIST.map((sourceConfig) => fetchRecipeFlowFromSingleChineseSource(sourceConfig, cleanName, timeoutMs))
    );

    // 仍按配置顺序取第一个可用结果，保证来源优先级与旧版本一致。
    for (const resultItem of resultList) {
        if (resultItem && Array.isArray(resultItem.steps) && resultItem.steps.length > 0) {
            return resultItem;
        }
    }

    return null;
}

/**
 * 从 TheMealDB 拉取流程（兜底源）。
 * @param {string} recipeName - 菜名
 * @param {number} timeoutMs - 请求超时时间（毫秒）
 * @returns {Promise<{steps:Array<string>,source:string}|null>}
 */
async function fetchRecipeFlowFromTheMealDB(recipeName, timeoutMs = RECIPE_FLOW_REQUEST_TIMEOUT_MS) {
    const cleanName = String(recipeName ?? "").trim();
    if (!cleanName) {
        return null;
    }

    const requestUrl = `${NETWORK_RECIPE_API_BASE_URL}/search.php?s=${encodeURIComponent(cleanName)}`;
    const payload = await fetchJsonWithTimeout(requestUrl, timeoutMs);
    const mealArray = Array.isArray(payload?.meals) ? payload.meals : [];
    if (!mealArray.length) {
        return null;
    }

    const firstMeal = mealArray[0];
    const rawInstructions = String(firstMeal?.strInstructions ?? "").trim();
    const steps = splitInstructionTextToSteps(rawInstructions);
    if (!steps.length) {
        return null;
    }

    return {
        steps,
        source: "TheMealDB（联网）"
    };
}

/**
 * 并发拉取“做菜流程”网络数据，并按优先级返回。
 * 优先级规则：
 * 1) 优先中文源（更贴合中文用户阅读习惯）；
 * 2) 中文源都失败时，再回退 TheMealDB。
 * @param {string} recipeName - 菜名
 * @param {number} timeoutMs - 单请求超时时间（毫秒）
 * @returns {Promise<{steps:Array<string>,source:string}|null>}
 */
async function fetchRecipeFlowFromNetwork(recipeName, timeoutMs = RECIPE_FLOW_REQUEST_TIMEOUT_MS) {
    const cleanName = String(recipeName ?? "").trim();
    if (!cleanName) {
        return null;
    }

    // 两路并发发起：避免“先等中文源超时，再等英文源超时”的串行叠加。
    const chinesePromise = fetchRecipeFlowFromChineseSources(cleanName, timeoutMs);
    const mealDbPromise = fetchRecipeFlowFromTheMealDB(cleanName, timeoutMs);

    // 先看中文源结果：若成功直接返回，保持中文优先策略。
    const chineseResult = await chinesePromise;
    if (chineseResult && Array.isArray(chineseResult.steps) && chineseResult.steps.length > 0) {
        return chineseResult;
    }

    // 中文失败后再取兜底结果；由于已并发启动，这里通常无需再完整等待一个 timeout。
    const mealDbResult = await mealDbPromise;
    if (mealDbResult && Array.isArray(mealDbResult.steps) && mealDbResult.steps.length > 0) {
        return mealDbResult;
    }

    return null;
}

/**
 * 构建本地兜底步骤：当联网失败时仍可给用户可执行流程。
 * @param {{name:string,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱
 * @returns {Array<string>}
 */
function buildFallbackRecipeSteps(recipe) {
    const scaledIngredients = getScaledRecipeIngredients(recipe);
    const ingredientPreview = scaledIngredients
        .slice(0, 6)
        .map((item) => `${item.name}${formatQuantity(item.quantity)}${item.unit}`)
        .join("、");

    const stepList = [
        `准备食材：${ingredientPreview || "按菜谱准备食材"}，并清洗切配。`,
        "热锅后加入适量油，先下不易熟食材翻炒至断生。",
        "加入其余食材继续翻炒，按口味加入盐、生抽等调味。",
        "食材成熟后关火装盘，出锅前可少量试味调整咸淡。"
    ];

    return normalizeRecipeFlowSteps(stepList);
}

/**
 * 获取菜谱流程数据（本地步骤 -> 缓存 -> 联网 -> 兜底）。
 * @param {{name:string,steps?:Array<string>,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱对象
 * @returns {Promise<{steps:Array<string>,source:string}>}
 */
async function getRecipeFlowData(recipe) {
    // 第一优先级：菜谱对象里已有 steps（后续支持手动维护时可直接复用）。
    const localSteps = normalizeRecipeFlowSteps(recipe?.steps);
    if (localSteps.length > 0) {
        return { steps: localSteps, source: "菜谱库内置流程" };
    }

    // 第二优先级：读取本地流程缓存，减少重复联网请求。
    const cacheRecord = getRecipeFlowCacheByName(recipe?.name);
    if (cacheRecord) {
        return { steps: cacheRecord.steps, source: cacheRecord.source || "本地缓存流程" };
    }

    // 第三优先级：联网获取（中文源 + TheMealDB 并发）。
    // 为了避免按钮长时间“加载流程中...”，这里加入界面等待预算。
    const networkFlowPromise = fetchRecipeFlowFromNetwork(recipe?.name, RECIPE_FLOW_REQUEST_TIMEOUT_MS)
        .then((networkResult) => {
            // 联网成功后立即写缓存，后续点击可直接命中缓存，基本秒开。
            if (networkResult && Array.isArray(networkResult.steps) && networkResult.steps.length > 0) {
                setRecipeFlowCacheByName(recipe?.name, networkResult.steps, networkResult.source);
            }
            return networkResult;
        })
        .catch(() => null);

    let isUiBudgetTimeout = false;
    let uiBudgetTimerId = null;
    const uiBudgetTimerPromise = new Promise((resolve) => {
        uiBudgetTimerId = window.setTimeout(() => {
            isUiBudgetTimeout = true;
            resolve(null);
        }, RECIPE_FLOW_UI_MAX_WAIT_MS);
    });

    // 先等“联网结果”或“界面等待预算”二者之一。
    const flowResultWithinBudget = await Promise.race([networkFlowPromise, uiBudgetTimerPromise]);
    if (uiBudgetTimerId !== null) {
        clearTimeout(uiBudgetTimerId);
    }
    if (flowResultWithinBudget && Array.isArray(flowResultWithinBudget.steps) && flowResultWithinBudget.steps.length > 0) {
        return flowResultWithinBudget;
    }

    // 若预算已到而网络仍在跑，放后台继续；成功后会写缓存，下一次点击更快。
    if (isUiBudgetTimeout) {
        void networkFlowPromise;
    }

    // 最终兜底：保证无网或弱网时也能在短时间内展示可执行步骤。
    return {
        steps: buildFallbackRecipeSteps(recipe),
        source: isUiBudgetTimeout ? "本地快速流程（联网补全中）" : "本地智能兜底流程"
    };
}

/**
 * 打开“做菜流程小卡片”对话框。
 * @param {{name:string,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱对象
 * @param {{steps:Array<string>,source:string}} flowData - 流程数据
 * @returns {Promise<boolean>} - true 表示用户确认“开始制作并扣减库存”
 */
function openRecipeFlowDialog(recipe, flowData) {
    ensureDialogStyle();

    return new Promise((resolve) => {
        const displayRecipe = getLocalizedRecipeForDisplay(recipe);
        const scaledIngredients = getScaledRecipeIngredients(recipe);
        const normalizedSteps = normalizeRecipeFlowSteps(flowData?.steps);

        const dialog = document.createElement("dialog");
        dialog.className = "app-dialog";
        dialog.innerHTML = `
            <div class="app-dialog__body">
                <h3 class="app-dialog__title">制作流程：${displayRecipe.name || "当前菜谱"}</h3>
                <p class="app-dialog__source-tag">流程来源：${String(flowData?.source ?? "未知来源")}</p>

                <section class="app-dialog__flow-card">
                    <h4>所需食材（按当前几人餐换算）</h4>
                    <ul class="app-dialog__ingredients-list"></ul>
                </section>

                <section class="app-dialog__flow-card">
                    <h4>详细步骤</h4>
                    <ol class="app-dialog__step-list"></ol>
                </section>

                <div class="app-dialog__actions">
                    <button type="button" class="app-dialog__cancel">先不做</button>
                    <button type="button" class="app-dialog__start">开始制作并扣减库存</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const ingredientsListElement = dialog.querySelector(".app-dialog__ingredients-list");
        const stepListElement = dialog.querySelector(".app-dialog__step-list");
        const cancelButton = dialog.querySelector(".app-dialog__cancel");
        const startButton = dialog.querySelector(".app-dialog__start");

        // 渲染食材清单。
        scaledIngredients.forEach((ingredientItem) => {
            const listItem = document.createElement("li");
            listItem.textContent = `${ingredientItem.name} ${formatQuantity(ingredientItem.quantity)}${ingredientItem.unit}`;
            ingredientsListElement.appendChild(listItem);
        });

        if (!scaledIngredients.length) {
            const listItem = document.createElement("li");
            listItem.textContent = "当前菜谱未配置食材清单，请按实际情况准备。";
            ingredientsListElement.appendChild(listItem);
        }

        // 渲染步骤列表。
        normalizedSteps.forEach((stepText) => {
            const listItem = document.createElement("li");
            listItem.textContent = stepText;
            stepListElement.appendChild(listItem);
        });

        // 极端情况下仍无步骤，补一条提醒，避免空白卡片。
        if (!normalizedSteps.length) {
            const listItem = document.createElement("li");
            listItem.textContent = "暂无详细步骤，建议按家常做法处理并注意火候。";
            stepListElement.appendChild(listItem);
        }

        const closeDialog = (shouldConsume) => {
            dialog.close();
            dialog.remove();
            resolve(shouldConsume);
        };

        cancelButton.addEventListener("click", () => closeDialog(false));
        startButton.addEventListener("click", () => closeDialog(true));

        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            closeDialog(false);
        });

        dialog.showModal();
    });
}

/**
 * “做这道菜”主流程：
 * 1) 先加载流程（本地/缓存/联网）；
 * 2) 弹出流程小卡片；
 * 3) 用户确认后再扣减库存。
 * @param {{name:string,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱对象
 * @returns {Promise<boolean>}
 */
async function handleCookRecipeWithFlowCard(recipe) {
    const flowData = await getRecipeFlowData(recipe);
    const shouldConsume = await openRecipeFlowDialog(recipe, flowData);

    if (!shouldConsume) {
        return false;
    }

    return consumeRecipe(recipe);
}

// ==============================
// 十一、做这道菜：真实扣减
// ==============================

/**
 * 做菜扣减逻辑：
 * 1) 食材名完全匹配，且只操作第一个同名库存项；
 * 2) 任一食材不足则整体失败，不部分扣减；
 * 3) 扣减后 <= 0 的食材自动删除。
 * @param {{name:string,ingredients:Array<{name:string,quantity:number,unit:string}>}} recipe - 菜谱对象
 * @returns {boolean}
 */
function consumeRecipe(recipe) {
    if (!recipe || !Array.isArray(recipe.ingredients)) {
        alert("食材不足，无法制作");
        return false;
    }

    if (hasTabooIngredientInRecipe(recipe)) {
        alert("当前菜谱包含你的忌口食材，已阻止制作。");
        return false;
    }

    const consumePlan = new Map();
    const scaledIngredients = getScaledRecipeIngredients(recipe);

    for (const neededIngredient of scaledIngredients) {
        const inventoryItem = findInventoryIngredientByName(neededIngredient.name);

        if (!inventoryItem) {
            alert("食材不足，无法制作");
            return false;
        }

        if (getExpiryStatus(inventoryItem) === "expired") {
            alert("存在过期食材，无法制作");
            return false;
        }

        if (inventoryItem.unit !== neededIngredient.unit) {
            alert("食材不足，无法制作");
            return false;
        }

        const neededQuantity = Number(neededIngredient.quantity);
        if (!Number.isFinite(neededQuantity) || neededQuantity <= 0) {
            alert("食材不足，无法制作");
            return false;
        }

        const plannedBefore = consumePlan.get(inventoryItem) || 0;
        const plannedAfter = plannedBefore + neededQuantity;

        if (Number(inventoryItem.quantity) < plannedAfter) {
            alert("食材不足，无法制作");
            return false;
        }

        consumePlan.set(inventoryItem, plannedAfter);
    }

    for (const [inventoryItem, plannedQuantity] of consumePlan.entries()) {
        const remainingQuantity = Number(inventoryItem.quantity) - plannedQuantity;
        inventoryItem.quantity = remainingQuantity;

        if (remainingQuantity <= 0) {
            const removeIndex = ingredients.indexOf(inventoryItem);
            if (removeIndex !== -1) {
                ingredients.splice(removeIndex, 1);
            }
        }
    }

    // 扣减成功后记录一次“真实做菜行为”，用于后续无按钮偏好学习。
    recordRecipeCookBehavior(recipe);

    saveIngredientsToLocalStorage();
    renderIngredients();
    // 做菜后只刷新“推荐/临期”视图，不重绘整块“全部菜谱”，减少点击后的卡顿感。
    refreshRecommendations(false, { rerenderAllRecipes: false });
    alert("制作成功！");
    return true;
}

// ==============================
// 十一、事件绑定与初始化
// ==============================

/**
 * 绑定设置区事件（几人餐、忌口）。
 */
function bindSettingsEvents() {
    const householdSizeSelect = document.getElementById("household-size-select");
    if (householdSizeSelect) {
        householdSizeSelect.addEventListener("change", handleHouseholdSizeChange);
    }

    const addTabooButton = document.getElementById("add-taboo-btn");
    if (addTabooButton) {
        addTabooButton.addEventListener("click", handleAddTabooIngredient);
    }

    const tabooInput = document.getElementById("taboo-input");
    if (tabooInput) {
        tabooInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                handleAddTabooIngredient();
            }
        });
    }
}

/**
 * 绑定主功能按钮事件。
 */
function bindMainActionEvents() {
    const addIngredientButton = document.getElementById("add-ingredient-btn");
    if (addIngredientButton) {
        addIngredientButton.addEventListener("click", handleAddIngredient);
    }

    const openManualStockInButton = document.getElementById("open-manual-stock-in-btn");
    if (openManualStockInButton) {
        openManualStockInButton.addEventListener("click", handleAddIngredient);
    }

    const quickStockInButton = document.getElementById("quick-stock-in-btn");
    if (quickStockInButton) {
        quickStockInButton.addEventListener("click", handleQuickStockInSubmit);
    }

    const quickIngredientInput = document.getElementById("quick-ingredient-input");
    if (quickIngredientInput) {
        quickIngredientInput.addEventListener("input", handleQuickIngredientInputChange);
    }

    const quickUnitSelect = document.getElementById("quick-unit-select");
    if (quickUnitSelect) {
        quickUnitSelect.addEventListener("change", refreshQuickAutoExpiryDate);
    }

    const quickPurchaseDateInput = document.getElementById("quick-purchase-date");
    if (quickPurchaseDateInput) {
        quickPurchaseDateInput.addEventListener("change", refreshQuickAutoExpiryDate);
    }

    const quickStorageTypeSelect = document.getElementById("quick-storage-type");
    if (quickStorageTypeSelect) {
        quickStorageTypeSelect.addEventListener("change", () => {
            renderQuickStorageZoneOptions("");
            refreshQuickAutoExpiryDate();
        });
    }

    const quickStorageZoneSelect = document.getElementById("quick-storage-zone");
    if (quickStorageZoneSelect) {
        quickStorageZoneSelect.addEventListener("change", refreshQuickAutoExpiryDate);
    }

    const stockInModeQuickButton = document.getElementById("stock-in-mode-quick-btn");
    if (stockInModeQuickButton) {
        stockInModeQuickButton.addEventListener("click", () => setStockInMode("quick"));
    }

    const stockInModeManualButton = document.getElementById("stock-in-mode-manual-btn");
    if (stockInModeManualButton) {
        stockInModeManualButton.addEventListener("click", () => setStockInMode("manual"));
    }

    const undoLastStockInButton = document.getElementById("undo-last-stock-in-btn");
    if (undoLastStockInButton) {
        undoLastStockInButton.addEventListener("click", handleUndoLastStockIn);
    }

    const clearFridgeButton = document.getElementById("clear-fridge-btn");
    if (clearFridgeButton) {
        clearFridgeButton.addEventListener("click", handleClearFridge);
    }

    const undoDeleteIngredientButton = document.getElementById("undo-delete-ingredient-btn");
    if (undoDeleteIngredientButton) {
        undoDeleteIngredientButton.addEventListener("click", handleUndoDeletedIngredient);
    }

    const refreshRecommendButton = document.getElementById("refresh-recommend");
    if (refreshRecommendButton) {
        // 手动“刷新推荐”只刷新推荐与提醒区，不重绘“全部菜谱”，减少等待时间。
        refreshRecommendButton.addEventListener("click", () => refreshRecommendations(true, { rerenderAllRecipes: false }));
    }

    const openRecipePanelButton = document.getElementById("open-recipe-panel-btn");
    if (openRecipePanelButton) {
        // 主页“菜谱”按钮改为跳转独立页面，而不是页内展开。
        openRecipePanelButton.addEventListener("click", goToRecipeLibraryPage);
    }

    const addRecipeButton = document.getElementById("add-recipe-btn");
    if (addRecipeButton) {
        addRecipeButton.addEventListener("click", handleAddRecipe);
    }

    const updateRecipeLibraryButton = document.getElementById("update-recipe-library-btn");
    if (updateRecipeLibraryButton) {
        updateRecipeLibraryButton.addEventListener("click", handleUpdateRecipeLibraryOnline);
    }

    const resetCuisineFilterButton = document.getElementById("reset-cuisine-filter-btn");
    if (resetCuisineFilterButton) {
        resetCuisineFilterButton.addEventListener("click", () => {
            setRecipeLibraryCuisineFilter("全部菜系");
        });
    }
}

/**
 * 首页“管理菜谱”折叠区懒渲染初始化。
 * 说明：
 * 1) 仅在首页使用，避免初始化时就渲染隐藏的菜谱库大列表；
 * 2) 用户第一次展开“管理菜谱”时再渲染，后续不重复绑定。
 */
function setupHomeRecipeLibraryLazyRender() {
    const recipeCenterDetails = document.getElementById("recipe-center-details");
    if (!recipeCenterDetails) {
        return;
    }

    const handleDetailsToggle = () => {
        if (!recipeCenterDetails.open) {
            return;
        }

        renderRecipeLibraryList();
        recipeCenterDetails.removeEventListener("toggle", handleDetailsToggle);
    };

    recipeCenterDetails.addEventListener("toggle", handleDetailsToggle);

    // 若用户或浏览器恢复状态导致默认就是展开态，初始化时立即补渲染一次。
    if (recipeCenterDetails.open) {
        handleDetailsToggle();
    }
}

/**
 * 首次进入页面时，分帧触发推荐刷新。
 * 目标：
 * 1) 先让首屏静态内容尽快可见，减少“白屏等待”体感；
 * 2) 再在下一帧计算推荐，降低主线程首帧压力。
 */
function scheduleInitialRecommendationRefresh() {
    // requestAnimationFrame 可确保浏览器先完成一次首屏绘制，再执行较重计算。
    if ("requestAnimationFrame" in window) {
        window.requestAnimationFrame(() => {
            refreshRecommendations(false);
        });
        return;
    }

    // 极少数环境的兜底路径。
    setTimeout(() => {
        refreshRecommendations(false);
    }, 0);
}

/**
 * 在首屏可交互后再激活“装饰背景图”加载。
 * 目标：
 * 1) 优先保证文本、按钮和主要交互先可用；
 * 2) 把纯装饰图片的下载/解码延后到空闲阶段，改善进入与刷新体感。
 */
function scheduleDecorMediaActivation() {
    // body 不存在时直接退出，避免极端时序报错。
    if (!document.body) {
        return;
    }

    // 已激活则不重复处理。
    if (document.body.classList.contains("decor-media-ready")) {
        return;
    }

    const activateDecorMedia = () => {
        document.body.classList.add("decor-media-ready");
    };

    // 优先使用空闲回调，避免与主渲染争抢主线程。
    if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => {
            activateDecorMedia();
        }, { timeout: 1200 });
        return;
    }

    // 兼容兜底：稍后激活装饰图。
    setTimeout(() => {
        activateDecorMedia();
    }, 220);
}

/**
 * 应用初始化入口。
 */
function initApp() {
    loadIngredientsFromLocalStorage();
    loadRecipesFromLocalStorage();
    loadSettingsFromLocalStorage();
    loadIngredientCatalogFromLocalStorage();
    // 启动时仅清理历史联网缓存，确保当前只使用内置菜谱库。
    clearLegacyNetworkRecipeCache();
    loadRecipeFlowCacheFromLocalStorage();
    loadRecipePreferenceProfileFromLocalStorage();
    loadStockInHistoryFromLocalStorage();

    // 每次页面初始化都回到“全部菜系 + 全部分类”默认视图。
    // 目的：避免用户上次停留在某个菜系后，误以为“菜谱数量骤减”。
    recipeLibraryActiveCuisine = "全部菜系";
    recipeLibraryActiveCategory = RECIPE_LIBRARY_ALL_CATEGORY;

    bindSettingsEvents();
    bindMainActionEvents();
    bindGlobalNavigationTransitions();

    renderHouseholdSizeControl();
    renderTabooList();
    renderStockInModePanels();
    renderQuickCommonIngredients();
    initializeQuickStockInDefaults();
    renderRecentStockInList();
    renderIngredients();
    // 首页“管理菜谱”面板默认是折叠态，先不渲染重列表，等用户展开再渲染。
    const isRecipesStandalonePage = Boolean(document.querySelector(".recipes-page-wrapper"));
    if (isRecipesStandalonePage) {
        // 独立菜谱页列表可能较长，放到下一帧渲染可减少进入瞬间卡顿。
        if ("requestAnimationFrame" in window) {
            window.requestAnimationFrame(() => {
                renderRecipeLibraryList();
            });
        } else {
            renderRecipeLibraryList();
        }
    } else {
        setupHomeRecipeLibraryLazyRender();
    }
    renderSeasonalContextSummary();
    renderHeroSubtitleDate();
    renderUndoDeleteButtonState();
    scheduleInitialRecommendationRefresh();
    scheduleDecorMediaActivation();
    // 首次进入时，等待用户第一次交互后自动触发一次定位授权，不在首屏加载阶段打断体验。
    setupOneTimeLocationPromptOnFirstInteraction();

    // 天气/节气联网请求改为“空闲时执行”，优先保证首屏渲染与交互速度。
    if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => {
            refreshSeasonalContext(false);
        }, { timeout: 1500 });
    } else {
        setTimeout(() => {
            refreshSeasonalContext(false);
        }, 600);
    }
}

// 页面结构准备完成后再初始化。
document.addEventListener("DOMContentLoaded", initApp);
