package dto

import (
	"errors"
	"strings"

	"expo-ats/lib/golang/model"
)

func (r UpdateUserRequest) Validate() error {
	if r.Username != nil && strings.TrimSpace(*r.Username) == "" {
		return errors.New("username is required")
	}
	return nil
}

func (r UpdateUserRequest) Apply(user *model.User) {
	if r.Name != nil {
		user.Name = *r.Name
	}
	if r.Username != nil {
		user.Username = *r.Username
	}
	if r.Address != nil {
		user.Address = r.Address
	}
	if r.Phone != nil {
		user.Phone = *r.Phone
	}
	if r.Website != nil {
		user.Website = *r.Website
	}
	if r.Company != nil {
		user.Company = r.Company
	}
}
