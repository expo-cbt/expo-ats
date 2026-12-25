package utils

import "strings"

// Matches reports whether any field contains search, ignoring case.
func WildcardSearch(search string, fields ...string) bool {
	search = strings.ToLower(search)

	for _, field := range fields {
		if strings.Contains(strings.ToLower(field), search) {
			return true
		}
	}
	return false
}