<template>
  <view class="z-icon" :style="wrapStyle" @click="onClick">
    <!-- H5：用 @iconify/vue 在线渲染（更灵活，可直接改 color） -->
    <!-- #ifdef H5 -->
    <Icon
      v-if="name"
      :icon="name"
      :style="iconStyle"
    />
    <!-- #endif -->

    <!-- 非 H5：退化为线上图片（兼容 App/小程序） -->
    <!-- #ifndef H5 -->
    <image
      v-if="name"
      class="z-icon__img"
      :src="fallbackSrc"
      mode="aspectFit"
      :style="imgStyle"
    />
    <!-- #endif -->

    <slot v-if="!name" />
  </view>
</template>

<script setup>
import { computed } from "vue";

/**
 * z-icon（Vue3）
 * ✅ H5：使用 @iconify/vue（在线模式，icon 名来自 yesicon / Iconify）
 * ✅ App/小程序：自动 fallback 到 api.iconify.design 的线上图片
 *
 * 安装依赖（H5 才需要）：
 *   npm i @iconify/vue
 */

// #ifdef H5
import { Icon } from "@iconify/vue";
// #endif

const props = defineProps({
  /** Iconify 图标名（例如：mdi:home） */
  name: { type: String, default: "" },

  /** 尺寸（number 默认 rpx；也可 '20px'/'40rpx'） */
  size: { type: [Number, String], default: 48 },

  /** 颜色（H5 用 Iconify svg 直接生效；非 H5 用 png 时不一定能染色） */
  color: { type: String, default: "" },

  /** 旋转角度（deg） */
  rotate: { type: [Number, String], default: 0 },

  /** 是否旋转动画 */
  spin: { type: Boolean, default: false },

  /** 非 H5 fallback 格式：png / svg（默认 png 更稳） */
  fallbackFormat: { type: String, default: "png" },

  /** 非 H5 fallback 域名 */
  fallbackBaseUrl: { type: String, default: "https://api.iconify.design" },
});

const emit = defineEmits(["click"]);

function toSize(v) {
  if (v === "" || v === null || v === undefined) return "";
  const s = String(v);
  return /[a-z%]/i.test(s) ? s : `${s}rpx`;
}

const sizeVal = computed(() => toSize(props.size));

const wrapStyle = computed(() => ({
  width: sizeVal.value,
  height: sizeVal.value,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
}));

const rotateDeg = computed(() => Number(props.rotate || 0));

const iconStyle = computed(() => {
  // H5 Iconify：直接控制 svg 的大小/颜色
  const style = {
    width: sizeVal.value,
    height: sizeVal.value,
    color: props.color || "currentColor",
    transform: rotateDeg.value ? `rotate(${rotateDeg.value}deg)` : "none",
  };
  return style;
});

const imgStyle = computed(() => ({
  width: sizeVal.value,
  height: sizeVal.value,
  transform: rotateDeg.value ? `rotate(${rotateDeg.value}deg)` : "none",
}));

const fallbackSrc = computed(() => {
  if (!props.name) return "";
  const icon = encodeURIComponent(props.name);
  const fmt = (props.fallbackFormat || "png").toLowerCase() === "svg" ? "svg" : "png";
  const s = String(props.size).replace(/[^0-9.]/g, "") || "48";
  const qs = [`width=${encodeURIComponent(s)}`, `height=${encodeURIComponent(s)}`];

  // 非 H5：png 染色不一定生效；svg 染色在部分端也有限制，所以只在有 color 时尝试带上
  if (props.color) qs.push(`color=${encodeURIComponent(props.color)}`);
  return `${props.fallbackBaseUrl}/${icon}.${fmt}?${qs.join("&")}`;
});

function onClick() {
  emit("click", { detail: { name: props.name } });
}
</script>

<style scoped>
.z-icon{
  /* #ifdef H5 */
  cursor: pointer;
  /* #endif */
}

/* 非 H5 image */
.z-icon__img{
  display: block;
}

/* spin 动画：H5 生效；非 H5 也能转（view 旋转） */
.z-icon.is-spin{
  /* #ifndef APP-NVUE */
  animation: zIconSpin 1.2s linear infinite;
  /* #endif */
}

/* #ifndef APP-NVUE */
@keyframes zIconSpin{
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
/* #endif */
</style>
