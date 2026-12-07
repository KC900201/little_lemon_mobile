jest.mock("react-native-reanimated", () => {
    const { View } = require("react-native")
    const builder: any = { delay: () => builder, duration: () => builder, springify: () => builder }
    return {
        __esModule: true,
        default: { View },
        FadeInDown: builder,
        ZoomIn: builder,
        useReducedMotion: () => false,
    }
})