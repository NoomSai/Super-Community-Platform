// Package community serves the communities shown on the platform.
package community

import (
	"context"
	"log"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// Community is one row of the communities table, and what the API returns as JSON.
type Community struct {
	ID          string    `json:"id"`
	Slug        string    `json:"slug"`
	Name        string    `json:"name"`
	Description string    `json:"description"`
	District    string    `json:"district"`
	KnownFor    string    `json:"knownFor"`
	Theme       string    `json:"theme"`    // a key from the palette in frontend/src/lib/themes.ts
	CoverURL    *string   `json:"coverUrl"` // null when the community has no cover picture
	CreatedAt   time.Time `json:"createdAt"`
}

// Store reads communities. Tests use a fake one, so they need no database.
type Store interface {
	List(ctx context.Context) ([]Community, error)
}

type gormStore struct{ db *gorm.DB }

// NewStore returns a Store that reads from PostgreSQL.
func NewStore(db *gorm.DB) Store { return gormStore{db: db} }

func (s gormStore) List(ctx context.Context) ([]Community, error) {
	communities := []Community{} // not nil, so an empty table becomes [] in JSON
	err := s.db.WithContext(ctx).Order("created_at, id").Find(&communities).Error
	return communities, err
}

// RegisterRoutes adds this package's endpoints to the router.
func RegisterRoutes(router gin.IRouter, store Store) {
	router.GET("/communities", func(c *gin.Context) {
		communities, err := store.List(c.Request.Context())
		if err != nil {
			log.Printf("list communities: %v", err) // details stay in the log, not in the response
			c.JSON(http.StatusInternalServerError, gin.H{"error": "could not load communities"})
			return
		}
		c.JSON(http.StatusOK, communities)
	})
}
