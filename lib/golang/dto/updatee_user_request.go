package dto

import (
	"expo-ats/lib/golang/model"
)

type UpdateUserRequest struct {
	Name     *string            `json:"name,omitempty"`
	Username *string            `json:"username,omitempty"`
	Address  *model.UserAddress `json:"address,omitempty"`
	Phone    *string            `json:"phone,omitempty"`
	Website  *string            `json:"website,omitempty"`
	Company  *model.UserCompany `json:"company,omitempty"`
}
