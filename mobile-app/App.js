import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
} from "react-native";

const TABS = ["Home", "About", "Contact"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Header />
        <TabBar activeTab={activeTab} onChange={setActiveTab} />
        <ScrollView
          style={styles.content}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === "Home" && <HomeScreen />}
          {activeTab === "About" && <AboutScreen />}
          {activeTab === "Contact" && <ContactScreen />}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.logoMark}>
        <Text style={styles.logoMarkText}>J</Text>
      </View>
      <View>
        <Text style={styles.logoTitle}>Jagath Jewellers</Text>
        <Text style={styles.logoSubtitle}>Badulla · Sri Lanka</Text>
      </View>
    </View>
  );
}

function TabBar({ activeTab, onChange }) {
  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <TouchableOpacity
            key={tab}
            style={[styles.tabItem, isActive && styles.tabItemActive]}
            onPress={() => onChange(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function Pill({ children }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillText}>{children}</Text>
    </View>
  );
}

function HomeScreen() {
  return (
    <View>
      <Section title="Handcrafted Gold Jewellery">
        <Text style={styles.bodyText}>
          Discover exquisite necklaces, earrings, rings, pendants and bangles crafted with
          Sri Lankan artistry – perfect for weddings, gifts and everyday elegance.
        </Text>
        <View style={styles.chipRow}>
          <Pill>Necklaces</Pill>
          <Pill>Earrings</Pill>
          <Pill>Rings</Pill>
        </View>
        <View style={styles.chipRow}>
          <Pill>Pendants</Pill>
          <Pill>Bangles</Pill>
          <Pill>Custom Designs</Pill>
        </View>
      </Section>

      <Section title="Bridal Packages">
        <Text style={styles.bodyText}>
          We design customized bridal jewellery sets to perfectly match your saree or lehenga –
          from classic Kandyan to modern minimal looks.
        </Text>
        <View style={styles.list}>
          <Text style={styles.listItem}>• Complete bridal sets for bride & groom</Text>
          <Text style={styles.listItem}>• Outfit matching and design consultation</Text>
          <Text style={styles.listItem}>• Family packages and special combinations</Text>
        </View>
      </Section>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Gold Price Notice</Text>
        <Text style={styles.noteBody}>
          In Sri Lanka, gold karat (KT) prices have been changing frequently in recent
          days. Please contact Jagath Jewellers directly for the latest prices and offers.
        </Text>
      </View>
    </View>
  );
}

function AboutScreen() {
  return (
    <View>
      <Section title="Our Story">
        <Text style={styles.bodyText}>
          Jagath Jewellers in Badulla has been serving customers with high-purity gold,
          honest service and timeless designs – blending Sri Lankan heritage with modern style.
        </Text>
      </Section>

      <Section title="Craftsmanship">
        <View style={styles.list}>
          <Text style={styles.listItem}>• Assured gold purity & transparent billing</Text>
          <Text style={styles.listItem}>
            • Fine finishing focused on comfort and durability
          </Text>
          <Text style={styles.listItem}>• Traditional and contemporary gold designs</Text>
        </View>
      </Section>

      <Section title="Customized Bridal Jewellery">
        <Text style={styles.bodyText}>
          Book a consultation to design a bridal set that reflects your story. We help you choose
          coordinated necklaces, earrings, headpieces, bangles and rings for your big day.
        </Text>
      </Section>
    </View>
  );
}

function ContactScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <View>
      <Section title="Showroom Details">
        <Text style={styles.bodyText}>
          Badulla, Sri Lanka{"\n"}
          Phone: +94 XX XXX XXXX{"\n"}
          WhatsApp: +94 XX XXX XXXX
        </Text>
      </Section>

      <Section title="Send Us a Message">
        <View style={styles.formGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor="#9ca3af"
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Phone (Sri Lanka)</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="+94 XX XXX XXXX"
            placeholderTextColor="#9ca3af"
            keyboardType="phone-pad"
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Message</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={message}
            onChangeText={setMessage}
            placeholder="Tell us how we can help..."
            placeholderTextColor="#9ca3af"
            multiline
          />
        </View>
        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit} activeOpacity={0.85}>
          <Text style={styles.primaryButtonText}>Submit Enquiry</Text>
        </TouchableOpacity>
        {submitted && (
          <Text style={styles.successText}>
            Thank you for contacting Jagath Jewellers. We will get back to you soon.
          </Text>
        )}
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#050816",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  logoMark: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "#f97316",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  logoMarkText: {
    color: "#111827",
    fontWeight: "700",
    fontSize: 18,
  },
  logoTitle: {
    color: "#f9fafb",
    fontSize: 18,
    fontWeight: "600",
  },
  logoSubtitle: {
    color: "#9ca3af",
    fontSize: 12,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#020617",
    borderRadius: 999,
    padding: 3,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  tabItemActive: {
    backgroundColor: "#111827",
  },
  tabLabel: {
    color: "#9ca3af",
    fontSize: 13,
    fontWeight: "500",
  },
  tabLabelActive: {
    color: "#f9fafb",
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#f9fafb",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  sectionBody: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  bodyText: {
    color: "#e5e7eb",
    fontSize: 14,
    lineHeight: 20,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  pill: {
    backgroundColor: "#111827",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#4b5563",
  },
  pillText: {
    color: "#e5e7eb",
    fontSize: 12,
  },
  list: {
    marginTop: 8,
  },
  listItem: {
    color: "#e5e7eb",
    fontSize: 14,
    marginBottom: 4,
  },
  noteCard: {
    marginTop: 4,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#b91c1c",
  },
  noteTitle: {
    color: "#fecaca",
    fontWeight: "600",
    marginBottom: 4,
  },
  noteBody: {
    color: "#fee2e2",
    fontSize: 13,
    lineHeight: 19,
  },
  formGroup: {
    marginBottom: 10,
  },
  label: {
    color: "#e5e7eb",
    fontSize: 13,
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#020617",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: "#f9fafb",
    fontSize: 14,
  },
  textArea: {
    height: 90,
    textAlignVertical: "top",
  },
  primaryButton: {
    backgroundColor: "#f97316",
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    marginTop: 2,
  },
  primaryButtonText: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 14,
  },
  successText: {
    color: "#bbf7d0",
    fontSize: 12,
    marginTop: 6,
  },
});

