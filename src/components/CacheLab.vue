<script setup lang="ts">
import {computed, reactive} from 'vue'
import {useI18n} from 'vue-i18n'
import {cache, type CacheInput} from '../models'
import RangeField from './RangeField.vue'
import Metric from './Metric.vue'
import LoadMeter from './LoadMeter.vue'
const {t,locale}=useI18n()
const defaults:CacheInput={rps:10000,hitPercent:90,enabled:true,expired:false,hotPercent:30,coalesce:false,dbCapacity:2000}
const input=reactive({...defaults})
const result=computed(()=>cache(input))
const format=(n:number)=>new Intl.NumberFormat(locale.value).format(n)
</script>
<template>
  <section class="lab" aria-labelledby="cache-lab">
    <header class="lab-header"><p class="eyebrow">{{ t('lab') }}</p><h2 id="cache-lab" >{{ t('cachePlayground') }}</h2><p>{{ t('cacheIntro') }}</p></header>
    <div class="lab-body">
      <div class="control-grid">
        <fieldset><legend>{{ t('traffic') }}</legend>
          <RangeField v-model="input.rps" :label="t('rps')" :min="1000" :max="50000" :step="1000"/>
          <RangeField v-model="input.dbCapacity" :label="t('dbCapacity')" :min="500" :max="10000" :step="500"/>
          <label class="toggle"><input v-model="input.enabled" type="checkbox">{{ t('enableCache') }}</label>
          <RangeField v-if="input.enabled" v-model="input.hitPercent" :label="t('hitPercent')" :min="0" :max="100" :step="5" unit="%"/>
        </fieldset>
        <fieldset><legend>Cache Stampede</legend>
          <label class="toggle"><input v-model="input.expired" :disabled="!input.enabled" type="checkbox">{{ t('expire') }}</label>
          <template v-if="input.enabled && input.expired">
            <RangeField v-model="input.hotPercent" :label="t('hotPercent')" :min="0" :max="100" :step="5" unit="%"/>
            <label class="toggle"><input v-model="input.coalesce" type="checkbox">{{ t('coalesce') }}</label>
          </template>
        </fieldset>
      </div>
      <div class="diagram diagram-responsive">
        <div class="diagram-caption"><span>{{ t('readFlow') }}</span><span class="mono">{{ !input.enabled?t('cacheOff'):input.expired?t('expired'):t('normal') }}</span></div>
        <svg class="diagram-wide" viewBox="0 0 580 218" aria-hidden="true">
          <defs><marker id="cache-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="currentColor"/></marker></defs>
          <g class="diagram-links" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#cache-arrow)">
            <path d="M138 109H184"/>
            <path v-if="input.enabled" d="M324 96H370V51H424"/>
            <path :class="{danger:result.excess>0}" d="M324 123H370V167H424"/>
          </g>
          <g class="diagram-node"><rect x="12" y="81" width="126" height="56" rx="8"/><rect x="184" y="81" width="140" height="56" rx="8"/><rect v-if="input.enabled" class="accent-node" x="424" y="15" width="144" height="72" rx="8"/><rect :class="{danger:result.excess>0}" x="424" y="131" width="144" height="72" rx="8"/></g>
          <g text-anchor="middle" class="diagram-text"><text x="75" y="104">Client</text><text x="75" y="124" class="small">{{ format(input.rps) }} RPS</text><text x="254" y="115">Application</text><text v-if="input.enabled" x="496" y="44">Cache</text><text v-if="input.enabled" x="496" y="66" class="small">{{ format(result.hits) }} hits/s</text><text x="496" y="159">Database</text><text x="496" y="181" class="small">{{ format(result.db) }} QPS</text></g>
        </svg>
        <svg class="diagram-compact" viewBox="0 0 300 222" aria-hidden="true">
          <defs><marker id="cache-compact-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="currentColor"/></marker></defs>
          <g class="diagram-links" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#cache-compact-arrow)">
            <path d="M150 55V76"/>
            <path v-if="input.enabled" d="M150 118V133H73V150"/>
            <path :class="{danger:result.excess>0}" :d="input.enabled?'M150 118V133H227V150':'M150 118V150'"/>
          </g>
          <g class="diagram-node">
            <rect x="90" y="7" width="120" height="48" rx="6"/>
            <rect x="90" y="76" width="120" height="42" rx="6"/>
            <rect v-if="input.enabled" class="accent-node" x="6" y="150" width="134" height="60" rx="6"/>
            <rect :class="{danger:result.excess>0}" :x="input.enabled?160:83" y="150" width="134" height="60" rx="6"/>
          </g>
          <g class="diagram-text" text-anchor="middle">
            <text x="150" y="26">Client</text><text x="150" y="44" class="small">{{format(input.rps)}} RPS</text>
            <text x="150" y="102">Application</text>
            <text v-if="input.enabled" x="73" y="173">Cache</text><text v-if="input.enabled" x="73" y="193" class="small">{{format(result.hits)}} hits/s</text>
            <text :x="input.enabled?227:150" y="173">Database</text><text :x="input.enabled?227:150" y="193" class="small">{{format(result.db)}} QPS</text>
          </g>
        </svg>
      </div>
      <div class="metric-grid cache-results" aria-live="polite">
        <Metric :label="t('hits')" :value="result.hits" :digits="0"/>
        <Metric :label="t('misses')" :value="result.misses" :digits="0"/>
        <Metric :label="t('waiting')" :value="result.waiting" :digits="0"/>
        <div data-testid="db-queries"><Metric :label="t('dbQueries')" :value="result.db" :digits="0"/></div>
      </div>
      <LoadMeter :label="t('dbLoad')" :demand="result.db" :capacity="input.dbCapacity"/>
      <p v-if="result.excess" class="excess">{{ t('excess') }}: {{ format(result.excess) }}</p>
      <details class="assumptions" open><summary>{{ t('model') }}</summary><p>{{ t('cacheNote') }}</p></details>
      <button class="button secondary" type="button" @click="Object.assign(input,defaults)">{{ t('reset') }}</button>
    </div>
  </section>
</template>
