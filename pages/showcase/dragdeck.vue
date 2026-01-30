<template>
  <view class="wrap">
    <view class="page-hd">
      <view class="title">z-dragdeck（纯拖拽版）</view>
      <view class="desc">
        已移除缩放功能，避免 H5 触摸冲突。下面 3 个按钮都可以在舞台中自由拖拽。
      </view>
    </view>

    <view class="stage">
      <z-dragdeck class="layer" :areaStyle="{ width: '100%', height: '100%' }" v-model:x="x1" v-model:y="y1" :zIndex="1">
        <view class="fab" @tap.stop="toast('编辑')"><text class="fab-text">✎</text></view>
      </z-dragdeck>

      <z-dragdeck class="layer" :areaStyle="{ width: '100%', height: '100%' }" v-model:x="x2" v-model:y="y2" :zIndex="2">
        <view class="fab fab-2" @tap.stop="toast('分享')"><text class="fab-text">⇪</text></view>
      </z-dragdeck>

      <z-dragdeck class="layer" :areaStyle="{ width: '100%', height: '100%' }" v-model:x="x3" v-model:y="y3" :zIndex="3">
        <view class="fab fab-3" @tap.stop="toast('新增')"><text class="fab-text">＋</text></view>
      </z-dragdeck>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const x1 = ref(0), y1 = ref(0)
const x2 = ref(0), y2 = ref(200)
const x3 = ref(80), y3 = ref(0)

function toast(title: string) {
  uni.showToast({ title, icon: 'none' })
}
</script>

<style scoped>
.wrap{ min-height: 100vh; background: #f7f8fa; }
.page-hd{ padding: 28rpx 24rpx 12rpx 24rpx; }
.title{ font-size: 38rpx; font-weight: 800; color: #101418; text-align: center; }
.desc{ margin-top: 10rpx; font-size: 24rpx; color: #5D6B78; text-align: center; line-height: 1.5; }

.stage{
  margin: 16rpx 24rpx 0 24rpx;
  height: 760rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  border: 1rpx solid rgba(16,20,24,0.08);
  position: relative;
  overflow: hidden;
}
.layer{ position: absolute; inset: 0; }

.fab{
  width: 108rpx; height: 108rpx; border-radius: 50%;
  background: #465CFF;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 16rpx 40rpx rgba(16,20,24,0.18);
}
.fab-2{ background: #FF7A00; }
.fab-3{ background: #09BE4F; }
.fab-text{ color: #fff; font-size: 44rpx; font-weight: 800; line-height: 1; }
</style>
