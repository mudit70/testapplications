import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

declare const window: { BASE_PATH: string };

const getConfigFromMetaTag = (name: string): string | null =>
  document.querySelector(`meta[name="n8n:config:${name}"]`)?.getAttribute('content') ?? null;

// The REST API's base: the page's base path and the rest endpoint the backend serves it under
// ('rest' unless the page's meta tag says otherwise).
export const useRootStore = defineStore('root', () => {
  const state = ref({
    baseUrl: window.BASE_PATH,
    restEndpoint: getConfigFromMetaTag('rest-endpoint') ?? 'rest',
    pushRef: Math.random().toString(36).slice(2),
  });

  const restUrl = computed(() => `${state.value.baseUrl}${state.value.restEndpoint}`);

  const restApiContext = computed(() => ({
    baseUrl: restUrl.value,
    pushRef: state.value.pushRef,
  }));

  return { restUrl, restApiContext };
});
