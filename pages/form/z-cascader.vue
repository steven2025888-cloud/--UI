<template>
  <view class="page">
    <view class="card">
      <view class="card__title">z-cascader（基础嵌套数据）</view>
      <z-cascader
        v-model="v1"
        :options="deviceOptions"
        :maxDepth="3"
        @change="onChange('v1', $event)"
        @complete="onComplete('v1', $event)"
      />
      <view class="result">
        <text class="result__label">当前值：</text>
        <text class="result__text">{{ v1.join(' / ') || '—' }}</text>
      </view>
    </view>

    <view class="card">
      <view class="card__title">z-cascader（lazy 分级加载）</view>

      <z-cascader
        v-model="v2"
        :options="rootOptions"
        :lazy="true"
        :load="mockLoad"
        :maxDepth="4"
        :showFooter="true"
        @change="onChange('v2', $event)"
        @complete="onComplete('v2', $event)"
      />

      <view class="result">
        <text class="result__label">当前值：</text>
        <text class="result__text">{{ v2.join(' / ') || '—' }}</text>
      </view>
    </view>

    <view class="tips">
      <text class="tips__title">提示</text>
      <text class="tips__line">1）demo 文件位于 /pages/form 目录。</text>
      <text class="tips__line">2）级联数据结构为 { label, value, children }。</text>
      <text class="tips__line">3）lazy 模式下，load(node, level) 需要返回下一层 options。</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import ZCascader from "@/uni_modules/zhimo-ui/components/z-cascader/z-cascader.vue";
import { deviceOptions, mockLoad, lazyRootOptions } from "./cascader-demo-data";

const v1 = ref([]);
const v2 = ref([]);

const rootOptions = lazyRootOptions; // lazy: 根节点为空数组也可以，你也可以在 onMounted 时加载根节点

function onChange(key, e) {
  // 这里仅做演示：你可以自己接入表单校验或联动逻辑
  // console.log("change", key, e);
}

function onComplete(key, e) {
  // console.log("complete", key, e);
  // 这里可以弹 toast，也可以写入表单
  // uni.showToast({ title: `已选择：${e.labels.join(' / ')}`, icon: "none" });
}
</script>

<style scoped>
.page {
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 22rpx;
}

.card {
  padding: 18rpx;
  border-radius: 18rpx;
  background: #fff;
  border: 1rpx solid rgba(0, 0, 0, 0.06);
}

.card__title {
  font-size: 30rpx;
  font-weight: 700;
  margin-bottom: 14rpx;
  color: rgba(0, 0, 0, 0.88);
}

.result {
  padding-top: 14rpx;
  display: flex;
  gap: 10rpx;
}

.result__label {
  font-size: 26rpx;
  color: rgba(0, 0, 0, 0.55);
}

.result__text {
  font-size: 26rpx;
  color: rgba(0, 0, 0, 0.82);
}

.tips {
  padding: 18rpx;
  border-radius: 18rpx;
  background: rgba(43, 124, 255, 0.06);
  border: 1rpx solid rgba(43, 124, 255, 0.10);
}

.tips__title {
  font-size: 28rpx;
  font-weight: 700;
  margin-bottom: 10rpx;
  display: block;
  color: rgba(0, 0, 0, 0.84);
}

.tips__line {
  font-size: 26rpx;
  color: rgba(0, 0, 0, 0.66);
  display: block;
  margin-top: 6rpx;
}
</style>