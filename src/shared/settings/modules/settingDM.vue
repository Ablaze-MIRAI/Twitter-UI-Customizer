<template>
    <div>
        <CheckBoxList id="dmPage" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <p class="TUIC_setting_notice_paragraph">
            {{ translate("temp-notice-hideDMSheetOnBottomRight") }}
        </p>
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import { translate } from "@shared/i18n";
</script>

<style scoped>
.TUIC_setting_notice_paragraph {
    font-size: 15px;
    font-weight: 400;
    line-height: 1.4;
    color: rgb(113 118 124);
}
</style>
