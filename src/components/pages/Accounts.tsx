import { StyleSheet, FlatList, ListRenderItem } from "react-native";
import { Box } from "@/components/ui/Box";
import { Text } from "@/components/ui/Text";
import { Card } from "@/components/ui/Card";
import { useBankAccounts } from "@/hooks/useBankAccounts";
import { useTheme } from "@/theme/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import type { BankAccount } from "@/types/bankAccount";

export default function AccountsPage() {
  const { theme } = useTheme();
  const { bankAccounts, isLoading, isError, error } = useBankAccounts();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    listContainer: {
      padding: theme.spacing.md,
      flexGrow: 1,
    },
    accountDetails: {
      marginTop: theme.spacing.xs,
    },
    detailText: {
      marginBottom: theme.spacing.xs,
    },
    errorContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      marginBottom: theme.spacing.md,
      borderRadius: 16,
      backgroundColor: theme.colors.neutral[50],
      borderWidth: 1,
      borderColor: theme.colors.border,
      position: "relative",
      overflow: "hidden",
    },
    cardAccent: {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      backgroundColor: theme.colors.primary[500],
    },
    bankIcon: {
      backgroundColor: theme.colors.primary[50],
      padding: theme.spacing.sm,
      borderRadius: 12,
      marginRight: theme.spacing.sm,
    },
    headerContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    detailRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: theme.spacing.xs,
    },
    detailIcon: {
      marginRight: theme.spacing.xs,
      width: 20,
    },
  });

  const renderItem: ListRenderItem<BankAccount> = ({ item: account }) => (
    <Card style={styles.card}>
      <Box style={styles.cardAccent} />
      <Card.Header>
        <Box style={styles.headerContainer}>
          <Box style={styles.bankIcon}>
            <MaterialCommunityIcons
              name="bank"
              size={24}
              color={theme.colors.primary[500]}
            />
          </Box>
          <Box direction="column">
            <Text variant="lg" weight="semibold">
              {account.accountName}
            </Text>
            <Text variant="sm" color={theme.colors.neutral[600]}>
              {account.bankName}
            </Text>
          </Box>
        </Box>
      </Card.Header>
      <Card.Content>
        <Box direction="column" style={styles.accountDetails}>
          <Box style={styles.detailRow}>
            <Box style={styles.detailIcon}>
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={16}
                color={theme.colors.neutral[600]}
              />
            </Box>
            <Text variant="sm" color={theme.colors.neutral[600]}>
              Account ending in {account.last4}
            </Text>
          </Box>
          <Box style={styles.detailRow}>
            <Box style={styles.detailIcon}>
              <MaterialCommunityIcons
                name="routes"
                size={16}
                color={theme.colors.neutral[600]}
              />
            </Box>
            <Text variant="sm" color={theme.colors.neutral[600]}>
              Routing: {account.routingNumber}
            </Text>
          </Box>
        </Box>
      </Card.Content>
    </Card>
  );

  const ListEmptyComponent = () => (
    <Box
      direction="column"
      align="center"
      justify="center"
      style={styles.emptyContainer}
    >
      <Text color={theme.colors.neutral[500]}>No bank accounts found</Text>
    </Box>
  );

  const ListHeaderComponent = () => (
    <Box direction="row" justify="between" align="center" style={styles.header}>
      <Text variant="xl" weight="bold">
        Bank Accounts
      </Text>
      <Button
        variant="filled"
        size="sm"
        onPress={() => {
          // TODO: Handle add account
          console.log("Add account");
        }}
        style={{
          width: 45,
          height: 40,
          borderRadius: 20,
          padding: 0,
          paddingHorizontal: 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
      </Button>
    </Box>
  );

  if (isLoading) {
    return (
      <Box style={styles.container} direction="column">
        <Text>Loading accounts...</Text>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box style={styles.errorContainer} direction="column">
        <Text color={theme.colors.destructive[500]}>
          Error: {error?.message || "Failed to load accounts"}
        </Text>
      </Box>
    );
  }

  return (
    <Box style={styles.container}>
      <FlatList
        data={bankAccounts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        showsVerticalScrollIndicator={false}
      />
    </Box>
  );
}
