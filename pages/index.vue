<template>
  <view class="page">
    <!-- 顶部品牌区 -->
    <view class="hero">
      <view class="brand">
        <image class="logo" src="/static/logo.png" mode="aspectFit" />
        <view class="brandText">
          <text class="name">织梦AI · UI Showcase</text>
          <text class="desc">快速浏览与跳转组件示例</text>
        </view>
      </view>

      <!-- 搜索 -->
      <view class="searchWrap">
        <view class="searchBox">
          <text class="searchIcon">🔎</text>
          <input
            class="searchInput"
            v-model="keyword"
            placeholder="搜索：卡片 / 颜色 / 标题栏..."
            placeholder-class="ph"
            confirm-type="search"
          />
          <view v-if="keyword" class="clearBtn" @click="keyword = ''">清除</view>
        </view>
      </view>

      <!-- 快捷入口 -->
      <view class="quickRow">
        <view class="quickBtn" @click="go('/pages/showcase/dragdeck')">
          <text class="qIcon">🎨</text><text class="qText">颜色</text>
        </view>
        <view class="quickBtn" @click="go('/pages/showcase/button')">
          <text class="qIcon">🧩</text><text class="qText">按钮</text>
        </view>
        <view class="quickBtn" @click="go('/pages/showcase/title')">
          <text class="qIcon">🧷</text><text class="qText">标题栏</text>
        </view>
      </view>
    </view>

    <!-- 内容 -->
    <scroll-view class="content" scroll-y>
      <view v-for="group in filteredGroups" :key="group.title" class="group">
        <view class="groupHead">
          <text class="groupTitle">{{ group.title }}</text>
          <text class="groupSub">{{ group.sub }}</text>
        </view>

        <view class="grid">
          <view
            v-for="item in group.items"
            :key="item.path"
            class="card"
            hover-class="cardHover"
            @click="go(item.path)"
          >
            <view class="cardTop">
              <text class="emoji">{{ item.emoji }}</text>
              <view class="meta">
                <text class="title">{{ item.title }}</text>
                <text class="tip">{{ item.tip }}</text>
              </view>
            </view>
            <view class="cardBottom">
              <text class="path">{{ item.path }}</text>
              <text class="arrow">›</text>
            </view>
          </view>
        </view>
      </view>

      <view class="footer">
        <text class="footText">Made with Zhimo UI · Uni-app Vue3</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

type NavItem = {
  title: string
  tip: string
  emoji: string
  path: string
}

type NavGroup = {
  title: string
  sub: string
  items: NavItem[]
}

const keyword = ref('')

const groups = ref<NavGroup[]>([
  {
    title: '布局类',
    sub: '结构 / 容器 / 排版',
    items: [
      { title: '栅格布局', tip: '布局示例与间距', emoji: '🧱', path: '/pages/showcase/layout' },
      { title: '宫格', tip: '九宫格/菜单', emoji: '🟦', path: '/pages/showcase/gird' },
      { title: '面板', tip: '分组与折叠', emoji: '🗂️', path: '/pages/showcase/panel' },
      { title: '订单', tip: '业务面板示例', emoji: '🧾', path: '/pages/showcase/order_panels' }
    ]
  },
  {
    title: '数据展示',
    sub: '列表 / 卡片 / 滑动',
    items: [
      { title: '列表', tip: '列表项/分割线', emoji: '📋', path: '/pages/showcase/list' },
      { title: '卡片', tip: '卡片布局与阴影', emoji: '🪪', path: '/pages/showcase/card' },
      { title: '滑动组件', tip: '横滑与滚动', emoji: '🧊', path: '/pages/showcase/hscroll' }
    ]
  },
  {
    title: '基础组件',
    sub: '标题栏 / 颜色 / 按钮',
    items: [
      { title: '标题栏', tip: '通用头部布局', emoji: '🧷', path: '/pages/showcase/title' },
      { title: '颜色', tip: '色板与复制', emoji: '🎨', path: '/pages/showcase/color' },
      { title: '按钮', tip: '按钮状态与样式', emoji: '🧩', path: '/pages/showcase/button' }
    ]
  }
])

const filteredGroups = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return groups.value

  const match = (s: string) => s.toLowerCase().includes(kw)

  return groups.value
    .map(g => ({
      ...g,
      items: g.items.filter(i => match(i.title) || match(i.tip) || match(i.path))
    }))
    .filter(g => g.items.length > 0)
})

function go(url: string) {
  uni.navigateTo({ url })
}
</script>

<style scoped>
.page {
  height: 100vh;
  background: #f6f7fb;
  display: flex;
  flex-direction: column;
}

.hero {
  padding: 28rpx 24rpx 18rpx;
  background: #ffffff;
  border-bottom-left-radius: 28rpx;
  border-bottom-right-radius: 28rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.06);
}

.brand {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.logo {
  width: 72rpx;
  height: 72rpx;
  border-radius: 18rpx;
  background: #f0f2f8;
}

.brandText {
  display: flex;
  flex-direction: column;
}

.name {
  font-size: 34rpx;
  font-weight: 700;
  color: #1f2430;
  letter-spacing: 0.5rpx;
}

.desc {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #6b7280;
}

.searchWrap {
  margin-top: 18rpx;
}

.searchBox {
  height: 76rpx;
  border-radius: 22rpx;
  background: #f3f5fa;
  display: flex;
  align-items: center;
  padding: 0 18rpx;
  gap: 12rpx;
}

.searchIcon {
  font-size: 28rpx;
  opacity: 0.7;
}

.searchInput {
  flex: 1;
  height: 76rpx;
  font-size: 28rpx;
  color: #1f2430;
}

.ph {
  color: #9aa3b2;
}

.clearBtn {
  padding: 10rpx 16rpx;
  border-radius: 16rpx;
  background: rgba(0, 0, 0, 0.06);
  font-size: 24rpx;
  color: #374151;
}

.quickRow {
  margin-top: 16rpx;
  display: flex;
  gap: 12rpx;
}

.quickBtn {
  flex: 1;
  height: 70rpx;
  border-radius: 20rpx;
  background: #0b1220;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
}

.qIcon {
  font-size: 26rpx;
}

.qText {
  font-size: 26rpx;
  color: #ffffff;
  font-weight: 600;
}

.content {
  flex: 1;
  padding: 18rpx 20rpx 26rpx;
}

.group {
  margin-top: 18rpx;
}

.groupHead {
  padding: 10rpx 8rpx 14rpx;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.groupTitle {
  font-size: 30rpx;
  font-weight: 800;
  color: #111827;
}

.groupSub {
  font-size: 22rpx;
  color: #6b7280;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
}

.card {
  width: calc(50% - 7rpx);
  border-radius: 22rpx;
  background: #ffffff;
  padding: 18rpx 16rpx;
  box-shadow: 0 10rpx 24rpx rgba(0, 0, 0, 0.06);
}

.cardHover {
  transform: scale(0.99);
  opacity: 0.95;
}

.cardTop {
  display: flex;
  gap: 12rpx;
  align-items: center;
}

.emoji {
  width: 62rpx;
  height: 62rpx;
  border-radius: 18rpx;
  background: #f3f5fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30rpx;
}

.meta {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 28rpx;
  font-weight: 800;
  color: #111827;
}

.tip {
  margin-top: 6rpx;
  font-size: 22rpx;
  color: #6b7280;
}

.cardBottom {
  margin-top: 14rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.path {
  font-size: 20rpx;
  color: #9aa3b2;
  width: 80%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.arrow {
  font-size: 34rpx;
  color: #111827;
  opacity: 0.6;
}

.footer {
  padding: 26rpx 0 10rpx;
  display: flex;
  justify-content: center;
}

.footText {
  font-size: 22rpx;
  color: #9aa3b2;
}
</style>
