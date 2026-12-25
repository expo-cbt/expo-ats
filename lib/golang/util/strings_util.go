package util

import "strings"

func IsEmpty(s string) bool { return strings.TrimSpace(s) == "" }

func WildcardSearch(search string, fields ...string) bool {
	search = strings.ToLower(search)

	for _, field := range fields {
		if strings.Contains(strings.ToLower(field), search) {
			return true
		}
	}
	return false
}
