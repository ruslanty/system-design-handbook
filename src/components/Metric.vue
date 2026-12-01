<script setup lang="ts">
import {computed} from 'vue'
import {useI18n} from 'vue-i18n'
const props=withDefaults(defineProps<{label:string;value:number;digits?:number;formula?:string;unit?:string}>(),{digits:2,formula:'',unit:''})
const {locale}=useI18n()
const formatted=computed(()=>new Intl.NumberFormat(locale.value,{maximumFractionDigits:props.digits}).format(props.value))
</script>
<template><div class="metric"><span>{{ label }}</span><strong>{{ formatted }}{{ unit }}</strong><code v-if="formula">{{ formula }}</code></div></template>
