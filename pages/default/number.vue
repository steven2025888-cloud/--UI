<template>
  <view class="wrap">
    <view class="page-hd">
      <view class="page-title">Number</view>
      <view class="page-desc">普通数字默认 DigitalNumbers；金额(price)自动用 App 常用金额字体（更适合¥/￥）。</view>
    </view>

    <view class="page-bd">
      <z-title title="普通数字（默认 DigitalNumbers）" line />
      <z-number text="88:88" :size="56" :tracking="1" />

      <z-title title="金额（自动格式化 + 自动换字体）" desc='format="price" / type="price" / :price="true" 触发' line />
      <z-number :value="128888.6" format="price" :size="44" />
      <view class="tip">上面这行：自动变成 ¥128,888.60，且字体自动切换为金额常用 system 栈。</view>

      <z-title title="金额字体切换" desc='moneyFont="system"（默认） / moneyFont="mono"（对齐风）' line />
      <z-number :value="1234567.8" type="price" :size="44" money-font="system" />
      <z-number :value="1234567.8" type="price" :size="44" money-font="mono" />

      <z-title title="颜色 / 加粗 / 点击" line />
      <z-number :value="8888" color="#465CFF" :bold="true" />
      <view class="sp"></view>
      <z-number
        :value="count"
        type="price"
        :decimals="0"
        :clickable="true"
        active-color="#ff3b30"
        @click="count++"
      />
      <view class="tip">点击上面金额会自增（按下变色/透明度）。</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const count = ref(88)
</script>

<style scoped>
.wrap { padding: 24rpx; }
.page-hd { padding-bottom: 20rpx; }
.page-title { font-size: 40rpx; font-weight: 800; color: #111; }
.page-desc { margin-top: 10rpx; font-size: 26rpx; color: #666; line-height: 1.6; }
.page-bd { padding-top: 12rpx; }
.tip { margin-top: 10rpx; font-size: 24rpx; color: #888; line-height: 1.6; }
.sp { height: 16rpx; }
</style>
