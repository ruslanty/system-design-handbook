<script setup lang="ts">
import {ref} from 'vue'
import {useI18n} from 'vue-i18n'
import type {Quiz} from '../handbook'
defineProps<{questions:Quiz[]}>()
const {t}=useI18n()
const answers=ref<Record<number,number>>({})
function clear(index:number){delete answers.value[index]}
</script>
<template>
  <section class="knowledge" aria-labelledby="check-title">
    <h2 id="check-title">{{ t('knowledge') }}</h2>
    <fieldset v-for="(question,i) in questions" :key="i" class="question">
      <legend>{{ i+1 }}. {{ question.question }}</legend>
      <div class="quiz-options">
        <button v-for="(option,j) in question.options" :key="j" type="button" :aria-pressed="answers[i]===j" :class="{correct:answers[i]!==undefined&&j===question.correct,wrong:answers[i]===j&&j!==question.correct}" @click="answers[i]=j">{{ option }}</button>
      </div>
      <div v-if="answers[i]!==undefined" class="answer" aria-live="polite"><strong>{{ answers[i]===question.correct?t('correct'):t('incorrect') }}</strong> {{ question.explanation }} <button class="text-button" type="button" @click="clear(i)">{{ t('retry') }}</button></div>
    </fieldset>
  </section>
</template>
