package dto

type CreateUserRequest struct {
	Name     string    `json:"name"`
	Username string    `json:"username" validate:"required"`
	Email    string    `json:"email" validate:"required"`
	Address  *CreateUserRequest_Address `json:"address"`
	Phone    string    `json:"phone"`
	Website  string    `json:"website"`
	Company  *CreateUserRequest_Company `json:"company"`
}

type CreateUserRequest_Address struct {
	Street  string `json:"street" validate:"required"`
	Suite   string `json:"suite"`
	City    string `json:"city"`
	Zipcode string `json:"zipcode"`
	Geo     *CreateUserRequest_Geo  `json:"geo"`
}

type CreateUserRequest_Geo struct {
	Lat string `json:"lat" validate:"required"`
	Lng string `json:"lng" validate:"required"`
}

type CreateUserRequest_Company struct {
	Name        string `json:"name" validate:"required"`
	CatchPhrase string `json:"catchPhrase"`
	BS          string `json:"bs"`
}

