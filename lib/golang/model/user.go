package model

type User struct {
	ID       int          `json:"id" example:"1"`
	Name     string       `json:"name" example:"Emmanuel Tugbeh"`
	Username string       `json:"username" example:"2gbeh"`
	Email    string       `json:"email" example:"etugbeh@outlook.com"`
	Address  *UserAddress `json:"address"`
	Phone    string       `json:"phone" example:"+2348169960927"`
	Website  string       `json:"website" example:"linkedin.com/in/2gbeh"`
	Company  *UserCompany `json:"company"`
}

type UserAddress struct {
	Street  string   `json:"street" example:"7, Adolosa Street, Uwasota Road, Ugbowo, Benin City"`
	Suite   string   `json:"suite"`
	City    string   `json:"city" example:"Edo State"`
	Zipcode string   `json:"zipcode"`
	Geo     *UserGeo `json:"geo"`
}

type UserGeo struct {
	Lat string `json:"lat"`
	Lng string `json:"lng"`
}

type UserCompany struct {
	Name        string `json:"name" example:"HWP Labs"`
	CatchPhrase string `json:"catchPhrase" example:"Enterprise Software Development & Training"`
	BS          string `json:"bs" example:"Design, Build & Deploy Cloud-Native Web Apps with AI"`
}
