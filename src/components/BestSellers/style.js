import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerBestSellers: {
        gap: 16,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 20,
        paddingRight: 12,
        gap: 10,
    },
    sectionTitle: {
        fontFamily: fonts.fontScript,
        fontSize: 48,
        color: colors.colorMocha,
        lineHeight: 58,
    },
    dividerLine: {
        flex: 1,
        height: 1.5,
        backgroundColor: colors.colorMocha,
        marginTop: 14,
    },
    carouselWrapper: {
        flexDirection: "row",
        alignItems: "center",
    },
    scrollContent: {
        paddingLeft: 20,
        paddingRight: 36,
        gap: 23,
    },
    card: {
        width: 165,
        height: 230,
        borderRadius: 20,
        backgroundColor: colors.colorEspresso,
        overflow: "hidden",
    },
    cardImage: {
        width: 165,
        height: 162,
        resizeMode: "cover",
    },
    heartBadge: {
        position: "absolute",
        top: 6,
        right: 10,
        width: 25,
        height: 25,
        borderRadius: 12.5,
        backgroundColor: colors.colorOverlayCircle,
        alignItems: "center",
        justifyContent: "center",
    },
    heartBadgeActive: {
        backgroundColor: colors.colorCherryRed,
    },
    heartIcon: {
        width: 16,
        height: 14,
        resizeMode: "contain",
    },
    cardFooter: {
        flex: 1,
        paddingHorizontal: 8,
        paddingBottom: 12,
        justifyContent: "space-between",
    },
    cardTitle: {
        fontFamily: fonts.fontTitleBold,
        fontSize: 20,
        color: colors.colorBeige,
    },
    btnDetails: {
        backgroundColor: colors.colorBadgeOverlay,
        borderRadius: 20,
        width: 87,
        height: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnDetails: {
        fontFamily: fonts.fontBody,
        fontSize: 11,
        color: colors.colorBeige,
    },
    arrowButton: {
        position: "absolute",
        right: 12,
        padding: 4,
    },
    arrowIcon: {
        width: 16,
        height: 28,
        resizeMode: "contain",
    },
})
