<template>
  <view class="page">
    <z-title title="Footer" subtitle="z-footer（Vue3）" />

    <view class="card">
      <view class="row">
        <text class="label">普通：</text>
      </view>
      <z-footer text="Copyright © 2026 Zhimo UI" />
    </view>

    <view class="card">
      <view class="row">
        <text class="label">带链接（links）：</text>
      </view>
      <z-footer
        text="Copyright © 2026 Zhimo UI"
        :links="links"
      />
    </view>

    <view class="card">
      <view class="row">
        <text class="label">固定到底部（fixed=true）：</text>
      </view>
      <text class="desc">页面滚动时可看到 footer 固定效果</text>
    </view>

    <view style="height: 600rpx"></view>

    <z-footer
      fixed
      background="#ffffff"
      divider-color="#E5E7EB"
      text-color="#94A3B8"
      text="Copyright © 2026 Zhimo UI"
      :links="links2"
    />
  </view>
</template>

<script setup>
import ZFooter from "@/uni_modules/zhimo-ui/components/z-footer/z-footer.vue";

const links = [
  { text: "隐私", url: "/pages/default/footer" },
  { text: "协议", url: "/pages/default/footer" },
  { text: "帮助", url: "/pages/default/footer" },
];

const links2 = [
  { text: "Docs", url: "/pages/default/footer", color: "#2563EB" },
  { text: "GitHub", url: "/pages/default/footer", color: "#111827" },
  { text: "Contact", url: "/pages/default/footer", color: "#16A34A" },
];
</script>

<style scoped>
.page{ padding: 24rpx; box-sizing: border-box; }

.card{
  margin-top: 22rpx;
  border-radius: 18rpx;
  padding: 18rpx;
  background: #ffffff;
  border: 1px solid rgba(148,163,184,.35);
}

.row{ display:flex; flex-direction: row; align-items: center; }
.label{ font-size: 26rpx; color: #111827; font-weight: 700; }
.desc{ margin-top: 10rpx; font-size: 24rpx; color: rgba(17,24,39,.6); }
</style>
