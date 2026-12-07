import { ScrollView, ScrollViewProps } from "react-native"
import { usePullToRefresh } from "../hooks/use-pull-to-refresh"

interface BrandRefreshControlProps {
	refreshing: boolean
	onRefresh: () => void
}

interface RefreshableScrollViewProps extends ScrollViewProps {
	onRefresh: () => Promise<unknown> | void
}

export function RefreshableScrollView({ onRefresh, ...rest }: RefreshableScrollViewProps) {
	const pull = usePullToRefresh(onRefresh)

	return <ScrollView keyboardShouldPersistTaps="handled" refreshControl={undefined} {...rest} />
}
