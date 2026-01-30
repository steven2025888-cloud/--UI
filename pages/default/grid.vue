<template>
  <view class="page">
    <z-title title="Grid" subtitle="z-grid + z-grid-item（线上图标 Yesicon/Iconify）" />

    <view class="card">
      <z-text variant="sub" :pre="true" text="点击图标会复制 icon 名称到剪贴板\n图标来自线上库：api.iconify.design（可用 yesicon 搜索 icon 名）" />
    </view>

    <view class="card">
      <z-grid :columns="3" :border="true" border-color="#E5E7EB" @click="onGridClick">
        <z-grid-item
          v-for="(item, index) in icons"
          :key="item.name"
          :index="index"
          :highlight="true"
        >
          <view class="cell" @click.stop="copy(item.name)">
            <image class="icon" :src="iconUrl(item.name)" mode="aspectFit" />
            <z-text class="name" variant="caption" :lines="2" :text="item.name" />
          </view>
        </z-grid-item>
      </z-grid>
    </view>

    <view class="card">
      <z-text variant="title" text="样式示例" />
      <view class="row mt-12">
        <z-text class="tag" text="columns" />
        <z-text class="tag" text="borderColor" />
        <z-text class="tag" text="square" />
        <z-text class="tag" text="justify" />
      </view>

      <view class="mt-12">
        <z-text variant="sub" text="2 列 / 无边框 / 非正方形" />
      </view>
      <z-grid :columns="2" :border="false" :square="false">
        <z-grid-item v-for="(t, i) in quick" :key="i" :index="i" :highlight="true" background="#F8FAFC">
          <view class="cell2">
            <z-text variant="body" :text="t.title" />
            <z-text variant="caption" class="mt-6" :text="t.desc" />
          </view>
        </z-grid-item>
      </z-grid>
    </view>

    <view style="height: 260rpx" />
  </view>
</template>

<script setup>
import ZGrid from "@/uni_modules/zhimo-ui/components/z-grid/z-grid.vue";
import ZGridItem from "@/uni_modules/zhimo-ui/components/z-grid-item/z-grid-item.vue";
import ZText from "@/uni_modules/zhimo-ui/components/z-text/z-text.vue";

/**
 * 说明：
 * - yesicon 是 Iconify 图标搜索站，你搜到的名字一般是类似：mdi:home / solar:home-2-bold 等
 * - 这里直接用 Iconify 的线上 svg： https://api.iconify.design/{icon}.svg
 */
const icons = [
  { name: "mdi:home" },
  { name: "mdi:account" },
  { name: "mdi:bell" },
  { name: "mdi:cart" },
  { name: "mdi:heart" },
  { name: "mdi:star" },
  { name: "mdi:cog" },
  { name: "mdi:email" },
  { name: "mdi:map-marker" },
];

const quick = [
  { title: "Card", desc: "可放文字/按钮" },
  { title: "List", desc: "非正方形 item" },
  { title: "Tag", desc: "背景色 + 高亮" },
  { title: "Menu", desc: "点击回传 index" },
];

function iconUrl(name) {
  const n = encodeURIComponent(name);
  // 可加 color/width/height 参数（svg 端更稳），这里用默认黑色
  return `https://api.iconify.design/${n}.svg?width=64&height=64`;
}

function copy(text) {
  uni.setClipboardData({
    data: text,
    success() {
      uni.showToast({ title: "已复制", icon: "none" });
    },
  });
}

function onGridClick(e) {
  // e.detail.index
  // 这里保留事件结构，和很多 grid 组件一致
}
</script>

<style scoped>
.page{
  padding: 24rpx;
  box-sizing: border-box;
}

.card{
  margin-top: 22rpx;
  border-radius: 18rpx;
  padding: 18rpx;
  background: #ffffff;
  border: 1px solid rgba(148,163,184,.35);
}

.cell{
  height: 100%;
  padding: 18rpx 10rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.icon{
  width: 56rpx;
  height: 56rpx;
}

.name{
  margin-top: 12rpx;
  text-align: center;
}

.row{ display:flex; flex-direction: row; flex-wrap: wrap; gap: 12rpx; }
.mt-12{ margin-top: 12rpx; }
.mt-6{ margin-top: 6rpx; }

.tag{
  padding: 10rpx 14rpx;
  border-radius: 999rpx;
  background: #F1F5F9;
}

.cell2{
  height: 100%;
  padding: 18rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>
