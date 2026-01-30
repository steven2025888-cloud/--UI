<template>
  <view class="page">
    <view class="card">
      <view class="row">
        <text class="label">单选</text>
        <view class="btn" @tap="open('single')">打开</view>
      </view>
      <text class="val">{{ vSingle ? vSingle : '未选择' }}</text>
    </view>

    <view class="card">
      <view class="row">
        <text class="label">多选（最多 5 天）</text>
        <view class="btn" @tap="open('multiple_limit')">打开</view>
      </view>
      <text class="val">{{ vMultiLimit.length ? vMultiLimit.join(', ') : '未选择' }}</text>
    </view>

    <view class="card">
      <view class="row">
        <text class="label">多选（不限制天数）</text>
        <view class="btn" @tap="open('multiple_free')">打开</view>
      </view>
      <text class="val">{{ vMultiFree.length ? vMultiFree.join(', ') : '未选择' }}</text>
    </view>

    <view class="card">
      <view class="row">
        <text class="label">区间（最多 10 天）</text>
        <view class="btn" @tap="open('range_limit')">打开</view>
      </view>
      <text class="val">{{ rangeText(vRangeLimit) }}</text>
    </view>

    <view class="card">
      <view class="row">
        <text class="label">区间（不限制天数）</text>
        <view class="btn" @tap="open('range_free')">打开</view>
      </view>
      <text class="val">{{ rangeText(vRangeFree) }}</text>
    </view>

    <z-bottom-popup v-model="show" :height="980">
      <view class="sheet">
        <view class="sheet-head">
          <text class="sheet-title">{{ sheetTitle }}</text>
          <text class="sheet-close" @tap="closeSheet">✕</text>
        </view>

        <z-date-picker
          v-if="mode==='single'"
          v-model="vSingle"
          :confirmable="false"
          show-lunar
          @confirm="onConfirm"
        />

        <z-date-picker
          v-else-if="mode==='multiple_limit'"
          v-model="vMultiLimit"
          mode="multiple"
          confirmable
          :max-days="5"
          show-lunar
          @confirm="onConfirm"
        />

        <z-date-picker
          v-else-if="mode==='multiple_free'"
          v-model="vMultiFree"
          mode="multiple"
          confirmable
          :max-days="-1"
          show-lunar
          @confirm="onConfirm"
        />

        <z-date-picker
          v-else-if="mode==='range_limit'"
          v-model="vRangeLimit"
          mode="range"
          confirmable
          :max-days="10"
          show-lunar
          @confirm="onConfirm"
        />

        <z-date-picker
          v-else
          v-model="vRangeFree"
          mode="range"
          confirmable
          :max-days="-1"
          show-lunar
          @confirm="onConfirm"
        />
      </view>
    </z-bottom-popup>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue'
import ZBottomPopup from '@/uni_modules/zhimo-ui/components/z-bottom-popup/z-bottom-popup.vue'
import ZDatePicker from '@/uni_modules/zhimo-ui/components/z-date-picker/z-date-picker.vue'

const show = ref(false)
const mode = ref('single')

const vSingle = ref('')
const vMultiLimit = ref([])
const vMultiFree = ref([])
const vRangeLimit = ref([])
const vRangeFree = ref([])

const sheetTitle = computed(() => {
  if(mode.value==='single') return '选择日期'
  if(mode.value==='multiple_limit') return '选择多个日期（最多 5 天）'
  if(mode.value==='multiple_free') return '选择多个日期（不限制天数）'
  if(mode.value==='range_limit') return '选择日期区间（最多 10 天）'
  return '选择日期区间（不限制天数）'
})

function rangeText(arr){
  const v = Array.isArray(arr?.value) ? arr.value : []
  if(!v.length) return '未选择'
  if(v.length === 1) return `开始：${v[0]}`
  return `${v[0]} ~ ${v[1]}`
}

function open(m){
  mode.value = m
  show.value = true
}
function onConfirm(){
  show.value = false
}

function closeSheet (e) {
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation()
  show.value = false
}
</script>

<style>
.page{ padding: 24rpx; }
.card{
  padding: 22rpx;
  border-radius: 20rpx;
  background: #fff;
  box-shadow: 0 10rpx 30rpx rgba(0,0,0,0.04);
  margin-bottom: 18rpx;
}
.row{ display:flex; align-items:center; justify-content:space-between; }
.label{ font-size: 30rpx; font-weight: 600; color:#181818; }
.btn{
  padding: 10rpx 18rpx;
  border-radius: 14rpx;
  background: rgba(22,119,255,0.12);
  color:#1677ff;
  font-size: 26rpx;
}
.val{ display:block; margin-top: 10rpx; font-size: 26rpx; color:#555; }

.sheet{ height: 980rpx; background:#fff; }
.sheet-head{
  display:flex;
  align-items:center;
  justify-content:center;
  position:relative;
  padding: 18rpx 16rpx 10rpx;
  border-bottom: 1px solid #f0f0f0;
}
.sheet-title{ font-size: 32rpx; font-weight: 600; color:#181818; }
.sheet-close{
  position:absolute;
  right: 18rpx;
  top: 18rpx;
  width: 56rpx; height: 56rpx;
  border-radius: 16rpx;
  background: rgba(0,0,0,0.05);
  display:flex; align-items:center; justify-content:center;
  color:#333;
}
</style>
