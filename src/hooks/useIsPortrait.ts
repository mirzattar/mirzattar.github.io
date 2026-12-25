import { useMediaQuery } from "@uidotdev/usehooks"

export function useIsPortrait() {
	return useMediaQuery("(orientation: portrait)")
}
