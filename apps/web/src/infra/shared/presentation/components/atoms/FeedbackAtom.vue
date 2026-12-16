<script lang="ts">
  import { defineComponent } from 'vue';
  import icons from '../../icons';
  import type { PropType } from 'vue';

  export default defineComponent({
    computed: {
      computedHappened: {
        get() {
          return this.happened;
        },
        set(value: boolean) {
          this.$emit('updateHappened', { happened: value });
        },
      },
      icons() {
        return icons;
      },
    },
    emits: {
      updateHappened(payload: { happened: boolean }) {
        return typeof payload.happened === 'boolean';
      },
    },
    props: {
      happened: { required: true, type: Boolean },
      message: { required: true, type: String },
      type: { required: true, type: String as PropType<'error' | 'success'> },
    },
  });
</script>

<template>
  <v-snackbar
    :color="type === 'error' ? 'error' : 'success'"
    timer="top"
    :timer-color="type === 'error' ? 'red-accent-1' : 'green-accent-1'"
    v-model="computedHappened"
    ><span class="font-weight-bold"
      ><v-icon
        :icon="type === 'error' ? icons.mdiCloseCircle : icons.mdiCheckCircle"
      />
      {{ message }}</span
    ></v-snackbar
  >
</template>
