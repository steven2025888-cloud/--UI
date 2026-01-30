<template>
  <scroll-view scroll-y class="page">
    <view class="head">
      <z-title title="颜色" desc="点击色卡可复制颜色值" />
    </view>

    <view v-for="g in groups" :key="g.groupId" class="group">
      <z-title
        :title="g.groupName"
        line
        lineColor="var(--zm-primary, #465CFF)"
        :size="28"
      />
      <view class="grid">
        <view
          v-for="c in g.swatches"
          :key="g.groupId + '-' + c.label"
          class="card"
          :style="cardStyle(c)"
          @tap="copyColor(c)"
        >
          <view class="card__top">
            <text class="card__name" :style="{ color: c.on }">{{ c.label }}</text>
          </view>

          <view class="card__bottom">
            <text class="card__val" :style="{ color: c.on }">{{ displayValue(c) }}</text>
          </view>
        </view>
      </view>
    </view>

    <view style="height: 48rpx;"></view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ZhimoColors, type ZhimoSwatch, type ZhimoColorGroup } from '@/uni_modules/zhimo-ui/common/colors'

const groups = computed<ZhimoColorGroup[]>(() => ZhimoColors)

function displayValue(c: ZhimoSwatch): string {
  return c.gradient && c.gradient.length > 0 ? c.gradient : c.value
}

/** ✅ uni-app Vue3：style 直接返回普通对象即可（不要用 UTSJSONObject） */
function cardStyle(c: ZhimoSwatch): Record<string, string> {
  if (c.gradient && c.gradient.length > 0) {
    // background 兼容性最好（APP/H5/小程序都 OK）
    return { background: c.gradient }
  }
  return { backgroundColor: c.value }
}

function copyColor(c: ZhimoSwatch) {
  const v = displayValue(c)
  uni.setClipboardData({
    data: v,
    success: () => uni.showToast({ title: '已复制', icon: 'none' })
  })
}
</script>

<style scoped>
.page{ height:100%; background:#f7f8fa; }

.head{ padding: 28rpx 24rpx 8rpx 24rpx; }
.head__right{ font-size: 24rpx; color: #5D6B78; }

.group{ padding: 18rpx 24rpx 0 24rpx; }

.grid{
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 16rpx;
}

.card{
  width: 342rpx;
  height: 150rpx;

  border-radius: 18rpx;
  padding: 18rpx;
  margin-bottom: 18rpx;
  box-sizing: border-box;

  border-width: 1rpx;
  border-style: solid;
  border-color: rgba(16,20,24,0.08);

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden; 
}

.card__top{ flex-direction: row; align-items: center; justify-content: space-between; }
.card__name{
  font-size: 28rpx;
  font-weight: 700;

  /* ✅ 不换行 + 超出省略 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card__val{
  font-size: 22rpx;
  opacity: 0.92;

  /* ✅ 不换行 + 超出省略 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


.card__bottom{ margin-top: 12rpx; }
.card__val{
  font-size: 22rpx;
  opacity: 0.92;

  /* ✅ 两行截断（APP/H5 OK，小程序部分平台可能不完全一致） */
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

</style>
