<template>
	<view class="z-wrap">
		<view class="z-page__hd">
			<view class="z-page__title z-align__center" @tap="vip">
				Panel
				<image class="z-title__icon" src="/static/images/index/light/icon_member_3x.png" mode="aspectFit">
				</image>
			</view>
			<view class="z-page__desc">Panel 面板，常用的布局组件。</view>
		</view>

		<view class="z-page__bd">
			<!-- 1. 基础 -->
			<z-panel :panelData="panelData" radius="24" fontWeight="600" />

			<!-- 2. 图文左右互换 -->
			<z-panel :panelData="panelData2" :marginTop="24" rowReverse :size="28" :descSize="20" />

			<!-- 3. 列表 + 查看更多 -->
			<z-panel :panelData="panelData3" :marginTop="24" showMore @more="more('intro')" @click="itemClick" />

			<!-- 4. 设置图片大小 -->
			<z-panel :panelData="panelData4" :marginTop="24" :width="88" :height="88" radius="16" />

			<!-- 5. 附加信息（source/time/extra）+ 查看更多 -->
			<z-panel :panelData="panelData5" :marginTop="24" :padding="32" :infoSize="24" :descSize="20" showMore
				moreText="查看更多" @more="more('news')" @click="itemClick" />

			<!-- 6. 纯文本列表（无图片） -->
			<z-panel :panelData="panelData6" :marginTop="24" :width="0" :height="0" :padding="32" :descSize="20"
				@click="itemClick" />

			<!-- 7. 紧凑模式（更小间距） -->
			<z-panel :panelData="panelData7" :marginTop="24" :padding="24" :headSize="28" :size="28" :descSize="20"
				:bdBorder="true" :hdBorder="true" @click="itemClick" />

			<!-- 8. 自定义插槽：底部放一行操作区 -->
			<z-panel :panelData="panelData8" :marginTop="24" :padding="32" @click="itemClick">
				<view class="z-panel__actions">
					<view class="z-act" @tap.stop="more('doc')">查看文档</view>
					<view class="z-act z-act--ghost" @tap.stop="more('github')">GitHub</view>
				</view>
			</z-panel>

			<view class="z-palette">
				<view class="z-palette__title">更多颜色</view>
				<view class="z-palette__row">
					<view v-for="(c, i) in colors" :key="i" class="z-palette__item" :style="{ background: c }"></view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		reactive,
		ref
	} from 'vue'

	const panelData = reactive({
		src: '/static/logo.png',
		title: '基础使用',
		desc: '织梦 UI 组件库：基于 uni-app 的轻量跨平台移动端组件库，适合快速搭建业务页面。'
	})

	const panelData2 = reactive({
		head: '图文左右互换',
		src: '/static/logo.png',
		title: '织梦 UI 组件库',
		desc: '组件化、可复用、易扩展、低耦合，让页面搭建更高效。'
	})

	const panelData3 = reactive({
		head: '织梦 UI 介绍（列表）',
		list: [{
				src: '/static/logo.png',
				title: '更专注业务落地',
				desc: '覆盖常用交互与展示场景，减少重复造轮子。'
			},
			{
				src: '/static/logo.png',
				title: '多端一致',
				desc: '支持 H5 / 小程序 / App，多端一致的开发体验与展示效果。'
			}
		]
	})

	const panelData4 = reactive({
		head: '设置图片大小',
		list: [{
				src: '/static/logo.png',
				title: '织梦 UI 组件库',
				desc: '支持自定义图片宽高与圆角。'
			},
			{
				src: '/static/logo.png',
				title: '跨平台组件库',
				desc: '统一交互与视觉，减少适配成本。'
			}
		]
	})

	const panelData5 = reactive({
		head: '附加信息',
		list: [{
				title: '织梦 UI 组件库',
				desc: '基于 uni-app 的轻量跨平台组件库，帮助你更快实现页面搭建。',
				source: '文档中心',
				time: '2026-01-29'
			},
			{
				title: '织梦 UI 跨平台组件库',
				desc: '组件化设计，按需引入；适配多端，减少重复开发。',
				source: 'GitHub',
				time: '2026-01-29',
				extra: 'MIT'
			}
		]
	})

	const panelData6 = reactive({
		head: '纯文本列表',
		list: [{
				title: '标题一',
				desc: '这里是描述内容，适合无图的文本信息展示。'
			},
			{
				title: '标题二',
				desc: '仍然支持点击事件，保持原版交互风格。'
			}
		]
	})

	const panelData7 = reactive({
		head: '紧凑模式',
		list: [{
				src: '/static/logo.png',
				title: '更小 padding',
				desc: '适合列表密度更高的页面。'
			},
			{
				src: '/static/logo.png',
				title: '保持原版样式',
				desc: '只做代码优化，不改整体风格。'
			}
		]
	})

	const panelData8 = reactive({
		head: '插槽扩展',
		src: '/static/logo.png',
		title: '在底部放操作区',
		desc: '不侵入原结构，通过 slot 扩展底部区域。'
	})

	const colors = ref([
		'#181818', '#2D2F36', '#465CFF', '#14C184', '#FF8A34', '#FF4D4F',
		'#9B51E0', '#00B8D9', '#FFC53D', '#F1F3F5', '#8C8C8C', '#222222',
		'#0F172A', '#334155', '#64748B', '#94A3B8', '#E2E8F0', '#10B981',
		'#22C55E', '#06B6D4', '#3B82F6', '#6366F1', '#A855F7', '#EC4899'
	])

	function itemClick(e) {
		console.log('panel click:', e)
		uni.showToast({
			title: e?.title || '点击',
			icon: 'none'
		})
	}

	function more(key) {
		uni.showToast({
			title: '查看更多：' + key,
			icon: 'none'
		})
	}

	function vip() {
		uni.showToast({
			title: '织梦 UI',
			icon: 'none'
		})
	}
</script>

<style scoped>
	page {
		font-weight: normal;
		background: #f1f4fa;
	}

	.z-wrap {
		padding: 24rpx;
	}

	.z-page__hd {
		padding: 12rpx 0 20rpx;
	}

	.z-page__title {
		font-size: 40rpx;
		font-weight: 700;
		color: #181818;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.z-title__icon {
		width: 40rpx;
		height: 40rpx;
		margin-left: 12rpx;
		opacity: .95;
	}

	.z-page__desc {
		margin-top: 10rpx;
		font-size: 26rpx;
		color: #7F7F7F;
		text-align: center;
	}

	.z-page__bd {
		padding-bottom: 40rpx;
	}

	.z-align__center {
		text-align: center;
	}

	/* slot actions */
	.z-panel__actions {
		padding: 0 32rpx 26rpx;
		display: flex;
		gap: 16rpx;
		justify-content: flex-end;
		align-items: center;
	}

	.z-act {
		padding: 14rpx 20rpx;
		border-radius: 999rpx;
		background: #181818;
		color: #fff;
		font-size: 24rpx;
		line-height: 1;
	}

	.z-act--ghost {
		background: transparent;
		color: #181818;
		border: 1px solid rgba(0, 0, 0, .18);
	}

	.z-palette {
		margin-top: 24rpx;
		padding: 20rpx 0;
	}

	.z-palette__title {
		font-size: 28rpx;
		color: #181818;
		margin-bottom: 12rpx;
		font-weight: 600;
	}

	.z-palette__row {
		display: flex;
		flex-wrap: wrap;
		gap: 12rpx;
	}

	.z-palette__item {
		width: 76rpx;
		height: 40rpx;
		border-radius: 10rpx;
	}
</style>