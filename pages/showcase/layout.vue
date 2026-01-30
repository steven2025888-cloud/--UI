<template>
  <view class="page">
    <view class="head">
      <text class="title">Zhimo Grid (z-row / z-col)</text>
      <text class="sub">24 栅格 · xs/sm/md/lg/xl 响应式实时生效</text>
    </view>

    <!-- 1) 基础布局 -->
    <view class="sec">
      <text class="sec-title">基础布局</text>
      <z-row>
        <z-col :span="6"><view class="z-col__item z-c__a" /></z-col>
        <z-col :span="6"><view class="z-col__item z-c__b" /></z-col>
        <z-col :span="6"><view class="z-col__item z-c__c" /></z-col>
        <z-col :span="6"><view class="z-col__item z-c__d" /></z-col>
      </z-row>
    </view>

    <!-- 2) 偏移 offset -->
    <view class="sec">
      <text class="sec-title">偏移 offset</text>
      <z-row>
        <z-col :span="6" :offset="6"><view class="z-col__item z-c__a" /></z-col>
        <z-col :span="6"><view class="z-col__item z-c__b" /></z-col>
      </z-row>
    </view>

    <!-- 3) 推拉 push / pull -->
    <view class="sec">
      <text class="sec-title">推拉 push / pull</text>
      <z-row>
        <!-- 让第二块“向左拉”，第一块“向右推”，视觉上交换位置 -->
        <z-col :span="12" :push="12"><view class="z-col__item z-c__c"><text class="txt">push 12</text></view></z-col>
        <z-col :span="12" :pull="12"><view class="z-col__item z-c__d"><text class="txt">pull 12</text></view></z-col>
      </z-row>
    </view>

    <!-- 4) 你指定的响应式参数：始终同一行，比例随屏幕变化 -->
    <view class="sec">
      <text class="sec-title">响应式（四块始终同一行）</text>
      <z-row :wrap="false">
        <z-col :xs="8" :sm="6" :md="4" :lg="3" :xl="1">
          <view class="z-col__item z-color__black" />
        </z-col>
        <z-col :xs="4" :sm="6" :md="8" :lg="9" :xl="11">
          <view class="z-col__item z-color__yellow" />
        </z-col>
        <z-col :xs="4" :sm="6" :md="8" :lg="9" :xl="11">
          <view class="z-col__item z-color__black" />
        </z-col>
        <z-col :xs="8" :sm="6" :md="4" :lg="3" :xl="1">
          <view class="z-col__item z-color__yellow" />
        </z-col>
      </z-row>

      <view class="tips">
        <text class="tip">提示：在 H5 里拖动浏览器宽度、或真机横竖屏切换，比例会实时变化（无需刷新）。</text>
      </view>
    </view>

    <!-- 5) 对齐方式 -->
    <view class="sec">
      <text class="sec-title">对齐方式（justify / align）</text>
      <z-row justify="between" align="center">
        <z-col :span="5"><view class="z-col__item z-c__a" /></z-col>
        <z-col :span="5"><view class="z-col__item z-c__b" /></z-col>
        <z-col :span="5"><view class="z-col__item z-c__c" /></z-col>
        <z-col :span="5"><view class="z-col__item z-c__d" /></z-col>
      </z-row>
    </view>
  </view>
</template>

<script setup lang="ts">
import ZRow from '@/uni_modules/zhimo-ui/components/z-layout/z-row.vue'
import ZCol from '@/uni_modules/zhimo-ui/components/z-layout/z-col.vue'
</script>

<style scoped>
.page{
  padding: 28rpx;
}
.head{
  margin-bottom: 28rpx;
}
.title{
  font-size: 40rpx;
  font-weight: 700;
  color: #111;
}
.sub{
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #666;
}
.sec{
  margin-top: 26rpx;
}
.sec-title{
  display:block;
  margin-bottom: 14rpx;
  font-size: 26rpx;
  color:#222;
  font-weight: 600;
}
.z-col__item{
  height: 88rpx;
  border-radius: 14rpx;
}
.txt{
  color:#fff;
  font-size: 22rpx;
  padding-left: 18rpx;
  line-height: 88rpx;
}
.tips{
  margin-top: 12rpx;
}
.tip{
  font-size: 22rpx;
  color:#777;
}

.z-c__a{ background:#1f2937; }
.z-c__b{ background:#0ea5e9; }
.z-c__c{ background:#22c55e; }
.z-c__d{ background:#a855f7; }

.z-color__black{ background:#111; }
.z-color__yellow{ background:#facc15; }
</style>
