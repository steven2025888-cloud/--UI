<template>
  <view class="page" :style="{ paddingTop: `${top}px` }">
    <!-- 背景图：你指定的图片 -->
    <z-bg-image
      image="/static/background.png"
      background="transparent"
      fit="cover"
      :opacity="1"
      overlay="linear-gradient(to bottom, rgba(0,0,0,.35), rgba(0,0,0,.10))"
    />

    <!-- #ifndef H5 -->
    <image
      class="back-icon"
      src="/static/background.png"
      :style="{ top: `${top}px` }"
      @tap="goBack"
    />
    <!-- #endif -->

    <view class="header">
      <text class="title">Background Image</text>
      <text class="sub">Vue3 版组件演示（/static/banner1.png）</text>
    </view>

    <view class="card glass">
      <text class="card-title">方式 1：直接铺满</text>
    </view>

    <view class="card glass">
      <text class="card-title">方式 2：叠加渐变背景</text>
      <text class="card-sub">组件 background 可直接传渐变（无图也能用）</text>
      <z-bg-image
        position="absolute"
        background="linear-gradient(to top right, rgba(238,163,175,.85), rgba(149,214,240,.85))"
        :zIndex="0"
      />
    </view>

    <view class="card soft">
      <text class="card-title" style="color: red;">方式 3：模糊背景（H5）</text>
      <text class="card-sub">blur=10 仅 #ifndef APP-NVUE 生效</text>
      <z-bg-image position="absolute" image="/static/banner1.png" fit="cover" :blur="10" :zIndex="0" :opacity="0.95" />
    </view>

    <view style="height: 300rpx"></view>
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import UiBgImage from "@/uni_modules/zhimo-ui/components/z-bg-image/z-bg-image.vue";

const top = ref(0);

onMounted(() => {
  const info = uni.getSystemInfoSync();
  top.value = info.statusBarHeight || 0;
});

function goBack() {
  uni.navigateBack();
}
</script>

<style scoped>
/* #ifndef APP-NVUE */
page{ background-color: transparent; }
/* #endif */

.page{
  padding: 24rpx;
  box-sizing: border-box;
}

.back-icon{
  width: 60rpx;
  height: 60rpx;
  position: fixed;
  z-index: 10;
  left: 32rpx;
  margin-top: 8rpx;
}

.header{
  padding: 18rpx 8rpx 8rpx;
}
.title{
  font-size: 42rpx;
  font-weight: 800;
  color: #ffffff;
}
.sub{
  margin-top: 10rpx;
  font-size: 26rpx;
  color: rgba(255,255,255,.86);
}

.card{
  margin: 24rpx auto 0;
  width: 700rpx;
  border-radius: 28rpx;
  padding: 22rpx;
  box-sizing: border-box;
  background: rgba(255,255,255,.18);
  border: 1px solid rgba(255,255,255,.22);
  box-shadow: 0 10rpx 40rpx rgba(0,0,0,.25);
  position: relative;
  overflow: hidden;
}
.card.glass{
  backdrop-filter: blur(1px);
}
.card.soft{
  background: rgba(255,255,255,.22);
}
.card-title{
  font-size: 32rpx;
  font-weight: 800;
  color: #ffffff;
}
.card-sub{
  margin-top: 10rpx;
  font-size: 24rpx;
  color: rgba(255,255,255,.86);
  line-height: 1.6;
}
</style>
