package route

import (
	"encoding/json"
	"errors"
	"net/http"

	"expo-ats/lib/golang/dto"
	"expo-ats/lib/golang/model"
	"expo-ats/lib/golang/service"
	"expo-ats/lib/golang/util"
)

type UserResponse = dto.ApiResponse[*model.User]

// @Tags Users
// @Param id path int true "User ID"
// @Success 200 {object} UserResponse
// @Router /users/{id} [get]
func GET(w http.ResponseWriter, r *http.Request) {
	id, ok := util.PathIdToInt(w, r)
	if !ok || !util.LoadDataReady(w, service.LoadUsers, "users") {
		return
	}

	user, ok := service.GetUser(id)
	if !ok {
		util.HttpErrorResponse(w, http.StatusNotFound, "User not found")
		return
	}

	util.HttpDataResponse(w, http.StatusOK, &user)
}

// @Tags Users
// @Param id path int true "User ID"
// @Param payload body dto.UpdateUserRequest true "Only the fields to change"
// @Success 200 {object} UserResponse
// @Router /users/{id} [patch]
func PATCH(w http.ResponseWriter, r *http.Request) {
	id, ok := util.PathIdToInt(w, r)
	if !ok {
		return
	}

	var body json.RawMessage
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		util.HttpErrorResponse(w, http.StatusBadRequest, "Invalid request body")
		return
	}
	if !util.LoadDataReady(w, service.LoadUsers, "users") {
		return
	}

	user, err := service.PatchUser(id, body)
	if errors.Is(err, service.UserNotFound) {
		util.HttpErrorResponse(w, http.StatusNotFound, "User not found")
		return
	}
	if err != nil {
		util.HttpErrorResponse(w, http.StatusUnprocessableEntity, err.Error())
		return
	}

	util.HttpDataResponse(w, http.StatusOK, &user)
}

// @Tags Users
// @Param id path int true "User ID"
// @Success 204
// @Router /users/{id} [delete]
func DELETE(w http.ResponseWriter, r *http.Request) {
	id, ok := util.PathIdToInt(w, r)
	if !ok || !util.LoadDataReady(w, service.LoadUsers, "users") {
		return
	}
	if !service.DeleteUser(id) {
		util.HttpErrorResponse(w, http.StatusNotFound, "User not found")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}