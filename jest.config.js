module.exports = {
	preset: "jest-expo",
	setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
	moduleNameMapper: {
		"^@/(.*)$": "<rootDir>/src/$1",
		"\\.svg$": "<rootDir>/test/svg-mock.tsx",
		"^lucide-react-native$": "<rootDir>/node_modules/lucide-react-native/dist/cjs/lucide-react-native.js",
	},
	testPathIgnorePatterns: ["/node_modules/", "/example/", "/.maestro/"],
	transformIgnorePatterns: [
		"node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-svg|moti|lucide-react-native))",
	],
	collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/app/**", "!**/*.d.ts"],
}
