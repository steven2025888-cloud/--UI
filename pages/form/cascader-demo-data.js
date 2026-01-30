/**
 * 演示数据：设备分类 → 型号 → 规格
 * 结构：{ label, value, children }
 */
export const deviceOptions = [
  {
    label: "电脑设备",
    value: "pc",
    children: [
      {
        label: "笔记本",
        value: "laptop",
        children: [
          { label: "轻薄款", value: "thin" },
          { label: "性能款", value: "pro" },
          { label: "商务款", value: "biz" }
        ]
      },
      {
        label: "台式机",
        value: "desktop",
        children: [
          { label: "一体机", value: "aio" },
          { label: "主机", value: "tower" }
        ]
      }
    ]
  },
  {
    label: "音频设备",
    value: "audio",
    children: [
      {
        label: "麦克风",
        value: "mic",
        children: [
          { label: "有线", value: "wired" },
          { label: "无线", value: "wireless" }
        ]
      },
      {
        label: "耳机",
        value: "headphone",
        children: [
          { label: "入耳式", value: "in_ear" },
          { label: "头戴式", value: "over_ear" }
        ]
      }
    ]
  },
  {
    label: "灯光设备",
    value: "light",
    children: [
      {
        label: "补光灯",
        value: "fill",
        children: [
          { label: "小型", value: "s" },
          { label: "大型", value: "l" }
        ]
      },
      {
        label: "氛围灯",
        value: "mood",
        children: [
          { label: "RGB", value: "rgb" },
          { label: "暖光", value: "warm" }
        ]
      }
    ]
  }
];

/**
 * lazy 演示：每次根据上一层 value 动态生成下一层
 */
export const lazyRootOptions = [
  { label: "线路", value: "line" },
  { label: "仓库", value: "warehouse" },
  { label: "门店", value: "store" }
];

const pool = {
  root: lazyRootOptions,
  line: [
    { label: "华东线", value: "line_e" },
    { label: "华南线", value: "line_s" }
  ],
  warehouse: [
    { label: "A 仓", value: "wh_a" },
    { label: "B 仓", value: "wh_b" }
  ],
  store: [
    { label: "旗舰店", value: "st_0" },
    { label: "社区店", value: "st_1" }
  ]
};

function makeLeafs(prefix) {
  return Array.from({ length: 6 }).map((_, i) => ({
    label: `${prefix} - 选项 ${i + 1}`,
    value: `${prefix}_${i + 1}`
  }));
}

export async function mockLoad(node, level) {
  // level: 0 开始；加载的是下一层 options，所以这里用 level
  await new Promise((r) => setTimeout(r, 240));

  const key = node ? node.value : "root";
  const base = pool[key];

  // 第 0 层返回固定
  if (!node) return pool.root;

  // 第 1 层返回固定
  if (base && level <= 2) return base;

  // 其它层返回自动生成叶子
  return makeLeafs(key);
}