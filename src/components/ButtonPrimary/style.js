import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorCherryRed,
        height: 67,
        borderRadius: 40,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    txtBtnPrimary: {
        textAlign: "center",
        fontSize: 24,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.colorBeige,
    }
})
