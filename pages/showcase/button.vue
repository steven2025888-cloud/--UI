<template>
  <view class="page">
	  
	<z-title title="z-button" desc="Vue3 版本：支持禁用 / 加载 / 多色主题" />
	
    <view class="sec">
      <text class="sec__t">基础</text>
      <view class="row">
        <z-button text="默认" @click="toast('默认')" />
        <z-button type="primary" text="Primary" @click="toast('Primary')" />
        <z-button type="success" text="Success" @click="toast('Success')" />
      </view>
      <view class="row">
        <z-button type="warning" text="Warning" @click="toast('Warning')" />
        <z-button type="danger" text="Danger" @click="toast('Danger')" />
        <z-button type="info" text="Info" @click="toast('Info')" />
      </view>
    </view>

    <view class="sec">
      <text class="sec__t">更多颜色</text>
      <view class="row">
        <z-button type="purple" text="Purple" />
        <z-button type="pink" text="Pink" />
        <z-button type="teal" text="Teal" />
      </view>
      <view class="row">
        <z-button type="cyan" text="Cyan" />
        <z-button type="orange" text="Orange" />
        <z-button type="indigo" text="Indigo" />
      </view>
      <view class="row">
        <z-button type="dark" text="Dark" />
        <z-button type="gray" text="Gray" />
        <z-button type="yellow" text="Yellow" />
      </view>
      <view class="row">
        <z-button type="black" text="Black" />
        <z-button type="light" text="Light" />
        <z-button type="link" text="Link" @click="toast('Link')" />
      </view>
    </view>

    <view class="sec">
      <text class="sec__t">禁用</text>
      <view class="row">
        <z-button disabled text="禁用按钮" />
        <z-button disabled type="primary" text="禁用 Primary" />
        <z-button disabled plain type="danger" text="禁用 Plain" />
      </view>
    </view>

    <view class="sec">
      <text class="sec__t">加载（prop 控制）</text>
      <view class="row">
        <z-button
          type="primary"
          :loading="loadingA"
          loading-text="加载中…"
          :disabled="loadingA"
          text="点击加载 1s"
          @click="startLoadingA"
        />
        <z-button
          type="success"
          plain
          :loading="loadingB"
          loading-text="提交中…"
          :disabled="loadingB"
          text="点击提交 1.2s"
          @click="startLoadingB"
        />
      </view>
    </view>

    <view class="sec">
      <text class="sec__t">加载（方法控制）</text>
      <view class="row">
        <z-button ref="btnRef" type="warning" text="调用 setLoading()" @click="methodLoading" />
        <z-button type="default" plain text="说明：ref.value.setLoading(true/false)" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const loadingA = ref(false)
const loadingB = ref(false)
const btnRef = ref<InstanceType<typeof ZButton> | null>(null)

function toast(msg: string) {
  uni.showToast({ title: msg, icon: 'none' })
}

function startLoadingA() {
  loadingA.value = true
  setTimeout(() => (loadingA.value = false), 1000)
}

function startLoadingB() {
  loadingB.value = true
  setTimeout(() => (loadingB.value = false), 1200)
}

function methodLoading() {
  const inst = btnRef.value as any
  if (!inst?.setLoading) return
  inst.setLoading(true)
  setTimeout(() => inst.setLoading(false), 900)
}
</script>

<style scoped>
.page {
  padding: 28rpx;
}
.hd {
  margin-bottom: 18rpx;
}
.title {
  font-size: 40rpx;
  font-weight: 700;
}
.sub {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #6b7280;
  display: block;
}
.sec {
  margin-top: 26rpx;
}
.sec__t {
  font-size: 26rpx;
  color: #111827;
  margin-bottom: 14rpx;
  display: block;
}
.row {
  display: flex;
  gap: 14rpx;
  flex-wrap: wrap;
  margin-bottom: 14rpx;
}
</style>
