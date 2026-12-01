<script setup lang="ts">
import {computed,onMounted,onBeforeUnmount,ref} from 'vue'
import {useI18n} from 'vue-i18n'
import type {TraceEvent} from '../cache-trace'
const props=defineProps<{mode:number;event?:TraceEvent;cached:boolean;running:boolean;count:number;queries:number;over:boolean}>()
const {t,locale}=useI18n()
const board=ref<HTMLElement|null>(null)
const width=ref(900)
let observer:ResizeObserver|undefined
onMounted(()=>{if(board.value){width.value=board.value.clientWidth;observer=new ResizeObserver(([entry])=>{width.value=entry.contentRect.width});observer.observe(board.value)}})
onBeforeUnmount(()=>observer?.disconnect())
const compact=computed(()=>width.value<800)
const geometry=computed(()=>compact.value?{
 w:340,h:324,b:{x:8,y:16,w:140,h:92},a:{x:184,y:16,w:148,h:92},k:{x:8,y:164,w:156,h:144},d:{x:176,y:164,w:156,h:144},
 request:'M148 62H184',lookup:'M258 108V135H86V164',db:'M258 108V164'
}:{
 w:800,h:322,b:{x:18,y:117,w:154,h:94},a:{x:224,y:110,w:202,h:108},k:{x:514,y:15,w:268,h:137},d:{x:514,y:177,w:268,h:137},
 request:'M172 164H224',lookup:'M426 164H470V83H514',db:'M426 164H470V245H514'
})
const group=computed(()=>props.mode===2?(props.queries?'db':'lookup'):props.event==='request'||props.event==='response'?'request':props.event==='lookup'||props.event==='miss'||props.event==='fill'||props.event==='hit'?'lookup':props.event==='query'||props.event==='fetched'?'db':'')
const label=computed(()=>['Browser','Application','Cache: '+(props.cached?'a7 → /docs':t('empty')),'Database: a7 → /docs',t('queryCount')+': '+props.queries].join(' · '))
const format=(n:number)=>new Intl.NumberFormat(locale.value).format(n)
</script>
<template>
 <div class="board" ref="board">
  <svg :viewBox="'0 0 '+geometry.w+' '+geometry.h" :class="{ 'compact-board': compact, running }" role="img" :aria-label="label">
   <defs>
    <pattern id="board-grid" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--line)" opacity=".23"/></pattern>
    <marker id="trace-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="context-stroke"/></marker>
   </defs>
   <rect :width="geometry.w" :height="geometry.h" fill="url(#board-grid)"/>
   <g class="wires">
    <path :d="geometry.request" :class="{active:group==='request'||mode===2}" marker-end="url(#trace-arrow)"/>
    <path :d="geometry.lookup" :class="{active:group==='lookup'}" marker-end="url(#trace-arrow)"/>
    <path :d="geometry.db" :class="{active:group==='db',bad:over}" marker-end="url(#trace-arrow)"/>
   </g>
   <g :transform="'translate('+geometry.b.x+' '+geometry.b.y+')'">
    <rect class="node" :class="{active:group==='request'}" :width="geometry.b.w" :height="geometry.b.h" rx="7"/><rect class="node-data" x="11" y="12" :width="geometry.b.w-22" height="36" rx="3"/><text class="node-code" x="19" y="35">{{mode===2?format(count)+' × GET':'GET /a7'}}</text><text class="node-title" x="12" :y="geometry.b.h-14">Browser</text>
   </g>
   <g :transform="'translate('+geometry.a.x+' '+geometry.a.y+')'">
    <rect class="node" :class="{active:!!group}" :width="geometry.a.w" :height="geometry.a.h" rx="7"/><rect class="node-data" x="11" y="12" :width="geometry.a.w-22" height="30" rx="3"/><text class="node-code" x="19" y="32">API</text><text class="node-title" x="12" y="63">Application</text><text class="node-sub" x="12" :y="geometry.a.h-10">{{event==='response'?'HTTP 302':group==='db'?'SELECT a7':'GET /a7'}}</text>
   </g>
   <g :transform="'translate('+geometry.k.x+' '+geometry.k.y+')'">
    <rect class="node" :class="{active:group==='lookup',cached}" :width="geometry.k.w" :height="geometry.k.h" rx="7"/>
    <g transform="translate(12 13)"><rect width="22" height="22" rx="3" fill="var(--greenbg)"/><path d="M6 6h10M6 11h10M6 16h10" stroke="var(--green)" stroke-width="1.6"/></g><text class="node-title" x="43" y="30">Cache</text>
    <rect class="node-data" x="12" y="46" :width="geometry.k.w-24" height="47" rx="3"/><text class="node-code" x="20" y="64">a7</text><text class="node-code" x="20" y="83">{{cached?'/docs':'—'}}</text>
    <rect x="12" :y="geometry.k.h-33" :width="geometry.k.w-24" height="21" rx="3" :fill="cached?'var(--greenbg)':'var(--orangebg)'"/><text class="node-status" :x="geometry.k.w/2" :y="geometry.k.h-18" :fill="cached?'var(--green)':'var(--orange)'">{{cached?t('cached'):t('empty')}}</text>
   </g>
   <g :transform="'translate('+geometry.d.x+' '+geometry.d.y+')'">
    <rect class="node" :class="{active:group==='db',bad:over}" :width="geometry.d.w" :height="geometry.d.h" rx="7"/>
    <g transform="translate(12 12)" stroke="var(--accent)" fill="var(--accentsoft)" stroke-width="1.4"><path d="M0 6v17c0 3 5 6 11 6s11-3 11-6V6Z"/><ellipse cx="11" cy="6" rx="11" ry="6"/><path d="M0 15c0 3 5 6 11 6s11-3 11-6" fill="none"/></g><text class="node-title" x="43" y="30">Database</text>
    <rect class="node-data" x="12" y="46" :width="geometry.d.w-24" height="47" rx="3"/><text class="node-code" x="20" y="64">a7</text><text class="node-code" x="20" y="83">/docs</text>
    <rect x="12" :y="geometry.d.h-33" :width="geometry.d.w-24" height="21" rx="3" :fill="over?'var(--redbg)':'var(--accentsoft)'"/><text class="node-status" :x="geometry.d.w/2" :y="geometry.d.h-18" :fill="over?'var(--red)':'var(--accent)'">{{format(queries)}} × SELECT</text>
   </g>
  </svg>
  <div class="board-caption"><span>{{t('simNote')}}</span><span v-if="mode<2" data-testid="cache-value">{{t('cacheValue')}}: {{cached?'a7 → /docs':'—'}}</span></div>
 </div>
</template>
