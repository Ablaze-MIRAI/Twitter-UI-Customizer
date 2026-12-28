<template>
    <div>
        <SettingHeading :level="4" style="margin-top: 0" i18n="timeline-pinningTab" />
        <RadioButtonList id="timeline.pinningTab" /><br />

        <SettingHeading :level="4" style="margin-top: 0" i18n="common-hidebelow" />
        <CheckBoxList id="timeline" />
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import RadioButtonList from "@shared/options/components/RadioButtonList.vue";
</script>
