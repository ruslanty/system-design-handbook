<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { capacity, type CapacityInput } from '../models'
import RangeField from './RangeField.vue'
import Metric from './Metric.vue'
const {t,locale}=useI18n()
const defaults:CapacityInput={dau:100000,requests:10,peakFactor:10,readPercent:90,recordKB:0.5,days:30,copies:1,payloadKB:2,availability:99.9}
const input=reactive({...defaults})
const result=computed(()=>capacity(input))
</script>
<template>
  <section class="lab" aria-labelledby="capacity-lab">
    <header class="lab-header"><h2 id="capacity-lab">{{ t('capacity') }}</h2><p>{{ t('capIntro') }}</p></header>
    <div class="lab-body capacity-body">
      <section class="capacity-block" aria-labelledby="capacity-traffic">
        <h3 id="capacity-traffic">{{ t('traffic') }}</h3>
        <div class="capacity-pair">
          <div class="capacity-controls">
            <RangeField v-model="input.dau" :label="t('dau')" :min="0" :max="1000000" :step="1000"/>
            <RangeField v-model="input.requests" :label="t('requests')" :min="1" :max="100"/>
            <RangeField v-model="input.peakFactor" :label="t('peakFactor')" :min="1" :max="20" unit="×"/>
            <RangeField v-model="input.readPercent" :label="t('readPercent')" :min="0" :max="100" unit="%"/>
          </div>
          <div class="metric-grid capacity-results" aria-live="polite">
            <div data-testid="average"><Metric :label="t('average')" :value="result.average" formula="DAU × n / 86,400"/></div>
            <div data-testid="capacity-peak"><Metric :label="t('peak')" :value="result.peak" formula="RPSavg × peak factor"/></div>
            <Metric :label="t('daily')" :value="result.daily" formula="DAU × n"/>
            <Metric :label="t('readPeak')" :value="result.readPeak" formula="RPSpeak × read ratio"/>
            <Metric :label="t('writePeak')" :value="result.writePeak" formula="RPSpeak × write ratio"/>
          </div>
        </div>
      </section>
      <section class="capacity-block" aria-labelledby="capacity-storage">
        <h3 id="capacity-storage">{{ t('storageInputs') }}</h3>
        <div class="capacity-pair">
          <div class="capacity-controls">
            <RangeField v-model="input.recordKB" :label="t('recordKB')" :min="0.1" :max="20" :step="0.1"/>
            <RangeField v-model="input.payloadKB" :label="t('payloadKB')" :min="0.1" :max="100" :step="0.1"/>
            <RangeField v-model="input.days" :label="t('days')" :min="1" :max="365"/>
            <RangeField v-model="input.copies" :label="t('copies')" :min="1" :max="5"/>
          </div>
          <div class="metric-grid capacity-results" aria-live="polite">
            <div data-testid="capacity-storage"><Metric :label="t('storage')" :value="result.storage" formula="DAU × n × write ratio × kB × days × copies / 10⁶"/></div>
            <div data-testid="capacity-bandwidth"><Metric :label="t('bandwidth')" :value="result.bandwidth" formula="RPSpeak × kB × 8 / 1,000"/></div>
          </div>
        </div>
      </section>
      <section class="capacity-block" aria-labelledby="capacity-availability">
        <h3 id="capacity-availability">{{ t('availability') }}</h3>
        <div class="capacity-pair">
          <div class="capacity-controls">
            <label class="select-field">{{ t('target') }}
              <select v-model.number="input.availability"><option v-for="n in [90,95,99,99.9,99.95,99.99,99.999,100]" :key="n" :value="n">{{ new Intl.NumberFormat(locale,{maximumFractionDigits:3}).format(n) }}%</option></select>
            </label>
            <p class="capacity-period">{{ t('days') }}: <strong>{{ new Intl.NumberFormat(locale).format(input.days) }}</strong></p>
          </div>
          <div class="metric-grid capacity-results" aria-live="polite">
            <div data-testid="capacity-downtime"><Metric :label="t('downtime')" :value="result.downtime" formula="days × 1,440 × (1 − A/100)"/></div>
          </div>
        </div>
      </section>
      <details class="assumptions" open><summary>{{ t('model') }}</summary><p>{{ t('capNote') }}</p></details>
      <button class="button secondary" type="button" @click="Object.assign(input,defaults)">{{ t('reset') }}</button>
    </div>
  </section>
</template>
