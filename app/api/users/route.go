package route

import (
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"expo-ats/lib/golang/types"
	"expo-ats/lib/golang/models"
	"expo-ats/lib/golang/utils"
)

type User = models.User
type UserResponse = types.ApiResponse[[]User]

// @Tags Users
// @Success 200 {object} UserResponse
// @Param search query string false "Filter by name"
// @Router /users [get]
func GET(w http.ResponseWriter, r *http.Request) {
   	var users []User

	file, err := os.ReadFile("data/users.json")
	if err == nil {
		err = json.Unmarshal(file, &users)
	}
	if err != nil {
		utils.ResponseUtil(w, http.StatusInternalServerError, UserResponse{Error: "Failed to read users"})
		return
	}

	search := strings.ToLower(r.URL.Query().Get("search"))
	filtered := []User{}
	for _, user := range users {
		if strings.Contains(strings.ToLower(user.Name), search) {
			filtered = append(filtered, user)
		}
	}

	utils.ResponseUtil(w, http.StatusOK, UserResponse{Success: true, Data: filtered})
}