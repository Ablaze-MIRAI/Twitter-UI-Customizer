<template>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="XToTwitter-settingTitle" />
        <CheckBoxList id="XToTwitter" />
        <button @click="XToTwitterRestoreIcon" class="TUIC_setting_text TUIC_setting_button TUIC_setting_button_width TUICEasySettingButtons TUIC_resetOnly_colorSettings" style="margin-bottom: 10px">
            {{ translate("XtoTwitter-twitterIcon") }}
        </button>
    </div>

    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="settingPerformance-settingTitle" />
        <CheckBoxList id="uncategorizedSettings" />
    </div>

    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="settingDateAndTime-settingTitle" />
        <CheckBoxList id="dateAndTime.options" />
        <SettingHeading :level="4" i18n="dateAndTime.dateAboveTweet" />
        <RadioButtonList id="dateAndTime.dateAboveTweet" />
        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="dateAndTime.hide" />
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import { translate } from "@shared/i18n";
import { XToTwitterRestoreIcon } from "@shared/options/scripts/changePrefScript";
import RadioButtonList from "@shared/options/components/RadioButtonList.vue";
</script>
