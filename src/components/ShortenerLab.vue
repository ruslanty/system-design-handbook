<script setup lang="ts">
import {computed, reactive} from 'vue'
import {useI18n} from 'vue-i18n'
import {shortener, type ShortenerInput} from '../models'
import RangeField from './RangeField.vue'
import Metric from './Metric.vue'
import LoadMeter from './LoadMeter.vue'
const {t}=useI18n()
const defaults:ShortenerInput={rps:1200,readPercent:90,hitPercent:90,stage:0}
const input=reactive({...defaults})
const result=computed(()=>shortener(input))
const stages=['stage1','stage2','stage3','stage4'] as const
const appY=computed(()=>input.stage>=2?[48,104,160]:[104])
const compactAppY=computed(()=>input.stage>=2?136:76)
const compactDbY=computed(()=>compactAppY.value+96)
const compactApps=computed(()=>input.stage>=2?[{x:6,w:88},{x:106,w:88},{x:206,w:88}]:[{x:95,w:110}])
const primaryX=computed(()=>input.stage>=1?164:95)
const primaryW=computed(()=>input.stage>=1?120:110)
const primaryCenter=computed(()=>primaryX.value+primaryW.value/2)
</script>
<template>
  <section class="lab" aria-labelledby="url-lab">
    <header class="lab-header"><p class="eyebrow">{{ t('lab') }}</p><h2 id="url-lab" >{{ t('architecturePlayground') }}</h2><p>{{ t('urlIntro') }}</p></header>
    <div class="lab-body">
      <div class="stage-tabs">
        <button v-for="(stage,i) in stages" :key="stage" type="button" :aria-pressed="input.stage===i" :class="{selected:input.stage===i}" @click="input.stage=i"><span>0{{ i+1 }}</span>{{ t(stage) }}</button>
      </div>
      <p class="stage-note">{{ t(stages[input.stage]+'Note') }}</p>
      <div class="control-grid">
        <fieldset><legend>{{ t('traffic') }}</legend>
          <RangeField v-model="input.rps" :label="t('rps')" :min="100" :max="5000" :step="100"/>
          <RangeField v-model="input.readPercent" :label="t('readPercent')" :min="0" :max="100" :step="5" unit="%"/>
        </fieldset>
        <fieldset v-if="input.stage>=1"><legend>Caching</legend><RangeField v-model="input.hitPercent" :label="t('hitPercent')" :min="0" :max="100" :step="5" unit="%"/></fieldset>
      </div>
      <div class="diagram diagram-responsive">
        <div class="diagram-caption"><span>{{ t('step') }} {{ input.stage+1 }} / 4</span><span>{{ t('nodes') }}: {{ result.nodes }}</span></div>
        <svg class="diagram-wide" viewBox="0 0 600 252" aria-hidden="true">
          <defs><marker id="url-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="currentColor"/></marker></defs>
          <g class="diagram-links" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path v-if="input.stage<2" d="M102 126H252" marker-end="url(#url-arrow)"/>
            <template v-else><path d="M102 126H127" marker-end="url(#url-arrow)"/><path v-for="y in appY" :key="y" :d="'M221 126H236V'+(y+22)+'H252'" marker-end="url(#url-arrow)"/></template>
            <path v-for="y in appY" :key="'app-'+y" :d="'M372 '+(y+22)+'H404V126'"/>
            <path v-if="input.stage>=1" d="M404 126V42H460" marker-end="url(#url-arrow)"/>
            <path d="M404 126H460" marker-end="url(#url-arrow)"/>
            <path v-if="input.stage===3" d="M404 126V210H460" marker-end="url(#url-arrow)"/>
            <path v-if="input.stage===3" d="M524 148V188" stroke-dasharray="4 5" marker-end="url(#url-arrow)"/>
          </g>
          <g class="diagram-node">
            <rect x="12" y="104" width="90" height="44" rx="7"/><rect v-if="input.stage>=2" x="127" y="104" width="94" height="44" rx="7"/>
            <rect v-for="y in appY" :key="y" :class="{danger:result.apiLoad>1}" x="252" :y="y" width="120" height="44" rx="7"/>
            <rect v-if="input.stage>=1" class="accent-node" x="460" y="20" width="128" height="44" rx="7"/><rect :class="{danger:result.primary>1000}" x="460" y="104" width="128" height="44" rx="7"/>
            <rect v-if="input.stage===3" :class="{danger:result.replica>1000}" x="460" y="188" width="128" height="44" rx="7"/>
          </g>
          <g class="diagram-text" text-anchor="middle"><text x="57" y="131">Client</text><text v-if="input.stage>=2" x="174" y="131">LB</text><text v-for="(y,i) in appY" :key="y" x="312" :y="y+27">API{{ appY.length>1?' '+(i+1):'' }}</text><text v-if="input.stage>=1" x="524" y="47">Cache</text><text x="524" y="131">Primary</text><text v-if="input.stage===3" x="524" y="215">Replica</text></g>
        </svg>
        <svg class="diagram-compact" :viewBox="'0 0 300 '+(input.stage===3?374:compactDbY+56)" aria-hidden="true">
          <defs><marker id="url-compact-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="currentColor"/></marker></defs>
          <g class="diagram-links" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#url-compact-arrow)">
            <path v-if="input.stage<2" d="M150 50V76"/>
            <template v-else>
              <path d="M150 50V70"/>
              <path v-for="a in compactApps" :key="'lb-'+a.x" :d="'M150 110V121H'+(a.x+a.w/2)+'V136'"/>
            </template>
            <path v-for="a in compactApps" :key="'api-'+a.x" :d="'M'+(a.x+a.w/2)+' '+(compactAppY+42)+'V'+(compactAppY+65)+'H150'" marker-end="none"/>
            <path v-if="input.stage>=1" :d="'M150 '+(compactAppY+65)+'H76V'+compactDbY"/>
            <path :d="'M150 '+(compactAppY+65)+'H'+primaryCenter+'V'+compactDbY"/>
            <path v-if="input.stage===3" :d="'M150 '+(compactAppY+65)+'H294V331H284'"/>
            <path v-if="input.stage===3" d="M224 274V310" stroke-dasharray="4 5"/>
          </g>
          <g class="diagram-node">
            <rect x="95" y="8" width="110" height="42" rx="6"/>
            <rect v-if="input.stage>=2" x="95" y="70" width="110" height="40" rx="6"/>
            <rect v-for="a in compactApps" :key="a.x" :class="{danger:result.apiLoad>1}" :x="a.x" :y="compactAppY" :width="a.w" height="42" rx="6"/>
            <rect v-if="input.stage>=1" class="accent-node" x="16" :y="compactDbY" width="120" height="42" rx="6"/>
            <rect :class="{danger:result.primary>1000}" :x="primaryX" :y="compactDbY" :width="primaryW" height="42" rx="6"/>
            <rect v-if="input.stage===3" :class="{danger:result.replica>1000}" x="164" y="310" width="120" height="42" rx="6"/>
          </g>
          <g class="diagram-text" text-anchor="middle">
            <text x="150" y="34">Client</text>
            <text v-if="input.stage>=2" x="150" y="95">LB</text>
            <text v-for="(a,i) in compactApps" :key="a.x" :x="a.x+a.w/2" :y="compactAppY+26">API{{compactApps.length>1?' '+(i+1):''}}</text>
            <text v-if="input.stage>=1" x="76" :y="compactDbY+26">Cache</text>
            <text :x="primaryCenter" :y="compactDbY+26">Primary</text>
            <text v-if="input.stage===3" x="224" y="336">Replica</text>
          </g>
        </svg>
      </div>
      <div class="metric-grid cache-results" aria-live="polite">
        <Metric :label="t('reads')" :value="result.reads" :digits="0"/>
        <Metric :label="t('writes')" :value="result.writes" :digits="0"/>
        <Metric :label="t('hits')" :value="result.hits" :digits="0"/>
        <Metric :label="t('misses')" :value="result.misses" :digits="0"/>
      </div>
      <div class="meters" aria-live="polite">
        <LoadMeter :label="t('apiLoad')" :demand="input.rps" :capacity="result.nodes*500"/>
        <div data-testid="primary-load"><LoadMeter :label="t('primaryLoad')" :demand="result.primary" :capacity="1000"/></div>
        <div v-if="input.stage===3" data-testid="replica-load"><LoadMeter :label="t('replicaLoad')" :demand="result.replica" :capacity="1000"/></div>
      </div>
      <details class="assumptions" open><summary>{{ t('model') }}</summary><p>{{ t('urlNote') }}</p></details>
      <button class="button secondary" type="button" @click="Object.assign(input,defaults)">{{ t('reset') }}</button>
    </div>
  </section>
</template>
