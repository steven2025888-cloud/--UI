<template>
	<view class="page">
		<!-- 你们项目里已有 z-title，这里只示意用法 -->
		<z-title title="z-banner-curve 演示" subtitle="JS 版 props，修复 vite Unexpected token" />

		<view class="card">
			<z-title title="图片弧度演示"  line />

			<z-banner-curve :height="200" :ratio="1.5" background="#EDF9FF" :marginTop="24">
				<image class="banner-img" src="/static/banner1.png" mode="widthFix" style="width: 100%;"/>
			</z-banner-curve>
		</view>

		<view class="card">
			<z-banner-curve background="#465CFF" :marginTop="24" />
		</view>

		<view class="card">
			<z-banner-curve background="linear-gradient(#6831FF,#465CFF)" :height="500" :ratio="1.5" :marginTop="24" />
		</view>

	</view>
</template>

<script setup>
	// 按你们项目的实际路径引入（示意）
	// import ZBannerCurve from "@/uni_modules/zhimo-ui/components/z-banner-curve/z-banner-curve.vue";
</script>

<style scoped>
	.page {
		padding: 24rpx;
	}

	.card {
		margin-top: 24rpx;
		border-radius: 20rpx;
		padding: 20rpx;
		background: #fff;
	}
</style>