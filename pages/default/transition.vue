\
<template>
  <view class="wrap">
    <view class="page-hd">
      <view class="page-title">Transition</view>
      <view class="page-desc">z-transition 过渡动画（Vue3）。点击按钮切换不同动画。</view>
    </view>

    <view class="btns">
      <view class="btn" @tap="open(['fade'], true)">Fade</view>
      <view class="btn" @tap="open(['slide-top'])">Slide Top</view>
      <view class="btn" @tap="open(['slide-left'])">Slide Left</view>
      <view class="btn" @tap="open(['slide-right'])">Slide Right</view>
      <view class="btn" @tap="open(['slide-bottom'])">Slide Bottom</view>
      <view class="btn" @tap="open(['zoom-in','fade'])">Zoom In</view>
      <view class="btn" @tap="open(['zoom-out','fade'])">Zoom Out</view>
      <view class="btn" @tap="open(['fade'], false)">No Mask</view>
    </view>

    <z-transition v-model="visible" :effects="effects" :duration="320" :custom-style="overlayStyle" @click="visible=false">
      <view class="box">
        <view class="box-title">Hello</view>
        <view class="box-sub">tap to close</view>
      </view>
    </z-transition>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const visible = ref(false)
const effects = ref<any[]>(['fade'])

const overlayStyle = reactive<Record<string, any>>({
  backgroundColor: 'rgba(0,0,0,0.6)'
})

function open(modes: any[], mask: boolean = true) {
  overlayStyle.backgroundColor = mask ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0)'
  // 模拟原 demo 的小延迟，避免连续点击抖动
  setTimeout(() => {
    effects.value = modes
    visible.value = true
  }, 60)
}
</script>

<style scoped>
.wrap { padding: 24rpx; }
.page-hd { padding-bottom: 20rpx; }
.page-title { font-size: 40rpx; font-weight: 800; color: #111; }
.page-desc { margin-top: 10rpx; font-size: 26rpx; color: #666; line-height: 1.6; }

.btns {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.btn {
  padding: 18rpx 20rpx;
  border-radius: 14rpx;
  background: #f2f4f8;
  color: #111;
  font-size: 28rpx;
}

.box {
  width: 260rpx;
  height: 260rpx;
  border-radius: 18rpx;
  background: #6831ff;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.box-title { font-size: 34rpx; font-weight: 800; }
.box-sub { margin-top: 10rpx; font-size: 24rpx; opacity: 0.9; }
</style>
