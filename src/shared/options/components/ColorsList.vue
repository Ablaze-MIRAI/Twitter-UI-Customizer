<template>
    <div id="TUICColorSettingsDivBox">
        <template v-for="i in getSettingData(`buttonColor`)" :key="i.id">
            <div class="TUICColorSettingsThree__container">
                <SettingHeading :level="4" :i18n="i.i18n" style="margin: 0 0 5px" />
                <div class="TUIC_col_setting_container_2">
                    <ThreeColorSetting :id="i.id" />
                </div>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "@shared/settings/components/SettingHeading.vue";
import ThreeColorSetting from "./ThreeColorSetting.vue";
import { getSettingData } from "@content/settings";
</script>

<style scoped>
.TUIC_col_setting_container_2 {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

#TUICColorSettingsDivBox {
    display: flex;
    flex-direction: column;
    gap: 30px;
}
</style>
