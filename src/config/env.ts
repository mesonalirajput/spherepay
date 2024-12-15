import { Platform } from "react-native";

// This ensures we can validate our env vars at runtime
const ENV = {
  SPHERE_API_TOKEN: process.env.SPHERE_API_TOKEN ?? "",
  // Add other environment variables here
};

// Validate that our env vars are set
const validateEnv = () => {
  const missingVars = Object.entries(ENV)
    .filter(([_, value]) => !value)
    .map(([key]) => key);

  if (missingVars.length > 0) {
    if (Platform.OS === "web") {
      console.error(
        "❌ Missing environment variables:",
        missingVars.join(", ")
      );
    } else {
      throw new Error(
        `❌ Missing environment variables: ${missingVars.join(", ")}`
      );
    }
  }
};

// Only validate in development
if (__DEV__) {
  validateEnv();
}

export default ENV;
