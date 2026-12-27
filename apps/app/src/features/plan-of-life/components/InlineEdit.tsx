import { AnimatedPressable, Typography } from '@/components'
import { lightTap } from '@/lib/haptics'

/** A value changed in place, underlined in gold dots: a day, an hour. */
export function InlineEdit({
  testID,
  label,
  a11y,
  open,
  fontSize = 16,
  onPress,
}: {
  testID?: string
  label: string
  a11y: string
  /** Whether what it opens is open; absent when it changes the value at once. */
  open?: boolean
  fontSize?: number
  onPress: () => void
}) {
  return (
    <AnimatedPressable
      testID={testID}
      onPress={() => {
        lightTap()
        onPress()
      }}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      accessibilityState={{ expanded: open }}
      hitSlop={{ top: 12, bottom: 12, left: 6, right: 6 }}
    >
      <Typography
        fontSize={fontSize}
        color="$accentHover"
        textDecorationLine="underline"
        textDecorationStyle="dotted"
      >
        {label}
      </Typography>
    </AnimatedPressable>
  )
}
