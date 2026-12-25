package dto

import (
	"errors"
	"strings"

	"expo-ats/lib/golang/model"
)

func isEmpty(s string) bool { return strings.TrimSpace(s) == "" }

func (r CreateUserRequest) Validate() error {
	switch {
	case isEmpty(r.Username) || isEmpty(r.Email):
		return errors.New("username and email are required")
	case r.Address != nil && isEmpty(r.Address.Street):
		return errors.New("address street is required")
	case r.Address != nil && r.Address.Geo != nil && (isEmpty(r.Address.Geo.Lat) || isEmpty(r.Address.Geo.Lng)):
		return errors.New("geo lat and lng are required")
	case r.Company != nil && isEmpty(r.Company.Name):
		return errors.New("company name is required")
	}
	return nil
}

func (r CreateUserRequest) Map() model.User {
	user := model.User{
		Name:     r.Name,
		Username: r.Username,
		Email:    r.Email,
		Phone:    r.Phone,
		Website:  r.Website,
	}

	if a := r.Address; a != nil {
		user.Address = &model.UserAddress{Street: a.Street, Suite: a.Suite, City: a.City, Zipcode: a.Zipcode}
		if a.Geo != nil {
			user.Address.Geo = &model.UserGeo{Lat: a.Geo.Lat, Lng: a.Geo.Lng}
		}
	}

	if c := r.Company; c != nil {
		user.Company = &model.UserCompany{Name: c.Name, CatchPhrase: c.CatchPhrase, BS: c.BS}
	}

	return user
}
