<template>
  <view class="page">
    <view class="page__hd">
      <view class="page__title">z-picker</view>
      <view class="page__desc">通用选择器：支持单列、多列、联动（级联）三种方式。</view>
    </view>

    <view class="page__bd">
      <z-button type="gray" size="md" text="单列：时段" :margin="['20rpx','24rpx']" @click="open('time')" />
      <z-button type="gray" size="md" text="两列：日期+班次" :margin="['20rpx','24rpx']" @click="open('shift')" />
      <z-button type="gray" size="md" text="三列：仓库位置" :margin="['20rpx','24rpx']" @click="open('wh')" />
      <z-button type="gray" size="md" text="四列：简易日期时间" :margin="['20rpx','24rpx']" @click="open('dt')" />
      <z-button type="primary" size="md" text="联动：设备分类" :margin="['20rpx','24rpx']" @click="open('tree')" />

      <view class="result">
        <view class="result__title">当前选择</view>
        <view class="result__text">{{ pretty }}</view>
      </view>
    </view>

    <!-- 非联动 -->
    <z-picker
      v-model:visible="visible"
      v-model="picked"
      :title="dialogTitle"
      :options="dialogOptions"
      :cascade="cascade"
      @confirm="onConfirm"
    />
  </view>
</template>

<script setup>
import { computed, ref } from 'vue'
import ZPicker from '@/uni_modules/zhimo-ui/components/z-picker/z-picker.vue'
import ZButton from '@/uni_modules/zhimo-ui/components/z-button/z-button.vue'

import { timeSlots, dayAndShift, warehouse, simpleDateTime, deviceTree } from './picker-demo-data.js'

const visible = ref(false)
const cascade = ref(false)
const dialogTitle = ref('请选择')
const dialogOptions = ref([])
const picked = ref([])

const pretty = computed(() => {
  const v = picked.value
  if (Array.isArray(v)) return v.join(' / ')
  return v ? String(v) : '—'
})

function open(type) {
  if (type === 'time') {
    dialogTitle.value = '选择时段'
    dialogOptions.value = timeSlots
    cascade.value = false
    picked.value = ''
  } else if (type === 'shift') {
    dialogTitle.value = '选择班次'
    dialogOptions.value = dayAndShift
    cascade.value = false
    picked.value = []
  } else if (type === 'wh') {
    dialogTitle.value = '选择位置'
    dialogOptions.value = warehouse
    cascade.value = false
    picked.value = []
  } else if (type === 'dt') {
    dialogTitle.value = '选择时间'
    dialogOptions.value = simpleDateTime
    cascade.value = false
    picked.value = []
  } else if (type === 'tree') {
    dialogTitle.value = '选择设备'
    dialogOptions.value = deviceTree
    cascade.value = true
    picked.value = []
  }
  visible.value = true
}

function onConfirm(e) {
  // e.values / e.labels / e.indexes / e.options
  // 这里可按需要做格式化
}
</script>

<style scoped>
.page{ padding: 24rpx; }
.page__hd{ padding: 18rpx 8rpx 8rpx; }
.page__title{ font-size: 40rpx; font-weight: 700; color:#111827; }
.page__desc{ margin-top: 10rpx; font-size: 26rpx; color: rgba(17,24,39,.65); }

.page__bd{ padding-top: 18rpx; display:flex; flex-direction: column; gap: 14rpx; }

.result{
  margin-top: 18rpx;
  padding: 18rpx 20rpx;
  border-radius: 20rpx;
  background: #f8fafc;
  border: 1rpx solid rgba(0,0,0,.06);
}
.result__title{ font-size: 26rpx; color: rgba(17,24,39,.75); }
.result__text{ margin-top: 10rpx; font-size: 30rpx; color:#111827; font-weight: 600; }
</style>
