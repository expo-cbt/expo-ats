package route

import (
	"encoding/json"
	"net/http"
	"os"
	"slices"
	"strings"
	"sync"

	"expo-ats/lib/golang/dto"
	"expo-ats/lib/golang/model"
	"expo-ats/lib/golang/util"
)

var (
	mu    sync.RWMutex
	users []model.User

	loadUsers = sync.OnceValue(func() error {
		file, err := os.ReadFile("data/users.json")
		if err != nil {
			return err
		}
		return json.Unmarshal(file, &users)
	})
)

type GetResponse = dto.ApiResponse[[]model.User]

// @Tags Users
// @Success 200 {object} GetResponse
// @Param searchText query string false "Name, username, email or phone"
// @Router /users [get]
func GET(w http.ResponseWriter, r *http.Request) {
	if err := loadUsers(); err != nil {
		util.ResponseWriter(w, http.StatusInternalServerError, GetResponse{Error: "Failed to read users"})
		return
	}

	mu.RLock()
	res := slices.Clone(users)
	mu.RUnlock()

	q := strings.ToLower(r.URL.Query().Get("searchText"))

	if q != "" {
		all := res
		res = []model.User{}
		for _, user := range all {
			if util.WildcardSearch(q, user.Name, user.Username, user.Email, user.Phone) {
				res = append(res, user)
			}
		}
	}

	util.ResponseWriter(w, http.StatusOK, GetResponse{Success: true, Data: res})
}

type PostResponse = dto.ApiResponse[*model.User]

// @Tags Users
// @Success 201 {object} PostResponse
// @Param payload body dto.CreateUserRequest true "Username and email are required"
// @Router /users [post]
func POST(w http.ResponseWriter, r *http.Request) {
	var req dto.CreateUserRequest

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.ResponseWriter(w, http.StatusBadRequest, PostResponse{Error: "Invalid request body"})
		return
	}

	if err := req.Validate(); err != nil {
		util.ResponseWriter(w, http.StatusUnprocessableEntity, PostResponse{Error: err.Error()})
		return
	}

	if err := loadUsers(); err != nil {
		util.ResponseWriter(w, http.StatusInternalServerError, PostResponse{Error: "Failed to read users"})
		return
	}

	res := req.Map()

	mu.Lock()
	users = append(users, res)
	mu.Unlock()

	util.ResponseWriter(w, http.StatusCreated, PostResponse{Success: true, Data: &res})
}