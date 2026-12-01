<script setup lang="ts">
import {computed,reactive} from 'vue'
import {useI18n} from 'vue-i18n'
import {defaults,evaluateLab,labDefinitions,type ExtraId,type Cell} from '../extra-labs'
import RangeField from './RangeField.vue'
const props=defineProps<{id:ExtraId}>()
const {t,locale}=useI18n()
const languageIndex=computed(()=>locale.value==='ru'?1:locale.value==='lv'?2:0)
const config=computed(()=>labDefinitions[props.id])
const params=reactive(defaults(props.id))
const output=computed(()=>evaluateLab(props.id,params))
const format=(v:Cell):string=>typeof v==='number'?new Intl.NumberFormat(locale.value,{maximumFractionDigits:2}).format(v):typeof v==='string'?v:v[languageIndex.value]
const maxBar=computed(()=>Math.max(1,...output.value.rows.map(row=>row.bar??0)))
const assignments=computed(()=>output.value.kind!=='map'?[]:output.value.rows.flatMap(row=>{
 const from=output.value.points?.find(point=>point.label===row.cells[0])
 const to=output.value.points?.find(point=>point.label===row.cells[1])
 return from&&to?[{from,to}]:[]
}))
function reset(){Object.assign(params,defaults(props.id))}
</script>
<template>
 <section class="experiment-lab" :aria-label="t('lab')">
  <header class="experiment-header"><h2>{{t('lab')}}</h2><button class="button secondary" type="button" @click="reset">{{t('reset')}}</button></header>
  <div class="experiment-controls" :aria-label="t('parameters')">
   <template v-for="parameter in config.inputs" :key="parameter.key">
    <label v-if="parameter.options" class="experiment-select"><span>{{format(parameter.label)}}</span><select v-model.number="params[parameter.key]"><option v-for="option in parameter.options" :key="option.value" :value="option.value">{{format(option.label)}}</option></select></label>
    <RangeField v-else v-model="params[parameter.key]" :label="format(parameter.label)" :min="parameter.min??0" :max="parameter.max??100" :step="parameter.step??1" :unit="parameter.unit?' '+parameter.unit:''"/>
   </template>
  </div>
  <div class="experiment-output" data-testid="experiment-output">
   <h3 class="sr-only">{{t('lessonResults')}}</h3>
   <dl class="experiment-metrics" aria-live="polite">
    <div v-for="(metric,i) in output.metrics" :key="i"><dt>{{format(metric.label)}}</dt><dd>{{format(metric.value)}}<span v-if="metric.unit"> {{metric.unit}}</span></dd></div>
   </dl>
   <div v-if="output.kind==='ring'" class="ring-layout">
    <svg viewBox="0 0 100 100" role="img" :aria-label="t('newPositions')" class="hash-ring">
     <circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width=".7"/>
     <g v-for="(point,i) in output.points" :key="i"><circle :cx="point.x" :cy="point.y" :r="point.selected?1.8:1" :fill="point.selected?'var(--accent)':'var(--muted)'"><title>{{point.label}}</title></circle></g>
     <text x="50" y="46" text-anchor="middle" class="ring-number">{{params.n+1}}</text><text x="50" y="56" text-anchor="middle" class="ring-caption">{{params.vn}} vnodes</text>
    </svg>
    <div class="ring-legend"><span><i class="ring-dot"></i>{{t('oldPositions')}}</span><span><i class="ring-dot new"></i>{{t('newPositions')}}</span></div>
   </div>
   <div v-if="output.kind==='map'" class="map-layout">
    <svg viewBox="0 0 100 100" role="img" :aria-label="t('mapDrivers')" class="matching-map">
     <path v-for="n in 9" :key="n" :d="'M'+(n*10)+' 0V100M0 '+(n*10)+'H100'" stroke="var(--rule)" stroke-width=".35"/>
     <circle v-for="rider in output.points?.filter(p=>p.kind==='rider')" :key="rider.label" :cx="rider.x" :cy="rider.y" :r="params.radius*10" fill="none" stroke="var(--accent)" stroke-width=".5" stroke-dasharray="2 2" opacity=".65"/>
     <path v-for="(a,i) in assignments" :key="i" :d="'M'+a.from.x+' '+a.from.y+'L'+a.to.x+' '+a.to.y" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
     <g v-for="point in output.points" :key="point.label" :transform="'translate('+point.x+' '+point.y+')'">
      <rect v-if="point.kind==='driver'" x="-2.7" y="-2.7" width="5.4" height="5.4" rx="1" :fill="point.selected?'var(--green)':'var(--node)'" stroke="var(--green)" stroke-width=".8"/>
      <circle v-else r="2.8" fill="var(--accent)" stroke="var(--node)" stroke-width=".6"/>
      <text x="0" y="-4.2" text-anchor="middle" class="map-label">{{point.label}}</text>
     </g>
    </svg>
    <p class="map-legend">{{t('mapDrivers')}} · {{t('reservedDriver')}} <i class="ring-dot reserved"></i></p>
   </div>
   <div v-if="output.kind==='bars'||output.kind==='ring'" class="experiment-bars" role="list" :aria-label="t('experimentData')">
    <div v-for="(row,i) in output.rows" :key="i" class="experiment-bar" role="listitem" :class="{bad:row.tone==='bad'}">
     <div class="bar-label"><span>{{format(row.cells[0])}}</span><strong>{{format(row.cells[1])}}</strong></div>
     <div class="bar-track" aria-hidden="true"><span :style="{width:(row.bar??0)/maxBar*100+'%'}"></span></div>
    </div>
    <p class="bar-unit">{{format(output.columns[1])}}</p>
   </div>
   <div v-else class="experiment-table-wrap" tabindex="0" role="region" :aria-label="t('experimentData')">
    <table class="experiment-table" :class="{timeline:output.kind==='timeline','payment-table':id==='payment-system'}">
     <thead><tr><th v-for="(column,i) in output.columns" :key="i" scope="col">{{format(column)}}</th></tr></thead>
     <tbody><tr v-for="(row,i) in output.rows" :key="i" :class="row.tone"><td v-for="(cell,j) in row.cells" :key="j">{{format(cell)}}</td></tr></tbody>
    </table>
   </div>

  </div>
  <details class="experiment-assumptions" open><summary>{{t('modelDetails')}}</summary><p>{{format(config.assumptions)}}</p></details>
 </section>
</template>
