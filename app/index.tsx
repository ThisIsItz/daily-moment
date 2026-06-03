import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { colors } from '../src/theme/colors'
import { spacing } from '../src/theme/spacing'

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.kicker}>Today’s intention</Text>

        <Text style={styles.prompt}>
          Notice one thing you usually rush through.
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Carry this today</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg
  },
  content: {
    flex: 1,
    justifyContent: 'center'
  },
  kicker: {
    color: colors.mutedText,
    fontSize: 14,
    marginBottom: spacing.md
  },
  prompt: {
    color: colors.text,
    fontSize: 32,
    lineHeight: 40,
    marginBottom: spacing.xl
  },
  button: {
    alignSelf: 'flex-start',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface
  },
  buttonText: {
    color: colors.text,
    fontSize: 16
  }
})
