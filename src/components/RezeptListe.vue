<script setup lang="ts">
import { ref } from 'vue'
import type { Rezept } from '@/types'
import { RouterLink } from 'vue-router'
import Button from 'primevue/button'
import Message from 'primevue/message'
import SchwierigkeitPlakette from '@/components/SchwierigkeitPlakette.vue'

defineProps<{
  rezepte: Rezept[]
}>()

const emit = defineEmits<{
  loeschen: [id: number]
}>()

// Id des Rezepts, dessen Loeschen gerade nachgefragt wird.
const nachfrageFuer = ref<number | null>(null)

function bestaetigen(id: number) {
  nachfrageFuer.value = null
  emit('loeschen', id)
}
</script>

<template>
  <ul v-if="rezepte.length > 0" class="register">
    <li v-for="rezept in rezepte" :key="rezept.id" class="register-zeile">
      <RouterLink :to="{ name: 'rezept-detail', params: { id: rezept.id } }" class="rezept-link">
        <span class="titel">{{ rezept.titel }}</span>
        <span class="angaben">
          <span class="portionen">{{ rezept.portionen }} Portionen</span>
          <SchwierigkeitPlakette :schwierigkeit="rezept.schwierigkeit" />
        </span>
      </RouterLink>
      <div v-if="nachfrageFuer === rezept.id" class="nachfrage" role="group">
        <span class="nachfrage-text">„{{ rezept.titel }}“ löschen?</span>
        <Button
          label="Löschen"
          severity="danger"
          size="small"
          :aria-label="`${rezept.titel} endgültig löschen`"
          @click="bestaetigen(rezept.id)"
        />
        <Button
          label="Abbrechen"
          severity="secondary"
          variant="text"
          size="small"
          aria-label="Löschen abbrechen"
          @click="nachfrageFuer = null"
        />
      </div>
      <Button
        v-else
        icon="pi pi-trash"
        severity="secondary"
        variant="text"
        rounded
        :aria-label="`${rezept.titel} löschen`"
        @click="nachfrageFuer = rezept.id"
      />
    </li>
  </ul>
  <Message v-else severity="info">Keine Rezepte vorhanden.</Message>
</template>

<style scoped>
.register {
  list-style: none;
  padding: 0;
  border-top: 1px solid var(--linie);
}

.register-zeile {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-bottom: 1px solid var(--linie);
}

.rezept-link {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 1rem 0;
  text-decoration: none;
}

.titel {
  font-family: var(--schrift-titel);
  font-size: 1.375rem;
  line-height: 1.2;
}

.rezept-link:hover .titel {
  text-decoration: underline;
  text-decoration-color: var(--kobalt);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.angaben {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.portionen {
  color: var(--zinn);
}

.nachfrage {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.nachfrage-text {
  font-weight: 600;
}
</style>
