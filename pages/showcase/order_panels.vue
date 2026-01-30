<template>
  <view class="page">
    <view class="gap" />
	
	
    <!-- 1：经典电商订单（带图标 + 分割线） -->
    <z-order-card
      tag="待付款"
	  tagBg="#D97706"
	  tagColor="#ffffff"
      title="订单号 20260130-1048"
      status="剩余 14:32"
      statusColor="#D97706"
      amount="￥129.00"
      :rows="orderA"
      :actions="[
        { text: '取消订单', type: 'ghost' },
        { text: '去支付', type: 'primary' }
      ]"
      divider
      rowDivider
      dense
      outlined
      @action="onAction('A', $event)"
    />

    <view class="gap" />

    <!-- 2：更精致：无行分割线（更干净） -->
    <z-order-card
      tag="已发货"
      title="春季新款 · 速干T恤"
      status="预计 2-3 天送达"
      statusColor="rgba(17,24,39,0.70)"
      amount="￥89.00"
      :rows="orderB"
      :actions="[
        { text: '查看物流', type: 'primary' },
        { text: '联系客服', type: 'ghost' }
      ]"
      divider
      :rowDivider="false"
      dense
      outlined
      @action="onAction('B', $event)"
    />

    <view class="gap" />

    <!-- 3：无图标版本（信息更像“表单”） -->
    <z-order-card
      tag="已完成"
      title="订单已完成"
      status="2026-01-29 21:18"
      amount="￥39.90"
      :rows="orderC"
      :actions="[
        { text: '再来一单', type: 'primary' },
        { text: '开发票', type: 'ghost' }
      ]"
      divider
      rowDivider
      dense
      outlined
      @action="onAction('C', $event)"
    />

    <view class="gap" />

    <!-- 4：退款/售后风格（danger 按钮） -->
    <z-order-card
      tag="售后中"
      title="退款申请已提交"
      status="等待商家处理"
      statusColor="#EF4444"
      amount="￥268.00"
      :rows="orderD"
      :actions="[
        { text: '撤销申请', type: 'danger' },
        { text: '查看进度', type: 'primary' }
      ]"
      divider
      rowDivider
      dense
      outlined
      @action="onAction('D', $event)"
    />

    <view class="gap" />

    <!-- 5：更“商城精致”的柔和底色卡片（soft） -->
    <z-order-card
      tag="已签收"
      title="到店自提 · 取货码 8842"
      status="今日 18:22"
      amount="￥58.00"
      :rows="orderE"
      :actions="[
        { text: '评价', type: 'primary' },
        { text: '售后', type: 'ghost' }
      ]"
      divider
      rowDivider
      dense
      outlined
      soft
      @action="onAction('E', $event)"
    />

    <view class="gap" />
  </view>
</template>

<script setup lang="ts">
function onAction(which: string, e: any) {
  console.log('action', which, e)
}

const I = {
  pay: '/static/icons/pay.png',
  ship: '/static/icons/truck.png',
  addr: '/static/icons/location.png',
  time: '/static/icons/time.png',
  coupon: '/static/icons/coupon.png',
  store: '/static/icons/store.png'
}

const orderA = [
  { label: '商品', value: '奶香燕麦饼干*2', icon: I.coupon },
  { label: '配送', value: '同城速达', icon: I.ship },
  { label: '地址', value: '东京·新宿区（已隐藏）', icon: I.addr, muted: true },
  { label: '优惠', value: '-￥10', icon: I.coupon, emph: true },
  { label: '支付', value: '微信支付', icon: I.pay }
]

const orderB = [
  { label: '规格', value: '白色 / L', icon: I.coupon },
  { label: '运费', value: '包邮', icon: I.ship },
  { label: '发货', value: '今日 16:20', icon: I.time },
  { label: '收货', value: '智能柜 / 可改地址', icon: I.addr, muted: true }
]

const orderC = [
  { label: '订单号', value: '20260129-88012', muted: true },
  { label: '支付方式', value: '余额支付' },
  { label: '配送方式', value: '自提' },
  { label: '备注', value: '少冰 · 少糖', muted: true }
]

const orderD = [
  { label: '原因', value: '尺码不合适', icon: I.coupon },
  { label: '状态', value: '平台介入处理中', icon: I.time, emph: true },
  { label: '退款金额', value: '￥268.00', icon: I.pay, emph: true }
]

const orderE = [
  { label: '门店', value: '涩谷店', icon: I.store },
  { label: '取货时间', value: '今日 18:00-20:00', icon: I.time },
  { label: '联系人', value: 'Star（尾号 0020）', icon: I.addr, muted: true }
]
</script>

<style scoped lang="scss">
.page { padding: 18rpx; background: #f6f7fb; min-height: 100vh; }
.gap { height: 14rpx; }
</style>
