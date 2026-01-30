<template>
  <view class="page" :style="{ paddingTop: `${top}px` }">
    <z-title title="z-text 演示" subtitle="字体切换 + 换行修复版" />

    <view class="card">
      <z-text variant="title" text="预设样式（更小字号）" />
      <z-text class="mt-8" text="Body：默认 26rpx / 1.55 行高" />
      <z-text variant="sub" class="mt-8" text="Sub：22rpx，适合说明" />
      <z-text variant="caption" class="mt-8" text="Caption：20rpx，适合注释" />
    </view>

    <view class="card">
      <z-text variant="title" text="换行（text 内含 \n）" />
      <z-text class="mt-8" :pre="true" text="第一行：这是一段多行文本\n第二行：用于演示换行显示\n第三行：支持中文/英文混排" />
    </view>

    <view class="card">
      <z-text variant="title" text="字体切换（每个示例单独一行）" />
      <z-text variant="sub" class="mt-8"
        text="⚠️ 若仍看不出变化：请确认 fonts-local.css 的文件名与你放入的字体文件完全一致；并尽量同时放 woff2 + ttf（跨端更稳）。"
      />

      <view class="mt-12 row"><z-text family="system" text="System：中文测试 ABC 123 —— 系统字体栈" /></view>
      <view class="mt-8 row"><z-text family="inter" text="Inter：中文测试 ABC 123 —— Inter" /></view>
      <view class="mt-8 row"><z-text family="roboto" text="Roboto：中文测试 ABC 123 —— Roboto" /></view>
      <view class="mt-8 row"><z-text family="mono" text="Mono：const a = 1; console.log(a);" /></view>
    </view>

    <view class="card">
      <z-text variant="title" text="自定义参数" />
      <z-text class="mt-8" color="#2563eb" :size="28" :weight="700" text="color / size / weight" />
      <z-text class="mt-8" :lineHeight="44" text="lineHeight=44rpx（更松一点）" />
      <z-text class="mt-8" align="center" text="align=center" />
      <z-text class="mt-8" align="right" text="align=right" />
    </view>

    <view class="card">
      <z-text variant="title" text="多行省略（H5/小程序更稳）" />
      <z-text class="mt-8" :lines="2"
        text="这是一段很长很长很长很长很长很长很长很长很长很长很长的文本，用于演示 lines=2 的多行省略效果（H5/小程序支持更好）。"
      />
    </view>

    <view style="height: 260rpx"></view>
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";

const top = ref(0);
onMounted(() => {
  const info = uni.getSystemInfoSync();
  top.value = info.statusBarHeight || 0;
});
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

.row{ width: 100%; }

.mt-8{ margin-top: 8rpx; }
.mt-12{ margin-top: 12rpx; }
</style>
