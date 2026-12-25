package util

import (
	"encoding/json"
	"os"
	"sync"
)

func LoadData[T any](path string, target *T) func() error {
	return sync.OnceValue(func() error { // here
		file, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		return json.Unmarshal(file, target)
	})
}