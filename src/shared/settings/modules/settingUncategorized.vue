<template>
    <div>
        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="invisibleItems" />

        <SettingHeading :level="4" i18n="settingPerformance-settingTitle" />
        <CheckBoxList id="performanceSettings" />

        <SettingHeading :level="4" i18n="customCSS-settingTitle" />
        <customCSS />
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import customCSS from "@shared/options/modules/customCSS.vue";
</script>
