<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const props = withDefaults(defineProps<{label:string; modelValue:number; min:number; max:number; step?:number; unit?:string}>(), {step:1, unit:''})
const emit = defineEmits<{ 'update:modelValue':[value:number] }>()
const {locale} = useI18n()
const display = computed(()=>new Intl.NumberFormat(locale.value,{maximumFractionDigits:4}).format(props.modelValue))
</script>
<template>
  <label class="range-field">
    <span class="range-heading"><span>{{ label }}</span><strong>{{ display }}{{ unit }}</strong></span>
    <input type="range" :value="modelValue" :min="min" :max="max" :step="step" :aria-label="label" @input="emit('update:modelValue',Number(($event.target as HTMLInputElement).value))">
  </label>
</template>
