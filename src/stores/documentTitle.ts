import { useDocumentTitle as udt } from "@uidotdev/usehooks"
import { formatTitle } from "../global"

export const useDocumentTitle = (title: string): void => {
	const fTitle = formatTitle(title)
	console.debug(`Changing document title to "${ fTitle }"`)
	udt(fTitle)
}
