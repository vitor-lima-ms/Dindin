<script lang="ts">
import { defineComponent } from 'vue';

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
  },
  emits: {
    updateHappened(payload: { happened: boolean }) {
      return typeof payload.happened === 'boolean';
    },
  },
  props: {
    happened: { required: true, type: Boolean },
    message: { required: true, type: String },
  },
});
</script>

<template>
  <v-snackbar color="success" v-model="computedHappened">{{
    message
  }}</v-snackbar>
</template>
