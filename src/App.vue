<script setup lang="ts">
import {computed,nextTick,onMounted,onBeforeUnmount,ref,watch} from 'vue'
import {useI18n} from 'vue-i18n'
import {isLocale,lessons,fundamentalLessons,caseLessons,isCase,readSetting,writeSetting,type Lesson,type Page} from './content'
import {handbook} from './handbook'
import FrameworkLab from './components/FrameworkLab.vue'
import CapacityLab from './components/CapacityLab.vue'
import CacheWorkbench from './components/CacheWorkbench.vue'
import ShortenerLab from './components/ShortenerLab.vue'
import KnowledgeCheck from './components/KnowledgeCheck.vue'
import ExperimentLab from './components/ExperimentLab.vue'
import { isExtra } from './extra-labs'
const {t,locale}=useI18n()
const language=computed(()=>isLocale(locale.value)?locale.value:'en')
function route():Page {
 const name=location.hash.replace(/^#\/?/,'')
 return (lessons as readonly string[]).includes(name)?name as Lesson:'home'
}
const page=ref<Page>(route())
const search=ref('')
const groups=computed(()=>[{label:t('fundamentals'),ids:fundamentalLessons},{label:t('cases'),ids:caseLessons}].map(group=>({...group,visible:group.ids.filter(id=>!search.value.trim()||(t(id)+' '+handbook[language.value][id].subtitle).toLocaleLowerCase(language.value).includes(search.value.trim().toLocaleLowerCase(language.value)))})))
const chapter=computed(()=>page.value==='home'?null:handbook[language.value][page.value])
const index=computed(()=>page.value==='home'?-1:lessons.indexOf(page.value))
const next=computed(()=>index.value>=0&&index.value<lessons.length-1?lessons[index.value+1]:null)
const main=ref<HTMLElement|null>(null)
const savedTheme=readSetting('theme')
const dark=ref(savedTheme==='dark'||(savedTheme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))
function loadProgress():Lesson[]{try{const saved:unknown=JSON.parse(readSetting('progress')??'[]');return Array.isArray(saved)?lessons.filter(id=>saved.includes(id)):[]}catch{return []}}
const progress=ref<Lesson[]>(loadProgress())
const complete=computed(()=>page.value!=='home'&&progress.value.includes(page.value))
function toggleProgress(){const id=page.value;if(id!=='home')progress.value=complete.value?progress.value.filter(x=>x!==id):[...progress.value,id]}
function changeLocale(event:Event){const value=(event.target as HTMLSelectElement).value;if(isLocale(value))locale.value=value}
async function routeChanged(){page.value=route();if(page.value==='home')search.value='';await nextTick();main.value?.focus({preventScroll:true});window.scrollTo(0,0)}
watch(language,value=>{document.documentElement.lang=value;writeSetting('locale',value)},{immediate:true})
watch(dark,value=>{document.documentElement.dataset.theme=value?'dark':'light';writeSetting('theme',value?'dark':'light')},{immediate:true})
watch(progress,value=>writeSetting('progress',JSON.stringify(value)))
watch([page,language],()=>{document.title=page.value==='home'?t('handbook'):t(page.value)+' · '+t('handbook')},{immediate:true})
onMounted(()=>window.addEventListener('hashchange',routeChanged))
onBeforeUnmount(()=>window.removeEventListener('hashchange',routeChanged))
</script>
<template>
 <a class="skip" href="#content" @click.prevent="main?.focus()">{{t('skip')}}</a>
 <header class="topbar" :class="{ 'catalog-header': page==='home' }"><div class="top-inner">
  <a class="brand" href="#/" :aria-label="t('handbook')"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="var(--accent)"/><path d="M8 9h6v6H8zM18 17h6v6h-6zM8 17h6v6H8z" fill="var(--accentInk)"/><path d="M14 12h7v5m-10-2v2m3 3h4" stroke="var(--accentInk)" fill="none" stroke-width="1.5"/></svg><span>System Design<small>HANDBOOK</small></span></a>
  <div class="header-actions">
   <a v-if="page!=='home'" class="toc-link" href="#/">{{t('contents')}}</a>
   <a class="source" href="https://github.com/ruslanty/system-design-handbook">{{t('repo')}} <svg class="inline-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M5 5h6v6"/></svg></a>
   <label class="sr-only" for="locale">{{t('language')}}</label><select id="locale" :value="language" @change="changeLocale"><option value="en">EN</option><option value="ru">RU</option><option value="lv">LV</option></select>
   <button class="theme-button" type="button" :aria-label="t('theme')" :aria-pressed="dark" @click="dark=!dark"><svg viewBox="0 0 24 24" aria-hidden="true"><circle v-if="dark" cx="12" cy="12" r="4"/><path v-if="dark" d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><path v-else d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/></svg></button>
  </div>
 </div></header>
 <main id="content" ref="main" tabindex="-1">
  <section v-if="page==='home'" class="catalog-page">
   <div class="contents-heading"><h1>{{t('handbook')}}</h1><p>{{t('about')}}</p></div>
   <div class="contents-meta"><h2>{{t('contents')}}</h2><span>{{t('completed')}}: {{progress.length}} / {{lessons.length}}</span></div>
   <div class="catalog-tools"><label class="sr-only" for="lesson-search">{{t('searchLessons')}}</label><input id="lesson-search" v-model="search" type="search" :placeholder="t('searchLessons')"><button v-if="search" type="button" class="button secondary" @click="search=''">{{t('resetSearch')}}</button></div>
   <nav :aria-label="t('contents')" class="chapter-catalog">
    <section v-for="group in groups" :key="group.label" v-show="group.visible.length" class="chapter-group">
     <h3 class="group-title">{{group.label}} <span>{{group.ids.length}}</span></h3>
     <div class="chapter-index">
      <a v-for="id in group.visible" :key="id" :href="'#/'+id" class="chapter-entry">
       <span class="chapter-number">{{String(lessons.indexOf(id)+1).padStart(2,'0')}}</span>
       <div class="chapter-description"><h4>{{t(id)}}</h4><p>{{handbook[language][id].subtitle}}</p></div>
       <span v-if="progress.includes(id)" class="completion" :aria-label="t('completed')">{{t('completed')}}</span>
       <svg v-else class="entry-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
      </a>
     </div>
    </section>
    <p v-if="groups.every(group=>!group.visible.length)" class="catalog-empty" role="status">{{t('noLessons')}}</p>
   </nav>
  </section>
  <article v-else-if="chapter" :key="page" class="lesson">
   <div class="lesson-title"><h1>{{page==='cache'?t('chapterTitle'):t(page)}}</h1><span>{{t(isCase(page)?'caseStudy':'lesson')}} {{String(index+1).padStart(2,'0')}} / {{lessons.length}}</span></div>
   <CacheWorkbench v-if="page==='cache'"/>
   <div v-else class="workspace generic-workspace">
    <aside class="guide"><h2>{{chapter.subtitle}}</h2><p>{{chapter.intro}}</p></aside>
    <div class="work-area">
     <FrameworkLab v-if="page==='framework'&&chapter.steps" :steps="chapter.steps"/>
     <CapacityLab v-if="page==='capacity'"/>
     <ShortenerLab v-if="page==='shortener'"/>
     <ExperimentLab v-if="isExtra(page)" :id="page"/>
    </div>
   </div>
   <section class="lesson-reading"><h2>{{t('reading')}}</h2><div class="reading-body"><section v-for="section in chapter.sections" :key="section.title" class="prose-section"><h3>{{section.title}}</h3><p>{{section.text}}</p></section></div></section>
   <KnowledgeCheck :key="page+'-'+language" :questions="chapter.quizzes"/>
   <section class="references"><h2>{{t('references')}}</h2><ul><li v-for="source in chapter.refs" :key="source.url"><a :href="source.url" target="_blank" rel="noopener noreferrer">{{source.title}}</a></li></ul></section>
   <div class="lesson-footer"><a class="button secondary" href="#/">{{t('backToContents')}}</a><button type="button" class="button secondary" :aria-pressed="complete" @click="toggleProgress">{{complete?t('unmark'):t('mark')}}</button><a v-if="next" class="button primary" :href="'#/'+next">{{t('next')}} <svg class="inline-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4"/></svg></a></div>
  </article>
  <footer class="footer"><a href="https://github.com/ruslanty/system-design-handbook">{{t('repo')}}</a><span>MIT · CC BY 4.0</span></footer>
 </main>
</template>
