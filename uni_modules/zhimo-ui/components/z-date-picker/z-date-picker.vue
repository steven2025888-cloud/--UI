<template>
  <view class="zdp-wrap" :style="{ background: bg, width: wrapWidth }">
    <!-- Header -->
    <view class="zdp-head">
      <view class="zdp-nav">
        <text class="zdp-btn" @tap="stepYear(-1)">«</text>
        <text class="zdp-btn" @tap="stepMonth(-1)">‹</text>
      </view>

      <view class="zdp-title" @tap="noop">
        <text class="zdp-title-main">{{ displayTitle }}</text>
        <text class="zdp-title-sub" v-if="subtitle">{{ subtitle }}</text>
      </view>

      <view class="zdp-nav">
        <text class="zdp-btn" @tap="stepMonth(1)">›</text>
        <text class="zdp-btn" @tap="stepYear(1)">»</text>
      </view>
    </view>

    <!-- Week header -->
    <view class="zdp-week" :style="{ borderBottomColor: lineColor }">
      <text class="zdp-week-item" v-for="(w,i) in weekNames" :key="i">{{ w }}</text>
    </view>

    <!-- Month body -->
    <swiper class="zdp-swiper" :vertical="vertical" :current="swiperIndex" @change="onSwiperChange" :duration="260">
      <swiper-item v-for="(m,idx) in months" :key="m.key">
        <view class="zdp-grid">
          <view class="zdp-cell" v-for="(d,di) in m.days" :key="m.key + '_' + di">
            <view
              class="zdp-day"
              :class="dayClass(d)"
              :style="dayStyle(d)"
              @tap="onPick(d)"
            >
              <text class="zdp-day-num" :style="{ color: dayNumColor(d) }">{{ d.day }}</text>
              <text v-if="showLunar && d.lunar" class="zdp-day-sub" :style="{ color: daySubColor(d) }">{{ d.lunar }}</text>
              <text v-else class="zdp-day-sub" :style="{ color: daySubColor(d) }">{{ d.sub }}</text>
              <view v-if="d.badge" class="zdp-badge"></view>
            </view>
          </view>
        </view>
      </swiper-item>
    </swiper>

    <!-- Footer -->
    <view class="zdp-foot" v-if="confirmable || mode !== 'single'">
      <view class="zdp-foot-left">
        <text class="zdp-foot-tip">{{ tipText }}</text>
      </view>
      <view class="zdp-foot-right">
        <view class="zdp-action zdp-action-ghost" @tap="onClear">清空</view>
        <view class="zdp-action" :style="{ background: primary }" @tap="onConfirm">确定</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref, watch, toRaw } from 'vue'
import calendar from '../../utils/lunar.js'

const props = defineProps({
  modelValue: { type: [String, Array], default: '' }, // single: 'YYYY-MM-DD' | multiple/range: string[]
  mode: { type: String, default: 'single' }, // 'single' | 'multiple' | 'range'
  minDate: { type: String, default: '2010-01-01' },
  maxDate: { type: String, default: '2035-12-31' },
  maxDays: { type: [Number, String], default: -1 }, // multiple/range limit
  showLunar: { type: Boolean, default: false },
  weekStart: { type: Number, default: 0 }, // 0 Sunday, 1 Monday
  vertical: { type: Boolean, default: false },
  width: { type: [Number, String], default: 0 }, // rpx, 0=auto
  bg: { type: String, default: '#fff' },
  primary: { type: String, default: '#1677ff' },
  text: { type: String, default: '#181818' },
  subText: { type: String, default: '#8a8a8a' },
  disabledText: { type: String, default: '#c7c7c7' },
  lineColor: { type: String, default: '#efefef' },
  confirmable: { type: Boolean, default: false }, // show footer & require confirm
  subtitle: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'change', 'confirm', 'clear'])

function noop () {}

/** ---------- helpers ---------- */
function pad2(n){ return n<10 ? '0'+n : ''+n }
function toKey(y,m){ return y + '-' + pad2(m) }
function toDateStr(y,m,d){ return y + '-' + pad2(m) + '-' + pad2(d) }

function parseYMD(str){
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '')
  if(!m) return null
  return { y: +m[1], m: +m[2], d: +m[3] }
}
function clampDateStr(str){
  // 简单夹逼：只对字符串比较安全（YYYY-MM-DD）
  if(str < props.minDate) return props.minDate
  if(str > props.maxDate) return props.maxDate
  return str
}
function daysInMonth(y,m){
  return new Date(y, m, 0).getDate()
}
function weekday(y,m,d){
  return new Date(y, m-1, d).getDay() // 0-6, Sunday=0
}
function addMonths(y,m,delta){
  let nm = m + delta
  let ny = y
  while(nm>12){ nm-=12; ny++ }
  while(nm<1){ nm+=12; ny-- }
  return { y: ny, m: nm }
}
function lunarText(y,m,d){
  try{
    const r = calendar.solar2lunar(y,m,d)
    // 常见展示：初一/廿三/正月/腊月
    return (r && (r.IDayCn || r.IMonthCn)) ? (d===1 ? r.IMonthCn : r.IDayCn) : ''
  }catch(e){
    return ''
  }
}

function hexToRgba(hex, a){
  const h = (hex || '').replace('#','').trim()
  const s = h.length === 3 ? h.split('').map(c=>c+c).join('') : h
  if(!/^([0-9a-fA-F]{6})$/.test(s)) return `rgba(22,119,255,${a})`
  const r = parseInt(s.slice(0,2), 16)
  const g = parseInt(s.slice(2,4), 16)
  const b = parseInt(s.slice(4,6), 16)
  return `rgba(${r},${g},${b},${a})`
}

const primaryLight = computed(() => hexToRgba(props.primary, 0.12))
const primaryLighter = computed(() => hexToRgba(props.primary, 0.08))

/** ---------- state ---------- */
const todayStr = (() => {
  const t = new Date()
  return toDateStr(t.getFullYear(), t.getMonth()+1, t.getDate())
})()

const valueState = ref(normalizeValue(props.modelValue))

watch(() => props.modelValue, (v) => {
  valueState.value = normalizeValue(v)
  syncBaseToValue()
}, { deep: true })

function normalizeValue(v){
  const m = props.mode
  if(m === 'single'){
    const s = typeof v === 'string' ? v : ''
    return s ? [s] : []
  }
  if(Array.isArray(v)) return v.slice()
  return []
}

/** base month: current visible month */
const base = reactive({ y: 0, m: 0 })

const weekNames = computed(() => {
  const cn = ['日','一','二','三','四','五','六']
  if(props.weekStart === 1){
    return ['一','二','三','四','五','六','日']
  }
  return cn
})

const wrapWidth = computed(() => {
  if(!props.width || +props.width === 0) return '100%'
  return (typeof props.width === 'number' ? props.width + 'rpx' : props.width)
})

const months = ref([]) // [{key, y,m, days:[]}]
const swiperIndex = ref(1) // middle is current
function rebuildMonths(){
  const cur = { y: base.y, m: base.m }
  const prev = addMonths(cur.y, cur.m, -1)
  const next = addMonths(cur.y, cur.m, 1)
  months.value = [
    buildMonth(prev.y, prev.m),
    buildMonth(cur.y, cur.m),
    buildMonth(next.y, next.m),
  ]
  swiperIndex.value = 1
}

function syncBaseToValue(){
  const v = valueState.value
  const seed = (v && v.length) ? v[0] : todayStr
  const p = parseYMD(seed) || parseYMD(todayStr)
  base.y = p.y
  base.m = p.m
  rebuildMonths()
}

// 初始化：把 base/月数据与 v-model 对齐
syncBaseToValue()

function buildMonth(y,m){
  const key = toKey(y,m)
  const firstW = weekday(y,m,1)
  const offset = props.weekStart === 1 ? ((firstW+6)%7) : firstW
  const dim = daysInMonth(y,m)
  const cells = []
  // prev month filler
  const pm = addMonths(y,m,-1)
  const pdim = daysInMonth(pm.y, pm.m)
  for(let i=0;i<offset;i++){
    const d = pdim - offset + 1 + i
    const ds = toDateStr(pm.y, pm.m, d)
    cells.push(makeCell(pm.y, pm.m, d, ds, true))
  }
  // current month days
  for(let d=1; d<=dim; d++){
    const ds = toDateStr(y,m,d)
    cells.push(makeCell(y,m,d,ds,false))
  }
  // next month filler to complete 6 weeks(42)
  const need = 42 - cells.length
  const nm = addMonths(y,m,1)
  for(let d=1; d<=need; d++){
    const ds = toDateStr(nm.y, nm.m, d)
    cells.push(makeCell(nm.y, nm.m, d, ds, true))
  }
  return { key, y, m, days: cells }
}

function makeCell(y,m,d,ds,other){
  const disabled = ds < props.minDate || ds > props.maxDate
  return {
    y,m,day:d,
    str: ds,
    other,
    disabled,
    lunar: props.showLunar ? lunarText(y,m,d) : '',
    sub: (ds === todayStr) ? '今天' : '',
    badge: false // 可由 setBadges 注入
  }
}

const displayTitle = computed(() => `${base.y}年${pad2(base.m)}月`)

function stepMonth(delta){
  const n = addMonths(base.y, base.m, delta)
  base.y = n.y; base.m = n.m
  rebuildMonths()
}
function stepYear(delta){
  base.y += delta
  rebuildMonths()
}
function onSwiperChange(e){
  const cur = e.detail.current
  if(cur === swiperIndex.value) return
  if(cur === 0){
    stepMonth(-1)
  }else if(cur === 2){
    stepMonth(1)
  }
}

function inSelected(ds){
  const v = valueState.value
  const m = props.mode
  if(m === 'single') return v[0] === ds
  if(m === 'multiple') return v.includes(ds)
  if(m === 'range'){
    if(v.length < 2) return v[0] === ds
    const a = v[0], b = v[1]
    return ds >= a && ds <= b
  }
  return false
}
function isRangeEdge(ds){
  const v = valueState.value
  if(props.mode !== 'range' || v.length < 1) return false
  if(v[0] === ds) return true
  if(v.length >= 2 && v[1] === ds) return true
  return false
}

function inRangeMid(ds){
  const v = valueState.value
  if(props.mode !== 'range' || v.length < 2) return false
  const a = v[0], b = v[1]
  return ds > a && ds < b
}

function dayClass(d){
  const cls = []
  if(d.other) cls.push('is-other')
  if(d.disabled) cls.push('is-disabled')
  if(props.mode === 'range'){
    if(inSelected(d.str)) cls.push('is-range')
    if(inRangeMid(d.str)) cls.push('is-range-mid')
    if(isRangeEdge(d.str)) cls.push('is-range-edge')
  }else{
    if(inSelected(d.str)) cls.push('is-selected')
  }
  if(d.str === todayStr) cls.push('is-today')
  return cls.join(' ')
}

function dayStyle(d){
  if(!d) return {}
  if(d.disabled) return {}
  // range: endpoints strong, middle light
  if(props.mode === 'range'){
    if(isRangeEdge(d.str)) return { background: props.primary }
    if(inRangeMid(d.str)) return { background: primaryLight.value }
    if(d.str === todayStr) return { background: primaryLighter.value }
    return {}
  }
  // single/multiple
  if(inSelected(d.str)) return { background: props.primary }
  if(d.str === todayStr) return { background: primaryLighter.value }
  return {}
}

function dayNumColor(d){
  if(!d) return props.text
  if(d.other) return props.disabledText
  if(d.disabled) return props.disabledText
  if(props.mode === 'range'){
    if(isRangeEdge(d.str)) return '#fff'
    if(inRangeMid(d.str)) return props.primary
  }else{
    if(inSelected(d.str)) return '#fff'
  }
  return props.text
}

function daySubColor(d){
  if(!d) return props.subText
  if(d.other) return props.disabledText
  if(d.disabled) return props.disabledText
  if(props.mode === 'range'){
    if(isRangeEdge(d.str)) return '#fff'
    if(inRangeMid(d.str)) return props.primary
  }else{
    if(inSelected(d.str)) return '#fff'
  }
  return props.subText
}

function tryEmitChange(){
  const out = getEmitValue()
  emit('update:modelValue', out)
  emit('change', out)
}

function getEmitValue(){
  const m = props.mode
  const v = valueState.value.slice()
  if(m === 'single') return v[0] || ''
  return v
}

function onPick(d){
  if(!d || d.disabled) return
  const ds = d.str
  const m = props.mode

  if(m === 'single'){
    valueState.value = [ds]
    tryEmitChange()
    // ✅ 组件本身不负责“消失/关闭”，交给外部弹窗
    if(!props.confirmable) emit('confirm', getEmitValue())
    return
  }

  if(m === 'multiple'){
    const list = valueState.value.slice()
    const idx = list.indexOf(ds)
    if(idx >= 0) list.splice(idx,1)
    else list.push(ds)
    list.sort()
    // maxDays
    const md = +props.maxDays
    if(md > 0 && list.length > md) return
    valueState.value = list
    tryEmitChange()
    return
  }

  if(m === 'range'){
    const list = valueState.value.slice()
    if(list.length === 0){
      valueState.value = [ds]
    }else if(list.length === 1){
      const a = list[0]
      const b = ds
      const range = (a <= b) ? [a,b] : [b,a]
      const md = +props.maxDays
      if(md > 0){
        const days = diffDays(range[0], range[1]) + 1
        if(days > md) return
      }
      valueState.value = range
    }else{
      valueState.value = [ds]
    }
    tryEmitChange()
    return
  }
}

function diffDays(a,b){
  const pa = parseYMD(a), pb = parseYMD(b)
  if(!pa || !pb) return 0
  const da = new Date(pa.y, pa.m-1, pa.d).getTime()
  const db = new Date(pb.y, pb.m-1, pb.d).getTime()
  return Math.round((db-da)/86400000)
}

const tipText = computed(() => {
  const m = props.mode
  const v = valueState.value
  if(m === 'single') return v[0] ? `已选：${v[0]}` : '请选择日期'
  if(m === 'multiple') return v.length ? `已选 ${v.length} 天` : '可多选日期'
  if(m === 'range'){
    if(v.length === 0) return '请选择开始日期'
    if(v.length === 1) return `开始：${v[0]}`
    return `区间：${v[0]} ~ ${v[1]}`
  }
  return ''
})

function onClear(){
  valueState.value = []
  tryEmitChange()
  emit('clear')
}
function onConfirm(){
  emit('confirm', getEmitValue())
}

/** 可选：外部注入角标/标签 */
const _labelFn = ref(null)
const _badgeFn = ref(null)

function setLabels(fn){ _labelFn.value = fn; refreshMarks() }
function setBadges(fn){ _badgeFn.value = fn; refreshMarks() }

function refreshMarks(){
  // 简单重建月份以刷新 sub/badge
  rebuildMonths()
  // 注入
  months.value.forEach(mm => {
    mm.days.forEach(d => {
      if(_labelFn.value) d.sub = _labelFn.value(d.str) || (d.str===todayStr?'今天':'')
      if(_badgeFn.value) d.badge = !!_badgeFn.value(d.str)
    })
  })
}
defineExpose({ setLabels, setBadges })
</script>

<style>
.zdp-wrap{
  border-radius: 18rpx;
  overflow: hidden;
}
.zdp-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding: 18rpx 16rpx 12rpx;
}
.zdp-nav{ display:flex; gap: 10rpx; }
.zdp-btn{
  width: 64rpx; height: 56rpx;
  display:flex; align-items:center; justify-content:center;
  border-radius: 14rpx;
  background: rgba(0,0,0,0.04);
  color:#333;
  font-size: 34rpx;
}
.zdp-title{ flex:1; text-align:center; }
.zdp-title-main{ font-size: 34rpx; font-weight: 600; color:#181818; }
.zdp-title-sub{ display:block; margin-top: 6rpx; font-size: 24rpx; color:#8a8a8a; }

.zdp-week{
  display:flex;
  padding: 8rpx 0 10rpx;
  border-bottom-width: 1px;
  border-bottom-style: solid;
}
.zdp-week-item{
  width: 14.2857%;
  text-align:center;
  font-size: 26rpx;
  color:#666;
}

.zdp-swiper{ height: 620rpx; }
.zdp-grid{
  display:flex;
  flex-wrap:wrap;
  padding: 10rpx 10rpx 0;
}
.zdp-cell{ width: 14.2857%; padding: 10rpx 0; display:flex; justify-content:center; }
.zdp-day{
  width: 86rpx;
  min-height: 86rpx;
  border-radius: 18rpx;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  position:relative;
}
.zdp-day-num{ font-size: 30rpx; color:#181818; line-height: 34rpx; }
.zdp-day-sub{ font-size: 20rpx; color:#8a8a8a; margin-top: 6rpx; line-height: 22rpx; }

.zdp-day.is-disabled{ opacity: 0.35; }

.zdp-badge{
  position:absolute;
  right: 12rpx;
  top: 12rpx;
  width: 10rpx; height: 10rpx;
  border-radius: 999rpx;
  background: #ff3b30;
}

.zdp-foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding: 14rpx 16rpx 18rpx;
  border-top: 1px solid #f0f0f0;
}
.zdp-foot-tip{ font-size: 24rpx; color:#666; }
.zdp-foot-right{ display:flex; gap: 12rpx; }
.zdp-action{
  padding: 14rpx 22rpx;
  border-radius: 16rpx;
  background: transparent;
  color:#fff;
  font-size: 26rpx;
}
.zdp-action-ghost{
  background: rgba(0,0,0,0.05);
  color:#333;
}
</style>
