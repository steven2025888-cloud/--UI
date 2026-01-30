<template>
  <view class="zdp__grid">
    <view
      class="zdp__cell zdp__cell--empty"
      v-for="(x, i) in month.leading"
      :key="'e' + i"
      :style="{ width: itemWidth }"
    />
    <view
      v-for="d in month.days"
      :key="month.key + '-' + d"
      class="zdp__cell"
      :class="{
        'zdp__cell--disabled': isDisabled(mi, d),
        'zdp__cell--selected': isSelected(mi, d),
        'zdp__cell--inrange': isInRange(mi, d),
        'zdp__cell--range-start': isRangeEdge(mi, d, 'start'),
        'zdp__cell--range-end': isRangeEdge(mi, d, 'end'),
      }"
      :style="{ width: itemWidth }"
      @tap.stop="onTap(d)"
    >
      <text
        class="zdp__day"
        :style="{ color: isDisabled(mi, d) ? colors.disabledText : (isSelected(mi, d) ? colors.activeText : colors.text) }"
      >{{ d }}</text>

      <text
        class="zdp__sub"
        :style="{ color: isDisabled(mi, d) ? colors.disabledText : (isSelected(mi, d) ? colors.activeText : colors.subText) }"
      >{{ getText(mi, d) }}</text>

      <view v-if="month.badges && month.badges[d]" class="zdp__badge" :style="{ background: colors.badgeBg }" />
    </view>
  </view>
</template>

<script setup lang="ts">
type MonthObj = {
  key: string
  year: number
  month: number
  days: number[]
  leading: number[]
  badges?: Record<number, boolean>
}

const props = defineProps<{
  month: MonthObj
  mi: number
  weekHeader: string[]
  itemWidth: string
  showLunar?: boolean
  locale?: string
  getText: (mi: number, day: number) => string
  isDisabled: (mi: number, day: number) => boolean
  isSelected: (mi: number, day: number) => boolean
  isInRange: (mi: number, day: number) => boolean
  isRangeEdge: (mi: number, day: number, which: 'start' | 'end') => boolean
  colors: Record<string, string>
}>()

const emit = defineEmits<{
  (e: 'pick', payload: { mi: number; day: number }): void
}>()

const onTap = (day: number) => emit('pick', { mi: props.mi, day })
</script>
