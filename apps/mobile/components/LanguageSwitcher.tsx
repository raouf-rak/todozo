import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          i18n.language === 'fr' ? styles.activeButton : styles.inactiveButton
        ]}
        onPress={() => changeLanguage('fr')}
      >
        <Text
          style={[
            styles.buttonText,
            i18n.language === 'fr' ? styles.activeText : styles.inactiveText
          ]}
        >
          FR
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.button,
          i18n.language === 'en' ? styles.activeButton : styles.inactiveButton
        ]}
        onPress={() => changeLanguage('en')}
      >
        <Text
          style={[
            styles.buttonText,
            i18n.language === 'en' ? styles.activeText : styles.inactiveText
          ]}
        >
          EN
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeButton: {
    backgroundColor: '#0284c7',
  },
  inactiveButton: {
    backgroundColor: '#e2e8f0',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  activeText: {
    color: '#ffffff',
  },
  inactiveText: {
    color: '#1e293b',
  },
});

