<script setup lang="ts">
import {computed} from 'vue'
import {useI18n} from 'vue-i18n'
const props=defineProps<{label:string; demand:number; capacity:number}>()
const {t,locale}=useI18n()
const percent=computed(()=>props.demand/props.capacity*100)
const format=(n:number)=>new Intl.NumberFormat(locale.value,{maximumFractionDigits:1}).format(n)
</script>
<template>
  <div class="meter" :class="{over:percent>100}">
    <div class="meter-heading"><span>{{ label }}</span><strong>{{ format(percent) }}%</strong></div>
    <div class="meter-track" aria-hidden="true"><div :style="{width:Math.min(percent,100)+'%'}"></div></div>
    <div class="meter-caption"><span>{{ format(demand) }} / {{ format(capacity) }}</span><span>{{ percent>100?t('overloaded'):t('within') }}</span></div>
  </div>
</template>
