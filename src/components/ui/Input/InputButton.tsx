import { useTheme } from "@/theme/ThemeProvider";
import { useInputContext } from "./InputContext";
import { Button } from "../Button";
import { Box } from "../Box";

interface InputButtonProps {
  label: string;
  onPress: () => void;
}

export const InputButton = ({ label, onPress }: InputButtonProps) => {
  const { theme } = useTheme();
  const { error, disabled } = useInputContext();

  const getButtonColor = () => {
    if (error) return "destructive";
    return "primary";
  };

  return (
    <Box align="center">
      <Box
        style={{
          borderLeftWidth: 1,
          borderLeftColor: disabled
            ? theme.colors.neutral[200]
            : error
            ? theme.colors.destructive[500]
            : theme.colors.neutral[200],
          marginHorizontal: theme.spacing.xs,
        }}
      >
        <Button
          variant="ghost"
          size="sm"
          color={getButtonColor()}
          disabled={disabled}
          onPress={onPress}
          style={{
            height: 44,
            margin: 0,
            borderRadius: theme.borderRadius.xs,
          }}
        >
          <Button.Text>{label}</Button.Text>
        </Button>
      </Box>
    </Box>
  );
};
