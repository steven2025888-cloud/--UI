<template>
  <view class="demo-wrap">
    <view class="demo-hd">
      <z-title class="demo-title" :line="false"  :marginBottom="8" title="Card" />
      <text class="demo-desc">通用卡片组件：标题/头像/标签/边框/通栏/页脚插槽等。</text>
    </view>

    <view class="demo-bd">
      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="基础使用" />
        <z-card :src="src" title="标题文字" tag="额外信息" @click="onCardClick">
          <view class="demo-content">这是一个基础卡片示例，这里是自定义内容区域。</view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="无头像 + 无标签" />
        <z-card title="只有标题">
          <view class="demo-content">适合展示一段简短说明或内容摘要。</view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="自定义 header 背景 + 标题颜色" />
        <z-card
          :src="src"
          title="强调标题"
          tag="NEW"
          headerBackground="#f8f8ff"
          color="#2a2a2a"
          tagColor="#7a5cff"
        >
          <view class="demo-content">
            通过 props 控制 headerBackground / color / tagColor。
          </view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="显示边框（无阴影）" />
        <z-card showBorder title="边框样式">
          <view class="demo-content">showBorder=true 时，非 nvue 下会用 0.5px 细边框效果。</view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="通栏卡片" />
        <z-card full  fullOffset="20px"  title="通栏卡片">
          <view class="demo-content">full=true 时左右 margin 失效，并去掉圆角。 突破父级 padding。</view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="页脚插槽" />
        <z-card :src="src" title="带页脚" tag="Footer">
          <view class="demo-content">正文内容区域。</view>
          <template #footer>
            <view class="demo-footer">
              <text class="demo-footer__left">更新时间：{{ now }}</text>
              <text class="demo-footer__action" @tap.stop="onAction">查看</text>
            </view>
          </template>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="上面标题，下面大图" />
        <z-card
          :src="src"
          title="标题在上"
          tag="Cover"
          :cover="cover"
          coverPlacement="afterHeader"
          :coverHeight="360"
        >
          <view class="demo-content">适用于资讯/活动：先展示标题信息，再用大图呈现内容。</view>
        </z-card>
      </view>

      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="上面大图，下面标题" />
        <z-card
          title="标题在下"
          tag="Cover"
          :cover="cover"
          coverPlacement="top"
          :coverHeight="360"
        >
          <view class="demo-content">适用于封面卡：先用大图抓眼球，标题信息放在下方。</view>
        </z-card>
      </view>
      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="图片遮罩文字" />
        <z-card
          title="封面图文"
          tag="Overlay"
          :cover="cover"
          coverPlacement="top"
          :coverHeight="360"
          coverOverlayText="织梦 UI"
          coverOverlaySubtext="图片底部透明遮罩 + 文字"
        >
          <view class="demo-content">适用于封面信息：文字直接叠在图片下方遮罩层上。</view>
        </z-card>
      </view>



      <view class="demo-section">
        <z-title :size="28" line :marginBottom="20" title="多种尺寸（头像/字体）" />
        <z-card
          :src="src"
          title="更紧凑"
          tag="S"
          :width="48"
          :height="48"
          ::size="28"
          :tagSize="22"
          :padding="['16rpx','16rpx']"
        >
          <view class="demo-content">更小的头像和文字，适合列表型内容。</view>
        </z-card>

        <z-card
          :src="src"
          title="更突出"
          tag="L"
          :width="80"
          :height="80"
          :size="34"
          :tagSize="26"
          :padding="['24rpx','24rpx']"
        >
          <view class="demo-content">更大的头像和文字，适合主卡片展示。</view>
        </z-card>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const src = '/static/logo.png'
const cover = '/static/banner1.png'
const now = ref(new Date().toLocaleString())

function onCardClick(e) {
  console.log('card click', e)
}

function onAction() {
  uni.showToast({ title: '点击了页脚操作', icon: 'none' })
}
</script>

<style scoped>
.demo-wrap {
	padding: 0 30rpx;
  min-height: 100vh;
  background: #F5F6F8;
}
.demo-hd {
  margin-bottom: 24rpx;
}
.demo-title {
  margin-bottom: 8rpx;
}
.demo-desc {
  font-size: 26rpx;
  color: #666;
  margin-top: 10rpx;
  display: block;
}
.demo-section {
  margin-top: 28rpx;
}
.demo-content {
  padding: 20rpx;
  font-size: 26rpx;
  color: #555;
  line-height: 1.6;
}
.demo-footer {
  padding: 18rpx 20rpx;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
.demo-footer__left {
  font-size: 24rpx;
  color: #888;
}
.demo-footer__action {
  font-size: 26rpx;
  color: #3b82f6;
}
</style>
