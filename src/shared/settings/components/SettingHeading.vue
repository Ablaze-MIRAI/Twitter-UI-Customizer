<template>
    <div v-if="level === 1" class="TUIC_setting_heading_guide">
        <h2>
            {{ translate(i18n) }}
        </h2>
        <p v-if="descI18n">
            {{ translate(descI18n) }}
        </p>
    </div>
    <h2 v-else-if="level === 2" class="TUIC_setting_heading_2">
        {{ translate(i18n) }}
    </h2>
    <h3 v-else-if="level === 3" class="TUIC_setting_heading_3">
        {{ translate(i18n) }}
    </h3>
    <h4 v-else class="TUIC_setting_heading_4">
        {{ translate(i18n) }}
    </h4>
</template>

<script setup lang="ts">
import { translate } from "@shared/i18n";

defineProps<{
    level: 1 | 2 | 3 | 4;
    i18n: string;
    descI18n?: string;
}>();
</script>

<style scoped>
.TUIC_setting_heading_guide {
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: start;

    padding-inline: 35px;

    h2 {
        padding: 0;
        margin: 0;
        font-size: 20px;
    }
    p {
        padding: 0;
        margin: 0;
        color: #71767c;
    }
}

.TUIC_setting_heading_2 {
    padding: 0 35px 10px;
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: rgb(113 118 124);
}

.TUIC_setting_heading_3 {
    padding: 0;
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: var(--twitter-TUIC-color);
}

.TUIC_setting_heading_4 {
    margin: 20px 0 10px;
    font-size: 15px;
    font-weight: 700;
    font-feature-settings: "palt";
    color: rgb(113 118 124);
    letter-spacing: 1px;
}
</style>
