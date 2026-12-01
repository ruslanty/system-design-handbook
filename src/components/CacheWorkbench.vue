<script setup lang="ts">
import {computed,onBeforeUnmount,ref} from 'vue'
import {useI18n} from 'vue-i18n'
import {isLocale} from '../content'
import {cacheCopy} from '../cache-copy'
import {traceState,burstState} from '../cache-trace'
import TraceBoard from './TraceBoard.vue'
import CacheLab from './CacheLab.vue'
const {t,locale}=useI18n()
const copy=computed(()=>cacheCopy[isLocale(locale.value)?locale.value:'en'])
const stage=ref(0)
const stages=['miss','hit','stampede','load'] as const
const guide=computed(()=>copy.value.guides[stage.value])
const position=ref(0)
const playing=ref(false)
const count=ref(500)
const expired=ref(false)
const coalesce=ref(false)
const trace=computed(()=>traceState(stage.value===1?'hit':'miss',position.value))
const burst=computed(()=>burstState(count.value,expired.value,coalesce.value))
const event=computed(()=>trace.value.event?copy.value.events[trace.value.event]:null)
const formatted=(value:number)=>new Intl.NumberFormat(locale.value).format(value)
let timer:ReturnType<typeof setInterval>|undefined
function stop(){if(timer!==undefined)clearInterval(timer);timer=undefined;playing.value=false}
function reset(){stop();position.value=0}
function setStage(i:number){reset();stage.value=i;count.value=500;expired.value=false;coalesce.value=false}
function step(){if(!trace.value.done)position.value++;if(trace.value.done)stop()}
function send(){
 if(playing.value){stop();return}
 if(trace.value.done)position.value=0
 playing.value=true;step()
 if(!trace.value.done)timer=setInterval(step,950)
}
onBeforeUnmount(stop)
</script>
<template>
 <nav class="stages" :aria-label="t('stageProgress')">
  <button v-for="(id,i) in stages" :key="id" type="button" :aria-current="stage===i?'step':undefined" @click="setStage(i)"><span class="num">{{String(i+1).padStart(2,'0')}}</span>{{t(id)}}</button>
 </nav>
 <div class="workspace">
  <aside class="guide">
   <h2>{{guide.title}}</h2><p>{{guide.text}}</p>
   <div class="experiment-prompt"><strong>{{t('questionPrompt')}}</strong><p>{{guide.task}}</p></div>
   <button v-if="stage<3" class="text-button guide-next" type="button" @click="setStage(stage+1)">{{t('guideNext')}}: {{t(stages[stage+1])}} <svg class="inline-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4"/></svg></button>
  </aside>
  <div class="work-area">
   <CacheLab v-if="stage===3"/>
   <section v-else class="workbench" :aria-label="t(stages[stage])">
    <header class="board-head"><strong>{{stage===2?'Cache Stampede':'GET /a7 · HTTP'}}</strong><span class="state" data-testid="trace-state">{{stage===2?(expired?t('expired'):t('normal')):trace.done?t('done'):playing?t('running'):position>0?t('pause'):t('ready')}}</span></header>
    <div v-if="stage<2" class="transport">
     <button class="button primary" type="button" data-testid="send" @click="send"><svg class="inline-icon" viewBox="0 0 16 16" aria-hidden="true"><path v-if="playing" d="M5 4v8m6-8v8"/><path v-else d="m5 3 8 5-8 5Z" fill="currentColor" stroke="none"/></svg>{{playing?t('pause'):trace.done?t('replay'):position>0?t('resume'):t('run')}}</button>
     <button class="button secondary" type="button" data-testid="step" :aria-disabled="playing||trace.done" @click="!playing&&!trace.done&&step()">{{t('nextStep')}}</button>
     <button class="button secondary" type="button" @click="reset">{{t('reset')}}</button>
     <span class="step-count" data-testid="trace-progress">{{position}} / {{trace.total}}</span>
    </div>
    <div v-else class="burst-controls">
     <label>{{t('burst')}} <select v-model.number="count"><option v-for="n in [10,100,500,1000,5000]" :key="n" :value="n">{{formatted(n)}}</option></select></label>
     <label class="toggle"><input v-model="expired" type="checkbox">{{t('expire')}}</label>
     <label class="toggle"><input v-model="coalesce" type="checkbox" :disabled="!expired">{{t('coalesce')}}</label>
    </div>
    <TraceBoard :mode="stage" :event="trace.event" :cached="stage===2?!expired:trace.cached" :running="playing" :count="count" :queries="stage===2?burst.queries:trace.dbQueries" :over="stage===2&&burst.over"/>
    <div v-if="stage===2" class="burst-results" aria-live="polite">
     <div><span>{{t('queryCount')}}</span><strong :class="burst.over?'danger-text':'good-text'" data-testid="burst-queries">{{formatted(burst.queries)}}</strong></div>
     <div><span>{{t('waiters')}}</span><strong data-testid="burst-waiting">{{formatted(burst.waiting)}}</strong></div>
     <div><span>{{t('hits')}}</span><strong>{{formatted(burst.hits)}}</strong></div>
    </div>
    <div class="trace">
     <div class="trace-message" aria-live="polite"><h3>{{stage===2?(burst.over?t('overloaded'):t('within')):event?.[0]??t('noRequest')}}</h3><p>{{stage===2?copy.burstEvents[!expired?0:coalesce?2:1]:event?.[1]??guide.task}}</p><p v-if="stage===2" class="model-note">{{t('burstLimit')}}</p></div>
     <ol class="trace-log" :aria-label="t('trace')"><template v-if="stage===2"><li>{{formatted(count)}} × GET /a7</li><li>Cache → {{expired?'MISS':'HIT'}}</li><li>DB → {{formatted(burst.queries)}} × SELECT</li></template><template v-else><li v-if="!trace.visible.length" class="log-empty">{{t('traceIdle')}}</li><li v-for="(e,i) in trace.visible" :key="i">{{copy.events[e][2]}}</li></template></ol>
    </div>
   </section>
   <p class="takeaway">{{guide.take}}</p>
  </div>
 </div>
</template>
