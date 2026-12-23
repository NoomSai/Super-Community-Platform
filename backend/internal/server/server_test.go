package server

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestHealthReportsTheDatabase(t *testing.T) {
	gin.SetMode(gin.TestMode)

	tests := []struct {
		name    string
		pingErr error
		want    int
	}{
		{"database answers", nil, http.StatusOK},
		{"database is down", errors.New("connection refused"), http.StatusServiceUnavailable},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			router, err := New(Deps{PingDB: func(context.Context) error { return test.pingErr }})
			if err != nil {
				t.Fatal(err)
			}
			response := httptest.NewRecorder()
			router.ServeHTTP(response, httptest.NewRequest(http.MethodGet, "/health", nil))
			if response.Code != test.want {
				t.Errorf("status = %d, want %d", response.Code, test.want)
			}
		})
	}
}
