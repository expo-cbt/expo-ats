package route

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestGET(t *testing.T) {
	t.Chdir("../../..") // project root, so data/users.json resolves

	req := httptest.NewRequest(http.MethodGet, "/api/users", nil)
	res := httptest.NewRecorder()

	GET(res, req)

	t.Log(res.Code, res.Body.String())
}