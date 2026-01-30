<template>
  <view class="page">
    <!-- 页面主标题（替代原 hd/title/desc） -->
    <z-title
      title="Grid"
      desc="宫格组件示例（z-grid）"
      line
    >
    </z-title>

    <!-- 分组 1 -->
    <view class="block">
      <z-title
        title="九宫格"
        :padding="[18, 18]"
        line
        divider
      />

      <z-grid @click="onGridClick">
        <z-grid-item v-for="(_, i) in nums" :key="i" :index="i">
          <view class="cell">
            <image
              src="/static/logo.png"
              class="icon"
              mode="widthFix"
            />
            <text class="label">Grid</text>
          </view>
        </z-grid-item>
      </z-grid>
    </view>

    <!-- 分组 2 -->
    <view class="block">
      <z-title
        title="高度自适应"
        :padding="[18, 18]"
        line
        divider
      />

      <z-grid :square="false">
        <z-grid-item v-for="(_, i) in nums" :key="'a' + i" :index="i">
          <view class="cell pad">
            <image
              src="/static/logo.png"
              class="icon2"
              mode="widthFix"
            />
            <text class="label">Auto</text>
          </view>
        </z-grid-item>
      </z-grid>
    </view>
  </view>
</template>

<script setup lang="ts">
const nums = Array.from({ length: 9 })

function onGridClick(e: any) {
  console.log('grid click', e?.detail?.index)
}
</script>

<style scoped lang="scss">
.page {
  padding: 24rpx;
}

.block {
  margin-top: 18rpx;
  border-radius: 20rpx;
  background: #f7f7fb;
  padding: 12rpx;
}

/* 右上角小标 */
.hint {
  font-size: 22rpx;
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
  background: rgba(99, 102, 241, 0.12);
  color: #4f46e5;
}

.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  flex: 1;
}

.pad {
  padding: 36rpx 0;
}

.icon {
  width: 96rpx;
  height: 96rpx;
  margin-bottom: 14rpx;
}

.icon2 {
  width: 64rpx;
  height: 64rpx;
  margin-bottom: 14rpx;
}

.label {
  font-size: 28rpx;
  color: #111827;
}
</style>
