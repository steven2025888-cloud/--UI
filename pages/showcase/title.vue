<template>
  <view class="page">
    <z-title
      title="Title"
      desc="用于页面分组标题、列表块标题、详情块标题。"
      :padding="['28rpx','32rpx']"
      :marginTop="28"
    />

    <view>
      <z-title
        title="装饰标记"
        line
        :padding="['24rpx','24rpx']"
        :marginTop="24"
      />

      <z-title
        title="标记样式可调"
        line
        lineWidth="12rpx"
        lineHeight="40rpx"
        lineColor="linear-gradient(180deg,#FFB703,#FF416C)"
        :padding="['24rpx','24rpx']"
        :marginTop="18"
      />

      <z-title
        title="标题 + 描述"
        desc="我是描述文本（支持省略、颜色、字号）。"
        line
		lineColor="#FF416C"
        :padding="['24rpx','24rpx']"
        :marginTop="18"
      />

      <z-title
        title="带背景"
        desc="背景、圆角、内边距都可控。"
        bg="#FFFFFF"
        radius="20rpx"
        line
        divider
        dividerInset="24rpx"
        :padding="['26rpx','26rpx']"
        :marginTop="18"
      />

      <z-title
        title="插槽：右侧图标"
        desc="你要的 #right 插槽。"
        line
        divider
        :padding="['24rpx','24rpx']"
        :marginTop="18"
      >
        <template #right>
          <image class="vip" src="/static/logo.png" mode="aspectFit" />
        </template>
      </z-title>
	  
	  
	  <z-title
	    title="插槽：左侧图标"
	    desc=""
	    :padding="['24rpx','24rpx']"
	    :marginTop="18"
	  >
	    <template #left>
	      <image class="vip" src="/static/logo.png" mode="aspectFit" />
	    </template>
	  </z-title>
	
		<z-title
		  title="插槽：右侧旁边"
		  desc=""
		  :padding="['24rpx','24rpx']"
		  :marginTop="18"
		>
		  <template #after>
		    <image class="vip" src="/static/logo.png" mode="aspectFit" />
		  </template>
		</z-title>
		
      <z-title
        title="全部"
        desc=""
        line
        :size="42"
        lineColor="linear-gradient(180deg,#06B6D4,#A78BFA)"
        :padding="['24rpx','24rpx']"
        :marginTop="18"
      >
        <template #left>
          <view class="badge">NEW</view>
        </template>

        <template #after>
          <view class="tag">Beta</view>
        </template>

        <template #right>
          <text class="link">更多</text>
        </template>
      </z-title>
    </view>
  </view>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.page {
  padding: 24rpx;
}

.vip {
  width: 48rpx;
  height: 48rpx;
}

.badge {
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  background: rgba(34,197,94,0.12);
  color: #16A34A;
}

.tag {
  padding: 4rpx 10rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  background: rgba(124,58,237,0.12);
  color: #7C3AED;
}

.link {
  font-size: 26rpx;
  color: #2563EB;
}
</style>
