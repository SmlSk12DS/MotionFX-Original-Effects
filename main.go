package main

import (
	"context"
	"embed"
	"log"
	"os"

	"motionfx/internal/library"

	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
	"github.com/wailsapp/wails/v2/pkg/runtime"
)

//go:embed all:frontend/dist
var assets embed.FS

type App struct{ ctx context.Context }

func (a *App) Favorites() []string              { return library.Load() }
func (a *App) SetFavorites(ids []string) error  { return library.Save(ids) }
func (a *App) SaveCode(id, code string) (bool, error) {
	path, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{DefaultFilename: id + ".html"})
	if err != nil || path == "" {
		return false, err
	}
	return true, os.WriteFile(path, []byte(code), 0o644)
}

func main() {
	app := &App{}
	err := wails.Run(&options.App{
		Title: "MotionFX1000", Width: 1100, Height: 760,
		AssetServer: &assetserver.Options{Assets: assets},
		OnStartup:   func(ctx context.Context) { app.ctx = ctx },
		Bind:        []interface{}{app},
	})
	if err != nil {
		log.Fatal(err)
	}
}
