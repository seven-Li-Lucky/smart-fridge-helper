"use strict";

// ==============================
// 菜谱独立页专属脚本
// 说明：
// 1) 该文件只负责 recipes.html 的展示增强，不改动核心业务存储结构；
// 2) 菜谱数据增删和菜谱库重置仍由 script.js 负责；
// 3) 本文件主要补充“指标统计与搜索筛选”等页面增强能力。
// ==============================

// 与主脚本保持一致的 localStorage 键名，确保两页共享同一份数据。
const RECIPES_STORAGE_KEY_FOR_PAGE = "smartFridgeRecipes";
const INGREDIENTS_STORAGE_KEY_FOR_PAGE = "smartFridgeIngredients";
const SETTINGS_STORAGE_KEY_FOR_PAGE = "smartFridgeSettings";

/**
 * 安全解析 JSON 文本。
 * @param {string|null} rawText - localStorage 取出的原始字符串
 * @param {any} fallbackValue - 解析失败时的兜底值
 * @returns {any}
 */
function safeParseJSONForPage(rawText, fallbackValue) {
    // 没有值时直接返回兜底，避免 JSON.parse 抛错。
    if (!rawText) {
        return fallbackValue;
    }

    try {
        return JSON.parse(rawText);
    } catch (error) {
        console.error("菜谱页 JSON 解析失败：", error);
        return fallbackValue;
    }
}

/**
 * 读取菜谱页统计快照（菜谱数量、库存种类、忌口数量）。
 * @returns {{recipeCount:number,ingredientKindCount:number,tabooCount:number}}
 */
function getRecipePageMetricsSnapshot() {
    // 读取本地菜谱数组。
    const recipes = safeParseJSONForPage(localStorage.getItem(RECIPES_STORAGE_KEY_FOR_PAGE), []);

    // 读取库存数组并计算“食材种类数”（按名称去重）。
    const ingredients = safeParseJSONForPage(localStorage.getItem(INGREDIENTS_STORAGE_KEY_FOR_PAGE), []);
    const ingredientNameSet = new Set(
        Array.isArray(ingredients)
            ? ingredients.map((item) => String(item?.name ?? "").trim()).filter(Boolean)
            : []
    );

    // 读取设置里的忌口数组。
    const settings = safeParseJSONForPage(localStorage.getItem(SETTINGS_STORAGE_KEY_FOR_PAGE), {});
    const tabooList = Array.isArray(settings?.tabooIngredients) ? settings.tabooIngredients : [];

    return {
        recipeCount: Array.isArray(recipes) ? recipes.length : 0,
        ingredientKindCount: ingredientNameSet.size,
        tabooCount: tabooList.length
    };
}

/**
 * 把统计快照渲染到英雄区数字卡片。
 */
function renderRecipePageHeroMetrics() {
    const recipeCountElement = document.getElementById("hero-recipe-count");
    const ingredientKindCountElement = document.getElementById("hero-ingredient-kind-count");
    const tabooCountElement = document.getElementById("hero-taboo-count");

    // 任一节点缺失时直接退出，保证脚本健壮性。
    if (!recipeCountElement || !ingredientKindCountElement || !tabooCountElement) {
        return;
    }

    const metrics = getRecipePageMetricsSnapshot();
    recipeCountElement.textContent = String(metrics.recipeCount);
    ingredientKindCountElement.textContent = String(metrics.ingredientKindCount);
    tabooCountElement.textContent = String(metrics.tabooCount);
}

/**
 * 统一转小写并去空格，便于进行包含匹配搜索。
 * @param {string} textValue - 原文本
 * @returns {string}
 */
function normalizeSearchText(textValue) {
    return String(textValue ?? "").trim().toLowerCase();
}

/**
 * 按关键词过滤菜谱卡片（作用于“我的菜谱库”）。
 * @param {string} keyword - 用户输入关键词
 */
function applyRecipePageSearchFilter(keyword) {
    const normalizedKeyword = normalizeSearchText(keyword);

    // 选择所有可见菜谱卡片节点。
    const cardNodeList = document.querySelectorAll("#recipe-library-list .recipe-library-card");

    cardNodeList.forEach((cardElement) => {
        // 首次过滤时缓存搜索索引文本，后续复用，减少重复字符串计算开销。
        let cardText = cardElement.dataset.searchIndex || "";
        if (!cardText) {
            cardText = normalizeSearchText(cardElement.textContent);
            cardElement.dataset.searchIndex = cardText;
        }

        // 用缓存后的全文本进行包含匹配，命中则显示，未命中则隐藏。
        const isVisible = !normalizedKeyword || cardText.includes(normalizedKeyword);
        cardElement.style.display = isVisible ? "" : "none";
    });
}

/**
 * 绑定搜索输入框事件，实现输入即过滤。
 */
function bindRecipePageSearchEvent() {
    const searchInput = document.getElementById("recipe-page-search-input");
    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", () => {
        applyRecipePageSearchFilter(searchInput.value);
    });
}

/**
 * 观察菜谱容器变化：
 * 1) 当 script.js 重新渲染卡片时，自动重新应用搜索过滤；
 * 2) 同步刷新顶部统计指标，保持数据实时。
 */
function observeRecipeContainerChanges() {
    const libraryContainer = document.getElementById("recipe-library-list");
    const searchInput = document.getElementById("recipe-page-search-input");

    // 没有目标容器时不创建观察器，避免无意义监听。
    if (!libraryContainer) {
        return;
    }

    // 通过 requestAnimationFrame 合并同一帧内的多次变更，避免频繁重复计算。
    let scheduledFrameId = null;
    const runEnhancementTasks = () => {
        scheduledFrameId = null;

        // 每次卡片重绘后重新渲染指标。
        renderRecipePageHeroMetrics();

        // 若搜索框有内容，继续保持当前过滤条件。
        const keyword = searchInput ? searchInput.value : "";
        applyRecipePageSearchFilter(keyword);
    };

    const scheduleEnhancementTasks = () => {
        if (scheduledFrameId !== null) {
            return;
        }

        scheduledFrameId = requestAnimationFrame(runEnhancementTasks);
    };

    const observer = new MutationObserver(() => {
        scheduleEnhancementTasks();
    });

    // 监听子节点变化即可覆盖“新增/删除/重绘”场景。
    observer.observe(libraryContainer, { childList: true, subtree: false });
}

/**
 * 菜谱页初始化入口。
 */
function initRecipesPageEnhancements() {
    // 首次进入先渲染顶部指标。
    renderRecipePageHeroMetrics();

    // 绑定搜索过滤。
    bindRecipePageSearchEvent();

    // 建立 DOM 变化监听，让指标和过滤保持同步。
    observeRecipeContainerChanges();
}

// 页面 DOM 准备好后再执行增强逻辑。
document.addEventListener("DOMContentLoaded", initRecipesPageEnhancements);
