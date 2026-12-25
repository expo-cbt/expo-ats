package route

import (
	"encoding/json"
	"net/http"
	"strings"

	"expo-ats/lib/golang/dto"
	"expo-ats/lib/golang/model"
	"expo-ats/lib/golang/service"
	"expo-ats/lib/golang/util"
)

type GetResponse = dto.ApiResponse[[]model.User]

// @Tags Users
// @Success 200 {object} GetResponse
// @Param searchText query string false "Name, username, email or phone"
// @Router /users [get]
func GET(w http.ResponseWriter, r *http.Request) {
	if !util.LoadDataReady(w, service.LoadUsers, "users") {
		return
	}

	res := service.ListUsers()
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

	util.HttpDataResponse(w, http.StatusOK, res)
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
		util.HttpErrorResponse(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	if err := req.Validate(); err != nil {
		util.HttpErrorResponse(w, http.StatusUnprocessableEntity, err.Error())
		return
	}

	if !util.LoadDataReady(w, service.LoadUsers, "users") {
		return
	}

	res := service.CreateUser(req.Map())

	util.HttpDataResponse(w, http.StatusCreated, &res)
}
