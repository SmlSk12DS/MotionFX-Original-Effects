package library

import (
	"encoding/json"
	"os"
	"path/filepath"
)

func path() (string, error) {
	dir, err := os.UserConfigDir()
	return filepath.Join(dir, "MotionFX1000", "favorites.json"), err
}

func Load() (ids []string) {
	if p, err := path(); err == nil {
		if b, err := os.ReadFile(p); err == nil {
			_ = json.Unmarshal(b, &ids)
		}
	}
	return
}

func Save(ids []string) error {
	p, err := path()
	if err != nil {
		return err
	}
	b, err := json.Marshal(ids)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(p), 0o755); err != nil {
		return err
	}
	return os.WriteFile(p, b, 0o644)
}
