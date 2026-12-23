// Package server puts the API's endpoints together.
package server

import (
	"context"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/NoomSai/Super-Community-Platform/backend/internal/community"
)

// Deps is what the endpoints need. PingDB reports whether the database answers.
type Deps struct {
	Version     string
	PingDB      func(ctx context.Context) error
	Communities community.Store
}

// New builds the router. Paths have no /api prefix: nginx (and Vite in development) removes it.
func New(deps Deps) (*gin.Engine, error) {
	router := gin.New()
	router.Use(gin.Logger(), gin.Recovery())
	if err := router.SetTrustedProxies(nil); err != nil {
		return nil, err
	}

	router.GET("/health", func(c *gin.Context) {
		if err := deps.PingDB(c.Request.Context()); err != nil {
			log.Printf("health: database: %v", err)
			c.JSON(http.StatusServiceUnavailable, gin.H{"status": "database unavailable", "version": deps.Version})
			return
		}
		c.JSON(http.StatusOK, gin.H{"status": "ok", "version": deps.Version})
	})

	community.RegisterRoutes(router, deps.Communities)

	return router, nil
}
