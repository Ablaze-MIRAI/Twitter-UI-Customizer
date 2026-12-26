<template>
    <div>
        <SettingHeading :level="3" i18n="bottomTweetButtons-settingTitle" />
        <FIGURE_TWEETBUTTONS_BOTTOM class="TUIC_setting_TwButtonFigure" />

        <UpDownList id="visibleButtons" />
        <SettingHeading :level="4" i18n="bottomTweetButtons-settingTitle" />
        <CheckBoxList id="tweetDisplaySetting.option" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="tweetDisplaySetting.buttonsInvisible" />

        <div style="margin-top: 20px">
            <SettingHeading :level="4" i18n="setting-linkShareCopyURL" />
            <SettingHeading :level="4" i18n="bottomTweetButtons-setting-linkCopy" />
            <RadioButtonList id="tweetDisplaySetting.linkCopyURL" /><br />

            <SettingHeading :level="4" style="margin-top: 0" i18n="bottomTweetButtons-setting-linkShareMenuCopy" />
            <RadioButtonList id="tweetDisplaySetting.linkShareCopyURL" /><br />
        </div>
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" i18n="tweetTopButton-settingTitle" />
        <FIGURE_TWEETBUTTONS_TOP class="TUIC_setting_TwButtonFigure_top TUIC_setting_TwButtonFigure" />

        <UpDownList id="tweetTopButton" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBox value="tweetTopButtonBool.noModalbottomTweetButtons" name="bottomTweetButtons-setting-noModal" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" i18n="tweetMoreMenuItems-settingTitle" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="tweetDisplaySetting.tweetMoreMenuItems" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" i18n="fixEngagements-settingTitle" />
        <FIGURE_TWEET_ENGAGEMENT class="TUIC_setting_TwEngagementFigure" />
        <UpDownList style="margin-top: 20px" id="fixEngagements" />
        <CheckBox style="margin-top: 20px" value="engagementsLink.option.placeEngagementsLink" name="bottomTweetButtons-setting-placeEngagementsLink" />
        <CheckBox value="engagementsLink.option.placeEngagementsLinkShort" name="fixEngagements-shortName" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="tweetSettings-showMore" />
        <RadioButtonList id="tweetDisplaySetting.showMore" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="timeline-discoverMore" />
        <RadioButtonList id="timeline-discoverMore" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" style="margin-bottom: 15px" i18n="composetweet-settingTitle" />
        <SettingHeading :level="4" i18n="composetweet-toolbar-settingTitle" />
        <UpDownList style="margin-top: 20px" id="postingDialog.toolbar" />
        <SettingHeading :level="4" i18n="settingSection-other" />
        <CheckBoxList id="composetweet" />
    </div>
    <hr class="TUIC_setting_divider TUIC_setting_divider_nomargin" />
    <div>
        <SettingHeading :level="3" i18n="tweetViewSettings-other" />

        <SettingHeading :level="4" i18n="bottomTweetButtons-settingTitle-linkCard" />
        <CheckBoxList id="showLinkCardInfo" />

        <SettingHeading :level="4" i18n="common-hidebelow" />
        <CheckBoxList id="tweetDisplaySetting.invisible" />
    </div>
</template>

<script setup lang="ts">
import SettingHeading from "../components/SettingHeading.vue";
import UpDownList from "@shared/options/components/UpDownList.vue";
import FIGURE_TWEETBUTTONS_BOTTOM from "@shared/icons/figure/tweet_buttons.svg?component";
import FIGURE_TWEETBUTTONS_TOP from "@shared/icons/figure/tweet_buttons_top.svg?component";
import FIGURE_TWEET_ENGAGEMENT from "@shared/icons/figure/tweet_engagement.svg?component";
import CheckBox from "@shared/options/components/CheckBox.vue";
import CheckBoxList from "@shared/options/components/CheckBoxList.vue";
import RadioButtonList from "@shared/options/components/RadioButtonList.vue";
</script>

<style scoped>
.TUIC_setting_TwButtonFigure {
    width: 100%;
    height: 100%;
    margin: 20px 0;
    border-radius: 10px 10px 0;
}

.TUIC_setting_TwButtonFigure_top {
    border-radius: 10px 0 10px 10px;
}

.TUIC_setting_TwEngagementFigure {
    width: 100%;
    height: 100%;
    margin: 20px 0;
    border-radius: 10px;
}
</style>
