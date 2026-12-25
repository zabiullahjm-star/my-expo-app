import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Linking, StyleSheet, Platform, ScrollView } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useTheme } from "../ThemeContext";
import { useLanguage } from "../languageContext";
import translations from "../translations";
import { getLatestAppVersion, isNewerVersion } from "../../updateChecker";

const WEBSITE_URL = "https://zabiullahjm-star.github.io/price-site/";

export default function SupportScreen() {
  const { isDark } = useTheme();
  const { isPersian } = useLanguage();
  const t = isPersian ? translations.fa : translations.en;
  const [latestVersion, setLatestVersion] = useState<string | null>(null);
  const currentVersion = Constants.expoConfig?.version;

  useEffect(() => {
    if (Platform.OS === "web") {
      return;
    }

    let isMounted = true;
    async function checkAppVersion() {
      try {
        const latest = await getLatestAppVersion();
        if (
          currentVersion &&
          isNewerVersion(latest, currentVersion) &&
          isMounted
        ) {
          setLatestVersion(latest);
        }
      } catch (error) {
        console.warn("Could not check for app updates:", error);
      }
    }

    void checkAppVersion();
    return () => {
      isMounted = false;
    };
  }, [currentVersion]);

  // Fix: fallback for supportTab if not defined
  const supportTitle =
    t.supportTab ||
    (isPersian ? "پشتیبانی" : "Support");

  const openLink = (url: string) => Linking.openURL(url);

  const backgroundColor = isDark ? "#121212" : "#F9FAFB";
  const textColor = isDark ? "#ffffff" : "#111827";
  const subtitleColor = isDark ? "#BBBBBB" : "#6B7280";
  const updateCardColor = isDark ? "#1F2937" : "#E8F5E9";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: textColor }]}>{supportTitle}</Text>
      <Text style={[styles.subtitle, { color: subtitleColor }]}>
        {isPersian
          ? "برای ارتباط با ما یکی از روش‌های زیر را انتخاب کنید:"
          : "Choose one of the following methods to contact us:"}
      </Text>

      {latestVersion && (
        <View style={[styles.updateCard, { backgroundColor: updateCardColor }]}>
          <Text style={[styles.updateTitle, { color: textColor }]}>
            {t.appUpdateAvailable}
          </Text>
          <Text style={[styles.updateMessage, { color: subtitleColor }]}>
            {t.appUpdateMessage}
          </Text>
          <Text style={[styles.updateVersion, { color: textColor }]}>
            {t.latestVersion}: {latestVersion}
          </Text>
          <TouchableOpacity
            accessibilityRole="link"
            style={styles.updateButton}
            onPress={() => openLink(WEBSITE_URL)}
          >
            <FontAwesome name="download" size={18} color="white" style={styles.icon} />
            <Text style={styles.cardText}>{t.updateFromWebsite}</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* WhatsApp */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#25D366" }]}
        onPress={() => openLink("https://wa.me/989388716739")}
      >
        <FontAwesome name="whatsapp" size={28} color="white" style={styles.icon} />
        <Text style={styles.cardText}>{isPersian ? "واتساپ" : "WhatsApp"}</Text>
      </TouchableOpacity>

      {/* Telegram */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#0088cc" }]}
        onPress={() => openLink("https://t.me/SOHRAB_LATIFI")}
      >
        <FontAwesome name="telegram" size={28} color="white" style={styles.icon} />
        <Text style={styles.cardText}>{isPersian ? "تلگرام" : "Telegram"}</Text>
      </TouchableOpacity>

      {/* Email */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#DB4437" }]}
        onPress={() => openLink("mailto:priceapp.1920@gmail.com")}
      >
        <FontAwesome name="envelope" size={28} color="white" style={styles.icon} />
        <Text style={styles.cardText}>{isPersian ? "ایمیل" : "Email"}</Text>
      </TouchableOpacity>

      {/* Phone */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#FF9800" }]}
        onPress={() => openLink("tel:+989388716739")}
      >
        <FontAwesome name="phone" size={28} color="white" style={styles.icon} />
        <Text style={styles.cardText}>{isPersian ? "تماس" : "Call"}</Text>
      </TouchableOpacity>

      {/* Website */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#4CAF50" }]}
        onPress={() => openLink("https://zabiullahjm-star.github.io/price-site/")}
      >
        <FontAwesome name="globe" size={28} color="white" style={styles.icon} />
        <Text style={styles.cardText}>{isPersian ? "وب‌سایت" : "Website"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    textAlign: "center",
  },
  updateCard: {
    width: "100%",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  updateTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  updateMessage: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 8,
  },
  updateVersion: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  updateButton: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#16A34A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "90%",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginRight: 12,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
});