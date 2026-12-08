import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerBanner: {
        marginHorizontal: 10,
        height: 232,
        borderRadius: 30,
        backgroundColor: colors.colorDarkBanner,
        overflow: "hidden",
        justifyContent: "space-between",
        paddingTop: 13,
        paddingBottom: 10,
        paddingLeft: 22,
    },
    bannerImage: {
        position: "absolute",
        right: 0,
        top: 0,
        width: 248,
        height: 232,
        resizeMode: "cover",
        borderTopRightRadius: 30,
        borderBottomRightRadius: 30,
    },
    bannerGlow: {
        position: "absolute",
        left: 20,
        top: 15,
        width: 190,
        height: 180,
        resizeMode: "contain",
    },
    contentLeft: {
        width: 175,
        zIndex: 1,
    },
    titleBanner: {
        fontFamily: fonts.fontBanner,
        fontSize: 32,
        lineHeight: 35,
        color: colors.colorWarmGold,
        marginBottom: 14,
    },
    subtitleBanner: {
        fontFamily: fonts.fontBody,
        fontWeight: "500",
        fontSize: 10,
        lineHeight: 15,
        color: colors.colorWarmGold,
        width: 133,
        marginBottom: 12,
    },
    btnBanner: {
        backgroundColor: colors.colorBannerBtn,
        borderWidth: 1,
        borderColor: "rgba(0, 0, 0, 0.09)",
        borderRadius: 20,
        width: 120,
        height: 29,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnBanner: {
        fontFamily: fonts.fontBody,
        fontWeight: "600",
        fontSize: 11,
        color: colors.colorBeige,
    },
    dotsContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        zIndex: 1,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: colors.colorBeige,
    },
    dotActive: {
        backgroundColor: colors.colorBeige,
        borderWidth: 0,
    },
})
