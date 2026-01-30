<template>
  <view class="page">
    <z-title title="Icon" subtitle="z-icon（H5: @iconify/vue；其他端：线上 fallback）" />

    <view class="tip">
      <z-text variant="sub" :pre="true"
        text="图标名从 yesicon 搜索，例如：mdi:home、solar:home-2-bold\nH5 使用 @iconify/vue 在线渲染（可直接改 color）\nApp/小程序自动 fallback 到 api.iconify.design"
      />
    </view>

    <view class="grid">
      <view v-for="item in icons" :key="item" class="cell" @click="copy(item)">
        <z-icon :name="item" :size="56" color="#111827" />
        <z-text class="name" variant="caption" :lines="2" :text="item" />
      </view>
    </view>

    <view class="card">
      <z-text variant="title" text="颜色 / 旋转 示例" />
      <view class="row mt-12">
        <view class="demo">
          <z-icon name="mdi:heart" :size="56" color="#ef4444" />
          <z-text variant="caption" class="mt-6" text="color" />
        </view>
        <view class="demo">
          <z-icon name="mdi:compass" :size="56" :rotate="45" />
          <z-text variant="caption" class="mt-6" text="rotate=45" />
        </view>
      </view>
    </view>

    <view style="height: 260rpx"></view>
  </view>
</template>

<script setup>

const icons = [
  "mdi:home",
  "mdi:account",
  "mdi:bell",
  "mdi:cart",
  "mdi:heart",
  "mdi:star",
  "mdi:cog",
  "mdi:email",
  "mdi:map-marker",
  "mdi:camera",
  "mdi:calendar",
  "mdi:chat",
];

function copy(text) {
  uni.setClipboardData({
    data: text,
    success() {
      uni.showToast({ title: "已复制", icon: "none" });
    },
  });
}
</script>

<style scoped>
.page{ padding: 24rpx; box-sizing: border-box; }

.tip{
  margin-top: 22rpx;
  border-radius: 18rpx;
  padding: 18rpx;
  background: #ffffff;
  border: 1px solid rgba(148,163,184,.35);
}

.grid{
  margin-top: 22rpx;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.cell{
  width: 33.3333%;
  padding: 18rpx 10rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.name{ margin-top: 12rpx; text-align: center; }

.card{
  margin-top: 22rpx;
  border-radius: 18rpx;
  padding: 18rpx;
  background: #ffffff;
  border: 1px solid rgba(148,163,184,.35);
}

.row{ display:flex; flex-direction: row; gap: 18rpx; flex-wrap: wrap; }
.mt-12{ margin-top: 12rpx; }
.mt-6{ margin-top: 6rpx; }

.demo{
  width: 210rpx;
  padding: 16rpx;
  border-radius: 16rpx;
  background: #F8FAFC;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
