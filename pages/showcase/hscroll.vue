<template>
  <view class="z-demo">
    <!-- Header -->
    <view class="z-demo__hd">
      <view class="z-demo__title">
        <text class="z-demo__title-text">z-hscroll</text>
        <image class="z-demo__logo" src="/static/logo.png" mode="aspectFit" />
      </view>
      <view class="z-demo__desc">
        横向滚动视图容器：适用于快捷入口、主题导航、横滑卡片等场景。
      </view>
    </view>

    <view class="z-demo__bd">
      <!-- Section A: card rail -->
      <view class="z-section">
        <view class="z-section__hd">
          <text class="z-section__title">灵感卡片</text>
          <text class="z-section__sub">向左滑动查看更多</text>
        </view>

        <z-hscroll :scrollWidth="120" :scrollBarWidth="44" background="rgba(70, 92, 255, .10)" scrollBarColor="#465cff">
          <view class="z-rail">
            <view class="z-card" v-for="(item, index) in cardList" :key="index" @tap="onCardTap(item)">
              <view class="z-card__top">
                <image class="z-card__img" src="/static/logo.png" mode="aspectFit" />
                <view class="z-pill" :class="item.tone">
                  <text class="z-pill__text">{{ item.tag }}</text>
                </view>
              </view>
              <text class="z-card__title">{{ item.title }}</text>
              <text class="z-card__meta">{{ item.meta }}</text>
            </view>
          </view>
        </z-hscroll>
      </view>

      <!-- Section B: entry pages -->
      <view class="z-section">
        <view class="z-section__hd">
          <text class="z-section__title">快捷入口</text>
          <text class="z-section__sub">两行五列，分页横滑</text>
        </view>

        <z-hscroll :scrollWidth="120" :scrollBarWidth="44">
          <view class="z-pages">
            <view class="z-page" v-for="(page, pIndex) in entryPages" :key="pIndex">
              <view class="z-grid-row" v-for="(row, rowIndex) in page" :key="rowIndex" :class="{ 'z-mtop': rowIndex !== 0 }">
                <view class="z-entry" v-for="(item, idx) in row" :key="idx" @tap="onEntryTap(item)">
                  <view class="z-entry__icon">
                    <image class="z-entry__img" src="/static/logo.png" mode="aspectFit" />
                  </view>
                  <text class="z-entry__text">{{ item.text }}</text>
                </view>
              </view>
            </view>
          </view>
        </z-hscroll>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const cardList = ref([
  { tag: 'NEW', tone: 't-blue', title: '探索新主题', meta: '轻量组件 · 更顺滑' },
  { tag: 'HOT', tone: 't-red', title: '热门合集', meta: '横滑卡片 · 常用布局' },
  { tag: 'TIP', tone: 't-amber', title: '交互小技巧', meta: '边缘事件 · 指示条' },
  { tag: 'PRO', tone: 't-green', title: '性能优化', meta: 'nvue BindingX 支持' },
  { tag: 'LAB', tone: 't-purple', title: '样式主题', meta: '变量化 · 易定制' },
  { tag: 'UPD', tone: 't-blue', title: '持续迭代', meta: '更少文件 · 更易维护' },
])

/** 入口数据：准备 20 个，渲染为 2 页（每页 10 个 = 2 行 × 5 列） */
const entryList = ref([
  { text: '发现' }, { text: '关注' }, { text: '消息' }, { text: '任务' }, { text: '收藏' },
  { text: '活动' }, { text: '榜单' }, { text: '钱包' }, { text: '优惠' }, { text: '更多' },

  { text: '会员' }, { text: '权益' }, { text: '积分' }, { text: '礼品' }, { text: '订单' },
  { text: '售后' }, { text: '地址' }, { text: '设置' }, { text: '帮助' }, { text: '关于' },
])

const entryPages = computed(() => {
  const perPage = 10 // 2行*5列
  const cols = 5
  const pages = []
  const list = entryList.value || []
  for (let i = 0; i < list.length; i += perPage) {
    const slice = list.slice(i, i + perPage)
    const rows = []
    for (let r = 0; r < slice.length; r += cols) rows.push(slice.slice(r, r + cols))
    pages.push(rows)
  }
  return pages
})

function onCardTap(item) {
  // 示例：点击卡片
  // console.log(item)
}

function onEntryTap(item) {
  // 示例：点击入口
  // console.log(item)
}
</script>

<style>
/* 统一间距变量（让 UI 更一致） */
:root{
  --z-demo-gap: 24rpx;
  --z-demo-gap-sm: 16rpx;
  --z-demo-radius: 20rpx;
  --z-demo-muted: #7f7f7f;
  --z-demo-text: #222;
}

.z-demo { width: 100%; }

/* Header 更精致一点，但不花哨 */
.z-demo__hd{
  padding: 28rpx 32rpx 22rpx;
}
.z-demo__title{
  display:flex;
  align-items:center;
}
.z-demo__title-text{
  font-size: 40rpx;
  font-weight: 700;
  color: var(--z-demo-text);
  letter-spacing: .5rpx;
}
.z-demo__logo{
  width: 34rpx;
  height: 34rpx;
  margin-left: 12rpx;
  opacity: .9;
}
.z-demo__desc{
  margin-top: 10rpx;
  font-size: 26rpx;
  color: var(--z-demo-muted);
  line-height: 1.5;
}

.z-demo__bd{
  padding: 0 32rpx 32rpx;
}

/* section header */
.z-section{ margin-top: 18rpx; }
.z-section__hd{
  display:flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 18rpx 0 12rpx;
}
.z-section__title{
  font-size: 28rpx;
  font-weight: 700;
  color: var(--z-demo-text);
}
.z-section__sub{
  font-size: 24rpx;
  color: var(--z-demo-muted);
}

/* ---------- A: card rail ---------- */
.z-rail{
  display: inline-flex;
  flex-direction: row;
  align-items: stretch;
  flex-wrap: nowrap;
  padding: 2rpx 0; /* 让阴影不被裁切 */
}

.z-card{
  flex-shrink: 0;
  width: 240rpx;
  border-radius: var(--z-demo-radius);
  padding: 18rpx 18rpx 16rpx;
  margin-right: var(--z-demo-gap-sm);
  background: #fff;
  /* 轻阴影（不指定颜色，保持自然） */
  box-shadow: 0 8rpx 24rpx rgba(0,0,0,.06);
}
.z-card:last-child{ margin-right: 0; }

.z-card__top{
  display:flex;
  align-items:center;
  justify-content: space-between;
}
.z-card__img{
  width: 64rpx;
  height: 64rpx;
  border-radius: 16rpx;
  background: rgba(0,0,0,.03);
}
.z-card__title{
  margin-top: 14rpx;
  font-size: 28rpx;
  font-weight: 700;
  color: var(--z-demo-text);
}
.z-card__meta{
  margin-top: 6rpx;
  font-size: 24rpx;
  color: var(--z-demo-muted);
}

/* pill tag */
.z-pill{
  padding: 6rpx 12rpx;
  border-radius: 999px;
  background: rgba(0,0,0,.06);
}
.z-pill__text{ font-size: 20rpx; font-weight: 700; }

.t-blue{ background: rgba(70,92,255,.12); }
.t-blue .z-pill__text{ color: #465cff; }

.t-red{ background: rgba(255,77,79,.12); }
.t-red .z-pill__text{ color: #ff4d4f; }

.t-amber{ background: rgba(250,173,20,.14); }
.t-amber .z-pill__text{ color: #faad14; }

.t-green{ background: rgba(82,196,26,.14); }
.t-green .z-pill__text{ color: #52c41a; }

.t-purple{ background: rgba(114,46,209,.12); }
.t-purple .z-pill__text{ color: #722ed1; }

/* ---------- B: entry pages ---------- */
.z-pages{ display:flex; flex-direction: row; flex-wrap: nowrap; }
.z-page{ flex-shrink: 0; width: 100%; }

/* 行：保证在一页内 5 列均分且间距一致 */
.z-grid-row{
  width: 100%;
  display:flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
}
.z-mtop{ margin-top: 18rpx; }

.z-entry{
  width: 18.2%; /* 5 列留出间距，视觉更紧凑 */
  display:flex;
  flex-direction: column;
  align-items:center;
  justify-content:center;
  flex-shrink:0;
}
.z-entry__icon{
  width: 92rpx;
  height: 92rpx;
  border-radius: 22rpx;
  background: rgba(0,0,0,.04);
  display:flex;
  align-items:center;
  justify-content:center;
}
.z-entry__img{
  width: 54rpx;
  height: 54rpx;
  opacity: .95;
}
.z-entry__text{
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #666;
  white-space: nowrap;
}
</style>
