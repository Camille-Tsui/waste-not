import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { Ionicons, Entypo } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { useTheme, spacing, radius } from "../theme";
import type { PantryItem } from "../lib/pantry";

// Bottom menu for one pantry item: Edit, Mark as used, Remove, Cancel.
// Shown when `item` is set; hidden when it is null.
export function ItemActionsSheet({
  item,
  onClose,
  onEdit,
  onUse,
  onRemove,
}: {
  item: PantryItem | null;
  onClose: () => void;
  onEdit: (item: PantryItem) => void;
  onUse: (item: PantryItem) => void;
  onRemove: (item: PantryItem) => void;
}) {
  const { colors } = useTheme();

  // One row in the menu. Closes the menu first, then runs the action.
  const option = (
    icon: ReactNode,
    label: string,
    color: string,
    action: () => void,
  ) => (
    <Pressable
      key={label}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        onClose();
        action();
      }}
      style={({ pressed }) => ({
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingHorizontal: spacing.xl,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      {icon}
      <AppText variant="body" style={{ color }}>
        {label}
      </AppText>
    </Pressable>
  );

  return (
    <Modal
      visible={!!item}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Tapping the dark area outside the menu closes it */}
      <Pressable
        accessibilityLabel="Close menu"
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: colors.overlay,
          justifyContent: "flex-end",
        }}
      >
        {/* The menu itself (the empty onPress stops taps from closing it) */}
        <Pressable
          onPress={() => {}}
          style={{
            backgroundColor: colors.foreground,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            paddingTop: spacing.lg,
            paddingBottom: spacing.xxl,
          }}
        >
          {item ? (
            <View>
              <AppText
                variant="label"
                style={{
                  paddingHorizontal: spacing.xl,
                  marginBottom: spacing.sm,
                }}
              >
                {item.name}
              </AppText>

              {option(
                <Ionicons name="pencil" size={22} color={colors.text} />,
                "Edit",
                colors.text,
                () => onEdit(item),
              )}
              {option(
                <Ionicons
                  name="checkmark-circle-outline"
                  size={24}
                  color={colors.success}
                />,
                "Mark as used",
                colors.success,
                () => onUse(item),
              )}
              {option(
                <Entypo name="cross" size={24} color={colors.danger} />,
                "Remove",
                colors.danger,
                () => onRemove(item),
              )}
              {option(
                <Ionicons
                  name="close-circle-outline"
                  size={24}
                  color={colors.text}
                />,
                "Cancel",
                colors.text,
                () => {},
              )}
            </View>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
