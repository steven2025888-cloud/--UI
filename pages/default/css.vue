<template>
  <view class="wrap">
    <z-title title="常用 CSS 工具类" line desc="点击卡片复制 class 名；本页只展示效果（不展示代码）。" />

    <view class="search">
      <input class="search-input" v-model="keyword" placeholder="搜索：flex / justify / items / ellipsis / line-2 / text- / bg- ..." />
    </view>

    <view class="tabs">
      <view v-for="c in categories" :key="c.id" class="tab" :class="{ on: active === c.id }" @tap="active = c.id">
        {{ c.name }}
      </view>
    </view>

    <view v-for="group in filteredGroups" :key="group.id" class="section">
      <z-title :title="group.name" line :desc="group.desc" />

      <view class="list">
        <view v-for="it in group.items" :key="it.cls" class="item z-tap" @tap="copy(it.cls)">
          <view class="item-top">
            <text class="cls mono">.{{ it.cls }}</text>
            <text class="desc">{{ it.desc }}</text>
          </view>

          <view class="preview">
            <!-- 布局 -->
            <view v-if="it.preview === 'row'" class="card z-flex z-flex-row z-gap-16 z-p-16 z-bg-soft z-rounded-16">
              <view class="chip z-bg-primary">A</view>
              <view class="chip z-bg-warning">B</view>
              <view class="chip z-bg-success">C</view>
            </view>

            <view v-else-if="it.preview === 'col'" class="card z-flex z-flex-col z-gap-12 z-p-16 z-bg-soft z-rounded-16">
              <view class="rowItem z-bg-primary">Row 1</view>
              <view class="rowItem z-bg-warning">Row 2</view>
              <view class="rowItem z-bg-success">Row 3</view>
            </view>

            <view v-else-if="it.preview === 'between'" class="card z-flex z-items-center z-justify-between z-p-16 z-bg-soft z-rounded-16">
              <view class="chip z-bg-primary">Left</view>
              <view class="chip z-bg-success">Right</view>
            </view>

            <view v-else-if="it.preview === 'center'" class="card z-flex z-items-center z-justify-center z-gap-12 z-p-16 z-bg-soft z-rounded-16">
              <view class="chip z-bg-primary">1</view>
              <view class="chip z-bg-warning">2</view>
              <view class="chip z-bg-success">3</view>
            </view>

            <view v-else-if="it.preview === 'items-center'" class="card z-flex z-items-center z-justify-center z-gap-12 z-p-16 z-bg-soft z-rounded-16 tall">
              <view class="bar z-bg-primary h24"></view>
              <view class="bar z-bg-warning h48"></view>
              <view class="bar z-bg-success h32"></view>
            </view>

            <view v-else-if="it.preview === 'wrap'" class="card z-flex z-flex-wrap z-gap-12 z-p-16 z-bg-soft z-rounded-16">
              <view v-for="n in 10" :key="n" class="pill z-bg-primary">#{{ n }}</view>
            </view>

            <!-- 文字颜色 -->
            <view v-else-if="it.preview === 'textColor'" class="card z-bg-soft z-rounded-16 z-p-16">
              <text class="demoText" :class="it.cls">主文本 / 示例 Text 123 你好</text>
              <text class="z-text-sub z-text-sm">对比：辅助文字</text>
            </view>

            <!-- 对齐 -->
            <view v-else-if="it.preview === 'align'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="alignBox z-bg-white z-rounded-16 z-px-16 z-py-12">
                <text class="demoText" :class="it.cls">对齐演示 Align</text>
              </view>
            </view>

            <!-- 下划线 -->
            <view v-else-if="it.preview === 'underline'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="alignBox z-bg-white z-rounded-16 z-px-16 z-py-12">
                <text class="demoText" :class="it.cls">下划线演示 Underline</text>
              </view>
            </view>

            <!-- 单行省略 -->
            <view v-else-if="it.preview === 'ellipsis'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="ellipsisBox z-bg-white z-rounded-16 z-px-16 z-py-12">
                <text class="demoText z-ellipsis">这是一段很长很长很长很长很长很长的文字，用于演示单行省略号不会溢出容器。</text>
              </view>
            </view>

            <!-- 多行省略 -->
            <view v-else-if="it.preview === 'line2'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="ellipsisBox z-bg-white z-rounded-16 z-px-16 z-py-12">
                <text class="demoText z-line-2">这是一段多行文本，用于演示两行省略号。内容会在第二行末尾出现省略号，适合列表摘要展示。</text>
              </view>
            </view>

            <view v-else-if="it.preview === 'line3'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="ellipsisBox z-bg-white z-rounded-16 z-px-16 z-py-12">
                <text class="demoText z-line-3">这是一段多行文本，用于演示三行省略号。常用于详情简介、消息摘要、商品描述等场景。</text>
              </view>
            </view>

            <!-- 背景色 -->
            <view v-else-if="it.preview === 'bgColor'" class="card z-rounded-16 z-p-16" :class="it.cls">
              <view class="bgRow">
                <text class="bgTag light">WHITE</text>
                <text class="bgTag dark">BLACK</text>
              </view>
            </view>

            <!-- 圆点（完全圆形） -->
            <view v-else-if="it.preview === 'dot'" class="card z-bg-soft z-rounded-16 z-p-16 z-flex z-items-center z-gap-16">
              <view class="z-dot-32 z-bg-primary"></view>
              <view class="z-dot-32 z-bg-warning"></view>
              <view class="z-dot-32 z-bg-success"></view>
              <view class="z-dot-32 z-bg-danger"></view>
              <text class="z-text-sub z-text-sm">以上使用 z-dot-32（宽高一致）</text>
            </view>

            <!-- 间距 -->
            <view v-else-if="it.preview === 'padding'" class="card z-bg-soft z-rounded-16 z-p-12">
              <view class="padBox z-bg-white z-rounded-16" :class="it.cls">
                <text class="demoText">内边距效果</text>
              </view>
            </view>

            <view v-else-if="it.preview === 'mt'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="stack">
                <view class="stackItem z-bg-white z-rounded-16">A</view>
                <view class="stackItem z-bg-white z-rounded-16" :class="it.cls">B（上方间距）</view>
              </view>
            </view>

            <view v-else-if="it.preview === 'mb'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="stack">
                <view class="stackItem z-bg-white z-rounded-16" :class="it.cls">A（下方间距）</view>
                <view class="stackItem z-bg-white z-rounded-16">B</view>
              </view>
            </view>

            <!-- 边框/阴影 -->
            <view v-else-if="it.preview === 'border'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="miscBox z-bg-white z-rounded-16 z-px-16 z-py-12" :class="it.cls">
                <text class="demoText">边框效果</text>
              </view>
            </view>

            <view v-else-if="it.preview === 'shadow'" class="card z-bg-soft z-rounded-16 z-p-16">
              <view class="miscBox z-bg-white z-rounded-16 z-px-16 z-py-12" :class="it.cls">
                <text class="demoText">阴影效果</text>
              </view>
            </view>

            <!-- 默认兜底 -->
            <view v-else class="card z-bg-soft z-rounded-16 z-p-16">
              <text class="demoText">预览未配置</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

type Preview =
  | 'row' | 'col' | 'between' | 'center' | 'items-center' | 'wrap'
  | 'textColor' | 'align' | 'underline' | 'ellipsis' | 'line2' | 'line3'
  | 'bgColor' | 'dot'
  | 'padding' | 'mt' | 'mb'
  | 'border' | 'shadow'

type Item = { cls: string; desc: string; preview: Preview }
type Group = { id: string; name: string; desc?: string; category: string; items: Item[] }
type Cat = { id: string; name: string }

const keyword = ref('')
const active = ref('layout')

const categories: Cat[] = [
  { id: 'layout', name: '布局' },
  { id: 'typography', name: '文字' },
  { id: 'color', name: '颜色' },
  { id: 'spacing', name: '间距' },
  { id: 'misc', name: '其它' }
]

const groups: Group[] = [
  {
    id: 'g-layout',
    name: '布局（Flex）',
    desc: '横排/竖排/两端对齐/居中/垂直居中/换行',
    category: 'layout',
    items: [
      { cls: 'z-flex-row', desc: '横向排列（row）', preview: 'row' },
      { cls: 'z-flex-col', desc: '纵向排列（column）', preview: 'col' },
      { cls: 'z-justify-between', desc: '两端对齐（space-between）', preview: 'between' },
      { cls: 'z-justify-center', desc: '水平居中（center）', preview: 'center' },
      { cls: 'z-items-center', desc: '垂直居中（align-items:center）', preview: 'items-center' },
      { cls: 'z-flex-wrap', desc: '自动换行（wrap）', preview: 'wrap' }
    ]
  },
  {
    id: 'g-typo',
    name: '文字（颜色 / 对齐 / 下划线 / 省略）',
    desc: '重点：颜色、对齐、下划线、单行/多行省略',
    category: 'typography',
    items: [
      { cls: 'z-text-primary', desc: '主色文字', preview: 'textColor' },
      { cls: 'z-text-success', desc: '成功文字', preview: 'textColor' },
      { cls: 'z-text-warning', desc: '警告文字', preview: 'textColor' },
      { cls: 'z-text-danger', desc: '危险文字', preview: 'textColor' },
      { cls: 'z-text-left', desc: '左对齐', preview: 'align' },
      { cls: 'z-text-center', desc: '居中对齐', preview: 'align' },
      { cls: 'z-text-right', desc: '右对齐', preview: 'align' },
      { cls: 'z-underline', desc: '下划线', preview: 'underline' },
      { cls: 'z-ellipsis', desc: '单行省略号', preview: 'ellipsis' },
      { cls: 'z-line-2', desc: '两行省略号', preview: 'line2' },
      { cls: 'z-line-3', desc: '三行省略号', preview: 'line3' }
    ]
  },
  {
    id: 'g-color',
    name: '颜色（背景色 / 圆点）',
    desc: '背景色一眼可见；圆点必须完全正圆',
    category: 'color',
    items: [
      { cls: 'z-bg-primary', desc: '主色背景', preview: 'bgColor' },
      { cls: 'z-bg-success', desc: '成功背景', preview: 'bgColor' },
      { cls: 'z-bg-warning', desc: '警告背景', preview: 'bgColor' },
      { cls: 'z-bg-danger', desc: '危险背景', preview: 'bgColor' },
      { cls: 'z-bg-soft', desc: '浅灰块背景', preview: 'bgColor' },
      { cls: 'z-bg-surface', desc: '页面背景', preview: 'bgColor' },
      { cls: 'z-dot-32', desc: '完全圆形圆点（示例）', preview: 'dot' }
    ]
  },
  {
    id: 'g-spacing',
    name: '间距（Padding / Margin）',
    desc: '卡片/列表常用间距',
    category: 'spacing',
    items: [
      { cls: 'z-p-16', desc: 'padding:16rpx', preview: 'padding' },
      { cls: 'z-px-16', desc: '左右内边距 16rpx', preview: 'padding' },
      { cls: 'z-py-12', desc: '上下内边距 12rpx', preview: 'padding' },
      { cls: 'z-mt-16', desc: 'margin-top:16rpx', preview: 'mt' },
      { cls: 'z-mb-16', desc: 'margin-bottom:16rpx', preview: 'mb' }
    ]
  },
  {
    id: 'g-misc',
    name: '其它（边框 / 阴影）',
    desc: '卡片、弹窗常用',
    category: 'misc',
    items: [
      { cls: 'z-border-1', desc: '1px 边框', preview: 'border' },
      { cls: 'z-border-primary', desc: '主色边框', preview: 'border' },
      { cls: 'z-border-dashed', desc: '虚线边框', preview: 'border' },
      { cls: 'z-shadow-sm', desc: '小阴影', preview: 'shadow' },
      { cls: 'z-shadow-md', desc: '中阴影', preview: 'shadow' }
    ]
  }
]

const filteredGroups = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const inCat = groups.filter((g) => g.category === active.value)
  if (!kw) return inCat
  return inCat
    .map((g) => ({
      ...g,
      items: g.items.filter((it) => it.cls.toLowerCase().includes(kw) || (it.desc || '').toLowerCase().includes(kw))
    }))
    .filter((g) => g.items.length > 0)
})

function copy(cls: string) {
  // @ts-ignore
  uni?.setClipboardData?.({
    data: cls,
    success() {
      // @ts-ignore
      uni?.showToast?.({ title: `已复制：${cls}`, icon: 'none' })
    }
  })
}
</script>

<style lang="scss" scoped>
/* 你已全局引入 zhimo.scss，这里不再 @import，避免覆盖/重复 */

.wrap { padding: 24rpx; }

.search { margin: 14rpx 0 18rpx; }
.search-input { background: #f2f4f8; border-radius: 14rpx; padding: 18rpx 20rpx; font-size: 26rpx; }

.tabs { display: flex; flex-wrap: wrap; gap: 12rpx; margin: 12rpx 0 18rpx; }
.tab { padding: 12rpx 16rpx; border-radius: 999rpx; font-size: 24rpx; background: #f2f4f8; color: #333; }
.tab.on { background: #465cff; color: #fff; }

.section { margin-bottom: 22rpx; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Roboto Mono", monospace; }

.list { display: flex; flex-direction: column; gap: 12rpx; margin-top: 12rpx; }
.item { background: #fff; border-radius: 18rpx; padding: 16rpx; }
.item-top { display: flex; flex-direction: column; gap: 6rpx; }
.cls { font-size: 24rpx; font-weight: 800; color: #111; }
.desc { font-size: 22rpx; color: #666; }

.preview { margin-top: 12rpx; }
.card { width: 100%; }

.chip { padding: 10rpx 14rpx; border-radius: 999rpx; color: #fff; font-size: 22rpx; font-weight: 800; }
.rowItem { padding: 14rpx 16rpx; border-radius: 14rpx; color: #fff; font-size: 24rpx; font-weight: 800; }
.pill { padding: 8rpx 12rpx; border-radius: 999rpx; color: #fff; font-size: 22rpx; font-weight: 800; }

.tall { height: 140rpx; }
.bar { width: 22rpx; border-radius: 999rpx; }
.h24 { height: 24rpx; }
.h32 { height: 32rpx; }
.h48 { height: 48rpx; }

.demoText { font-size: 28rpx; } /* 注意：不设置 color，避免覆盖 z-text-* */

.padBox { min-height: 92rpx; display: flex; align-items: center; justify-content: center; }
.stack { display: flex; flex-direction: column; }
.stackItem { padding: 16rpx; font-size: 24rpx; color: #333; }

.ellipsisBox { width: 100%; overflow: hidden; }
.alignBox { width: 100%; }

.bgRow { display: flex; gap: 12rpx; }
.bgTag { padding: 10rpx 14rpx; border-radius: 999rpx; font-size: 22rpx; font-weight: 800; }
.bgTag.light { color: #fff; border: 1px solid rgba(255,255,255,0.65); }
.bgTag.dark { color: #111; background: rgba(255,255,255,0.82); }

.miscBox { width: 100%; }
</style>
