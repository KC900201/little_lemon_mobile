import { RefreshControl, ScrollView, ScrollViewProps } from "react-native"
import { usePullToRefresh } from "../hooks/use-pull-to-refresh"
import { colors } from "../theme/colors"

interface BrandRefreshControlProps {
	refreshing: boolean
	onRefresh: () => void
}

export function BrandRefreshControl({ refreshing, onRefresh }: BrandRefreshControlProps) {
	return (
		<RefreshControl
			refreshing={refreshing}
			onRefresh={onRefresh}
			tintColor={colors.primaryGreen}
			colors={[colors.primaryGreen]}
			progressBackgroundColor={"#fff"}
		/>
	)
}

interface RefreshableScrollViewProps extends ScrollViewProps {
	onRefresh: () => Promise<unknown> | void
}

export function RefreshableScrollView({ onRefresh, ...rest }: RefreshableScrollViewProps) {
	const pull = usePullToRefresh(onRefresh)

	return (
		<ScrollView
			keyboardShouldPersistTaps="handled"
			refreshControl={
				<BrandRefreshControl refreshing={pull.refreshing} onRefresh={pull.onRefresh} />
			}
			{...rest}
		/>
	)
}
