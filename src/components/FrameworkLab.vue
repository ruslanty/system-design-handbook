<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Step } from '../handbook'
const props=defineProps<{steps:Step[]}>()
const {t}=useI18n()
const active=ref(0)
const step=computed(()=>props.steps[active.value])
</script>
<template>
  <section class="lab" aria-labelledby="framework-lab">
    <header class="lab-header"><p class="eyebrow">{{ t('lab') }}</p><h2 id="framework-lab">{{ t('tryStep') }}</h2><p>{{ t('stepHelp') }}</p></header>
    <div class="step-layout">
      <div class="step-menu">
        <button v-for="(item,i) in steps" :key="i" type="button" :class="{selected:i===active}" :aria-pressed="i===active" @click="active=i"><span>0{{ i+1 }}</span>{{ item.title }}</button>
      </div>
      <div class="step-detail">
        <p class="eyebrow">{{ t('step') }} {{ active+1 }} / {{ steps.length }}</p><h3>{{ step.title }}</h3>
        <h4>{{ t('question') }}</h4><p>{{ step.ask }}</p>
        <h4>{{ t('result') }}</h4><p>{{ step.decision }}</p>
        <h4>{{ t('mistake') }}</h4><p>{{ step.mistake }}</p>
      </div>
    </div>
  </section>
</template>
