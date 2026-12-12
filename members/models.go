package members

import "gorm.io/gorm"

type Member struct {
	gorm.Model
	Email     string `gorm:"uniqueIndex"`
	FirstName string
	Nickname  string
}
