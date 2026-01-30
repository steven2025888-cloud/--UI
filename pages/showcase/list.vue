<template>
  <view class="page-wrap">
    <view class="page-header">
	  <z-title title="ZList" desc="单组件列表：只传 items，不用再写 cell 组件。"></z-title>
    </view>

    <view class="page-body">
	  <z-title title="基础" line  :marginLeft="20" ></z-title>
      <z-list :items="basic" @cellClick="onCellClick" />

	  <z-title title="带标题 / 底部" line  :marginLeft="20" ></z-title>
	  
      <z-list title="带标题的列表" footer="底部说明文字" :bottom-border="true" :items="withTitle" />

	  <z-title title="图标 / 右侧文字 / 角标 / 箭头" line  :marginLeft="20" ></z-title>
	  
      <z-list :items="rich" @cellClick="onCellClick" />
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const basic = ref([
  { title: '标题文字' },
  { title: '标题文字', desc: '说明文字' },
  { title: '标题文字', arrow: true },
  { title: '标题文字', rightText: '说明文字', arrow: true },
  { title: '标题文字', badge: '1', arrow: true, bottomLeft: 0 },
])

const withTitle = ref([
  { title: '无点击效果', highlight: false },
  { title: '禁用项', disabled: true, arrow: true },
])

const rich = ref([
  { title: '带图标', icon: '/static/logo.png' },
  { title: '带图标 + 说明', icon: '/static/logo.png', rightText: '说明文字' },
  { title: '消息', icon: '/static/logo.png', badge: '9', arrow: true },
  { title: '小红点', icon: '/static/logo.png', badge: 'dot', arrow: true },
])

function onCellClick(e) {
  // e = { item, index }
}
</script>

<style>
page { font-weight: normal; }
.page-header { padding: 32rpx; }
.page-title { font-size: 40rpx; font-weight: 600; }
.page-desc { margin-top: 12rpx; font-size: 28rpx; color: #7F7F7F; }
.section-title { margin: 24rpx 0 12rpx; padding-left: 32rpx; font-size: 28rpx; color: #7F7F7F; }
.page-body { padding-bottom: 40rpx; }
</style>
