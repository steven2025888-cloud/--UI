<template>
  <view class="page">
    <view class="header">
      <view class="title">Spacer（上下间距）</view>
      <view class="desc">只做“垂直间距”。传 <text class="code">size</text>（数字）即可，单位自动补 <text class="code">rpx</text>，默认 16rpx。</view>
    </view>

    <view class="card">
      <view class="label">最直观的用法（黑块夹住 spacer）</view>

      <view class="block"></view>
      <ui-spacer :size="16" background="#f5f5f5" />
      <view class="block"></view>

      <view class="codebox">
        <text class="code">&lt;view class="block"&gt;&lt;/view&gt;</text>
        <text class="code">&lt;ui-spacer :size="16" background="#f5f5f5" /&gt;</text>
        <text class="code">&lt;view class="block"&gt;&lt;/view&gt;</text>
      </view>
    </view>

    <view class="card">
      <view class="label">不同间距</view>

      <view class="block"></view>
      <ui-spacer :size="8" background="#f5f5f5" />
      <view class="block"></view>

      <view class="block"></view>
      <ui-spacer :size="24" background="#f5f5f5" />
      <view class="block"></view>

      <view class="block"></view>
      <ui-spacer :size="40" background="#f5f5f5" />
      <view class="block"></view>

      <view class="codebox">
        <text class="code">&lt;ui-spacer :size="8" /&gt;</text>
        <text class="code">&lt;ui-spacer :size="24" /&gt;</text>
        <text class="code">&lt;ui-spacer :size="40" /&gt;</text>
      </view>
    </view>

    <view class="card">
      <view class="label">实际业务更常见：不传 background</view>
      <view class="block"></view>
      <ui-spacer :size="32" />
      <view class="block"></view>
      <view class="codebox">
        <text class="code">&lt;ui-spacer :size="32" /&gt;</text>
      </view>
    </view>

    <view class="tip">
      小提示：background 仅用于演示/调试，发布时一般不需要传。
    </view>
  </view>
</template>

<script setup lang="ts">
// uni_modules 组件通常会自动注册；如你项目需要手动引入，可按你的项目规范处理
</script>

<style scoped>
/* 更舒服的通用排版（数字/代码也更好看） */
.page {
  padding: 24rpx;
  background: #f6f7fb;
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue",
    Arial, "Noto Sans", "PingFang SC", "Microsoft YaHei", sans-serif;
}
.header {
  margin-bottom: 18rpx;
}
.title {
  font-size: 36rpx;
  font-weight: 800;
  letter-spacing: 0.4rpx;
}
.desc {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 1.7;
}
.card {
  background: #fff;
  border-radius: 18rpx;
  padding: 20rpx;
  margin-bottom: 18rpx;
}
.label {
  font-size: 26rpx;
  font-weight: 700;
  color: #222;
  margin-bottom: 14rpx;
}
.block {
  background-color: #000;
  height: 100rpx;
  width: 100%;
}
.codebox {
  margin-top: 16rpx;
  padding: 16rpx;
  background: #f2f4f8;
  border-radius: 14rpx;
}
.code {
  display: block;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Roboto Mono", "Noto Sans Mono", monospace;
  font-size: 22rpx;
  color: #333;
  line-height: 1.8;
  font-variant-numeric: tabular-nums;
}
.tip {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #888;
  line-height: 1.7;
}
</style>
