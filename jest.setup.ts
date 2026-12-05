
jest.mock("react-native-reanimated", () => ({
	__esModule: true,
	useReducedMotion: () => false,
}))

// Moti is animation-only; render plain views so tests are deterministic
jest.mock("moti", () => {
  const {View, Text} = require("react-native")
  return {
    MotiView: View,
    MotiText: Text,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  }
})

jest.mock("@/lib/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: jest.fn().mockResolvedValue({ data: { session: null } }),
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() }} })),
      refreshSession: jest.fn(),
      updateUser: jest.fn(),
      signOut: jest.fn()
     },
  },
}))

