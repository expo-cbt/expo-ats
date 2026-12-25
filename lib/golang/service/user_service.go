package service

import (
	"encoding/json"
	"errors"
	"slices"
	"sync"

	"expo-ats/lib/golang/dto"
	"expo-ats/lib/golang/model"
	"expo-ats/lib/golang/util"
)

var (
	mu    sync.RWMutex
	users []model.User

	LoadUsers = util.LoadData("data/users.json", &users)
)

var UserNotFound = errors.New("User not found")

func findIndexById(id int) int {
	return slices.IndexFunc(users, func(u model.User) bool { return u.ID == id })
}

func ListUsers() []model.User {
	mu.RLock()
	defer mu.RUnlock()
	return slices.Clone(users)
}

func CreateUser(user model.User) model.User {
	mu.Lock()
	defer mu.Unlock()

	lastID := 0
	for _, u := range users {
		lastID = max(lastID, u.ID)
	}
	user.ID = lastID + 1

	users = append(users, user)
	return user
}

func GetUser(id int) (model.User, bool) {
	mu.RLock()
	defer mu.RUnlock()
	if i := findIndexById(id); i >= 0 {
		return users[i], true
	}
	return model.User{}, false
}

func PatchUser(id int, body []byte) (model.User, error) {
	var req dto.UpdateUserRequest
	if err := json.Unmarshal(body, &req); err != nil {
		return model.User{}, err
	}
	if err := req.Validate(); err != nil {
		return model.User{}, err
	}

	mu.Lock()
	defer mu.Unlock()

	i := findIndexById(id)
	if i < 0 {
		return model.User{}, UserNotFound
	}

	req.Apply(&users[i])
	return users[i], nil
}

func DeleteUser(id int) bool {
	mu.Lock()
	defer mu.Unlock()
	i := findIndexById(id)
	if i < 0 {
		return false
	}
	users = slices.Delete(users, i, i+1)
	return true
}
