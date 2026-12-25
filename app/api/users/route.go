package route

import (
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"expo-ats/lib/golang/models"
	"expo-ats/lib/golang/types"
	"expo-ats/lib/golang/utils"
)

type User = models.User
type UserResponse = types.ApiResponse[[]User]

// @Tags Users
// @Success 200 {object} UserResponse
// @Param searchText query string false "Search name, username, email or phone"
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
	
	data := users
	q := strings.ToLower(r.URL.Query().Get("searchText"))

	if q != "" {
		data = []models.User{}
		for _, user := range users {
			if utils.WildcardSearch(q, user.Name, user.Username, user.Email, user.Phone) {
				data = append(data, user)
			}
		}
	}


	utils.ResponseUtil(w, http.StatusOK, UserResponse{Success: true, Data: data})
}