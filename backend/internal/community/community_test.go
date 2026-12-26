package community

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
)

type fakeStore struct {
	communities []Community
	err         error
}

func (f fakeStore) List(context.Context) ([]Community, error) { return f.communities, f.err }

func get(store Store) *httptest.ResponseRecorder {
	gin.SetMode(gin.TestMode)
	router := gin.New()
	RegisterRoutes(router, store)
	response := httptest.NewRecorder()
	router.ServeHTTP(response, httptest.NewRequest(http.MethodGet, "/communities", nil))
	return response
}

func TestListReturnsCommunities(t *testing.T) {
	response := get(fakeStore{communities: []Community{{Slug: "sample", Name: "Sample"}}})

	if response.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", response.Code)
	}
	var got []Community
	if err := json.Unmarshal(response.Body.Bytes(), &got); err != nil {
		t.Fatal(err)
	}
	if len(got) != 1 || got[0].Name != "Sample" {
		t.Errorf("body = %+v, want the one sample community", got)
	}
}

func TestListHidesDatabaseErrors(t *testing.T) {
	response := get(fakeStore{err: errors.New("secret database detail")})

	if response.Code != http.StatusInternalServerError {
		t.Errorf("status = %d, want 500", response.Code)
	}
	if strings.Contains(response.Body.String(), "secret") {
		t.Errorf("body leaks the database error: %s", response.Body)
	}
}
