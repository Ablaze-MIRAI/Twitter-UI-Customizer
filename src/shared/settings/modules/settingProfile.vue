<template>
    <div>
        <CheckBoxList id="profileSetting.tabs" />

        <SettingHeading :level="4" i18n="profileSetting-profileInitialTab-settingTitle" />
        <RadioButtonList id="profileSetting.profileInitialTab" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="profileSetting.invisible" />

        <SettingHeading :level="4" i18n="profileSetting-followersListButtons-settingTitle" />
        <UpDownList id="profileSetting.followersListButtons" />
        <CheckBoxList id="profileSetting.followersListButtonsOptions" />
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import RadioButtonList from "@shared/options/components/RadioButtonList.vue";
import UpDownList from "@shared/options/components/UpDownList.vue";
</script>
